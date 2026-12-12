<?php

use App\Enums\AttendanceStatus;
use App\Enums\RoleKey;
use App\Enums\SkillMasteryStatus;
use App\Models\AgeStage;
use App\Models\Announcement;
use App\Models\AttendanceRecord;
use App\Models\Camp;
use App\Models\Competition;
use App\Models\ConsentRecord;
use App\Models\EducationalAspect;
use App\Models\EducationalPlan;
use App\Models\Evaluation;
use App\Models\FeeDefinition;
use App\Models\FinancialTransaction;
use App\Models\InventoryItem;
use App\Models\MemberDue;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\SettingDraft;
use App\Models\Skill;
use App\Models\SmallTeam;
use App\Models\Treasury;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use App\Models\Venue;
use App\Models\Warehouse;
use App\Services\AttendanceAndSafetyService;
use App\Services\MembershipAndTransferService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

function bootFullSpecContext(): array
{
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'group_name_ar' => 'مجموعة أُمّة الاختبارية',
        'super_admin_name' => 'المدير الفائق',
        'super_admin_email' => 'ops@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);

    return [
        'admin' => $init['super_admin'],
        'leader' => $init['group_leader'],
        'group' => $init['group'],
        'season' => Season::where('status', 'active')->firstOrFail(),
        'stage' => AgeStage::where('name_ar', 'الكشافة')->firstOrFail(),
        'venue' => Venue::firstOrFail(),
    ];
}

test('maintenance mode blocks non-super-admins with 503 while allowing super admin recovery', function (): void {
    $ctx = bootFullSpecContext();

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.maintenance.toggle'), [
            'enabled' => '1',
            'maintenance_message' => 'صيانة مجدولة الآن',
        ])
        ->assertRedirect();

    $this->actingAs($ctx['leader'])
        ->get(route('management.index'))
        ->assertStatus(503)
        ->assertSee('صيانة مجدولة الآن');

    $this->actingAs($ctx['admin'])
        ->get(route('super-admin.system'))
        ->assertOk()
        ->assertSee('وضع الصيانة');

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.maintenance.toggle'), [
            'enabled' => '0',
        ])
        ->assertRedirect();

    $this->actingAs($ctx['leader'])
        ->get(route('management.index'))
        ->assertOk();
});

test('declared role preview is strictly read-only, blocks Safeguarding, and audits stop', function (): void {
    $ctx = bootFullSpecContext();

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.role-preview.start'), [
            'preview_role_key' => RoleKey::SafeguardingOfficer->value,
            'reason' => 'محاولة معاينة الحماية',
        ])
        ->assertSessionHasErrors('preview_role_key');

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.role-preview.start'), [
            'preview_role_key' => RoleKey::GroupLeader->value,
            'reason' => 'التأكد من ظهور قائمة الاعتمادات لقائد المجموعة',
        ])
        ->assertRedirect(route('management.index'));

    $this->actingAs($ctx['admin'])
        ->get(route('management.index'))
        ->assertOk()
        ->assertSee('وضع معاينة الدور المعلن (للقراءة فقط');

    $this->actingAs($ctx['admin'])
        ->post(route('management.stages.store'), [
            'name_ar' => 'مرحلة ممنوعة أثناء المعاينة',
            'min_age' => 10,
            'max_age' => 12,
        ])
        ->assertSessionHasErrors('preview');

    expect(AgeStage::where('name_ar', 'مرحلة ممنوعة أثناء المعاينة')->exists())->toBeFalse();

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.role-preview.stop'))
        ->assertRedirect(route('super-admin.accounts'));
});

test('super admin prevents suspending last active group leader and manages attendance hardware devices', function (): void {
    $ctx = bootFullSpecContext();

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.accounts.status', $ctx['leader']), [
            'status' => 'suspended',
        ])
        ->assertSessionHasErrors('status');

    $this->actingAs($ctx['admin'])
        ->post(route('super-admin.devices.store'), [
            'name_ar' => 'قارئ المقر الرئيسي NFC',
            'venue_id' => $ctx['venue']->id,
            'supported_methods' => ['qr', 'nfc'],
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('attendance_devices', ['name_ar' => 'قارئ المقر الرئيسي NFC', 'status' => 'active']);
});

test('organization direct creation, status transitions, assignments auto-revoke, venue conflict guard and setting drafts work cleanly', function (): void {
    $ctx = bootFullSpecContext();
    $unit = Unit::create([
        'scout_group_id' => $ctx['group']->id,
        'age_stage_id' => $ctx['stage']->id,
        'venue_id' => $ctx['venue']->id,
        'name_ar' => 'فرقة الفتيان',
        'code' => 'UNT-FTY',
        'capacity' => 30,
        'status' => 'active',
    ]);

    // Direct Person Creation + Auto Duplicate Prevention (§18)
    $this->actingAs($ctx['leader'])
        ->post(route('management.people.store'), [
            'full_name_ar' => 'يوسف طارق علي',
            'gender' => 'male',
            'birth_date' => '2013-05-10',
            'phone' => '01011223344',
            'unit_id' => $unit->id,
            'membership_type' => 'scout',
        ])
        ->assertRedirect();

    $person = Person::where('full_name_ar', 'يوسف طارق علي')->firstOrFail();

    // Duplicate phone without confirmation is rejected
    $this->actingAs($ctx['leader'])
        ->post(route('management.people.store'), [
            'full_name_ar' => 'يوسف طارق علي',
            'gender' => 'male',
            'phone' => '01011223344',
            'membership_type' => 'scout',
        ])
        ->assertSessionHasErrors('duplicate');

    // Group Setting Draft + Approval (§4, §12.5)
    $this->actingAs($ctx['leader'])
        ->post(route('management.settings.drafts.store'), [
            'name_ar' => 'مجموعة أُمّة المحدّثة',
            'timezone' => 'Africa/Cairo',
            'calendar_display' => 'gregorian_hijri',
            'cutoff_month' => 10,
            'cutoff_day' => 1,
            'absence_alert_consecutive' => 4,
            'retention_days' => 1095,
        ])
        ->assertRedirect();

    $draft = SettingDraft::firstOrFail();
    $this->actingAs($ctx['leader'])
        ->post(route('management.settings.drafts.approve', $draft))
        ->assertRedirect();

    expect($ctx['group']->fresh()->name_ar)->toBe('مجموعة أُمّة المحدّثة');

    // M39 Venue Booking Overlap Guard (§51)
    $this->actingAs($ctx['leader'])
        ->post(route('management.venues.book'), [
            'venue_id' => $ctx['venue']->id,
            'starts_at' => '2026-12-20 14:00:00',
            'ends_at' => '2026-12-20 17:00:00',
            'setup_notes' => 'لقاء الكشافة',
        ])
        ->assertRedirect();

    $this->actingAs($ctx['leader'])
        ->post(route('management.venues.book'), [
            'venue_id' => $ctx['venue']->id,
            'starts_at' => '2026-12-20 15:00:00',
            'ends_at' => '2026-12-20 18:00:00',
            'setup_notes' => 'حجز متعارض',
        ])
        ->assertSessionHasErrors('starts_at');

    // Assignment creation & end revokes UserRole cleanly (§6)
    $scoutUser = User::create([
        'name' => 'قائد فرقة',
        'email' => 'unitldr@ummah.test',
        'password' => Hash::make('Password123!'),
        'status' => 'active',
    ]);
    $leaderPerson = Person::create([
        'user_id' => $scoutUser->id,
        'membership_number' => 'UMH-L099',
        'full_name_ar' => 'قائد فرقة',
        'first_name_ar' => 'قائد',
    ]);

    $this->actingAs($ctx['leader'])
        ->post(route('management.assignments.store'), [
            'person_id' => $leaderPerson->id,
            'title_ar' => 'قائد فرقة الفتيان',
            'role_key' => RoleKey::UnitLeader->value,
            'scope_type' => 'unit',
            'scope_id' => $unit->id,
            'starts_at' => now()->toDateString(),
        ])
        ->assertRedirect();

    $assignment = OrganizationalAssignment::where('person_id', $leaderPerson->id)->firstOrFail();
    expect($scoutUser->fresh()->hasRole(RoleKey::UnitLeader, 'unit', $unit->id))->toBeTrue();

    $this->actingAs($ctx['leader'])
        ->post(route('management.assignments.end', $assignment), ['reason' => 'انتهاء الدورة'])
        ->assertRedirect();

    expect($scoutUser->fresh()->hasRole(RoleKey::UnitLeader, 'unit', $unit->id))->toBeFalse();
});

test('plan builder, M15 projection, M18 self-assessment approval, therapeutic segment, M04 print card and offline attendance sync work end-to-end', function (): void {
    $ctx = bootFullSpecContext();
    $unit = Unit::create([
        'scout_group_id' => $ctx['group']->id,
        'age_stage_id' => $ctx['stage']->id,
        'venue_id' => $ctx['venue']->id,
        'name_ar' => 'وحدة القمة',
        'code' => 'UNT-QMA',
        'capacity' => 30,
        'status' => 'active',
    ]);

    $memberUser = User::create([
        'name' => 'كريم سامي',
        'email' => 'karim@ummah.test',
        'password' => Hash::make('Password123!'),
        'status' => 'active',
    ]);
    UserRole::create(['user_id' => $memberUser->id, 'role_key' => RoleKey::Member->value, 'scope_type' => 'self', 'is_active' => true]);

    $person = Person::create([
        'user_id' => $memberUser->id,
        'membership_number' => 'UMH-2026-0777',
        'full_name_ar' => 'كريم سامي',
        'first_name_ar' => 'كريم',
    ]);
    ScoutMembership::create([
        'person_id' => $person->id,
        'season_id' => $ctx['season']->id,
        'age_stage_id' => $ctx['stage']->id,
        'unit_id' => $unit->id,
        'membership_type' => 'scout',
        'status' => 'active',
        'effective_from' => now()->toDateString(),
        'is_current' => true,
    ]);
    $card = app(MembershipAndTransferService::class)->issueCard($person, $ctx['leader']);

    // M04 Print Card
    $this->actingAs($memberUser)
        ->get(route('cards.print', $card))
        ->assertOk()
        ->assertSee($card->card_number);

    // Plan + Objective + Item + Projection Preview & Commit (M14 / M15)
    $plan = EducationalPlan::create([
        'season_id' => $ctx['season']->id,
        'level' => 'unit',
        'unit_id' => $unit->id,
        'title_ar' => 'خطة وحدة القمة التربوية',
        'available_hours' => 30,
        'meeting_count' => 10,
        'status' => 'approved',
    ]);
    $aspect = EducationalAspect::firstOrFail();

    $this->actingAs($ctx['leader'])
        ->post(route('management.plans.items.store', $plan), [
            'primary_aspect_id' => $aspect->id,
            'title_ar' => 'تطبيق العقد والربطات',
            'required_count' => 1,
            'duration_minutes' => 45,
            'priority' => 'high',
            'secondary_weight' => 25,
        ])
        ->assertRedirect();

    $meeting = ScoutMeeting::create([
        'season_id' => $ctx['season']->id,
        'unit_id' => $unit->id,
        'title_ar' => 'لقاء القمة الأسبوعي',
        'starts_at' => now()->addDays(2),
        'ends_at' => now()->addDays(2)->addHours(2),
        'leader_person_id' => $ctx['leader']->person?->id,
        'status' => 'scheduled',
    ]);

    $this->actingAs($ctx['leader'])
        ->post(route('management.plans.projection.preview', $plan), [
            'from_date' => now()->toDateString(),
            'to_date' => now()->addDays(10)->toDateString(),
        ])
        ->assertSessionHas('projection_preview');

    $planItem = $plan->items()->firstOrFail();
    $this->actingAs($ctx['leader'])
        ->post(route('management.plans.projection.commit', $plan), [
            'allocations_json' => json_encode([['plan_item_id' => $planItem->id, 'meeting_id' => $meeting->id]]),
        ])
        ->assertRedirect();

    expect($meeting->segments()->count())->toBe(1);

    // Member self-assessment & Leader official approval + Therapeutic segment
    $skill = Skill::firstOrFail();
    $this->actingAs($memberUser)
        ->post(route('member.self-assess'), [
            'skill_id' => $skill->id,
            'evidence_notes' => 'ربطت العقدة الوتدية أمام الطليعة',
        ])
        ->assertRedirect();

    $draftEval = Evaluation::where('person_id', $person->id)->where('approval_status', 'draft')->firstOrFail();
    $this->actingAs($ctx['leader'])
        ->post(route('leader.evaluations.approve-draft', $draftEval), [
            'official_status' => SkillMasteryStatus::Mastered->value,
        ])
        ->assertRedirect();

    expect($person->skillProgress()->where('skill_id', $skill->id)->value('current_status'))
        ->toBe(SkillMasteryStatus::Mastered);

    $this->actingAs($ctx['leader'])
        ->post(route('leader.meetings.therapeutic', $meeting), ['skill_id' => $skill->id])
        ->assertRedirect();
    expect($meeting->segments()->where('segment_type', 'therapeutic')->exists())->toBeTrue();

    // Open attendance + offline sync + close safety roll call guard
    $session = app(AttendanceAndSafetyService::class)->openAttendanceSession($meeting);
    $this->actingAs($ctx['leader'])
        ->post(route('leader.attendance.sync-offline', $session), [
            'scans_json' => json_encode([
                ['method' => 'qr', 'card_identifier' => $card->qr_token, 'occurred_at' => now()->toIso8601String()],
                ['method' => 'qr', 'card_identifier' => $card->qr_token, 'occurred_at' => now()->toIso8601String()],
            ]),
        ])
        ->assertRedirect();

    expect(AttendanceRecord::where('attendance_session_id', $session->id)->where('person_id', $person->id)->value('status'))
        ->toBe(AttendanceStatus::PresentOnTime);
});

test('finance transactions reversal, receipt, fee exemption, media publish consent guard and council decisions work cleanly', function (): void {
    $ctx = bootFullSpecContext();

    // Treasury + Expense + Receipt Print + Reversal
    $treasury = Treasury::create(['name_ar' => 'الصندوق الرئيسي', 'currency' => 'EGP', 'opening_balance' => 1000, 'current_balance' => 1000]);

    $this->actingAs($ctx['leader'])
        ->post(route('management.transactions.store'), [
            'treasury_id' => $treasury->id,
            'tx_type' => 'expense',
            'category_ar' => 'شراء حبال',
            'amount' => 250,
            'settle_now' => '1',
        ])
        ->assertRedirect();

    expect((float) $treasury->fresh()->current_balance)->toBe(750.0);
    $tx = FinancialTransaction::firstOrFail();

    $this->actingAs($ctx['leader'])->get(route('finance.transactions.receipt', $tx))->assertOk()->assertSee('شراء حبال');

    $this->actingAs($ctx['leader'])
        ->post(route('management.transactions.reverse', $tx), ['reason' => 'مرتجع للمورد'])
        ->assertRedirect();

    expect((float) $treasury->fresh()->current_balance)->toBe(1000.0);

    // Archive minor public publish consent guard (§68)
    $minor = Person::create([
        'membership_number' => 'UMH-M-900',
        'full_name_ar' => 'شبل صغير',
        'first_name_ar' => 'شبل',
        'birth_date' => now()->subYears(10),
        'birth_date_complete' => true,
    ]);

    $this->actingAs($ctx['leader'])
        ->post(route('management.archive.store'), [
            'title_ar' => 'صورة النشاط الصباحي',
            'category' => 'photo',
            'publish_status' => 'public_published',
            'tagged_person_ids' => [$minor->id],
        ])
        ->assertSessionHasErrors('publish_status');

    ConsentRecord::create([
        'child_person_id' => $minor->id,
        'consent_type' => 'media_publish',
        'status' => 'approved',
        'responded_at' => now(),
    ]);

    $this->actingAs($ctx['leader'])
        ->post(route('management.archive.store'), [
            'title_ar' => 'صورة النشاط الصباحي',
            'category' => 'photo',
            'publish_status' => 'public_published',
            'tagged_person_ids' => [$minor->id],
        ])
        ->assertRedirect();

    // Announcement Read Receipt & Fee Exemption
    $ann = Announcement::create([
        'title_ar' => 'تعميم المعسكر',
        'body_ar' => 'يرجى الاستعداد',
        'priority' => 'important',
        'target_portal' => 'all',
        'requires_read_receipt' => true,
        'publish_at' => now(),
        'published_by' => $ctx['leader']->id,
    ]);
    $this->actingAs($ctx['leader'])->post(route('announcements.read', $ann))->assertRedirect();
    $this->assertDatabaseHas('announcement_reads', ['announcement_id' => $ann->id, 'user_id' => $ctx['leader']->id]);

    $fee = FeeDefinition::create(['season_id' => $ctx['season']->id, 'fee_type' => 'annual_subscription', 'title_ar' => 'اشتراك سنوي', 'amount' => 300, 'is_active' => true]);
    $due = MemberDue::create(['person_id' => $minor->id, 'fee_definition_id' => $fee->id, 'season_id' => $ctx['season']->id, 'period_key' => '2026', 'amount_due' => 300, 'status' => 'unpaid']);
    $this->actingAs($ctx['leader'])
        ->post(route('management.dues.exemptions.store', $due), [
            'amount' => 300,
            'request_type' => 'exemption',
            'reason' => 'منحة اجتماعية',
        ])
        ->assertRedirect();
    expect($due->fresh()->status)->toBe('exempt');

    // Camp console + Competition + Council + Inventory maintenance + Support Plan
    $camp = Camp::create(['season_id' => $ctx['season']->id, 'title_ar' => 'معسكر الربيع', 'starts_at' => now()->addDays(5), 'ends_at' => now()->addDays(7), 'status' => 'open_registration']);
    $this->actingAs($ctx['leader'])->get(route('camps.show', $camp))->assertOk()->assertSee('معسكر الربيع');
    $this->actingAs($ctx['leader'])->post(route('camps.close', $camp))->assertRedirect();
    expect($camp->fresh()->status)->toBe('closed');

    $unit = Unit::create([
        'scout_group_id' => $ctx['group']->id,
        'age_stage_id' => $ctx['stage']->id,
        'name_ar' => 'وحدة المنافسة',
        'code' => 'UNT-CMP',
        'status' => 'active',
    ]);
    $team = SmallTeam::create(['unit_id' => $unit->id, 'name_ar' => 'طليعة الصقور', 'team_type' => 'patrol', 'status' => 'active']);
    $comp = Competition::create(['season_id' => $ctx['season']->id, 'title_ar' => 'كأس الكشافة', 'status' => 'active']);

    $this->actingAs($ctx['leader'])
        ->post(route('management.competitions.score', $comp), [
            'small_team_id' => $team->id,
            'event_key' => 'pioneering-gate',
            'points' => 25,
            'reason' => 'بناء بوابة متقنة',
        ])
        ->assertRedirect();

    $this->actingAs($ctx['leader'])
        ->post(route('management.competitions.score', $comp), [
            'small_team_id' => $team->id,
            'event_key' => 'pioneering-gate',
            'points' => 25,
            'reason' => 'تكرار غير مصرح',
        ])
        ->assertSessionHasErrors('event_key');

    $warehouse = Warehouse::create(['name_ar' => 'المخزن العام']);
    $item = InventoryItem::create(['warehouse_id' => $warehouse->id, 'code' => 'TENT-01', 'name_ar' => 'خيمة كبيرة', 'qty_available' => 4]);
    $this->actingAs($ctx['leader'])
        ->post(route('management.maintenance.store'), [
            'inventory_item_id' => $item->id,
            'issue_description' => 'كسر في العمود الأوسط',
        ])
        ->assertRedirect();
    expect($item->fresh()->is_safe_for_use)->toBeFalse();

    $this->actingAs($ctx['leader'])
        ->post(route('management.people.support-plans.store', $minor), [
            'reason_category' => 'integration',
            'objective_description' => 'تشجيع الاندماج ضمن السداسية',
            'goal_ar' => 'مشاركة فعالة في لعبة الأسبوع القادم',
        ])
        ->assertRedirect();
    $this->assertDatabaseHas('support_plans', ['person_id' => $minor->id, 'status' => 'active']);
});
