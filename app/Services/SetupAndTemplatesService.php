<?php

namespace App\Services;

use App\Enums\RoleKey;
use App\Enums\SeasonStatus;
use App\Models\ActivityTemplate;
use App\Models\AgeStage;
use App\Models\AutomationRule;
use App\Models\Curriculum;
use App\Models\CurriculumLevel;
use App\Models\EducationalAspect;
use App\Models\Person;
use App\Models\ScoutGroup;
use App\Models\Season;
use App\Models\Skill;
use App\Models\User;
use App\Models\UserRole;
use App\Models\Venue;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Throwable;

class SetupAndTemplatesService
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuditService $audit,
        private OpsBackupAndMigrationService $ops,
    ) {}

    public function isSystemInitialized(): bool
    {
        try {
            if (! Schema::hasTable('scout_groups') || ! Schema::hasTable('users')) {
                return false;
            }

            return ScoutGroup::where('setup_completed', true)->exists()
                && User::where('is_super_admin', true)->exists();
        } catch (Throwable) {
            return false;
        }
    }

    /**
     * Initial clean system setup without forcing fake member records (Spec §0.11 & §81).
     */
    public function initializeSystem(array $input): array
    {
        return DB::transaction(function () use ($input): array {
            $this->features->syncCatalog(true);

            $superAdmin = User::firstOrCreate(
                ['email' => $input['super_admin_email']],
                [
                    'name' => $input['super_admin_name'],
                    'password' => Hash::make($input['super_admin_password']),
                    'status' => 'active',
                    'is_super_admin' => true,
                    'requires_mfa' => false,
                    'accent_preference' => 'burgundy',
                    'motion_preference' => 'full',
                    'active_portal' => 'super_admin',
                    'email_verified_at' => now(),
                ]
            );

            UserRole::firstOrCreate([
                'user_id' => $superAdmin->id,
                'role_key' => RoleKey::SuperAdmin->value,
                'scope_type' => 'group',
            ], ['is_active' => true]);

            $group = ScoutGroup::firstOrCreate(
                ['name_ar' => $input['group_name_ar'] ?? 'مجموعة أُمّة الكشفية'],
                [
                    'name_alt' => $input['group_name_alt'] ?? 'UMMAH Scout Group',
                    'contact_email' => $input['contact_email'] ?? $input['super_admin_email'],
                    'contact_phone' => $input['contact_phone'] ?? null,
                    'timezone' => $input['timezone'] ?? 'Africa/Cairo',
                    'locale' => 'ar',
                    'calendar_display' => 'gregorian_hijri',
                    'default_meeting_days' => ['friday', 'saturday'],
                    'age_calculation_policy' => [
                        'method' => 'season_start',
                        'cutoff_month' => 9,
                        'cutoff_day' => 1,
                        'alert_days_before' => [90, 60, 30, 0],
                        'integration_followup_days' => 30,
                    ],
                    'governance_rules' => [
                        'require_approval_separation' => true,
                        'allow_minor_portal_with_consent' => true,
                        'min_minor_portal_age' => 10,
                        'absence_alert_consecutive' => 3,
                        'retention_days' => 1825,
                    ],
                    'public_intro' => [
                        'headline' => 'مجموعة أُمّة الكشفية — تربية وقيادة وخدمة',
                        'summary' => 'منظومة كشفية تربوية متكاملة لبناء الفتية والشباب وفق المراحل الكشفية.',
                    ],
                    'setup_completed' => true,
                ]
            );

            $groupLeaderUser = null;
            if (! empty($input['group_leader_email'])) {
                $groupLeaderUser = User::firstOrCreate(
                    ['email' => $input['group_leader_email']],
                    [
                        'name' => $input['group_leader_name'] ?? 'قائد المجموعة',
                        'password' => Hash::make($input['group_leader_password'] ?? $input['super_admin_password']),
                        'status' => 'active',
                        'accent_preference' => 'burgundy',
                        'active_portal' => 'management',
                        'email_verified_at' => now(),
                    ]
                );

                $leaderPerson = Person::firstOrCreate(
                    ['user_id' => $groupLeaderUser->id],
                    [
                        'membership_number' => 'UMH-LDR-0001',
                        'full_name_ar' => $groupLeaderUser->name,
                        'first_name_ar' => explode(' ', trim($groupLeaderUser->name))[0],
                        'gender' => 'male',
                        'birth_date_complete' => false,
                        'email' => $groupLeaderUser->email,
                    ]
                );

                UserRole::firstOrCreate([
                    'user_id' => $groupLeaderUser->id,
                    'role_key' => RoleKey::GroupLeader->value,
                    'scope_type' => 'group',
                ], ['is_active' => true, 'granted_by' => $superAdmin->id]);
            }

            $profile = $input['operating_profile'] ?? 'org_foundation';
            $this->features->applyOperatingProfile($profile, $superAdmin);
            $this->seedAutomationRulesCatalog();
            $this->ops->baselineExecutedMigrations($superAdmin);

            if (! empty($input['apply_optional_templates'])) {
                $this->applyOptionalReferenceTemplates($group, $superAdmin);
            }

            $this->audit->log('system.initialized', $superAdmin, $group, 'الإعداد الأول للنظام', [], [
                'profile' => $profile,
                'templates_applied' => (bool) ($input['apply_optional_templates'] ?? false),
            ]);

            return [
                'super_admin' => $superAdmin,
                'group_leader' => $groupLeaderUser,
                'group' => $group,
            ];
        });
    }

    /**
     * Optional reviewable templates (Spec §0.11, §5.2, §23, §84) - never forced as live member data.
     */
    public function applyOptionalReferenceTemplates(ScoutGroup $group, User $actor): void
    {
        $stagesSpec = [
            ['name_ar' => 'البراعم', 'sort_order' => 1, 'min_age' => 5, 'max_age' => 6.9, 'color' => '#e08a1e', 'allowed_team_types' => ['sixer']],
            ['name_ar' => 'الأشبال', 'sort_order' => 2, 'min_age' => 7, 'max_age' => 11.9, 'color' => '#13a487', 'allowed_team_types' => ['sixer']],
            ['name_ar' => 'الكشافة', 'sort_order' => 3, 'min_age' => 12, 'max_age' => 15.9, 'color' => '#9b2343', 'allowed_team_types' => ['patrol']],
            ['name_ar' => 'المتقدم', 'sort_order' => 4, 'min_age' => 16, 'max_age' => 17.9, 'color' => '#2f7cf6', 'allowed_team_types' => ['patrol']],
            ['name_ar' => 'الجوالة', 'sort_order' => 5, 'min_age' => 18, 'max_age' => 22.9, 'color' => '#7c5cf0', 'allowed_team_types' => ['crew']],
        ];

        $previousStage = null;
        $createdStages = [];
        foreach (array_reverse($stagesSpec) as $s) {
            $stage = AgeStage::firstOrCreate(
                ['scout_group_id' => $group->id, 'name_ar' => $s['name_ar']],
                [
                    'sort_order' => $s['sort_order'],
                    'min_age' => $s['min_age'],
                    'max_age' => $s['max_age'],
                    'color' => $s['color'],
                    'next_stage_id' => $previousStage?->id,
                    'allowed_team_types' => $s['allowed_team_types'],
                    'status' => 'active',
                ]
            );
            $previousStage = $stage;
            $createdStages[] = $stage;
        }

        $aspectsSpec = [
            ['REL', 'الجانب الديني والروحي', '#13a487', 15],
            ['SCT', 'الجانب الكشفي', '#9b2343', 25],
            ['COM', 'الجانب المجتمعي', '#2f7cf6', 10],
            ['PHY', 'الجانب البدني والرياضي', '#f0694f', 10],
            ['INT', 'الجانب العقلي والثقافي', '#7c5cf0', 10],
            ['SOC', 'الجانب الاجتماعي', '#e08a1e', 5],
            ['PSY', 'الجانب النفسي والعاطفي', '#d4687f', 5],
            ['LDR', 'الجانب القيادي', '#66122b', 5],
            ['ENV', 'الجانب البيئي', '#1a9e5c', 5],
            ['ART', 'الجانب الفني والإبداعي', '#ab95ff', 3],
            ['HLT', 'الجانب الصحي والسلامة', '#e0484d', 3],
            ['NAT', 'الجانب الوطني والهوية', '#5b6f8f', 2],
            ['PRO', 'الجانب المهني والمهارات الحياتية', '#c27a45', 2],
        ];

        $aspectsByCode = [];
        foreach ($aspectsSpec as $idx => [$code, $name, $color, $pct]) {
            $aspectsByCode[$code] = EducationalAspect::firstOrCreate(
                ['code' => $code],
                [
                    'scout_group_id' => $group->id,
                    'name_ar' => $name,
                    'color' => $color,
                    'target_percentage' => $pct,
                    'sort_order' => $idx + 1,
                    'is_active' => true,
                ]
            );
        }

        Venue::firstOrCreate(
            ['code' => 'HQ-MAIN'],
            [
                'scout_group_id' => $group->id,
                'name_ar' => 'المقر الرئيسي للمجموعة',
                'type' => 'hq',
                'capacity' => 120,
                'is_active' => true,
            ]
        );

        Season::firstOrCreate(
            ['scout_group_id' => $group->id, 'name_ar' => 'الموسم الكشفي الحالي'],
            [
                'starts_at' => now()->startOfMonth()->toDateString(),
                'ends_at' => now()->addMonths(9)->endOfMonth()->toDateString(),
                'default_meeting_days' => ['friday'],
                'status' => SeasonStatus::Active,
            ]
        );

        // Optional curriculum template for Koshafa stage
        $scoutStage = AgeStage::where('scout_group_id', $group->id)->where('name_ar', 'الكشافة')->first();
        if ($scoutStage && isset($aspectsByCode['SCT'])) {
            $curr = Curriculum::firstOrCreate(
                ['age_stage_id' => $scoutStage->id, 'title_ar' => 'منهج الكشافة الاسترشادي (قابل للتعديل)'],
                ['version' => '1.0', 'status' => 'draft']
            );
            $lvl1 = CurriculumLevel::firstOrCreate(
                ['curriculum_id' => $curr->id, 'name_ar' => 'المستوى الأول — الكشاف المبتدئ'],
                ['sort_order' => 1, 'min_tenure_days' => 60, 'min_required_optional_count' => 1, 'promise_law_required' => true]
            );
            Skill::firstOrCreate(
                ['code' => 'SCT-KNOT-01'],
                [
                    'curriculum_id' => $curr->id,
                    'curriculum_level_id' => $lvl1->id,
                    'educational_aspect_id' => $aspectsByCode['SCT']->id,
                    'title_ar' => 'إتقان العقد والربطات الأساسية (المربعة والوتدية)',
                    'difficulty' => 'basic',
                    'is_mandatory' => true,
                    'required_mastery_count' => 1,
                ]
            );

            ActivityTemplate::firstOrCreate(
                ['title_ar' => 'قالب فقرة تدريبية: العقد والربطات الميدانية'],
                [
                    'content_type' => 'training_segment',
                    'primary_aspect_id' => $aspectsByCode['SCT']->id,
                    'duration_minutes' => 35,
                    'tools_list' => ['حبال تدريب كشفية', 'أوتاد خشبية'],
                    'prep_steps' => 'تجهيز الحبال وتقسيم الطلائع إلى مجموعات عمل صغيرة.',
                    'execution_steps' => 'شرح عملي ثم تطبيق فردي وتقييم الأقران.',
                    'safety_criteria' => 'تأمين مساحة الحركة ومنع الشد المفاجئ.',
                    'status' => 'approved',
                    'approved_by' => $actor->id,
                ]
            );
        }
    }

    public function seedAutomationRulesCatalog(): void
    {
        $rules = [
            ['annual_plan_approved', 'فتح طلبات خطط الوحدات عند اعتماد الخطة السنوية', 'اعتماد الخطة السنوية', 'إنشاء مهام إعداد خطط الوحدات', 'unit_leader', 'اعتماد الخطة أو إلغاء التكليف', false],
            ['plan_deadline_near', 'تذكير قرب موعد تسليم الخطة', 'موعد تسليم الخطة يقترب', 'تذكير ثم تصعيد', 'unit_leader', 'التسليم أو تعديل الموعد', false],
            ['segment_approved', 'تكليف التحضير والتنفيذ والتقييم', 'اعتماد فقرة مجدولة', 'توليد مهام التحضير والتنفيذ والتقييم', 'aspect_leader', 'الإلغاء أو اكتمال التكليف', false],
            ['task_unconfirmed', 'تنبيه عدم تأكيد التكليف', 'عدم تأكيد التكليف', 'تنبيه القائد ثم قائد الوحدة', 'assignee', 'تأكيد أو إعادة إسناد', false],
            ['leader_apology', 'طلب بديل عند اعتذار القائد', 'اعتذار قائد', 'إشعار قائد الوحدة لاختيار بديل', 'unit_leader', 'اعتماد البديل أو إلغاء الفقرة', false],
            ['prep_overdue', 'تصعيد تأخر التحضير', 'تأخر التحضير', 'تنبيه وتصعيد للمراجع', 'unit_leader', 'التسليم أو التأجيل', false],
            ['meeting_rescheduled', 'تحديث المهام والحجوزات عند تعديل الاجتماع', 'تعديل موعد الاجتماع', 'تحديث التقويم والمهام والحجوزات', 'affected_parties', 'اعتماد التعديل', false],
            ['tools_shortage', 'طلب معالجة نقص الأدوات', 'نقص أدوات', 'إشعار القائد وأمين العهدة', 'quartermaster', 'توفيرها أو اعتماد بديل', false],
            ['consent_missing', 'تنبيه عدم جاهزية تصريح', 'عدم جاهزية تصريح', 'تنبيه ولي الأمر والمسؤول', 'parent', 'اعتماد التصريح أو الإلغاء', true],
            ['attendance_arrival_departure', 'إشعار وصول ومغادرة ولي الأمر', 'تسجيل الوصول أو المغادرة', 'إشعار حالة حضور مرة واحدة لكل عملية', 'parent', 'تأكيد العملية', false],
            ['consecutive_absences', 'متابعة الغياب المتكرر', 'غياب متكرر', 'تنبيه وتكليف متابعة لقائد الوحدة', 'unit_leader', 'مراجعة الحالة وإغلاقها', false],
            ['age_transition_approaching', 'ترشيح وتنبيهات النقل العمري', 'قرب بلوغ سن النقل', 'ترشيح نقل وتنبيهات 90/60/30 يومًا', 'unit_leader', 'قرار نقل أو تأجيل بمراجعة', false],
            ['level_requirements_met', 'ترشيح ترقية تربوية', 'اكتمال شروط مستوى', 'ترشيح ترقية للمراجعة', 'educational_officer', 'اعتماد أو رفض أو تأجيل', false],
            ['badge_requirements_met', 'طلب اعتماد شارة', 'اكتمال شروط شارة', 'إنشاء طلب اعتماد الشارة', 'educational_officer', 'القرار النهائي', false],
            ['badge_physical_delivery', 'طلب تسليم شارة مادية', 'اعتماد شارة مادية', 'فتح طلب صرف مخزني أو انتظار المخزون', 'quartermaster', 'التسليم أو الإغلاق', false],
            ['shared_skill_gap', 'اقتراح فقرة علاجية لاحتياج مشترك', 'احتياج مشترك لعدة أفراد', 'اقتراح فقرة علاجية لقائد الجانب', 'aspect_leader', 'معالجة الاحتياج', false],
            ['qualification_renewal', 'طلب مراجعة تجديد مؤهل قيادي', 'موعد تجديد مؤهل', 'تذكير القائد ومسؤول التأهيل', 'training_officer', 'التجديد أو الإنهاء', false],
            ['assignment_ending', 'مراجعة تجديد وتسليم تكليف', 'قرب نهاية تكليف', 'فتح مهام التسليم والمراجعة', 'group_leader', 'القرار أو التسليم', false],
            ['camp_approaching', 'ملخص النواقص والتجهيز قبل المعسكر', 'قرب موعد معسكر', 'إشعار القادة والأسر بالنواقص', 'camp_leader', 'استكمال النواقص', false],
            ['roll_call_incomplete', 'تنبيه حصر ميداني غير مكتمل', 'حصر غير مكتمل', 'تنبيه ميداني عاجل', 'safeguarding_officer', 'اكتمال التحقق', true],
            ['custody_overdue', 'تنبيه تأخر إعادة عهدة', 'تأخر إعادة عهدة', 'تنبيه المستلم وأمين العهدة', 'quartermaster', 'إرجاع أو تسوية', false],
            ['low_inventory', 'طلب توفير نقص مخزون', 'نقص مخزون', 'إشعار أمين العهدة', 'quartermaster', 'معالجة العجز', false],
            ['dues_generated', 'تذكير استحقاق اشتراك', 'استحقاق اشتراك', 'إرسال تذكير لولي الأمر المخول', 'parent', 'سداد أو إعفاء أو تسوية', false],
            ['budget_exceeded', 'طلب مراجعة تجاوز ميزانية', 'تجاوز ميزانية', 'تنبيه المالية ومسؤول النشاط', 'financial_officer', 'قرار معتمد', false],
            ['council_decision_created', 'توليد تكليف من قرار مجلس', 'قرار مجلس', 'ربط التكليف ومتابعة التنفيذ بالقرار', 'council_officer', 'تنفيذ ومراجعة القرار', false],
            ['season_ending', 'طلبات الإغلاق والتقييم عند نهاية الموسم', 'اقتراب نهاية الموسم', 'فتح قائمة إغلاق الموسم', 'group_leader', 'استكمال الإغلاق', false],
            ['backup_failed', 'تنبيه فشل نسخة احتياطية', 'فشل نسخة احتياطية', 'تنبيه تشغيلي عاجل للسوبر أدمن', 'super_admin', 'نجاح المعالجة والتحقق', true],
            ['scheduled_job_failed', 'سجل خطأ ومراجعة إجراء دوري', 'فشل إجراء دوري', 'فتح سجل حادث ومراجعة', 'super_admin', 'نجاح الإجراء أو المعالجة', true],
        ];

        foreach ($rules as [$key, $name, $event, $action, $role, $stop, $mandatory]) {
            AutomationRule::firstOrCreate(
                ['rule_key' => $key],
                [
                    'name_ar' => $name,
                    'event_condition' => $event,
                    'action_description' => $action,
                    'recipient_role' => $role,
                    'stop_condition' => $stop,
                    'is_mandatory' => $mandatory,
                    'is_enabled' => true,
                ]
            );
        }
    }
}
