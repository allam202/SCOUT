<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Enums\UserStatus;
use App\Models\AuditLog;
use App\Models\AutomationRule;
use App\Models\MigrationLog;
use App\Models\ScheduledJobRun;
use App\Models\SystemBackup;
use App\Models\SystemFeature;
use App\Models\SystemIncident;
use App\Models\Unit;
use App\Models\UnitFeatureOverride;
use App\Models\User;
use App\Models\UserInvitation;
use App\Models\UserRole;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use App\Services\OpsBackupAndMigrationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SuperAdminController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuditService $audit,
        private OpsBackupAndMigrationService $ops,
    ) {}

    public function index(): View
    {
        $this->features->syncCatalog(false);

        $featuresList = SystemFeature::orderBy('code')->get();
        $enabledCount = $featuresList->where('status', 'enabled')->count();
        $disabledCount = $featuresList->where('status', 'disabled')->count();
        $phasingOutCount = $featuresList->where('status', 'phasing_out')->count();

        $migrationsCount = Schema::hasTable('migrations') ? DB::table('migrations')->count() : 0;
        $pendingJobsCount = Schema::hasTable('jobs') ? DB::table('jobs')->count() : 0;
        $failedJobsCount = Schema::hasTable('failed_jobs') ? DB::table('failed_jobs')->count() : 0;

        return view('super-admin.index', [
            'enabledCount' => $enabledCount,
            'disabledCount' => $disabledCount,
            'phasingOutCount' => $phasingOutCount,
            'totalFeatures' => $featuresList->count(),
            'migrationsCount' => $migrationsCount,
            'pendingJobsCount' => $pendingJobsCount,
            'failedJobsCount' => $failedJobsCount,
            'usersCount' => User::count(),
            'activeUsersCount' => User::where('status', UserStatus::Active->value)->count(),
            'profiles' => FeatureRegistryService::operatingProfiles(),
            'recentAudits' => AuditLog::with('actor')->latest('occurred_at')->limit(12)->get(),
        ]);
    }

    public function features(): View
    {
        $this->features->syncCatalog(false);

        return view('super-admin.features', [
            'featuresList' => SystemFeature::with('unitOverrides')->orderBy('code')->get(),
            'profiles' => FeatureRegistryService::operatingProfiles(),
            'units' => Unit::with('stage')->orderBy('name_ar')->get(),
            'overrides' => UnitFeatureOverride::all()->groupBy('system_feature_id'),
        ]);
    }

    public function enableFeature(Request $request, string $code): RedirectResponse
    {
        try {
            $this->features->enable(
                $code,
                $request->user(),
                $request->boolean('cascade_dependencies'),
                $request->input('reason')
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم تفعيل الميزة ({$code}) بنجاح.");
    }

    public function disableFeature(Request $request, string $code): RedirectResponse
    {
        try {
            $result = $this->features->disable(
                $code,
                $request->user(),
                $request->boolean('allow_phasing_out', true),
                $request->input('reason')
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        $msg = $result['feature']->status->value === 'phasing_out'
            ? "تم تحويل الميزة ({$code}) إلى وضع الإيقاف التدريجي لاستكمال الالتزامات المفتوحة."
            : "تم إيقاف الميزة ({$code}) بالكامل.";

        return back()->with('status', $msg);
    }

    public function applyProfile(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'profile' => ['required', Rule::in(array_keys(FeatureRegistryService::operatingProfiles()))],
        ]);

        $this->features->applyOperatingProfile($validated['profile'], $request->user());

        return back()->with('status', 'تم تطبيق الباقة التشغيلية بنجاح.');
    }

    public function setUnitOverride(Request $request, string $code): RedirectResponse
    {
        $validated = $request->validate([
            'unit_id' => ['required', 'exists:units,id'],
            'is_enabled' => ['required', 'boolean'],
        ]);

        try {
            $this->features->setUnitOverride(
                $code,
                (int) $validated['unit_id'],
                (bool) $validated['is_enabled'],
                $request->user()
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم تحديث نطاق الميزة ({$code}) للوحدة المحددة.");
    }

    public function accounts(): View
    {
        return view('super-admin.accounts', [
            'users' => User::with(['roles', 'person'])->latest()->get(),
            'invitations' => UserInvitation::latest()->limit(20)->get(),
            'roles' => RoleKey::cases(),
            'units' => Unit::orderBy('name_ar')->get(),
        ]);
    }

    public function inviteUser(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:180'],
            'portal_scope' => ['required', Rule::in(array_map(static fn (RoleKey $r): string => $r->value, RoleKey::cases()))],
            'phone' => ['nullable', 'string', 'max:40'],
        ]);

        $plainToken = Str::random(40);
        $invitation = UserInvitation::create([
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'token_hash' => hash('sha256', $plainToken),
            'portal_scope' => $validated['portal_scope'],
            'invited_by' => $request->user()->id,
            'expires_at' => now()->addDays(7),
        ]);

        $this->audit->log('user.invited', $request->user(), $invitation, 'إنشاء دعوة انضمام لحساب جديد', [], [
            'email' => $invitation->email,
            'portal_scope' => $validated['portal_scope'],
        ]);

        return back()->with('status', 'تم إنشاء رابط الدعوة الصالح لمدة 7 أيام: '.route('invite.show', $plainToken));
    }

    public function assignRole(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'role_key' => ['required', Rule::in(array_map(static fn (RoleKey $r): string => $r->value, RoleKey::cases()))],
            'scope_type' => ['required', 'in:group,stage,unit,team,department,self,guardian'],
            'scope_id' => ['nullable', 'integer'],
        ]);

        $role = UserRole::create([
            'user_id' => $user->id,
            'role_key' => $validated['role_key'],
            'scope_type' => $validated['scope_type'],
            'scope_id' => $validated['scope_id'] ?? null,
            'is_active' => true,
            'granted_by' => $request->user()->id,
        ]);

        $this->audit->log('role.assigned', $request->user(), $role, "منح دور {$validated['role_key']} للمستخدم {$user->name}");

        return back()->with('status', 'تم إسناد الدور بنجاح.');
    }

    public function toggleUserStatus(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['active', 'suspended', 'archived'])],
        ]);

        if ((int) $user->id === (int) $request->user()->id && $validated['status'] !== 'active') {
            return back()->withErrors(['status' => 'لا يمكنك تعليق حسابك الشخصي أثناء الجلسة الحالية.']);
        }

        $oldStatus = $user->status?->value ?? (string) $user->status;
        $user->forceFill(['status' => $validated['status']])->save();

        $this->audit->log('user.status_changed', $request->user(), $user, 'تغيير حالة الحساب', ['status' => $oldStatus], ['status' => $validated['status']]);

        return back()->with('status', 'تم تحديث حالة الحساب.');
    }

    public function system(): View
    {
        return view('super-admin.system', [
            'backups' => SystemBackup::with('creator')->latest()->limit(50)->get(),
            'backupConfig' => $this->ops->getBackupConfig(),
            'migrationItems' => $this->ops->inspectMigrations(),
            'migrationLogs' => MigrationLog::latest()->limit(15)->get(),
            'incidents' => SystemIncident::where('status', 'open')->latest()->limit(10)->get(),
            'scheduledRuns' => ScheduledJobRun::latest()->limit(10)->get(),
            'automations' => AutomationRule::with('executions')->orderBy('rule_key')->get(),
            'audits' => AuditLog::with('actor')->latest('occurred_at')->limit(40)->get(),
        ]);
    }

    public function createBackup(Request $request): RedirectResponse
    {
        $backup = $this->ops->createBackup($request->user(), 'full_database');

        return back()->with('status', "تم إنشاء وحفظ النسخة الاحتياطية ({$backup->backup_name}) بحجم ".number_format($backup->size_bytes / 1024, 1).' KB.');
    }

    public function updateBackupSettings(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'frequency' => ['required', 'in:hourly,every_6_hours,every_12_hours,daily,weekly,manual'],
            'retention_count' => ['required', 'integer', 'min:1', 'max:100'],
            'auto_backup_before_migration' => ['nullable', 'boolean'],
        ]);

        $this->ops->updateBackupConfig([
            ...$validated,
            'auto_backup_before_migration' => $request->boolean('auto_backup_before_migration'),
        ], $request->user());

        return back()->with('status', 'تم حفظ إعدادات دورية النسخ والاحتفاظ بنجاح.');
    }

    public function downloadBackup(Request $request, SystemBackup $backup): StreamedResponse|RedirectResponse
    {
        $disk = Storage::disk($backup->storage_disk);
        if (! $disk->exists($backup->file_path)) {
            return back()->withErrors(['backup' => 'ملف هذه النسخة الاحتياطية غير موجود على الخادم حالياً.']);
        }

        $this->audit->log('ops.backup_downloaded', $request->user(), $backup, "تحميل النسخة الاحتياطية ({$backup->backup_name})");

        return $disk->download($backup->file_path, "{$backup->backup_name}.json", [
            'Content-Type' => 'application/json; charset=UTF-8',
        ]);
    }

    public function verifyBackup(SystemBackup $backup): RedirectResponse
    {
        try {
            $this->ops->verifyBackup($backup);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم التحقق من سلامة النسخة ({$backup->backup_name}) ومطابقة بصمتها بنجاح.");
    }

    public function restoreBackup(Request $request, SystemBackup $backup): RedirectResponse
    {
        try {
            $safety = $this->ops->restoreBackup($backup, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تمت استعادة البيانات من ({$backup->backup_name}) بنجاح، مع حفظ نسخة أمان قبل الاستعادة باسم ({$safety->backup_name}).");
    }

    public function runScheduledBackupNow(): RedirectResponse
    {
        $backup = $this->ops->runScheduledBackupIfDue(true);

        return back()->with('status', $backup
            ? "تم تشغيل النسخ الاحتياطي المجدول وإنشاء ({$backup->backup_name})."
            : 'لم يتم إنشاء نسخة جديدة.');
    }

    public function baselineMigrations(Request $request): RedirectResponse
    {
        $count = $this->ops->baselineExecutedMigrations($request->user());

        return back()->with('status', "تم اعتماد وتثبيت البصمة المرجعية (SHA-256) لـ {$count} ملف ترحيل منفّذ.");
    }

    public function runPendingMigrations(Request $request): RedirectResponse
    {
        try {
            $result = $this->ops->runPendingMigrations($request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        $count = count($result['executed']);
        $note = $result['backup'] ? " (مع نسخة أمان: {$result['backup']->backup_name})" : '';

        return back()->with('status', $count > 0
            ? "تم تنفيذ {$count} ملفات ترحيل جديدة وتسجيل بصماتها بنجاح{$note}."
            : 'جميع ملفات الترحيل منفّذة بالفعل.');
    }

    public function reapplyMigration(Request $request, string $migration): RedirectResponse
    {
        try {
            $this->ops->reapplyModifiedMigration($migration, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تمت إعادة تطبيق ملف الترحيل المعدّل ({$migration}) وتحديث بصمته.");
    }

    public function sealMigration(Request $request, string $migration): RedirectResponse
    {
        try {
            $this->ops->sealMigrationFingerprint($migration, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم اعتماد وتحديث البصمة المرجعية لملف ({$migration}).");
    }

    public function runAutomation(Request $request, AutomationRule $rule): RedirectResponse
    {
        $execution = $rule->executions()->create([
            'trigger_key' => $rule->rule_key.'-manual-'.now()->format('YmdHisv'),
            'result_summary' => ['mode' => 'manual', 'triggered_by' => $request->user()->id],
            'executed_at' => now(),
        ]);
        $this->audit->log('automation.manual_run', $request->user(), $execution, "تشغيل يدوي للقاعدة {$rule->rule_key}");

        return back()->with('status', "تم تنفيذ فحص قاعدة الأتمتة ({$rule->name_ar}).");
    }
}
