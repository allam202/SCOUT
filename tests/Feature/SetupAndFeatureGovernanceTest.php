<?php

use App\Enums\FeatureStatus;
use App\Models\AgeStage;
use App\Models\FeeDefinition;
use App\Models\MemberDue;
use App\Models\Person;
use App\Models\ScoutGroup;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\SystemFeature;
use App\Models\Unit;
use App\Services\FeatureRegistryService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;

uses(RefreshDatabase::class);

test('uninitialized system redirects public and login routes to setup wizard', function (): void {
    $this->get('/')->assertRedirect(route('setup.show'));
    $this->get('/login')->assertRedirect(route('setup.show'));
    $this->get('/setup')->assertOk()->assertSee('معالج تهيئة منظومة أُمّة الكشفية');
});

test('setup wizard initializes system cleanly with zero fake members and applies operating profile', function (): void {
    $response = $this->post(route('setup.store'), [
        'group_name_ar' => 'مجموعة أُمّة الكشفية',
        'group_name_alt' => 'UMMAH Scout Group',
        'contact_email' => 'info@ummah.test',
        'timezone' => 'Africa/Cairo',
        'super_admin_name' => 'المدير الفائق',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'super_admin_password_confirmation' => 'StrongPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => 'weekly_ops',
        'apply_optional_templates' => true,
    ]);

    $response->assertRedirect(route('super-admin.index'));
    expect(ScoutGroup::where('setup_completed', true)->exists())->toBeTrue();
    expect(SystemFeature::count())->toBe(43);
    expect(app(FeatureRegistryService::class)->isEnabled('M06'))->toBeTrue();
    expect(app(FeatureRegistryService::class)->isEnabled('M27'))->toBeFalse();
    expect(ScoutMembership::count())->toBe(0);
});

test('core features cannot be disabled and dependent features enforce dependency chain', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Super',
        'super_admin_email' => 'super@ummah.test',
        'super_admin_password' => 'Password123!',
        'operating_profile' => 'org_foundation',
    ]);
    $admin = $init['super_admin'];
    $registry = app(FeatureRegistryService::class);

    expect(fn () => $registry->disable('CORE', $admin))->toThrow(ValidationException::class);

    // M08 depends on M04 and M07 — enabling without cascade fails
    expect(fn () => $registry->enable('M08', $admin, false))->toThrow(ValidationException::class);

    // Enabling with cascade activates M04, M06, M07, M08 cleanly
    $registry->enable('M08', $admin, true);
    expect($registry->isEnabled('M04'))->toBeTrue();
    expect($registry->isEnabled('M07'))->toBeTrue();
    expect($registry->isEnabled('M08'))->toBeTrue();
});

test('unit level feature override disables splittable feature only for target unit and blocks direct endpoint access', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Super',
        'super_admin_email' => 'super@ummah.test',
        'super_admin_password' => 'Password123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $group = $init['group'];
    $stage = AgeStage::firstOrFail();

    $unitA = Unit::create([
        'scout_group_id' => $group->id,
        'age_stage_id' => $stage->id,
        'name_ar' => 'فرقة الفتيان أ',
        'code' => 'UNT-A',
        'status' => 'active',
    ]);
    $unitB = Unit::create([
        'scout_group_id' => $group->id,
        'age_stage_id' => $stage->id,
        'name_ar' => 'فرقة الفتيان ب',
        'code' => 'UNT-B',
        'status' => 'active',
    ]);

    $registry = app(FeatureRegistryService::class);
    $registry->setUnitOverride('M08', $unitA->id, false, $admin);

    expect($registry->isEnabled('M08', $unitA->id))->toBeFalse();
    expect($registry->isEnabled('M08', $unitB->id))->toBeTrue();

    // Disable M01 globally and confirm direct public route returns 403 even for super admin
    $registry->disable('M01', $admin, false);
    expect(SystemFeature::where('code', 'M01')->value('status'))->toBe(FeatureStatus::Disabled);

    $this->actingAs($admin)->get(route('public.join'))->assertForbidden();
});

test('disabling a feature with open obligations enters phasing_out and re-enabling preserves state without duplication', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Super',
        'super_admin_email' => 'super@ummah.test',
        'super_admin_password' => 'Password123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $season = Season::firstOrFail();

    $person = Person::create([
        'membership_number' => 'UMH-2026-9901',
        'full_name_ar' => 'كشاف تجريبي',
        'first_name_ar' => 'كشاف',
        'gender' => 'male',
    ]);
    $fee = FeeDefinition::create([
        'season_id' => $season->id,
        'fee_type' => 'annual_subscription',
        'title_ar' => 'اشتراك سنوي',
        'amount' => 250,
    ]);
    MemberDue::create([
        'person_id' => $person->id,
        'fee_definition_id' => $fee->id,
        'season_id' => $season->id,
        'period_key' => '2026-annual',
        'amount_due' => 250,
        'status' => 'unpaid',
    ]);

    $registry = app(FeatureRegistryService::class);
    $res = $registry->disable('M28', $admin, true);

    expect($res['feature']->status)->toBe(FeatureStatus::PhasingOut);
    expect($registry->isEnabled('M28'))->toBeFalse();
    expect($registry->allowsSettlement('M28'))->toBeTrue();

    // Re-enabling works cleanly without duplicating the feature row
    $registry->enable('M28', $admin, true);
    expect($registry->isEnabled('M28'))->toBeTrue();
    expect(SystemFeature::where('code', 'M28')->count())->toBe(1);
});
