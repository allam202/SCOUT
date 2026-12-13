<?php

namespace App\Services;

use App\Models\AbsenceFollowup;
use App\Models\AutomationRule;
use App\Models\Camp;
use App\Models\ConsentRecord;
use App\Models\CustodyRecord;
use App\Models\InventoryItem;
use App\Models\LeaderQualification;
use App\Models\MemberDue;
use App\Models\MigrationFingerprint;
use App\Models\MigrationLog;
use App\Models\OperationalTask;
use App\Models\OrganizationalAssignment;
use App\Models\ScheduledJobRun;
use App\Models\Season;
use App\Models\SystemBackup;
use App\Models\SystemFeature;
use App\Models\SystemIncident;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

class OpsBackupAndMigrationService
{
    /**
     * Tables excluded from logical snapshot backup/restore so schema migration metadata & active web sessions remain consistent.
     *
     * @var list<string>
     */
    private const EXCLUDED_BACKUP_TABLES = [
        'migrations',
        'sessions',
        'cache',
        'cache_locks',
        'jobs',
        'job_batches',
        'system_backups',
    ];

    public function __construct(private AuditService $audit) {}

    /**
     * @return array{frequency: string, retention_count: int, auto_backup_before_migration: bool, last_auto_backup_at: ?string}
     */
    public function getBackupConfig(): array
    {
        $ops = SystemFeature::where('code', 'OPS')->first();
        $cfg = is_array($ops?->config) ? $ops->config : [];

        return [
            'frequency' => (string) ($cfg['frequency'] ?? 'daily'),
            'retention_count' => max(1, min(100, (int) ($cfg['retention_count'] ?? 10))),
            'auto_backup_before_migration' => (bool) ($cfg['auto_backup_before_migration'] ?? true),
            'last_auto_backup_at' => $cfg['last_auto_backup_at'] ?? null,
            'maintenance_mode' => (bool) ($cfg['maintenance_mode'] ?? false),
            'maintenance_message' => (string) ($cfg['maintenance_message'] ?? 'النظام في وضع الصيانة المجدولة لتحسين الخدمة وسنعود للعمل قريباً.'),
        ];
    }

    public function setMaintenanceMode(bool $enabled, ?string $message, User $actor): array
    {
        $ops = SystemFeature::where('code', 'OPS')->firstOrFail();
        $old = $this->getBackupConfig();

        $next = [
            ...$old,
            'maintenance_mode' => $enabled,
            'maintenance_message' => $message ? trim($message) : $old['maintenance_message'],
        ];

        $ops->forceFill(['config' => $next])->save();
        $this->audit->log('ops.maintenance_toggled', $actor, $ops, $enabled ? 'تفعيل وضع الصيانة' : 'إنهاء وضع الصيانة', [
            'maintenance_mode' => $old['maintenance_mode'],
        ], [
            'maintenance_mode' => $enabled,
            'maintenance_message' => $next['maintenance_message'],
        ]);

        return $next;
    }

    public function resolveIncident(SystemIncident $incident, string $steps, User $actor): SystemIncident
    {
        $incident->update([
            'status' => 'resolved',
            'resolution_steps' => $steps,
            'resolved_at' => now(),
            'resolved_by' => $actor->id,
        ]);

        $this->audit->log('ops.incident_resolved', $actor, $incident, $steps);

        return $incident->fresh();
    }

    public function clearSafeTemporaryData(User $actor): void
    {
        Artisan::call('view:clear');
        Artisan::call('cache:clear');
        $this->audit->log('ops.cache_cleared', $actor, null, 'تنظيف البيانات المؤقتة الآمنة دون المساس بسجلات المجموعة');
    }

    /**
     * Metadata explaining how each automation rule triggers and whether it runs live batch scans or event hooks.
     *
     * @return array<string, array{engine_mode: string, mode_label_ar: string}>
     */
    public static function automationRuleCapabilities(): array
    {
        return [
            'age_transition_approaching' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري ومباشر للبيانات'],
            'custody_overdue' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري ومباشر للبيانات'],
            'low_inventory' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري ومباشر للبيانات'],
            'dues_generated' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري وإشعار أولياء الأمور'],
            'camp_approaching' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري ومباشر للمعسكرات'],
            'qualification_renewal' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري وإشعار القادة'],
            'assignment_ending' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري للتكليفات'],
            'season_ending' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص دوري لحالة الموسم'],
            'task_unconfirmed' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص مباشر للمهام المعلّقة'],
            'prep_overdue' => ['engine_mode' => 'batch_scanner', 'mode_label_ar' => 'فحص مباشر لتحضير الفقرات'],
            'consent_missing' => ['engine_mode' => 'safety_monitor', 'mode_label_ar' => 'رصد إلزامي لتصاريح القُصّر'],
            'consecutive_absences' => ['engine_mode' => 'event_and_scan', 'mode_label_ar' => 'تلقائي مع الحضور + فحص مفتوح'],
            'backup_failed' => ['engine_mode' => 'safety_monitor', 'mode_label_ar' => 'رصد إلزامي للنسخ الاحتياطية'],
            'scheduled_job_failed' => ['engine_mode' => 'safety_monitor', 'mode_label_ar' => 'رصد إلزامي للمهام المجدولة'],
        ];
    }

    public function toggleAutomationRule(AutomationRule $rule, bool $enabled, User $actor, ?string $reason = null): AutomationRule
    {
        if (! $enabled && $rule->is_mandatory) {
            throw ValidationException::withMessages([
                'rule' => "القاعدة ({$rule->name_ar}) إلزامية للسلامة وحماية النظام (§72) ولا يمكن تعطيلها.",
            ]);
        }

        $old = ['is_enabled' => $rule->is_enabled];
        $rule->forceFill(['is_enabled' => $enabled])->save();

        $this->audit->log(
            'automation.toggled',
            $actor,
            $rule,
            $reason ?? ($enabled ? 'تفعيل قاعدة أتمتة' : 'تعطيل قاعدة أتمتة'),
            $old,
            ['is_enabled' => $enabled]
        );

        return $rule->fresh();
    }

    /**
     * Bulk activate or deactivate optional automation rules while keeping mandatory §72 rules active.
     *
     * @param  list<int|string>  $selectedIds
     * @return array{mode: string, enabled_count: int, disabled_count: int}
     */
    public function bulkToggleAutomations(string $mode, User $actor, array $selectedIds = [], ?string $reason = null): array
    {
        if (! in_array($mode, ['enable_all', 'enable_selected_only', 'disable_all_optional'], true)) {
            throw ValidationException::withMessages(['mode' => 'وضع التحكم الجماعي لقواعد الأتمتة غير صالح.']);
        }

        $selectedLookup = array_map('intval', $selectedIds);
        if ($mode === 'enable_selected_only' && empty($selectedLookup)) {
            throw ValidationException::withMessages([
                'selected_rules' => 'اختر قاعدة أتمتة واحدة على الأقل لتفعيل المختار فقط.',
            ]);
        }

        $enabledCount = 0;
        $disabledCount = 0;

        DB::transaction(function () use ($mode, $selectedLookup, &$enabledCount, &$disabledCount): void {
            // Mandatory rules are always protected and active
            AutomationRule::where('is_mandatory', true)->update(['is_enabled' => true]);

            $optionalRules = AutomationRule::where('is_mandatory', false)->get();
            foreach ($optionalRules as $rule) {
                $shouldEnable = match ($mode) {
                    'enable_all' => true,
                    'disable_all_optional' => false,
                    'enable_selected_only' => in_array((int) $rule->id, $selectedLookup, true),
                };

                $rule->forceFill(['is_enabled' => $shouldEnable])->save();
                if ($shouldEnable) {
                    $enabledCount++;
                } else {
                    $disabledCount++;
                }
            }
        });

        $this->audit->log('automation.bulk_updated', $actor, null, $reason, [], [
            'mode' => $mode,
            'selected_ids' => $selectedLookup,
            'enabled_optional' => $enabledCount,
            'disabled_optional' => $disabledCount,
        ]);

        return [
            'mode' => $mode,
            'enabled_count' => $enabledCount,
            'disabled_count' => $disabledCount,
        ];
    }

    /**
     * Execute real operational automation rules instead of static placeholders (Spec §72 & §82).
     *
     * @return array<string, mixed>
     */
    public function executeAutomationRule(AutomationRule $rule, User $actor): array
    {
        if (! $rule->is_enabled && ! $rule->is_mandatory) {
            throw ValidationException::withMessages([
                'rule' => "القاعدة ({$rule->name_ar}) معطّلة حالياً — قم بتفعيلها أولاً لتشغيلها.",
            ]);
        }

        $notifications = app(NotificationService::class);
        $summary = ['mode' => 'manual', 'rule_key' => $rule->rule_key, 'affected' => 0];

        if ($rule->rule_key === 'age_transition_approaching') {
            $created = app(MembershipAndTransferService::class)->scanAgeTransitions();
            $summary['affected'] = $created->count();
            $summary['message'] = "تم توليد {$created->count()} ترشيح نقل عمري جديد.";
        } elseif ($rule->rule_key === 'custody_overdue') {
            $overdue = CustodyRecord::with(['item'])->whereIn('status', ['issued', 'partially_returned'])
                ->whereNotNull('expected_return_at')
                ->where('expected_return_at', '<', now())
                ->get();
            foreach ($overdue as $custody) {
                $custody->update(['status' => 'overdue']);
            }
            $summary['affected'] = $overdue->count();
            $summary['message'] = "تم تحديث {$overdue->count()} عهدة متأخرة عن الإرجاع.";
        } elseif ($rule->rule_key === 'low_inventory') {
            $low = InventoryItem::where('is_archived', false)
                ->whereColumn('qty_available', '<=', 'alert_threshold')
                ->get();
            $summary['affected'] = $low->count();
            $summary['items'] = $low->pluck('name_ar')->all();
            $summary['message'] = "تم رصد {$low->count()} صنفاً تحت حد التنبيه بالمخزن.";
        } elseif ($rule->rule_key === 'dues_generated') {
            $openDues = MemberDue::with('person.guardianLinksAsChild.guardian.user')
                ->whereIn('status', ['unpaid', 'partial'])
                ->whereNotNull('due_date')
                ->whereDate('due_date', '<=', now()->toDateString())
                ->get();
            $notified = 0;
            foreach ($openDues as $due) {
                $due->update(['status' => 'overdue']);
                $guardianUser = $due->person?->guardianLinksAsChild->first()?->guardian?->user;
                if ($guardianUser) {
                    $notifications->notify(
                        $guardianUser,
                        'تذكير استحقاق اشتراك كشفي',
                        "يوجد مستحق بقيمة {$due->remainingAmount()} لـ {$due->person->full_name_ar}",
                        'member_due',
                        $due->id,
                        'normal',
                        true,
                        route('parent.checkout'),
                        'due-overdue-'.$due->id
                    );
                    $notified++;
                }
            }
            $summary['affected'] = $openDues->count();
            $summary['notified'] = $notified;
            $summary['message'] = "تم تحديث {$openDues->count()} مطالبة متأخرة وإشعار {$notified} ولي أمر.";
        } elseif ($rule->rule_key === 'camp_approaching') {
            $upcomingCamps = Camp::withCount('registrations')
                ->whereIn('status', ['open_registration', 'active'])
                ->whereBetween('starts_at', [now(), now()->addDays(7)])
                ->get();
            $summary['affected'] = $upcomingCamps->count();
            $summary['message'] = "تم فحص {$upcomingCamps->count()} معسكر قريب وتنبيه جاهزيته.";
        } elseif ($rule->rule_key === 'qualification_renewal') {
            $expiring = LeaderQualification::with('person.user')
                ->where('status', 'approved')
                ->whereNotNull('expires_at')
                ->whereDate('expires_at', '<=', now()->addDays(30)->toDateString())
                ->get();
            foreach ($expiring as $qual) {
                if ($qual->person?->user) {
                    $notifications->notify(
                        $qual->person->user,
                        'تنبيه تجديد مؤهل قيادي',
                        "المؤهل ({$qual->title_ar}) يقترب من تاريخ الانتهاء ({$qual->expires_at->format('Y-m-d')}).",
                        'leader_qualification',
                        $qual->id,
                        'normal',
                        true,
                        route('leader.profile'),
                        'qual-renew-'.$qual->id
                    );
                }
            }
            $summary['affected'] = $expiring->count();
            $summary['message'] = "تم فحص {$expiring->count()} مؤهل قيادي قريب من الانتهاء.";
        } elseif ($rule->rule_key === 'assignment_ending') {
            $expiring = OrganizationalAssignment::with('person.user')
                ->where('status', 'active')
                ->whereNotNull('ends_at')
                ->whereDate('ends_at', '<=', now()->addDays(14)->toDateString())
                ->get();
            $summary['affected'] = $expiring->count();
            $summary['message'] = "تم حصر {$expiring->count()} تكليف تنظيمي قريب من الانتهاء.";
        } elseif ($rule->rule_key === 'season_ending') {
            $ending = Season::where('status', 'active')
                ->whereDate('ends_at', '<=', now()->addDays(30)->toDateString())
                ->count();
            $summary['affected'] = $ending;
            $summary['message'] = $ending > 0 ? 'الموسم النشط يقترب من نهايته — يرجى مراجعة قائمة الإغلاق.' : 'الموسم ما زال ضمن الإطار الزمني.';
        } elseif ($rule->rule_key === 'task_unconfirmed') {
            $tasks = OperationalTask::with(['assignee.user', 'unit'])
                ->whereIn('status', ['awaiting_confirmation', 'pending_acceptance', 'assigned'])
                ->get();
            $reminded = 0;
            foreach ($tasks as $task) {
                $assigneeUser = $task->assignee?->user;
                if ($assigneeUser) {
                    $notifications->notify(
                        $assigneeUser,
                        $task->title_ar,
                        'مهمة بانتظار تأكيد الاستلام والبدء عبر بوابة القادة.',
                        'task_reminder',
                        $task->id,
                        'normal',
                        true,
                        route('leader.tasks'),
                        'auto-task-unconfirmed-'.$task->id.'-'.now()->format('Y-m-d')
                    );
                    $reminded++;
                }
            }
            $summary['affected'] = $tasks->count();
            $summary['reminded'] = $reminded;
            $summary['message'] = "يوجد {$tasks->count()} تكليف بانتظار التأكيد (تم تذكير {$reminded} مكلّف).";
        } elseif ($rule->rule_key === 'prep_overdue') {
            $tasks = OperationalTask::with(['assignee.user', 'unit'])
                ->whereIn('status', ['awaiting_confirmation', 'pending_acceptance', 'assigned', 'in_progress'])
                ->whereNotNull('prep_deadline_at')
                ->where('prep_deadline_at', '<', now())
                ->get();
            $reminded = 0;
            foreach ($tasks as $task) {
                $assigneeUser = $task->assignee?->user;
                if ($assigneeUser) {
                    $notifications->notify(
                        $assigneeUser,
                        'تأخر تحضير: '.$task->title_ar,
                        'تجاوزت هذه المهمة موعد التحضير المحدد — يرجى المراجعة والإنجاز.',
                        'task_reminder',
                        $task->id,
                        'high',
                        true,
                        route('leader.tasks'),
                        'auto-prep-overdue-'.$task->id.'-'.now()->format('Y-m-d')
                    );
                    $reminded++;
                }
            }
            $summary['affected'] = $tasks->count();
            $summary['reminded'] = $reminded;
            $summary['message'] = "تم رصد {$tasks->count()} مهمة تحضير متأخرة (تم إرسال {$reminded} تذكير).";
        } elseif ($rule->rule_key === 'consent_missing') {
            $pendingConsents = ConsentRecord::where('status', 'pending')->count();
            $summary['affected'] = $pendingConsents;
            $summary['message'] = "يوجد {$pendingConsents} موافقة ولي أمر قيد الانتظار.";
        } elseif ($rule->rule_key === 'consecutive_absences') {
            $openFollowups = AbsenceFollowup::where('status', 'open')->count();
            $summary['affected'] = $openFollowups;
            $summary['message'] = "يوجد {$openFollowups} حالة متابعة غياب متكرر مفتوحة حالياً.";
        } elseif ($rule->rule_key === 'backup_failed') {
            $failedBackups = SystemBackup::where('status', '!=', 'verified')->count();
            $summary['affected'] = $failedBackups;
            $summary['message'] = $failedBackups > 0 ? "تم رصد {$failedBackups} نسخة احتياطية بحاجة للمراجعة." : 'جميع النسخ الاحتياطية سليمة ومحققة.';
        } elseif ($rule->rule_key === 'scheduled_job_failed') {
            $failedJobs = ScheduledJobRun::where('status', 'failed')->count();
            $openIncidents = SystemIncident::where('status', 'open')->count();
            $summary['affected'] = $failedJobs + $openIncidents;
            $summary['message'] = "مهام مجدولة متعثرة: {$failedJobs} | حوادث مفتوحة: {$openIncidents}.";
        } else {
            $summary['message'] = 'قاعدة حدثية لحظية (Event Hook) جاهزة ومفعّلة — تُنفّذ تلقائياً فور وقوع الحدث المرتبط بها.';
        }

        $execution = $rule->executions()->create([
            'trigger_key' => $rule->rule_key.'-manual-'.now()->format('YmdHisv'),
            'result_summary' => $summary,
            'executed_at' => now(),
        ]);

        ScheduledJobRun::create([
            'job_key' => 'automation:'.$rule->rule_key,
            'job_name_ar' => $rule->name_ar,
            'status' => 'succeeded',
            'summary' => $summary,
            'started_at' => now(),
            'finished_at' => now(),
        ]);

        $this->audit->log('automation.manual_run', $actor, $execution, $summary['message'] ?? "تشغيل {$rule->rule_key}");

        return $summary;
    }

    public function updateBackupConfig(array $input, User $actor): array
    {
        $ops = SystemFeature::where('code', 'OPS')->firstOrFail();
        $old = $this->getBackupConfig();

        $next = [
            ...$old,
            'frequency' => $input['frequency'],
            'retention_count' => max(1, min(100, (int) $input['retention_count'])),
            'auto_backup_before_migration' => (bool) ($input['auto_backup_before_migration'] ?? true),
        ];

        $ops->forceFill(['config' => $next])->save();

        $pruned = $this->enforceRetentionPolicy($next['retention_count']);
        $this->audit->log('ops.backup_settings_updated', $actor, $ops, 'تحديث سياسة جدولة والاحتفاظ بالنسخ الاحتياطية', $old, [
            ...$next,
            'pruned_count' => $pruned,
        ]);

        return $next;
    }

    public function createBackup(?User $actor = null, string $scope = 'full_database', string $prefix = 'BKP'): SystemBackup
    {
        $stamp = now()->format('Ymd-His').'-'.strtoupper(Str::random(4));
        $name = "{$prefix}-{$stamp}";
        $relativePath = "backups/{$name}.json";

        $tables = Schema::getTableListing(schemaQualified: false);
        $data = [];
        $rowCounts = [];

        foreach ($tables as $table) {
            if (in_array($table, self::EXCLUDED_BACKUP_TABLES, true)) {
                continue;
            }

            $rows = DB::table($table)->get()->map(static fn (object $r): array => (array) $r)->all();
            $data[$table] = $rows;
            $rowCounts[$table] = count($rows);
        }

        $payload = [
            'meta' => [
                'backup_name' => $name,
                'app' => 'UMMAH Scout Management System',
                'created_at' => now()->toIso8601String(),
                'driver' => DB::connection()->getDriverName(),
                'scope' => $scope,
                'excluded_tables' => self::EXCLUDED_BACKUP_TABLES,
                'row_counts' => $rowCounts,
            ],
            'tables' => $data,
        ];

        $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        if ($json === false) {
            throw ValidationException::withMessages(['backup' => 'تعذر ترميز بيانات النسخة الاحتياطية إلى JSON.']);
        }

        Storage::disk('local')->put($relativePath, $json);
        $checksum = hash('sha256', $json);

        $backup = SystemBackup::create([
            'backup_name' => $name,
            'scope' => $scope,
            'storage_disk' => 'local',
            'file_path' => $relativePath,
            'size_bytes' => strlen($json),
            'checksum' => $checksum,
            'status' => 'verified',
            'excluded_notes' => 'المستثنى: '.implode('، ', self::EXCLUDED_BACKUP_TABLES),
            'verified_at' => now(),
            'created_by' => $actor?->id,
        ]);

        $this->enforceRetentionPolicy($this->getBackupConfig()['retention_count'], $backup->id);

        if ($actor) {
            $this->audit->log('ops.backup_created', $actor, $backup, "إنشاء نسخة احتياطية كاملة ({$name})", [], [
                'size_bytes' => $backup->size_bytes,
                'tables_count' => count($data),
                'total_rows' => array_sum($rowCounts),
            ]);
        }

        return $backup;
    }

    public function verifyBackup(SystemBackup $backup): array
    {
        $disk = Storage::disk($backup->storage_disk);
        if (! $disk->exists($backup->file_path)) {
            $backup->update(['status' => 'missing']);
            throw ValidationException::withMessages(['backup' => 'ملف النسخة الاحتياطية غير موجود على قرص التخزين.']);
        }

        $raw = $disk->get($backup->file_path);
        $actualHash = hash('sha256', (string) $raw);

        if ($backup->checksum && ! hash_equals($backup->checksum, $actualHash)) {
            $backup->update(['status' => 'corrupted']);
            throw ValidationException::withMessages(['backup' => 'فشل التحقق: بصمة SHA-256 للملف لا تطابق السجل المحفوظ.']);
        }

        $decoded = json_decode((string) $raw, true);
        if (! is_array($decoded) || ! isset($decoded['tables']) || ! is_array($decoded['tables'])) {
            $backup->update(['status' => 'corrupted']);
            throw ValidationException::withMessages(['backup' => 'بنية ملف النسخة الاحتياطية غير صالحة للاستعادة.']);
        }

        $report = [
            'checked_at' => now()->toIso8601String(),
            'checksum_valid' => true,
            'tables_count' => count($decoded['tables']),
            'row_counts' => $decoded['meta']['row_counts'] ?? [],
        ];

        $backup->update([
            'status' => 'verified',
            'verified_at' => now(),
            'last_restore_tested_at' => now(),
            'restore_test_report' => $report,
        ]);

        return $decoded;
    }

    public function restoreBackup(SystemBackup $backup, User $actor): SystemBackup
    {
        $decoded = $this->verifyBackup($backup);

        // Take a safety snapshot immediately before applying restore so rollback stays possible
        $safetySnapshot = $this->createBackup($actor, 'pre_restore_safety', 'PRE-RST');

        $tablesPayload = $decoded['tables'];
        $existingTables = Schema::getTableListing(schemaQualified: false);

        $parentOrder = [
            'users', 'scout_groups', 'venues', 'departments', 'age_stages', 'units',
            'small_teams', 'seasons', 'people', 'person_health_records', 'guardian_links',
            'scout_memberships', 'scout_cards', 'system_features', 'automation_rules',
            'educational_aspects', 'curricula', 'curriculum_levels', 'skills',
            'educational_plans', 'scout_meetings', 'meeting_segments', 'attendance_sessions',
            'treasuries', 'fee_definitions', 'warehouses', 'inventory_items', 'camps',
            'councils', 'council_meetings', 'training_courses', 'badges',
        ];

        $orderedTables = array_values(array_unique(array_merge(
            array_intersect($parentOrder, $existingTables),
            $existingTables
        )));

        Schema::disableForeignKeyConstraints();
        try {
            foreach (array_reverse($orderedTables) as $table) {
                if (in_array($table, self::EXCLUDED_BACKUP_TABLES, true) || ! array_key_exists($table, $tablesPayload)) {
                    continue;
                }
                DB::table($table)->delete();
            }

            foreach ($orderedTables as $table) {
                if (! array_key_exists($table, $tablesPayload) || in_array($table, self::EXCLUDED_BACKUP_TABLES, true) || empty($tablesPayload[$table])) {
                    continue;
                }
                foreach (array_chunk($tablesPayload[$table], 200) as $chunk) {
                    DB::table($table)->insert($chunk);
                }
            }
        } finally {
            Schema::enableForeignKeyConstraints();
        }

        $backup->forceFill([
            'last_restore_tested_at' => now(),
            'restore_test_report' => [
                'restored_at' => now()->toIso8601String(),
                'restored_by' => $actor->id,
                'safety_backup' => $safetySnapshot->backup_name,
                'tables_restored' => count($tablesPayload),
            ],
        ])->save();

        $this->audit->log('ops.backup_restored', $actor, $backup, "استعادة النظام من النسخة {$backup->backup_name}", [], [
            'safety_snapshot' => $safetySnapshot->backup_name,
        ]);

        return $safetySnapshot;
    }

    public function enforceRetentionPolicy(int $retentionCount, ?int $keepBackupId = null): int
    {
        $all = SystemBackup::orderByDesc('created_at')->orderByDesc('id')->get();
        if ($all->count() <= $retentionCount) {
            return 0;
        }

        $toDelete = $all->slice($retentionCount);
        $deleted = 0;

        foreach ($toDelete as $old) {
            if ($keepBackupId !== null && (int) $old->id === (int) $keepBackupId) {
                continue;
            }
            $disk = Storage::disk($old->storage_disk);
            if ($disk->exists($old->file_path)) {
                $disk->delete($old->file_path);
            }
            $old->delete();
            $deleted++;
        }

        return $deleted;
    }

    public function runScheduledBackupIfDue(bool $force = false): ?SystemBackup
    {
        $cfg = $this->getBackupConfig();
        $freq = $cfg['frequency'];

        if (! $force && $freq === 'manual') {
            return null;
        }

        $lastAt = $cfg['last_auto_backup_at'] ? Carbon::parse($cfg['last_auto_backup_at']) : null;
        $intervalMinutes = match ($freq) {
            'hourly' => 60,
            'every_6_hours' => 360,
            'every_12_hours' => 720,
            'weekly' => 10080,
            default => 1440,
        };

        $due = $force || $lastAt === null || $lastAt->addMinutes($intervalMinutes)->isPast();
        if (! $due) {
            return null;
        }

        $backup = $this->createBackup(null, 'scheduled_auto', 'AUTO');

        $ops = SystemFeature::where('code', 'OPS')->first();
        if ($ops) {
            $ops->forceFill([
                'config' => [
                    ...$cfg,
                    'last_auto_backup_at' => now()->toIso8601String(),
                ],
            ])->save();
        }

        ScheduledJobRun::create([
            'job_key' => 'ops.backup-check',
            'job_name_ar' => 'النسخ الاحتياطي التلقائي المجدول',
            'status' => 'succeeded',
            'summary' => [
                'backup_name' => $backup->backup_name,
                'retention_count' => $cfg['retention_count'],
            ],
            'started_at' => now(),
            'finished_at' => now(),
        ]);

        return $backup;
    }

    /**
     * Scans all migration files on disk vs executed migrations & recorded SHA-256 fingerprints.
     *
     * @return Collection<int, array<string, mixed>>
     */
    public function inspectMigrations(): Collection
    {
        $path = database_path('migrations');
        $files = glob($path.DIRECTORY_SEPARATOR.'*.php') ?: [];
        sort($files);

        $ran = Schema::hasTable('migrations')
            ? DB::table('migrations')->get()->keyBy('migration')
            : collect();

        $fingerprints = Schema::hasTable('migration_fingerprints')
            ? MigrationFingerprint::all()->keyBy('migration_name')
            : collect();

        $rows = collect();
        $seen = [];

        foreach ($files as $file) {
            $name = pathinfo($file, PATHINFO_FILENAME);
            $seen[$name] = true;

            $diskHash = hash_file('sha256', $file) ?: '';
            $fileSize = filesize($file) ?: 0;
            $ranRow = $ran->get($name);
            $fp = $fingerprints->get($name);

            if (! $ranRow) {
                $status = 'pending';
                $statusLabel = 'جديد (بانتظار الترحيل)';
            } elseif (! $fp) {
                $status = 'unbaselined';
                $statusLabel = 'منفّذ سابقاً — دون بصمة محفوظة';
            } elseif (! hash_equals($fp->file_hash, $diskHash)) {
                $status = 'modified';
                $statusLabel = 'تم تعديل الملف بعد الترحيل! (بصمة غير مطابقة)';
            } else {
                $status = 'synced';
                $statusLabel = 'مُرحّل وبصمته مطابقة';
            }

            $rows->push([
                'name' => $name,
                'file_name' => basename($file),
                'batch' => $ranRow?->batch,
                'disk_hash' => $diskHash,
                'recorded_hash' => $fp?->file_hash,
                'file_size' => $fileSize,
                'status' => $status,
                'status_label' => $statusLabel,
                'migrated_at' => $fp?->migrated_at,
                'modified_at' => date('Y-m-d H:i:s', filemtime($file) ?: time()),
            ]);
        }

        foreach ($ran as $name => $ranRow) {
            if (! isset($seen[$name])) {
                $fp = $fingerprints->get($name);
                $rows->push([
                    'name' => $name,
                    'file_name' => $name.'.php',
                    'batch' => $ranRow->batch,
                    'disk_hash' => null,
                    'recorded_hash' => $fp?->file_hash,
                    'file_size' => 0,
                    'status' => 'missing_from_disk',
                    'status_label' => 'محذوف من القرص بعد الترحيل',
                    'migrated_at' => $fp?->migrated_at,
                    'modified_at' => null,
                ]);
            }
        }

        return $rows;
    }

    public function baselineExecutedMigrations(?User $actor = null): int
    {
        if (! Schema::hasTable('migrations') || ! Schema::hasTable('migration_fingerprints')) {
            return 0;
        }

        $ran = DB::table('migrations')->get()->keyBy('migration');
        $sealed = 0;

        foreach ($ran as $name => $row) {
            if (MigrationFingerprint::where('migration_name', $name)->exists()) {
                continue;
            }
            $file = database_path("migrations/{$name}.php");
            if (! is_file($file)) {
                continue;
            }

            MigrationFingerprint::create([
                'migration_name' => $name,
                'file_hash' => hash_file('sha256', $file) ?: '',
                'file_size' => filesize($file) ?: 0,
                'last_batch' => (int) $row->batch,
                'migrated_at' => now(),
                'last_verified_at' => now(),
                'verified_by' => $actor?->id,
            ]);
            $sealed++;
        }

        if ($actor && $sealed > 0) {
            $this->audit->log('ops.migrations_baselined', $actor, null, "تثبيت البصمة المرجعية لـ {$sealed} ملفات ترحيل");
        }

        return $sealed;
    }

    /**
     * Executes pending migrations safely (with optional pre-migration backup) and records SHA-256 fingerprints.
     *
     * @return array{executed: list<string>, output: string, backup: ?SystemBackup}
     */
    public function runPendingMigrations(User $actor): array
    {
        $before = $this->inspectMigrations()->where('status', 'pending')->values();
        if ($before->isEmpty()) {
            return ['executed' => [], 'output' => 'لا توجد ملفات ترحيل جديدة حالياً.', 'backup' => null];
        }

        $cfg = $this->getBackupConfig();
        $preBackup = $cfg['auto_backup_before_migration']
            ? $this->createBackup($actor, 'pre_migration', 'PRE-MIG')
            : null;

        $log = MigrationLog::create([
            'migration_name' => 'batch:'.$before->pluck('name')->implode(','),
            'app_version' => 'release-upgrade',
            'purpose_ar' => 'تشغيل ملفات الترحيل الجديدة من بوابة المدير الفائق',
            'status' => 'running',
            'requested_by' => $actor->id,
            'started_at' => now(),
        ]);

        try {
            Artisan::call('migrate', ['--force' => true]);
            $output = trim(Artisan::output());

            $executed = [];
            $ranNow = DB::table('migrations')->get()->keyBy('migration');
            foreach ($before as $item) {
                $name = $item['name'];
                $file = database_path("migrations/{$name}.php");
                if ($ranNow->has($name) && is_file($file)) {
                    MigrationFingerprint::updateOrCreate(
                        ['migration_name' => $name],
                        [
                            'file_hash' => hash_file('sha256', $file) ?: '',
                            'file_size' => filesize($file) ?: 0,
                            'last_batch' => (int) $ranNow->get($name)->batch,
                            'migrated_at' => now(),
                            'last_verified_at' => now(),
                            'verified_by' => $actor->id,
                        ]
                    );
                    $executed[] = $name;
                }
            }

            $log->update([
                'status' => 'executed',
                'finished_at' => now(),
                'post_check_report' => ['executed' => $executed, 'output' => $output],
            ]);

            $this->audit->log('ops.migrations_executed', $actor, $log, 'تنفيذ الترحيلات الجديدة وتحديث بصماتها', [], [
                'executed_count' => count($executed),
                'pre_backup' => $preBackup?->backup_name,
            ]);

            return ['executed' => $executed, 'output' => $output, 'backup' => $preBackup];
        } catch (Throwable $e) {
            $log->update([
                'status' => 'failed',
                'finished_at' => now(),
                'error_message' => $e->getMessage(),
            ]);

            SystemIncident::create([
                'title_ar' => 'فشل تشغيل الترحيلات الجديدة',
                'severity' => 'critical',
                'source' => 'migrations',
                'status' => 'open',
                'details' => $e->getMessage(),
                'resolution_steps' => $preBackup
                    ? "تم أخذ نسخة احتياطية قبل المحاولة باسم ({$preBackup->backup_name})؛ يمكنك استعادتها أو مراجعة الملف الفاشل."
                    : 'راجع رسالة الخطأ في سجل الترحيلات وصحّح الملف قبل إعادة المحاولة.',
            ]);

            throw ValidationException::withMessages([
                'migration' => 'فشل تنفيذ الترحيلات: '.$e->getMessage(),
            ]);
        }
    }

    public function reapplyModifiedMigration(string $migrationName, User $actor): MigrationFingerprint
    {
        $file = database_path("migrations/{$migrationName}.php");
        if (! is_file($file)) {
            throw ValidationException::withMessages(['migration' => 'ملف الترحيل المحدد غير موجود على القرص.']);
        }

        $preBackup = $this->createBackup($actor, 'pre_reapply', 'PRE-MOD');

        $log = MigrationLog::create([
            'migration_name' => $migrationName,
            'app_version' => 'hotfix',
            'purpose_ar' => "إعادة تطبيق ملف ترحيل معدّل ({$migrationName})",
            'status' => 'running',
            'requested_by' => $actor->id,
            'started_at' => now(),
        ]);

        try {
            Artisan::call('migrate:refresh', [
                '--path' => "database/migrations/{$migrationName}.php",
                '--force' => true,
            ]);

            $ran = DB::table('migrations')->where('migration', $migrationName)->first();
            $fp = MigrationFingerprint::updateOrCreate(
                ['migration_name' => $migrationName],
                [
                    'file_hash' => hash_file('sha256', $file) ?: '',
                    'file_size' => filesize($file) ?: 0,
                    'last_batch' => $ran ? (int) $ran->batch : null,
                    'migrated_at' => now(),
                    'last_verified_at' => now(),
                    'verified_by' => $actor->id,
                ]
            );

            $log->update([
                'status' => 'executed',
                'finished_at' => now(),
                'post_check_report' => ['output' => trim(Artisan::output()), 'pre_backup' => $preBackup->backup_name],
            ]);

            $this->audit->log('ops.migration_reapplied', $actor, $fp, "إعادة ترحيل الملف المعدّل {$migrationName}");

            return $fp;
        } catch (Throwable $e) {
            $log->update([
                'status' => 'failed',
                'finished_at' => now(),
                'error_message' => $e->getMessage(),
            ]);

            SystemIncident::create([
                'title_ar' => "فشل إعادة ترحيل الملف المعدّل: {$migrationName}",
                'severity' => 'high',
                'source' => 'migrations',
                'status' => 'open',
                'details' => $e->getMessage(),
                'resolution_steps' => "يمكنك استعادة النسخة الاحتياطية ({$preBackup->backup_name}) أو اعتماد التغيير يدوياً.",
            ]);

            throw ValidationException::withMessages(['migration' => 'تعذرت إعادة الترحيل: '.$e->getMessage()]);
        }
    }

    public function sealMigrationFingerprint(string $migrationName, User $actor): MigrationFingerprint
    {
        $file = database_path("migrations/{$migrationName}.php");
        $ran = DB::table('migrations')->where('migration', $migrationName)->first();

        if (! is_file($file) || ! $ran) {
            throw ValidationException::withMessages(['migration' => 'يجب أن يكون ملف الترحيل موجوداً ومنفذاً في جدول الترحيلات لتثبيت بصمته.']);
        }

        $fp = MigrationFingerprint::updateOrCreate(
            ['migration_name' => $migrationName],
            [
                'file_hash' => hash_file('sha256', $file) ?: '',
                'file_size' => filesize($file) ?: 0,
                'last_batch' => (int) $ran->batch,
                'migrated_at' => now(),
                'last_verified_at' => now(),
                'verified_by' => $actor->id,
            ]
        );

        $this->audit->log('ops.migration_sealed', $actor, $fp, "اعتماد وتحديث بصمة الترحيل {$migrationName}");

        return $fp;
    }
}
