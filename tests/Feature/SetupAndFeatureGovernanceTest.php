<?php

use App\Enums\FeatureStatus;
use App\Models\AgeStage;
use App\Models\AuditLog;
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
use App\Services\SystemInstallerService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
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
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => 'org_foundation',
        'apply_optional_templates' => true,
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

test('super admin features page supports bulk enable all, enable selected only with dependencies, and disable all keeping core active', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Super',
        'super_admin_email' => 'super@ummah.test',
        'super_admin_password' => 'Password123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'LeaderPass123!',
        'operating_profile' => 'org_foundation',
        'apply_optional_templates' => true,
    ]);
    $admin = $init['super_admin'];
    $leader = $init['group_leader'];
    $season = Season::firstOrFail();

    // Non-super-admin cannot access bulk feature endpoint
    $this->actingAs($leader)
        ->post(route('super-admin.features.bulk'), ['mode' => 'enable_all'])
        ->assertForbidden();

    // Super admin sees bulk controls on features page
    $this->actingAs($admin)
        ->get(route('super-admin.features'))
        ->assertOk()
        ->assertSee('data-feature-bulk-root', false)
        ->assertSee('تفعيل المختار فقط');

    // 1. enable_all enables every single feature (all 43)
    $this->actingAs($admin)
        ->post(route('super-admin.features.bulk'), [
            'mode' => 'enable_all',
            'reason' => 'تشغيل تجريبي كامل',
        ])
        ->assertRedirect();

    expect(SystemFeature::where('status', FeatureStatus::Enabled->value)->count())->toBe(43);

    // 2. enable_selected_only requires at least one selected feature
    $this->actingAs($admin)
        ->post(route('super-admin.features.bulk'), [
            'mode' => 'enable_selected_only',
            'selected_codes' => [],
        ])
        ->assertSessionHasErrors('selected_codes');

    // 3. Selecting only M08 enables M08 + auto-resolved dependencies (M04, M06, M07) + keeps CORE/ORG/OPS enabled, disabling others
    $this->actingAs($admin)
        ->post(route('super-admin.features.bulk'), [
            'mode' => 'enable_selected_only',
            'selected_codes' => ['M08'],
            'reason' => 'تشغيل الحضور بالبطاقة فقط',
        ])
        ->assertRedirect();

    $registry = app(FeatureRegistryService::class);
    expect($registry->isEnabled('CORE'))->toBeTrue();
    expect($registry->isEnabled('ORG'))->toBeTrue();
    expect($registry->isEnabled('OPS'))->toBeTrue();
    expect($registry->isEnabled('M08'))->toBeTrue();
    expect($registry->isEnabled('M04'))->toBeTrue();
    expect($registry->isEnabled('M06'))->toBeTrue();
    expect($registry->isEnabled('M07'))->toBeTrue();
    expect($registry->isEnabled('M27'))->toBeFalse();
    expect($registry->isEnabled('M37'))->toBeFalse();

    // 4. disable_all disables all optional features but leaves CORE, ORG, OPS strictly enabled
    $this->actingAs($admin)
        ->post(route('super-admin.features.bulk'), [
            'mode' => 'disable_all',
            'reason' => 'تعطيل مؤقت لجميع الميزات الاختيارية',
        ])
        ->assertRedirect();

    expect($registry->isEnabled('CORE'))->toBeTrue();
    expect($registry->isEnabled('ORG'))->toBeTrue();
    expect($registry->isEnabled('OPS'))->toBeTrue();
    expect(SystemFeature::where('is_core', false)->where('status', FeatureStatus::Enabled->value)->count())->toBe(0);
    expect(AuditLog::where('action', 'feature.bulk_updated')->count())->toBe(3);

    // 5. respect_phasing_out option honors open obligations (e.g., unpaid due keeps M28 in phasing_out instead of hard disabled)
    $person = Person::create([
        'membership_number' => 'UMH-2026-9955',
        'full_name_ar' => 'كشاف التزامات',
        'first_name_ar' => 'كشاف',
        'gender' => 'male',
    ]);
    $fee = FeeDefinition::create([
        'season_id' => $season->id,
        'fee_type' => 'annual_subscription',
        'title_ar' => 'اشتراك مؤقت',
        'amount' => 150,
    ]);
    MemberDue::create([
        'person_id' => $person->id,
        'fee_definition_id' => $fee->id,
        'season_id' => $season->id,
        'period_key' => '2026-q1',
        'amount_due' => 150,
        'status' => 'unpaid',
    ]);

    $this->actingAs($admin)
        ->post(route('super-admin.features.bulk'), [
            'mode' => 'enable_selected_only',
            'selected_codes' => ['M01'],
            'respect_phasing_out' => '1',
        ])
        ->assertRedirect();

    expect(SystemFeature::where('code', 'M28')->firstOrFail()->status)->toBe(FeatureStatus::PhasingOut);
    expect($registry->isEnabled('M01'))->toBeTrue();
    expect($registry->isEnabled('CORE'))->toBeTrue();
});

test('cpanel installer runs preflight checks, validates db credentials, writes escaped .env, and migrates full schema cleanly', function (): void {
    $installer = app(SystemInstallerService::class);
    $preflight = $installer->runPreflightChecks();

    expect($preflight['php']['passed'])->toBeTrue();
    expect($preflight['all_required_passed'])->toBeTrue();

    // Setup UI shows server preflight checks & database fields
    $this->get(route('setup.show'))
        ->assertOk()
        ->assertSee('فحص متطلبات السيرفر وصلاحيات المجلدات')
        ->assertSee('setup-db-driver')
        ->assertSee('setup-test-db-btn');

    // Invalid MySQL credentials fail cleanly over AJAX JSON
    $this->postJson(route('setup.test-db'), [
        'db_connection' => 'mysql',
        'db_host' => '127.0.0.1',
        'db_port' => '3306',
        'db_database' => '',
        'db_username' => '',
    ])->assertStatus(422)->assertJson(['ok' => false]);

    $tempDir = storage_path('framework/testing/installer_'.uniqid());
    @mkdir($tempDir, 0775, true);
    $tempEnv = $tempDir.'/.env';
    $tempSqlite = $tempDir.'/fresh_cpanel.sqlite';
    $originalDefault = config('database.default');
    $originalSqliteDb = config('database.connections.sqlite.database');

    try {
        // Test SQLite DB test endpoint cleanly
        $this->postJson(route('setup.test-db'), [
            'db_connection' => 'sqlite',
            'db_database' => $tempSqlite,
        ])->assertOk()->assertJson(['ok' => true]);

        // Test .env writing with special characters in DB_PASSWORD
        $installer->writeEnvironmentFile([
            'APP_URL' => 'https://scout.swatlap.com',
            'DB_CONNECTION' => 'mysql',
            'DB_HOST' => 'localhost',
            'DB_DATABASE' => 'swatlap_scout',
            'DB_USERNAME' => 'swatlap_admin',
            'DB_PASSWORD' => 'P@ss #with space$',
        ], $tempEnv);

        $written = (string) file_get_contents($tempEnv);
        expect($written)->toContain('APP_KEY=base64:');
        expect($written)->toContain('APP_URL=https://scout.swatlap.com');
        expect($written)->toContain('DB_PASSWORD="P@ss #with space$"');

        // Run full database migration & schema verification on isolated temp SQLite connection
        $migResult = $installer->installDatabaseAndMigrate([
            'db_connection' => 'sqlite',
            'db_database' => $tempSqlite,
        ], 'https://scout.swatlap.com', $tempEnv, true, 'installer_probe');

        expect($migResult['tables_created'])->toBeGreaterThan(50);
        expect(Schema::connection('installer_probe')->hasTable('users'))->toBeTrue();
        expect(Schema::connection('installer_probe')->hasTable('scout_groups'))->toBeTrue();
        expect(Schema::connection('installer_probe')->hasTable('whatsapp_otps'))->toBeTrue();

        DB::purge('installer_probe');

        // Initialize system on freshly migrated schema
        $init = app(SetupAndTemplatesService::class)->initializeSystem([
            'group_name_ar' => 'مجموعة المثبت الحقيقي',
            'super_admin_name' => 'أدمن التثبيت',
            'super_admin_email' => 'installer@swatlap.com',
            'super_admin_password' => 'StrongPass123!',
            'operating_profile' => 'full_suite',
            'apply_optional_templates' => true,
        ]);

        expect($init['super_admin']->is_super_admin)->toBeTrue();
        expect(app(SetupAndTemplatesService::class)->isSystemInitialized())->toBeTrue();
    } finally {
        @unlink($tempEnv);
        @unlink($tempSqlite);
        @rmdir($tempDir);
    }
});
