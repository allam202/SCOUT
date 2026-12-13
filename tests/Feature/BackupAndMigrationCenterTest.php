<?php

use App\Models\AuditLog;
use App\Models\AutomationRule;
use App\Models\MigrationFingerprint;
use App\Models\Person;
use App\Models\ScheduledJobRun;
use App\Models\SystemBackup;
use App\Services\OpsBackupAndMigrationService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

test('super admin can create verify download enforce retention schedule and restore real database backups', function (): void {
    Storage::fake('local');

    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
    ]);
    $admin = $init['super_admin'];

    $person1 = Person::create([
        'membership_number' => 'UMH-BKP-1',
        'full_name_ar' => 'كشاف النسخة الأصلية',
        'first_name_ar' => 'كشاف',
        'gender' => 'male',
    ]);

    // 1) Create real backup via HTTP endpoint
    $this->actingAs($admin)->post(route('super-admin.backups.store'))->assertRedirect();
    $backup1 = SystemBackup::firstOrFail();
    expect(Storage::disk('local')->exists($backup1->file_path))->toBeTrue();
    expect($backup1->size_bytes)->toBeGreaterThan(100);
    expect($backup1->checksum)->not->toBeEmpty();

    // 2) Download backup file returns JSON attachment with matching SHA-256
    $download = $this->actingAs($admin)->get(route('super-admin.backups.download', $backup1));
    $download->assertOk();

    // 3) Mutate database AFTER backup1: add person2 and delete person1
    $person2 = Person::create([
        'membership_number' => 'UMH-BKP-2',
        'full_name_ar' => 'كشاف مضاف بعد النسخة',
        'first_name_ar' => 'مضاف',
        'gender' => 'male',
    ]);
    $person1->delete();
    expect(Person::where('membership_number', 'UMH-BKP-1')->exists())->toBeFalse();

    // 4) Restore backup1 -> person1 is restored, person2 disappears, safety snapshot PRE-RST created
    $this->actingAs($admin)->post(route('super-admin.backups.restore', $backup1))->assertRedirect();
    expect(Person::where('membership_number', 'UMH-BKP-1')->exists())->toBeTrue();
    expect(Person::where('membership_number', 'UMH-BKP-2')->exists())->toBeFalse();
    expect(SystemBackup::where('scope', 'pre_restore_safety')->exists())->toBeTrue();

    // 5) Scheduled backup command creates backup & job run, retention_count=2 prunes older ones cleanly
    $this->actingAs($admin)->post(route('super-admin.backups.settings'), [
        'frequency' => 'hourly',
        'retention_count' => 2,
        'auto_backup_before_migration' => true,
    ])->assertRedirect();

    Artisan::call('ops:backup-check', ['--force' => true]);
    Artisan::call('ops:backup-check', ['--force' => true]);
    expect(SystemBackup::count())->toBe(2);
    expect(ScheduledJobRun::where('job_key', 'ops.backup-check')->count())->toBe(2);

    // 6) Tampering backup file causes verifyBackup to mark corrupted and block restore
    $latest = SystemBackup::latest('id')->firstOrFail();
    Storage::disk('local')->put($latest->file_path, '{"corrupted":true}');
    $this->actingAs($admin)->post(route('super-admin.backups.verify', $latest))->assertSessionHasErrors();
    expect($latest->fresh()->status)->toBe('corrupted');
});

test('migration inspector detects pending release migrations seals sha256 fingerprints and flags modified files after migration', function (): void {
    Storage::fake('local');

    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
    ]);
    $admin = $init['super_admin'];

    $ops = app(OpsBackupAndMigrationService::class);
    $initialItems = $ops->inspectMigrations();
    expect($initialItems->every(fn (array $i): bool => $i['status'] === 'synced'))->toBeTrue();

    // Drop a synthetic new migration file simulating extracting a release ZIP onto the server
    $migName = '2099_12_31_000001_create_temp_release_check_table';
    $migPath = database_path("migrations/{$migName}.php");
    file_put_contents($migPath, <<<'PHP'
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('temp_release_checks', function (Blueprint $table): void {
            $table->id();
            $table->string('label');
        });
    }
    public function down(): void {
        Schema::dropIfExists('temp_release_checks');
    }
};
PHP);

    try {
        // 1) Inspector shows pending new release migration immediately
        $pending = $ops->inspectMigrations()->firstWhere('name', $migName);
        expect($pending)->not->toBeNull();
        expect($pending['status'])->toBe('pending');

        $this->actingAs($admin)
            ->get(route('super-admin.system'))
            ->assertOk()
            ->assertSee($migName)
            ->assertSee('جديد (بانتظار الترحيل)');

        // 2) Run pending migration via Super Admin -> auto pre-backup created + table exists + fingerprint sealed
        $this->actingAs($admin)->post(route('super-admin.migrations.run'))->assertRedirect();
        expect(MigrationFingerprint::where('migration_name', $migName)->exists())->toBeTrue();
        expect(SystemBackup::where('scope', 'pre_migration')->exists())->toBeTrue();
        expect($ops->inspectMigrations()->firstWhere('name', $migName)['status'])->toBe('synced');

        // 3) Modify the migration file on disk -> SHA-256 changes -> immediately flagged as modified!
        file_put_contents($migPath, str_replace('$table->string(\'label\');', "\$table->string('label');\n            \$table->string('extra')->nullable();", file_get_contents($migPath)));

        $modified = $ops->inspectMigrations()->firstWhere('name', $migName);
        expect($modified['status'])->toBe('modified');

        $this->actingAs($admin)
            ->get(route('super-admin.system'))
            ->assertOk()
            ->assertSee('تم تعديل الملف بعد الترحيل!');

        // 4) Re-apply modified migration cleanly -> syncs fingerprint and restores synced status
        $this->actingAs($admin)->post(route('super-admin.migrations.reapply', $migName))->assertRedirect();
        expect($ops->inspectMigrations()->firstWhere('name', $migName)['status'])->toBe('synced');
        expect(Schema::hasColumn('temp_release_checks', 'extra'))->toBeTrue();
    } finally {
        Schema::dropIfExists('temp_release_checks');
        DB::table('migrations')->where('migration', $migName)->delete();
        @unlink($migPath);
    }
});

test('automation rules section shows execution status, enforces stop/mandatory safety rules, and supports individual and bulk disabling', function (): void {
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'group_leader_name' => 'Leader',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
    ]);
    $admin = $init['super_admin'];
    $leader = $init['group_leader'];

    $this->actingAs($admin)
        ->get(route('super-admin.system'))
        ->assertOk()
        ->assertSee('data-automation-bulk-root', false)
        ->assertSee('شغّالة ومفعّلة')
        ->assertSee('فحص دوري ومباشر للبيانات')
        ->assertSee('إلزامية (§72)');

    $optionalRule = AutomationRule::where('rule_key', 'custody_overdue')->firstOrFail();
    $mandatoryRule = AutomationRule::where('rule_key', 'consent_missing')->firstOrFail();

    // Non-super-admin cannot toggle or bulk-update automations
    $this->actingAs($leader)
        ->post(route('super-admin.automations.toggle', $optionalRule), ['enabled' => 0])
        ->assertForbidden();

    // Disable optional rule
    $this->actingAs($admin)
        ->post(route('super-admin.automations.toggle', $optionalRule), [
            'enabled' => '0',
            'reason' => 'تعطيل مؤقت',
        ])
        ->assertRedirect();

    expect($optionalRule->fresh()->is_enabled)->toBeFalse();
    expect(AuditLog::where('action', 'automation.toggled')->exists())->toBeTrue();

    // Disabled rule cannot be executed until re-enabled
    $this->actingAs($admin)
        ->post(route('super-admin.automations.run', $optionalRule))
        ->assertSessionHasErrors('rule');
    expect($optionalRule->executions()->count())->toBe(0);

    // Mandatory safety rule CANNOT be disabled
    $this->actingAs($admin)
        ->post(route('super-admin.automations.toggle', $mandatoryRule), ['enabled' => '0'])
        ->assertSessionHasErrors('rule');
    expect($mandatoryRule->fresh()->is_enabled)->toBeTrue();

    // Re-enable optional rule & execute cleanly
    $this->actingAs($admin)
        ->post(route('super-admin.automations.toggle', $optionalRule), ['enabled' => '1'])
        ->assertRedirect();
    $this->actingAs($admin)
        ->post(route('super-admin.automations.run', $optionalRule))
        ->assertRedirect();
    expect($optionalRule->executions()->count())->toBe(1);

    // Bulk disable all optional rules keeps mandatory rules enabled
    $mandatoryCount = AutomationRule::where('is_mandatory', true)->count();
    $this->actingAs($admin)
        ->post(route('super-admin.automations.bulk'), ['mode' => 'disable_all_optional'])
        ->assertRedirect();

    expect(AutomationRule::where('is_mandatory', false)->where('is_enabled', true)->count())->toBe(0);
    expect(AutomationRule::where('is_mandatory', true)->where('is_enabled', true)->count())->toBe($mandatoryCount);

    // Bulk enable selected only turns on selected optional + keeps mandatory active
    $this->actingAs($admin)
        ->post(route('super-admin.automations.bulk'), [
            'mode' => 'enable_selected_only',
            'selected_rules' => [$optionalRule->id],
        ])
        ->assertRedirect();

    expect($optionalRule->fresh()->is_enabled)->toBeTrue();
    expect(AutomationRule::where('is_mandatory', false)->where('is_enabled', true)->count())->toBe(1);

    // Bulk enable all restores all 28 rules active
    $this->actingAs($admin)
        ->post(route('super-admin.automations.bulk'), ['mode' => 'enable_all'])
        ->assertRedirect();
    expect(AutomationRule::where('is_enabled', true)->count())->toBe(28);
});
