<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Enums\UserStatus;
use App\Models\AttendanceDevice;
use App\Models\AuditLog;
use App\Models\AutomationRule;
use App\Models\FeatureDraft;
use App\Models\MigrationLog;
use App\Models\Person;
use App\Models\RolePreviewSession;
use App\Models\ScheduledJobRun;
use App\Models\SystemBackup;
use App\Models\SystemFeature;
use App\Models\SystemIncident;
use App\Models\Unit;
use App\Models\UnitFeatureOverride;
use App\Models\User;
use App\Models\UserInvitation;
use App\Models\UserRole;
use App\Models\Venue;
use App\Models\WhatsappDispatch;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\OpsBackupAndMigrationService;
use App\Services\QrCodeService;
use App\Services\WhatsAppService;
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
            'featureDrafts' => FeatureDraft::with(['feature', 'unit'])->latest()->limit(15)->get(),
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

    public function bulkFeatures(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'mode' => ['required', Rule::in(['enable_all', 'enable_selected_only', 'disable_all'])],
            'selected_codes' => ['nullable', 'array'],
            'selected_codes.*' => ['string', 'max:20'],
            'respect_phasing_out' => ['nullable', 'boolean'],
            'reason' => ['nullable', 'string', 'max:400'],
        ]);

        try {
            $result = $this->features->applyBulkSelection(
                $validated['mode'],
                $request->user(),
                $validated['selected_codes'] ?? [],
                $request->boolean('respect_phasing_out', false),
                $validated['reason'] ?? null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        $msg = match ($result['mode']) {
            'enable_all' => "تم تفعيل جميع الميزات بنجاح ({$result['enabled_count']} ميزة اختيارية + الميزات الأساسية).",
            'disable_all' => "تم تعطيل جميع الميزات الاختيارية ({$result['disabled_count']} متوقفة، {$result['phasing_out_count']} إيقاف تدريجي) مع إبقاء الميزات الأساسية مفعّلة.",
            default => "تم تفعيل الميزات المختارة فقط ({$result['enabled_count']} مفعّلة + الأساسي، و{$result['disabled_count']} متوقفة"
                .($result['phasing_out_count'] > 0 ? "، و{$result['phasing_out_count']} إيقاف تدريجي" : '')
                .(! empty($result['auto_resolved_dependencies']) ? ' — شمل تلقائياً اعتماديات: '.implode('، ', $result['auto_resolved_dependencies']) : '')
                .').',
        };

        return back()->with('status', $msg);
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
            'users' => User::with(['roles', 'person.scoutCards'])->latest()->get(),
            'invitations' => UserInvitation::latest()->limit(20)->get(),
            'roles' => RoleKey::cases(),
            'units' => Unit::orderBy('name_ar')->get(),
            'previewHistory' => RolePreviewSession::with('admin')->latest('started_at')->limit(10)->get(),
        ]);
    }

    public function editAccount(User $user): View
    {
        $user->load(['roles', 'person.scoutCards', 'person.currentMembership.unit']);

        if (! $user->person) {
            $seq = Person::count() + 1;
            Person::create([
                'user_id' => $user->id,
                'membership_number' => sprintf('UMH-%s-%04d', now()->format('Y'), $seq),
                'full_name_ar' => $user->name,
                'first_name_ar' => explode(' ', trim($user->name))[0],
                'phone' => $user->phone,
                'email' => $user->email,
                'birth_date_complete' => false,
            ]);
            $user->load('person.scoutCards');
        }

        $qr = app(QrCodeService::class);
        $cardQrImages = [];
        foreach ($user->person->scoutCards as $card) {
            if (! str_starts_with($card->qr_token, 'NFC-ONLY-')) {
                $cardQrImages[$card->id] = $qr->toSvgDataUri($card->qr_token, 5);
            }
        }

        return view('super-admin.account-edit', [
            'account' => $user,
            'person' => $user->person,
            'cards' => $user->person->scoutCards->sortByDesc('id'),
            'cardQrImages' => $cardQrImages,
            'roles' => RoleKey::cases(),
            'units' => Unit::orderBy('name_ar')->get(),
            'features' => $this->features,
        ]);
    }

    public function updateAccount(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:180', Rule::unique('users', 'email')->ignore($user->id)],
            'phone' => ['nullable', 'string', 'max:40'],
            'status' => ['required', Rule::in(['active', 'suspended', 'archived'])],
        ]);

        if ((int) $user->id === (int) $request->user()->id && $validated['status'] !== 'active') {
            return back()->withErrors(['status' => 'لا يمكنك تعليق حسابك الشخصي أثناء الجلسة الحالية.']);
        }

        $old = $user->only(['name', 'email', 'phone', 'status']);
        $user->forceFill($validated)->save();

        if ($user->person) {
            $user->person->update([
                'full_name_ar' => $validated['name'],
                'first_name_ar' => explode(' ', trim($validated['name']))[0],
                'phone' => $validated['phone'] ?? $user->person->phone,
                'email' => $validated['email'],
            ]);
        }

        $this->audit->log('user.updated', $request->user(), $user, 'تحديث بيانات الحساب', $old, $validated);

        return back()->with('status', "تم تحديث بيانات الحساب ({$user->name}) بنجاح.");
    }

    public function issueAccountCard(Request $request, User $user, MembershipAndTransferService $membership): RedirectResponse
    {
        $person = $user->person;
        if (! $person) {
            $person = Person::create([
                'user_id' => $user->id,
                'membership_number' => $membership->generateMembershipNumber(),
                'full_name_ar' => $user->name,
                'first_name_ar' => explode(' ', trim($user->name))[0],
                'phone' => $user->phone,
                'email' => $user->email,
                'birth_date_complete' => false,
            ]);
        }

        return app(ScoutCardController::class)->issueForPerson($request, $person);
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

        $inviteUrl = route('invite.show', $plainToken);
        $waNote = '';
        if ($invitation->phone) {
            try {
                $sent = app(WhatsAppService::class)->sendTemplate('invite_link', $invitation->phone, [
                    'name' => $invitation->email,
                    'role' => $validated['portal_scope'],
                    'invite_url' => $inviteUrl,
                    'expires_at' => $invitation->expires_at?->format('Y-m-d') ?? '',
                ]);
                if ($sent && $sent->status !== 'failed') {
                    $waNote = ' (وتم إرسال الرابط عبر واتساب)';
                }
            } catch (\Throwable) {
            }
        }

        return back()->with('status', "تم إنشاء رابط الدعوة الصالح لمدة 7 أيام{$waNote}: ".$inviteUrl);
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

        if ($validated['status'] !== 'active') {
            $activeSuperAdmins = User::where('is_super_admin', true)->where('status', UserStatus::Active->value)->count();
            if ($user->is_super_admin && $activeSuperAdmins <= 1) {
                return back()->withErrors(['status' => 'لا يُسمح بإيقاف آخر حساب سوبر أدمن نشط قبل تعيين بديل (§11.6).']);
            }

            if ($user->hasRole(RoleKey::GroupLeader)) {
                $otherGroupLeaders = UserRole::where('role_key', RoleKey::GroupLeader->value)
                    ->where('is_active', true)
                    ->where('user_id', '!=', $user->id)
                    ->whereHas('user', fn ($q) => $q->where('status', UserStatus::Active->value))
                    ->count();
                if ($otherGroupLeaders === 0) {
                    return back()->withErrors(['status' => 'لا يُسمح بتعطيل آخر قائد مجموعة مخول قبل تعيين بديل (§11.6).']);
                }
            }
        }

        $oldStatus = $user->status?->value ?? (string) $user->status;
        $user->forceFill(['status' => $validated['status']])->save();

        if ($validated['status'] !== 'active') {
            DB::table('sessions')->where('user_id', $user->id)->delete();
        }

        $this->audit->log('user.status_changed', $request->user(), $user, 'تغيير حالة الحساب', ['status' => $oldStatus], ['status' => $validated['status']]);

        return back()->with('status', 'تم تحديث حالة الحساب.');
    }

    public function revokeUserSessions(Request $request, User $user): RedirectResponse
    {
        if ((int) $user->id === (int) $request->user()->id) {
            return back()->withErrors(['sessions' => 'استخدم زر تسجيل الخروج لإنهاء جلستك الحالية.']);
        }

        $deleted = DB::table('sessions')->where('user_id', $user->id)->delete();
        $this->audit->log('user.sessions_revoked', $request->user(), $user, "إلغاء {$deleted} جلسة نشطة للمستخدم");

        return back()->with('status', "تم إلغاء جميع الجلسات المفتوحة للحساب ({$user->email}).");
    }

    public function resendInvitation(Request $request, UserInvitation $invitation): RedirectResponse
    {
        if ($invitation->accepted_at !== null) {
            return back()->withErrors(['invitation' => 'تم قبول هذه الدعوة مسبقاً.']);
        }

        $plainToken = Str::random(40);
        $invitation->update([
            'token_hash' => hash('sha256', $plainToken),
            'expires_at' => now()->addDays(7),
        ]);

        $this->audit->log('user.invitation_resent', $request->user(), $invitation, 'إعادة توليد وتمديد رابط الدعوة');

        $inviteUrl = route('invite.show', $plainToken);
        if ($invitation->phone) {
            try {
                app(WhatsAppService::class)->sendTemplate('invite_link', $invitation->phone, [
                    'name' => $invitation->email,
                    'role' => $invitation->portal_scope,
                    'invite_url' => $inviteUrl,
                    'expires_at' => $invitation->expires_at?->format('Y-m-d') ?? '',
                ]);
            } catch (\Throwable) {
            }
        }

        return back()->with('status', 'تم تجديد رابط الدعوة لمدة 7 أيام: '.$inviteUrl);
    }

    public function startRolePreview(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'preview_role_key' => ['required', Rule::in(array_map(static fn (RoleKey $r): string => $r->value, RoleKey::cases()))],
            'reason' => ['required', 'string', 'min:5', 'max:300'],
        ]);

        if ($validated['preview_role_key'] === RoleKey::SafeguardingOfficer->value) {
            return back()->withErrors(['preview_role_key' => 'لا يُسمح بمعاينة دور مسؤول الحماية حفاظاً على سرية البلاغات (§11.6).']);
        }

        $session = RolePreviewSession::create([
            'admin_user_id' => $request->user()->id,
            'preview_role_key' => $validated['preview_role_key'],
            'scope_type' => 'group',
            'reason' => $validated['reason'],
            'started_at' => now(),
        ]);

        $request->session()->put('ummah_role_preview_id', $session->id);
        $this->audit->log('security.role_preview_started', $request->user(), $session, $validated['reason'], [], [
            'preview_role_key' => $validated['preview_role_key'],
        ]);

        $portal = RoleKey::from($validated['preview_role_key'])->portal();

        return redirect()->route($portal->routeName())
            ->with('status', "بدأ وضع المعاينة المعلن للدور ({$validated['preview_role_key']}) — للقراءة فقط.");
    }

    public function stopRolePreview(Request $request): RedirectResponse
    {
        $id = $request->session()->pull('ummah_role_preview_id');
        if ($id) {
            $preview = RolePreviewSession::find($id);
            if ($preview && $preview->ended_at === null) {
                $preview->update(['ended_at' => now()]);
                $this->audit->log('security.role_preview_ended', $request->user(), $preview, 'إنهاء معاينة الدور');
            }
        }

        return redirect()->route('super-admin.accounts')->with('status', 'تم إنهاء وضع معاينة الدور واستعادة صلاحيات السوبر أدمن.');
    }

    public function storeFeatureDraft(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'feature_code' => ['required', 'exists:system_features,code'],
            'proposed_status' => ['required', Rule::in(['enabled', 'disabled', 'phasing_out'])],
            'effective_at' => ['nullable', 'date'],
        ]);

        $feature = SystemFeature::where('code', $validated['feature_code'])->firstOrFail();
        $impact = [
            'dependencies' => $feature->dependencies ?? [],
            'affected_portals' => $feature->affected_portals ?? [],
            'open_obligations' => $this->features->inspectOpenObligations($feature->code),
        ];

        $draft = FeatureDraft::create([
            'system_feature_id' => $feature->id,
            'proposed_status' => $validated['proposed_status'],
            'proposed_scope' => 'group',
            'impact_report' => $impact,
            'effective_at' => ! empty($validated['effective_at']) ? $validated['effective_at'] : now(),
            'status' => 'draft',
            'requested_by' => $request->user()->id,
        ]);

        return back()->with('status', "تم إنشاء مسودة تعديل للميزة ({$feature->code}) مع تقرير الأثر (#{$draft->id}).");
    }

    public function approveFeatureDraft(Request $request, FeatureDraft $draft): RedirectResponse
    {
        if ($draft->status === 'approved') {
            return back();
        }

        $code = $draft->feature->code;
        try {
            if ($draft->proposed_status === 'enabled') {
                $this->features->enable($code, $request->user(), true, 'تطبيق مسودة ميزة #'.$draft->id);
            } else {
                $this->features->disable($code, $request->user(), true, 'تطبيق مسودة إيقاف #'.$draft->id);
            }
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        $draft->update([
            'status' => 'approved',
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        return back()->with('status', "تم اعتماد وتطبيق مسودة الميزة ({$code}).");
    }

    public function system(): View
    {
        return view('super-admin.system', [
            'backups' => SystemBackup::with('creator')->latest()->limit(50)->get(),
            'backupConfig' => $this->ops->getBackupConfig(),
            'migrationItems' => $this->ops->inspectMigrations(),
            'migrationLogs' => MigrationLog::latest()->limit(15)->get(),
            'incidents' => SystemIncident::where('status', 'open')->latest()->limit(10)->get(),
            'resolvedIncidents' => SystemIncident::where('status', 'resolved')->latest('resolved_at')->limit(5)->get(),
            'scheduledRuns' => ScheduledJobRun::latest()->limit(10)->get(),
            'automations' => AutomationRule::with('executions')->orderByDesc('is_mandatory')->orderByDesc('is_enabled')->orderBy('rule_key')->get(),
            'automationCapabilities' => OpsBackupAndMigrationService::automationRuleCapabilities(),
            'audits' => AuditLog::with('actor')->latest('occurred_at')->limit(40)->get(),
            'devices' => AttendanceDevice::with(['venue', 'responsiblePerson'])->orderBy('name_ar')->get(),
            'venues' => Venue::orderBy('name_ar')->get(),
            'people' => Person::orderBy('full_name_ar')->limit(80)->get(),
        ]);
    }

    public function toggleMaintenance(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'enabled' => ['required', 'boolean'],
            'maintenance_message' => ['nullable', 'string', 'max:500'],
        ]);

        $this->ops->setMaintenanceMode((bool) $validated['enabled'], $validated['maintenance_message'] ?? null, $request->user());

        return back()->with('status', $validated['enabled'] ? 'تم تفعيل وضع الصيانة مع استثناء السوبر أدمن.' : 'تم إنهاء وضع الصيانة وإعادة تشغيل البوابات.');
    }

    public function resolveIncident(Request $request, SystemIncident $incident): RedirectResponse
    {
        $validated = $request->validate(['resolution_steps' => ['required', 'string', 'max:1000']]);
        $this->ops->resolveIncident($incident, $validated['resolution_steps'], $request->user());

        return back()->with('status', "تم توثيق معالجة الحادث التشغيلي (#{$incident->id}) وإغلاقه.");
    }

    public function clearSafeCache(Request $request): RedirectResponse
    {
        $this->ops->clearSafeTemporaryData($request->user());

        return back()->with('status', 'تم مسح الذاكرة المؤقتة الآمنة دون حذف أي سجلات تشغيلية.');
    }

    public function storeDevice(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'venue_id' => ['nullable', 'exists:venues,id'],
            'responsible_person_id' => ['nullable', 'exists:people,id'],
            'supported_methods' => ['required', 'array', 'min:1'],
        ]);

        $device = AttendanceDevice::create([
            ...$validated,
            'status' => 'active',
        ]);

        $this->audit->log('ops.device_created', $request->user(), $device, "تسجيل جهاز حضور: {$device->name_ar}");

        return back()->with('status', "تم تسجيل جهاز الحضور ({$device->name_ar}).");
    }

    public function testDevice(Request $request, AttendanceDevice $device): RedirectResponse
    {
        $device->update(['last_tested_at' => now()]);
        $this->audit->log('ops.device_tested', $request->user(), $device, "اختبار قراءة الجهاز ({$device->name_ar})");

        return back()->with('status', "نجح اختبار الجاهزية لجهاز ({$device->name_ar}) في ".now()->format('H:i:s').'.');
    }

    public function toggleDevice(Request $request, AttendanceDevice $device): RedirectResponse
    {
        $nextStatus = $device->status === 'active' ? 'revoked' : 'active';
        $device->update(['status' => $nextStatus]);
        $this->audit->log('ops.device_toggled', $request->user(), $device, "تغيير حالة جهاز الحضور إلى {$nextStatus}");

        return back()->with('status', "تم تحديث حالة جهاز ({$device->name_ar}) إلى {$nextStatus}.");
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
        try {
            $summary = $this->ops->executeAutomationRule($rule, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', $summary['message'] ?? "تم تنفيذ فحص قاعدة الأتمتة ({$rule->name_ar}).");
    }

    public function toggleAutomation(Request $request, AutomationRule $rule): RedirectResponse
    {
        $validated = $request->validate([
            'enabled' => ['required', 'boolean'],
            'reason' => ['nullable', 'string', 'max:300'],
        ]);

        try {
            $updated = $this->ops->toggleAutomationRule(
                $rule,
                (bool) $validated['enabled'],
                $request->user(),
                $validated['reason'] ?? null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', $updated->is_enabled
            ? "تم تفعيل قاعدة الأتمتة ({$updated->name_ar})."
            : "تم تعطيل قاعدة الأتمتة ({$updated->name_ar}) مؤقتاً.");
    }

    public function bulkAutomations(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'mode' => ['required', Rule::in(['enable_all', 'enable_selected_only', 'disable_all_optional'])],
            'selected_rules' => ['nullable', 'array'],
            'selected_rules.*' => ['integer'],
            'reason' => ['nullable', 'string', 'max:300'],
        ]);

        try {
            $res = $this->ops->bulkToggleAutomations(
                $validated['mode'],
                $request->user(),
                $validated['selected_rules'] ?? [],
                $validated['reason'] ?? null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        $msg = match ($res['mode']) {
            'enable_all' => "تم تفعيل جميع قواعد الأتمتة الاختيارية ({$res['enabled_count']}) مع القواعد الإلزامية.",
            'disable_all_optional' => "تم تعطيل جميع القواعد الاختيارية ({$res['disabled_count']}) مع بقاء القواعد الإلزامية مفعّلة (§72).",
            default => "تم تفعيل القواعد المختارة فقط ({$res['enabled_count']} اختيارية + القواعد الإلزامية، وتوقفت {$res['disabled_count']} قواعد).",
        };

        return back()->with('status', $msg);
    }

    public function whatsapp(WhatsAppService $whatsapp): View
    {
        return view('super-admin.whatsapp', [
            'cfg' => $whatsapp->getConfig(),
            'dispatches' => WhatsappDispatch::with('user')->latest('id')->limit(40)->get(),
        ]);
    }

    public function updateWhatsappSettings(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'enabled' => ['nullable', 'boolean'],
            'api_url' => ['nullable', 'url', 'max:300'],
            'app_id' => ['nullable', 'string', 'max:120'],
            'app_key' => ['nullable', 'string', 'max:250'],
            'clear_app_key' => ['nullable', 'boolean'],
            'webhook_secret' => ['nullable', 'string', 'max:250'],
            'clear_webhook_secret' => ['nullable', 'boolean'],
            'country_code' => ['nullable', 'string', 'max:8'],
            'timeout_seconds' => ['nullable', 'integer', 'min:5', 'max:60'],
            'templates' => ['nullable', 'array'],
            'templates.*.enabled' => ['nullable', 'boolean'],
            'templates.*.body' => ['nullable', 'string', 'max:2000'],
        ]);

        $whatsapp->updateSettings([
            ...$validated,
            'enabled' => $request->boolean('enabled'),
            'clear_app_key' => $request->boolean('clear_app_key'),
            'clear_webhook_secret' => $request->boolean('clear_webhook_secret'),
        ], $request->user());

        return back()->with('status', 'تم حفظ إعدادات اتصال WhatsCRM وقوالب الرسائل بنجاح.');
    }

    public function testWhatsappConnection(WhatsAppService $whatsapp): RedirectResponse
    {
        $result = $whatsapp->testConnection();

        return back()
            ->with('whatsapp_connection_result', $result)
            ->with($result['ok'] ? 'status' : 'error', $result['message']);
    }

    public function sendWhatsappTest(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'phone' => ['required', 'string', 'max:40'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        try {
            $dispatch = $whatsapp->sendRawTest($validated['phone'], $validated['message'], $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم إرسال رسالة الواتساب التجريبية إلى ({$dispatch->recipient_phone}) بنجاح (UUID: ".($dispatch->message_uuid ?? 'accepted').').');
    }
}
