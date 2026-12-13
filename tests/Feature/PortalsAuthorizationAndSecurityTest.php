<?php

use App\Enums\PortalType;
use App\Enums\RoleKey;
use App\Enums\UserStatus;
use App\Models\AgeStage;
use App\Models\Person;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use App\Services\AttendanceAndSafetyService;
use App\Services\AuthorizationScopeService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

function bootInitializedSystem(string $profile = 'full_suite'): array
{
    return app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'المدير الفائق',
        'super_admin_email' => 'super@ummah.test',
        'super_admin_password' => 'SuperPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'gl@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => $profile,
        'apply_optional_templates' => true,
    ]);
}

test('public site obeys M37 toggle, escapes XSS on join requests, and certificate verification leaks zero private data', function (): void {
    $init = bootInitializedSystem('full_suite');
    $admin = $init['super_admin'];

    $this->get('/')->assertOk()->assertSee('مجموعة أُمّة الكشفية');

    // Submit join request with XSS payload
    $this->post(route('public.join.store'), [
        'applicant_name' => '<script>alert("xss")</script> أحمد الكشفي',
        'gender' => 'male',
        'phone' => '01000001111',
    ])->assertRedirect(route('public.join'));

    $this->actingAs($init['group_leader'])
        ->get(route('management.approvals'))
        ->assertOk()
        ->assertDontSee('<script>alert("xss")</script>', false)
        ->assertSee('&lt;script&gt;', false);

    // Issue certificate and verify limited public output
    $member = Person::create([
        'membership_number' => 'UMH-2026-1001',
        'full_name_ar' => 'يوسف طارق',
        'first_name_ar' => 'يوسف',
        'gender' => 'male',
        'phone' => '01099998888',
        'address' => 'عنوان سري خاص',
    ]);
    $cert = app(EducationAndPlanningService::class)->issueCertificate($member, 'شهادة تميز كشفي', 'appreciation', $admin);

    $this->get(route('public.verify-certificate', ['code' => $cert->reference_code]))
        ->assertOk()
        ->assertSee('يوسف طارق')
        ->assertSee('شهادة تميز كشفي')
        ->assertDontSee('01099998888')
        ->assertDontSee('عنوان سري خاص');

    // Turn off M37 -> authenticated "/" redirects to portal, guest "/" redirects to login
    app(FeatureRegistryService::class)->disable('M37', $admin, false);
    $this->get('/')->assertRedirect(route('portal.home'));
    auth()->logout();
    $this->get('/')->assertRedirect(route('login'));
});

test('parent portal enforces strict child isolation across multiple children and blocks unauthorized child ID access', function (): void {
    $init = bootInitializedSystem('full_suite');
    $admin = $init['super_admin'];
    $group = $init['group'];
    $season = Season::firstOrFail();
    $stage = AgeStage::firstOrFail();

    $unit1 = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة الأشبال 1', 'code' => 'U1', 'status' => 'active']);
    $unit2 = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة الأشبال 2', 'code' => 'U2', 'status' => 'active']);

    $parentUser = User::create(['name' => 'ولي أمر', 'email' => 'parent@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    $parentPerson = Person::create(['user_id' => $parentUser->id, 'membership_number' => 'UMH-P-1', 'full_name_ar' => 'محمد ولي الأمر', 'first_name_ar' => 'محمد', 'gender' => 'male']);

    $childA = Person::create(['membership_number' => 'UMH-C-1', 'full_name_ar' => 'عمر محمد', 'first_name_ar' => 'عمر', 'gender' => 'male']);
    $childB = Person::create(['membership_number' => 'UMH-C-2', 'full_name_ar' => 'سلمى محمد', 'first_name_ar' => 'سلمى', 'gender' => 'female']);
    $unrelatedChild = Person::create(['membership_number' => 'UMH-C-99', 'full_name_ar' => 'طفل عائلة أخرى', 'first_name_ar' => 'طفل', 'gender' => 'male']);

    ScoutMembership::create(['person_id' => $childA->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit1->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => 'active']);
    ScoutMembership::create(['person_id' => $childB->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit2->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => 'active']);
    ScoutMembership::create(['person_id' => $unrelatedChild->id, 'season_id' => $season->id, 'age_stage_id' => $stage->id, 'unit_id' => $unit1->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => 'active']);

    $membershipSvc = app(MembershipAndTransferService::class);
    $membershipSvc->linkGuardian($parentPerson, $childA, 'father', ['can_manage_finance' => true], $admin);
    $membershipSvc->linkGuardian($parentPerson, $childB, 'father', ['can_manage_finance' => true], $admin);

    // Parent can view both linked children cleanly
    $this->actingAs($parentUser)
        ->get(route('parent.index'))
        ->assertOk()
        ->assertSee('عمر محمد')
        ->assertSee('سلمى محمد')
        ->assertDontSee('طفل عائلة أخرى');

    // Direct URL probing of unrelated child MUST return 403
    $this->actingAs($parentUser)
        ->get(route('parent.index', ['child' => $unrelatedChild->id]))
        ->assertForbidden();

    // Direct POST consent for unrelated child MUST return 403
    $this->actingAs($parentUser)
        ->post(route('parent.consents.respond'), [
            'child_person_id' => $unrelatedChild->id,
            'consent_type' => 'camp',
            'status' => 'approved',
        ])->assertForbidden();
});

test('unit leader cannot open meetings of another unit and suspended users are immediately blocked', function (): void {
    $init = bootInitializedSystem('full_suite');
    $group = $init['group'];
    $season = Season::firstOrFail();
    $stage = AgeStage::firstOrFail();

    $unit1 = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة النسر', 'code' => 'UN-1', 'status' => 'active']);
    $unit2 = Unit::create(['scout_group_id' => $group->id, 'age_stage_id' => $stage->id, 'name_ar' => 'وحدة الصقر', 'code' => 'UN-2', 'status' => 'active']);

    $leaderUser = User::create(['name' => 'قائد النسر', 'email' => 'u1@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    UserRole::create(['user_id' => $leaderUser->id, 'role_key' => RoleKey::UnitLeader->value, 'scope_type' => 'unit', 'scope_id' => $unit1->id, 'is_active' => true]);

    $meetingUnit2 = ScoutMeeting::create([
        'season_id' => $season->id,
        'unit_id' => $unit2->id,
        'title_ar' => 'لقاء وحدة الصقر السري',
        'starts_at' => now()->addDay(),
        'ends_at' => now()->addDay()->addHours(2),
        'status' => 'scheduled',
    ]);

    $this->actingAs($leaderUser)
        ->get(route('leader.meetings.live', $meetingUnit2))
        ->assertForbidden();

    // Suspend account -> immediate logout and redirect to login
    $leaderUser->forceFill(['status' => UserStatus::Suspended])->save();
    $this->actingAs($leaderUser)
        ->get(route('leader.index'))
        ->assertRedirect(route('login'));
});

test('safeguarding report is strictly isolated to safeguarding officer and reporter and hidden from group leader and subject', function (): void {
    $init = bootInitializedSystem('full_suite');
    $groupLeader = $init['group_leader'];

    $officerUser = User::create(['name' => 'مسؤول الحماية', 'email' => 'safe@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    $officerPerson = Person::create(['user_id' => $officerUser->id, 'membership_number' => 'UMH-SAFE-1', 'full_name_ar' => 'خالد الحماية', 'first_name_ar' => 'خالد', 'gender' => 'male']);
    UserRole::create(['user_id' => $officerUser->id, 'role_key' => RoleKey::SafeguardingOfficer->value, 'scope_type' => 'group', 'is_active' => true]);

    $subjectUser = User::create(['name' => 'قائد موضوع البلاغ', 'email' => 'subj@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);
    $subjectPerson = Person::create(['user_id' => $subjectUser->id, 'membership_number' => 'UMH-SUB-1', 'full_name_ar' => 'قائد مشتبه', 'first_name_ar' => 'قائد', 'gender' => 'male']);
    UserRole::create(['user_id' => $subjectUser->id, 'role_key' => RoleKey::SafeguardingOfficer->value, 'scope_type' => 'group', 'is_active' => true]);

    $reporter = User::create(['name' => 'مبلّغ', 'email' => 'rep@ummah.test', 'password' => Hash::make('Pass12345!'), 'status' => UserStatus::Active]);

    $report = app(AttendanceAndSafetyService::class)->submitSafeguardingReport(
        $reporter,
        'بلاغ حماية عاجل',
        'تفاصيل سرية جداً لا يجوز تسريبها',
        $subjectPerson,
        'critical'
    );

    // Group leader (non-safeguarding officer) is forbidden from safeguarding workspace
    $this->actingAs($groupLeader)->get(route('workspace.show', 'safeguarding'))->assertForbidden();

    // Subject person CANNOT view a report filed about themselves even if they hold safeguarding role
    $authz = app(AuthorizationScopeService::class);
    expect($authz->canViewSafeguardingReport($subjectUser, $report))->toBeFalse();
    expect($authz->canViewSafeguardingReport($officerUser, $report))->toBeTrue();
    expect($authz->canViewSafeguardingReport($reporter, $report))->toBeTrue();
});

test('super admin has unrestricted access to all 5 portals, all 10 workspaces, all roles, and all safeguarding and unit scopes', function (): void {
    $init = bootInitializedSystem('full_suite');
    $admin = $init['super_admin'];
    $group = $init['group'];
    $stage = AgeStage::firstOrFail();

    $unit = Unit::create([
        'scout_group_id' => $group->id,
        'age_stage_id' => $stage->id,
        'name_ar' => 'فرقة الأشبال السوبر',
        'code' => 'U-SUP',
        'status' => 'active',
    ]);

    $scout = Person::create([
        'membership_number' => 'UMH-SUP-01',
        'full_name_ar' => 'زيد السوبر',
        'first_name_ar' => 'زيد',
        'gender' => 'male',
    ]);
    ScoutMembership::create([
        'person_id' => $scout->id,
        'season_id' => Season::firstOrFail()->id,
        'age_stage_id' => $stage->id,
        'unit_id' => $unit->id,
        'effective_from' => now()->toDateString(),
        'is_current' => true,
        'status' => 'active',
    ]);

    $meeting = ScoutMeeting::create([
        'season_id' => Season::firstOrFail()->id,
        'unit_id' => $unit->id,
        'title_ar' => 'اجتماع المعاينة الشاملة',
        'starts_at' => now()->addHour(),
        'ends_at' => now()->addHours(3),
        'status' => 'scheduled',
    ]);

    $report = app(AttendanceAndSafetyService::class)->submitSafeguardingReport(
        $init['group_leader'],
        'بلاغ متابعة للمدير الفائق',
        'تفاصيل سرية يجب أن يراها المدير الفائق',
        null,
        'high'
    );

    // Super Admin has all roles & all 5 portals in switcher
    expect($admin->availablePortals())->toHaveCount(5);
    expect($admin->hasRole(RoleKey::UnitLeader))->toBeTrue();
    expect($admin->hasRole(RoleKey::SafeguardingOfficer))->toBeTrue();
    expect($admin->hasAnyRole([RoleKey::FinancialOfficer, RoleKey::Parent]))->toBeTrue();

    $authz = app(AuthorizationScopeService::class);
    foreach (PortalType::cases() as $portal) {
        expect($authz->canAccessPortal($admin, $portal))->toBeTrue();
    }
    expect($authz->authorizedUnitIds($admin)->contains($unit->id))->toBeTrue();
    expect($authz->canViewSafeguardingReport($admin, $report))->toBeTrue();

    // Portal switcher appears in UI shell and all 5 portals + child inspection open cleanly without 403
    $this->actingAs($admin)->get(route('portal.home'))->assertOk()->assertSee('بوابة القادة والوحدة')->assertSee('مساحة الحماية والسلامة');
    $this->actingAs($admin)->get(route('super-admin.index'))->assertOk()->assertSee('تبديل البوابة');
    $this->actingAs($admin)->get(route('management.index'))->assertOk();
    $this->actingAs($admin)->get(route('leader.index'))->assertOk();
    $this->actingAs($admin)->get(route('leader.meetings.live', $meeting))->assertOk();
    $this->actingAs($admin)->get(route('parent.index'))->assertOk()->assertSee('زيد السوبر');
    $this->actingAs($admin)->get(route('parent.checkout'))->assertOk();
    $this->actingAs($admin)->get(route('member.index'))->assertOk();

    // All 10 specialist workspaces open for Super Admin including Safeguarding
    foreach (['educational', 'administrative', 'financial', 'quartermaster', 'safeguarding', 'training', 'media', 'camp_leader', 'attendance', 'council'] as $ws) {
        $this->actingAs($admin)->get(route('workspace.show', $ws))->assertOk();
    }

    $this->actingAs($admin)
        ->get(route('workspace.show', 'safeguarding'))
        ->assertOk()
        ->assertSee('بلاغ متابعة للمدير الفائق');
});
