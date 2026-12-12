<?php

use App\Enums\RoleKey;
use App\Enums\UserStatus;
use App\Models\AgeStage;
use App\Models\Council;
use App\Models\CouncilDecision;
use App\Models\CouncilMeeting;
use App\Models\FeeDefinition;
use App\Models\InventoryItem;
use App\Models\MeetingSegment;
use App\Models\MemberDue;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\Treasury;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use App\Models\Warehouse;
use App\Services\AttendanceAndSafetyService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\OperationsFinanceInventoryService;
use App\Services\SetupAndTemplatesService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

test('multi-child checkout payment distribution, duplicate fee prevention, partial custody return, council decision task, season close, and import validation all pass', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'gl@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $group = $init['group'];
    $season = Season::firstOrFail();
    $stage = AgeStage::firstOrFail();
    $unit = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة النور', 'code' => 'U-NOOR', 'status' => 'active']);

    $parentUser = User::create(['name' => 'أحمد الوالد', 'email' => 'dad@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    $guardian = Person::create(['user_id' => $parentUser->id, 'membership_number' => 'UMH-DAD-1', 'full_name_ar' => 'أحمد الوالد', 'first_name_ar' => 'أحمد', 'gender' => 'male']);
    $child1 = Person::create(['membership_number' => 'UMH-K1', 'full_name_ar' => 'طارق أحمد', 'first_name_ar' => 'طارق', 'gender' => 'male']);
    $child2 = Person::create(['membership_number' => 'UMH-K2', 'full_name_ar' => 'مريم أحمد', 'first_name_ar' => 'مريم', 'gender' => 'female']);

    ScoutMembership::create(['person_id' => $child1->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => 'active']);
    ScoutMembership::create(['person_id' => $child2->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => 'active']);

    app(MembershipAndTransferService::class)->linkGuardian($guardian, $child1, 'father', ['can_manage_finance' => true], $admin);
    app(MembershipAndTransferService::class)->linkGuardian($guardian, $child2, 'father', ['can_manage_finance' => true], $admin);

    $ops = app(OperationsFinanceInventoryService::class);
    $treasury = Treasury::create(['name_ar' => 'الخزينة الرئيسية', 'currency' => 'EGP', 'opening_balance' => 1000, 'current_balance' => 1000]);
    $fee = FeeDefinition::create(['season_id' => $season->id, 'fee_type' => 'annual_subscription', 'title_ar' => 'اشتراك الموسم', 'amount' => 300]);

    // Generate dues twice for same period -> zero duplicate debt
    expect($ops->generateDuesForActiveMembers($fee, '2026-S1'))->toBe(2);
    expect($ops->generateDuesForActiveMembers($fee, '2026-S1'))->toBe(0);

    $due1 = MemberDue::where('person_id', $child1->id)->firstOrFail();
    $due2 = MemberDue::where('person_id', $child2->id)->firstOrFail();

    // Parent submits distributed payment via HTTP Checkout
    $this->actingAs($parentUser)
        ->post(route('parent.checkout.submit'), [
            'allocations' => [
                $due1->id => 300,
                $due2->id => 150,
            ],
            'method' => 'bank_transfer',
        ])->assertRedirect(route('parent.checkout'));

    $submission = PaymentSubmission::firstOrFail();
    expect((float) $treasury->fresh()->current_balance)->toBe(1000.0);

    // Finance officer verifies and settles -> updates treasury & individual child dues cleanly
    $ops->verifyAndSettlePaymentSubmission($submission, $treasury, $admin);
    expect((float) $treasury->fresh()->current_balance)->toBe(1450.0);
    expect($due1->fresh()->status)->toBe('paid');
    expect($due2->fresh()->status)->toBe('partial');

    // Custody issue & partial return keeps remaining open accurately
    $wh = Warehouse::create(['name_ar' => 'المخزن الرئيسي']);
    $tent = InventoryItem::create(['warehouse_id' => $wh->id, 'code' => 'TNT-1', 'name_ar' => 'خيمة رحلات', 'item_type' => 'returnable', 'qty_available' => 10]);
    $custody = $ops->issueCustody($tent, 'person', $guardian->id, 4, $admin);
    expect($tent->fresh()->qty_available)->toBe(6);
    expect($tent->fresh()->qty_issued)->toBe(4);

    $afterPartial = $ops->returnCustody($custody, 2, 'good', $admin);
    expect($afterPartial->status)->toBe('partially_returned');
    expect($tent->fresh()->qty_available)->toBe(8);
    expect($tent->fresh()->qty_issued)->toBe(2);

    // Council decision converts into operational task
    $council = Council::create(['scout_group_id' => $group->id, 'name_ar' => 'مجلس قيادة المجموعة', 'council_type' => 'group_council']);
    $cm = CouncilMeeting::create(['council_id' => $council->id, 'season_id' => $season->id, 'title_ar' => 'جلسة 1', 'scheduled_at' => now()]);
    $decision = CouncilDecision::create(['council_meeting_id' => $cm->id, 'decision_number' => 'DEC-01', 'title_ar' => 'تجهيز مخيم الربيع', 'decision_text' => 'حجز المكان وشراء الخيام', 'responsible_person_id' => $guardian->id]);
    $task = $ops->convertDecisionToTask($decision, $admin);
    expect($task->title_ar)->toContain('تجهيز مخيم الربيع');

    // Import preview rejects duplicate/corrupt rows cleanly without inserting bad data
    $beforePeople = Person::count();
    $preview = $ops->previewAndProcessImport('people', 'dup.csv', [
        ['full_name_ar' => '', 'phone' => '0100'], // missing name
        ['full_name_ar' => 'عضو جديد صالح', 'phone' => '01012345678'],
    ], 'create_only', $admin, false);
    expect($preview->error_rows)->toBe(1);
    expect($preview->valid_rows)->toBe(1);
    expect(Person::count())->toBe($beforePeople);

    // Close season and open next cleanly without duplicating dues/attendance
    $nextSeason = $ops->closeSeasonAndOpenNext($season, 'موسم 2027-2028', Carbon::now()->addYear(), Carbon::now()->addYears(2), $admin);
    expect($season->fresh()->status->value)->toBe('closed');
    expect($nextSeason->status->value)->toBe('active');
    expect(MemberDue::where('season_id', $nextSeason->id)->count())->toBe(0);
});

test('all 5 portals, specialist workspaces, and CSV reports export render cleanly over HTTP', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'gl@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $gl = $init['group_leader'];

    // Super Admin routes
    $this->actingAs($admin)->get(route('super-admin.index'))->assertOk();
    $this->actingAs($admin)->get(route('super-admin.features'))->assertOk();
    $this->actingAs($admin)->get(route('super-admin.accounts'))->assertOk();
    $this->actingAs($admin)->get(route('super-admin.system'))->assertOk();

    // Management routes & CSV report export
    $this->actingAs($gl)->get(route('management.index'))->assertOk();
    $this->actingAs($gl)->get(route('management.approvals'))->assertOk();
    $this->actingAs($gl)->get(route('management.organization'))->assertOk();
    $this->actingAs($gl)->get(route('management.education'))->assertOk();
    $this->actingAs($gl)->get(route('management.operations'))->assertOk();
    $this->actingAs($gl)->get(route('management.reports.index'))->assertOk();
    $this->actingAs($gl)->get(route('management.reports.export', 'memberships'))->assertOk();

    // Disabling dependent features M28 & M31 then M27 blocks exporting the finance CSV report server-side (403)
    $registry = app(FeatureRegistryService::class);
    $registry->disable('M28', $admin, false);
    $registry->disable('M31', $admin, false);
    $registry->disable('M27', $admin, false);
    $this->actingAs($gl)->get(route('management.reports.export', 'finance'))->assertForbidden();

    // Leader routes & Workspaces (all 10 workspaces + live meeting runner)
    $season = Season::firstOrFail();
    $stage = AgeStage::firstOrFail();
    $unit = Unit::create(['scout_group_id' => $init['group']->id, 'age_stage_id' => $stage->id, 'name_ar' => 'فرقة الاختبار', 'code' => 'U-TST', 'status' => 'active']);
    $meeting = ScoutMeeting::create([
        'season_id' => $season->id,
        'unit_id' => $unit->id,
        'title_ar' => 'لقاء التنفيذ الحي الاختباري',
        'starts_at' => now(),
        'ends_at' => now()->addHours(2),
        'status' => 'scheduled',
    ]);
    MeetingSegment::create([
        'scout_meeting_id' => $meeting->id,
        'sort_order' => 1,
        'title_ar' => 'فقرة تدريبية',
        'planned_duration_minutes' => 30,
    ]);
    app(AttendanceAndSafetyService::class)->openAttendanceSession($meeting);

    $this->actingAs($gl)->get(route('leader.index'))->assertOk();
    $this->actingAs($gl)->get(route('leader.meetings.live', $meeting))->assertOk();
    $this->actingAs($gl)->get(route('leader.tasks'))->assertOk();
    $this->actingAs($gl)->get(route('leader.roster'))->assertOk();

    foreach (['educational', 'administrative', 'financial', 'quartermaster', 'training', 'media', 'camp_leader', 'attendance', 'council'] as $ws) {
        $this->actingAs($admin)->get(route('workspace.show', $ws))->assertOk();
    }

    $safeUser = User::create(['name' => 'ضابط الحماية', 'email' => 'safe-http@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    UserRole::create(['user_id' => $safeUser->id, 'role_key' => RoleKey::SafeguardingOfficer->value, 'scope_type' => 'group', 'is_active' => true]);
    $this->actingAs($safeUser)->get(route('workspace.show', 'safeguarding'))->assertOk();

    // Public showcase, join & certificate verification with active stages & units
    $this->get(route('public.home'))->assertOk()->assertSee($stage->name_ar);
    $this->get(route('public.join'))->assertOk()->assertSee($stage->name_ar);
    $this->get(route('public.verify-certificate'))->assertOk();

    // Member portal with digital Scout ID Card
    $memberUser = User::create(['name' => 'كشاف البوابة', 'email' => 'scout@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    $memberPerson = Person::create(['user_id' => $memberUser->id, 'membership_number' => 'UMH-M-1', 'full_name_ar' => 'سيف الكشاف', 'first_name_ar' => 'سيف', 'gender' => 'male']);
    UserRole::create(['user_id' => $memberUser->id, 'role_key' => RoleKey::Member->value, 'scope_type' => 'self', 'is_active' => true]);
    app(MembershipAndTransferService::class)->issueCard($memberPerson, $admin, 'cyber');

    $this->actingAs($memberUser)->get(route('member.index'))->assertOk()->assertSee('سيف الكشاف');

    // Portal Switcher & Login
    $this->actingAs($gl)->get(route('portal.home'))->assertOk();
    $this->post(route('logout'));
    $this->get(route('login'))
        ->assertOk()
        ->assertSee('تسجيل الدخول إلى البوابة')
        ->assertSee('lamp-login-stage')
        ->assertSee('cord-knob');
});
