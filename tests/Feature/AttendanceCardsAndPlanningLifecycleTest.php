<?php

use App\Enums\AttendanceMethod;
use App\Enums\AttendanceStatus;
use App\Enums\CardStatus;
use App\Enums\MembershipStatus;
use App\Enums\SkillMasteryStatus;
use App\Models\AgeStage;
use App\Models\AttendanceExcuse;
use App\Models\Badge;
use App\Models\Curriculum;
use App\Models\EducationalAspect;
use App\Models\EducationalPlan;
use App\Models\InventoryItem;
use App\Models\MeetingSegment;
use App\Models\MemberSkillProgress;
use App\Models\OperationalTask;
use App\Models\Person;
use App\Models\PromotionNomination;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\Skill;
use App\Models\Unit;
use App\Models\Venue;
use App\Models\VenueBooking;
use App\Models\Warehouse;
use App\Services\AttendanceAndSafetyService;
use App\Services\EducationAndPlanningService;
use App\Services\MembershipAndTransferService;
use App\Services\SetupAndTemplatesService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;

uses(RefreshDatabase::class);

test('cards replacement, duplicate NFC+QR idempotency, leave exemption, fresh roll call, and guardian handover verification work end-to-end', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $group = $init['group'];
    $season = Season::firstOrFail();
    $stage = AgeStage::firstOrFail();
    $unit = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة الفجر', 'code' => 'U-FAJR', 'status' => 'active']);

    $scout = Person::create(['membership_number' => 'UMH-S-01', 'full_name_ar' => 'حمزة كريم', 'first_name_ar' => 'حمزة', 'gender' => 'male']);
    $onLeaveScout = Person::create(['membership_number' => 'UMH-S-02', 'full_name_ar' => 'بلال طارق', 'first_name_ar' => 'بلال', 'gender' => 'male']);
    $guardian = Person::create(['membership_number' => 'UMH-G-01', 'full_name_ar' => 'كريم الوالد', 'first_name_ar' => 'كريم', 'gender' => 'male']);
    $stranger = Person::create(['membership_number' => 'UMH-X-99', 'full_name_ar' => 'شخص غير مخوّل', 'first_name_ar' => 'شخص', 'gender' => 'male']);

    ScoutMembership::create(['person_id' => $scout->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => MembershipStatus::Active->value]);
    ScoutMembership::create(['person_id' => $onLeaveScout->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => MembershipStatus::TemporaryLeave->value]);

    $membershipSvc = app(MembershipAndTransferService::class);
    $membershipSvc->linkGuardian($guardian, $scout, 'father', ['can_pickup_child' => true], $admin);

    // Issue card, report lost, issue replacement
    $oldCard = $membershipSvc->issueCard($scout, $admin, 'obsidian', 'NFC-OLD-1');
    $membershipSvc->reportCardLostOrSuspended($oldCard, CardStatus::Lost, $admin, 'ضاعت في الرحلة');
    $newCard = $membershipSvc->issueCard($scout, $admin, 'holo', 'NFC-NEW-2');

    $meeting = ScoutMeeting::create([
        'season_id' => $season->id,
        'unit_id' => $unit->id,
        'title_ar' => 'الاجتماع الأسبوعي',
        'starts_at' => now()->subMinutes(5),
        'ends_at' => now()->addHours(2),
        'status' => 'scheduled',
    ]);

    $attendanceSvc = app(AttendanceAndSafetyService::class);
    $session = $attendanceSvc->openAttendanceSession($meeting);

    // Old lost card MUST be rejected
    $rejected = $attendanceSvc->recordScanOrEntry($session, AttendanceMethod::Qr, $admin, null, $oldCard->qr_token, 'in');
    expect($rejected['accepted'])->toBeFalse();

    // NFC check-in succeeds
    $first = $attendanceSvc->recordScanOrEntry($session, AttendanceMethod::Nfc, $admin, null, 'NFC-NEW-2', 'in');
    expect($first['accepted'])->toBeTrue();
    expect($first['outcome'])->toBe('accepted');

    // Follow-up QR scan for SAME check-in is idempotent (duplicate_ignored, no double count, no check-out)
    $dup = $attendanceSvc->recordScanOrEntry($session, AttendanceMethod::Qr, $admin, null, $newCard->qr_token, 'in');
    expect($dup['outcome'])->toBe('duplicate_ignored');
    expect($session->records()->where('person_id', $scout->id)->first()->checked_out_at)->toBeNull();

    // Member on temporary leave is marked exempt, NOT unexcused absent
    $leaveRec = $session->records()->where('person_id', $onLeaveScout->id)->first();
    expect($leaveRec->status)->toBe(AttendanceStatus::Exempt);

    // Roll call creates fresh unverified entries every round (never copies previous verification)
    $round1 = $attendanceSvc->startRollCallRound('تمام 1', $meeting, null, null);
    $round1->entries()->update(['is_verified' => true, 'verified_at' => now()]);
    $round2 = $attendanceSvc->startRollCallRound('تمام 2', $meeting, null, null);
    expect($round2->entries()->where('is_verified', true)->count())->toBe(0);

    // Child handover blocks unauthorized recipient and accepts verified guardian
    expect(fn () => $attendanceSvc->verifyChildHandover($session, $scout, $stranger, $admin))
        ->toThrow(ValidationException::class);

    $handover = $attendanceSvc->verifyChildHandover($session, $scout, $guardian, $admin);
    expect($handover->status)->toBe('completed');

    // Approve parent excuse updates record cleanly
    $excuse = AttendanceExcuse::create([
        'attendance_session_id' => $session->id,
        'person_id' => $onLeaveScout->id,
        'reason' => 'ظرف عائلي',
        'status' => 'pending',
    ]);
    $attendanceSvc->approveExcuse($excuse, $admin, 'مقبول');
    expect($session->records()->where('person_id', $onLeaveScout->id)->first()->status)->toBe(AttendanceStatus::AbsentExcused);
});

test('planning, task apology and reassignment, partial execution, cancel meeting booking release, zero-stock badge award, and future-dated age transfer work cleanly', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $group = $init['group'];
    $season = Season::firstOrFail();
    $stages = AgeStage::orderBy('sort_order')->get();
    $cubsStage = $stages->firstWhere('name_ar', 'الأشبال') ?? $stages[0];
    $scoutStage = $stages->firstWhere('name_ar', 'الكشافة') ?? $stages[1];
    $cubsStage->update(['next_stage_id' => $scoutStage->id]);

    $cubsUnit = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $cubsStage->id, 'name_ar' => 'باقة الأشبال', 'code' => 'U-CUBS', 'status' => 'active']);
    $scoutUnit = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $scoutStage->id, 'name_ar' => 'فرقة الكشافة', 'code' => 'U-SCT', 'status' => 'active']);

    $leader1 = Person::create(['membership_number' => 'UMH-L1', 'full_name_ar' => 'قائد أول', 'first_name_ar' => 'قائد', 'gender' => 'male']);
    $leader2 = Person::create(['membership_number' => 'UMH-L2', 'full_name_ar' => 'قائد بديل', 'first_name_ar' => 'بديل', 'gender' => 'male']);

    // Annual Plan approval & segment tasks + apology/reassignment
    $eduSvc = app(EducationAndPlanningService::class);
    $plan = EducationalPlan::create([
        'season_id' => $season->id,
        'level' => 'group',
        'title_ar' => 'خطة الموسم الكشفي',
        'available_hours' => 60,
        'meeting_count' => 20,
        'status' => 'submitted',
    ]);
    $approvedPlan = $eduSvc->approveAnnualPlan($plan, $admin);
    expect($approvedPlan->status)->toBe('approved');

    $venue = Venue::firstOrFail();
    $meeting = ScoutMeeting::create([
        'season_id' => $season->id,
        'unit_id' => $cubsUnit->id,
        'venue_id' => $venue->id,
        'title_ar' => 'لقاء ريادة',
        'starts_at' => now()->addDays(3),
        'ends_at' => now()->addDays(3)->addHours(2),
        'leader_person_id' => $leader1->id,
        'status' => 'scheduled',
    ]);
    VenueBooking::create([
        'venue_id' => $venue->id,
        'bookable_type' => ScoutMeeting::class,
        'bookable_id' => $meeting->id,
        'starts_at' => $meeting->starts_at,
        'ends_at' => $meeting->ends_at,
        'status' => 'approved',
    ]);

    $segment = MeetingSegment::create([
        'scout_meeting_id' => $meeting->id,
        'sort_order' => 1,
        'title_ar' => 'فقرة العقد والربطات',
        'planned_duration_minutes' => 40,
        'leader_person_id' => $leader1->id,
    ]);
    $eduSvc->syncTasksForSegment($segment, $admin);

    $task = OperationalTask::where('source_id', $segment->id)->firstOrFail();
    $eduSvc->apologizeForTask($task, $admin, 'ظرف طارئ');
    $reassigned = $eduSvc->reassignTask($task, $leader2, $admin, 'تغطية من القائد البديل');
    expect($reassigned->assignee_person_id)->toBe($leader2->id);
    expect(count($reassigned->change_log ?? []))->toBeGreaterThanOrEqual(2);

    // Partial execution records actual minutes without full completion
    $attSvc = app(AttendanceAndSafetyService::class);
    $partial = $attSvc->recordPartialSegmentExecution($segment, 20, 'ضيق الوقت قبل الانصراف', true);
    expect($partial->actual_duration_minutes)->toBe(20);
    expect($partial->execution_status)->toBe('partially_executed');

    // Cancel meeting releases venue bookings
    $attSvc->cancelMeeting($meeting, $admin, 'سوء الأحوال الجوية');
    expect(VenueBooking::where('bookable_id', $meeting->id)->first()->status)->toBe('cancelled');

    // Skill mastery requires approval + badge approved with zero inventory stock still grants educationally with awaiting_stock
    $aspect = EducationalAspect::firstOrFail();
    $curriculum = Curriculum::create(['age_stage_id' => $cubsStage->id, 'season_id' => $season->id, 'title_ar' => 'منهج الأشبال', 'status' => 'published']);
    $skill = Skill::create(['curriculum_id' => $curriculum->id, 'educational_aspect_id' => $aspect->id, 'code' => 'SKL-1', 'title_ar' => 'ربطة الوتد']);

    $scout = Person::create([
        'membership_number' => 'UMH-AGE-1',
        'full_name_ar' => 'شبل بالغ سن الكشافة',
        'first_name_ar' => 'شبل',
        'gender' => 'male',
        'birth_date' => now()->subYears(12)->subMonths(2)->toDateString(),
        'birth_date_complete' => true,
    ]);
    ScoutMembership::create([
        'person_id' => $scout->id,
        'season_id' => $season->id,
        'age_stage_id' => $cubsStage->id,
        'unit_id' => $cubsUnit->id,
        'effective_from' => now()->subYear()->toDateString(),
        'is_current' => true,
        'status' => MembershipStatus::Active->value,
    ]);

    // Unapproved self-assessment does NOT mark skill mastered
    $eduSvc->recordEvaluation($scout, $skill, SkillMasteryStatus::Mastered, $scout, 'self_assessment', false);
    expect(MemberSkillProgress::where('person_id', $scout->id)->where('current_status', 'mastered')->exists())->toBeFalse();

    // Badge with zero stock still approves & marks awaiting_stock
    $wh = Warehouse::create(['name_ar' => 'مخزن الشارات']);
    $zeroStockBadgeItem = InventoryItem::create(['warehouse_id' => $wh->id, 'code' => 'BDG-0', 'name_ar' => 'شارة الريادة', 'item_type' => 'badge', 'qty_available' => 0]);
    $badge = Badge::create(['name_ar' => 'شارة الريادة', 'age_stage_id' => $cubsStage->id, 'inventory_item_id' => $zeroStockBadgeItem->id]);
    $nom = PromotionNomination::create(['person_id' => $scout->id, 'nomination_type' => 'badge', 'target_type' => Badge::class, 'target_id' => $badge->id, 'status' => 'nominated']);
    $approvedNom = $eduSvc->approveNomination($nom, $admin);
    expect($approvedNom->delivery_status)->toBe('awaiting_stock');

    // Age transition scan + future-dated transfer approval + scheduled execution preserves history
    $transferSvc = app(MembershipAndTransferService::class);
    $proposals = $transferSvc->scanAgeTransitions(now());
    expect($proposals)->toHaveCount(1);

    $futureDate = Carbon::now()->addDays(10);
    $proposal = $transferSvc->approveTransfer($proposals->first(), $admin, $scoutUnit, $futureDate);
    expect($scout->fresh()->currentMembership->unit_id)->toBe($cubsUnit->id);

    $executed = $transferSvc->executeDueScheduledTransfers($futureDate->copy()->addDay());
    expect($executed)->toBe(1);
    expect($scout->fresh()->currentMembership->unit_id)->toBe($scoutUnit->id);
    expect(ScoutMembership::where('person_id', $scout->id)->count())->toBe(2);
});
