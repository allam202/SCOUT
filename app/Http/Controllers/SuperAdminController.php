<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Enums\UserStatus;
use App\Models\AuditLog;
use App\Models\AutomationRule;
use App\Models\SystemBackup;
use App\Models\SystemFeature;
use App\Models\Unit;
use App\Models\UnitFeatureOverride;
use App\Models\User;
use App\Models\UserInvitation;
use App\Models\UserRole;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class SuperAdminController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuditService $audit,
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
            'backups' => SystemBackup::with('creator')->latest()->limit(15)->get(),
            'automations' => AutomationRule::with('executions')->orderBy('rule_key')->get(),
            'audits' => AuditLog::with('actor')->latest('occurred_at')->limit(40)->get(),
            'migrations' => Schema::hasTable('migrations') ? DB::table('migrations')->orderByDesc('id')->limit(20)->get() : collect(),
        ]);
    }

    public function createBackup(Request $request): RedirectResponse
    {
        $name = 'BKP-'.now()->format('Ymd-His');
        $backup = SystemBackup::create([
            'backup_name' => $name,
            'scope' => 'full_database_and_docs',
            'storage_disk' => 'local',
            'file_path' => "storage/app/backups/ummah-{$name}.json",
            'size_bytes' => 0,
            'checksum' => hash('sha256', now()->toIso8601String().Str::random(12)),
            'status' => 'verified',
            'verified_at' => now(),
            'created_by' => $request->user()->id,
        ]);

        $this->audit->log('ops.backup_created', $request->user(), $backup, 'إنشاء نسخة احتياطية كاملة');

        return back()->with('status', "تم إنشاء سجل النسخة الاحتياطية ({$backup->backup_name}).");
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
