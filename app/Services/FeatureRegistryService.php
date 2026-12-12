<?php

namespace App\Services;

use App\Enums\FeatureStatus;
use App\Models\Camp;
use App\Models\CustodyRecord;
use App\Models\MemberDue;
use App\Models\OperationalTask;
use App\Models\ScoutMeeting;
use App\Models\SystemFeature;
use App\Models\UnitFeatureOverride;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class FeatureRegistryService
{
    public function __construct(private AuditService $audit) {}

    /**
     * Full canonical feature catalog from Specification Section 9.
     *
     * @return list<array<string, mixed>>
     */
    public static function catalog(): array
    {
        return [
            ['code' => 'CORE', 'name_ar' => 'الهوية والحسابات والصلاحيات وسجل العمليات والحماية الأساسية', 'category' => 'أساسية', 'is_core' => true, 'is_unit_splittable' => false, 'dependencies' => [], 'affected_portals' => ['الكل'], 'description_ar' => 'أساسية لا تُعطّل وتضمن الأمان والحماية وسجل العمليات.'],
            ['code' => 'ORG', 'name_ar' => 'المجموعة والمراحل والوحدات والأشخاص والمواسم', 'category' => 'أساسية', 'is_core' => true, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['الكل'], 'description_ar' => 'الهيكل الكشفي الأساسي والعضويات والمواسم.'],
            ['code' => 'OPS', 'name_ar' => 'إدارة الصيانة والنسخ الاحتياطية وحالة النظام', 'category' => 'أساسية', 'is_core' => true, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['السوبر أدمن'], 'description_ar' => 'مراقبة الصحة التشغيلية والترحيلات والنسخ الاحتياطية.'],
            ['code' => 'M01', 'name_ar' => 'طلبات الانضمام الإلكترونية', 'category' => 'العضويات والبوابات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'الموقع العام'], 'description_ar' => 'استقبال ومراجعة طلبات الانضمام الإلكترونية.'],
            ['code' => 'M02', 'name_ar' => 'بوابة ولي الأمر', 'category' => 'العضويات والبوابات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['ولي الأمر'], 'description_ar' => 'حساب موحد لمتابعة الأبناء والتصاريح والاشتراكات.'],
            ['code' => 'M03', 'name_ar' => 'بوابة الفرد', 'category' => 'العضويات والبوابات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الفرد'], 'description_ar' => 'متابعة الرحلة الكشفية والأنشطة والفريق الصغير.'],
            ['code' => 'M04', 'name_ar' => 'البطاقات الكشفية', 'category' => 'العضويات والبوابات', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['الفرد', 'القادة', 'الإدارة'], 'description_ar' => 'بطاقات رقمية وقابلة للطباعة برمز QR وربط NFC.'],
            ['code' => 'M05', 'name_ar' => 'الإشعارات والتذكيرات العامة', 'category' => 'التواصل والأتمتة', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['الكل'], 'description_ar' => 'مركز إشعارات متعدد القنوات وجدولة التذكيرات.'],
            ['code' => 'M06', 'name_ar' => 'الاجتماعات والأنشطة الأساسية والتقويم', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['الكل'], 'description_ar' => 'إنشاء الاجتماعات وإدارتها ميدانيًا على التقويم.'],
            ['code' => 'M07', 'name_ar' => 'الحضور اليدوي', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06'], 'affected_portals' => ['القادة', 'ولي الأمر'], 'description_ar' => 'تسجيل الحضور والانصراف والحصر اليدوي.'],
            ['code' => 'M08', 'name_ar' => 'الحضور ببطاقة QR', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M04', 'M07'], 'affected_portals' => ['القادة'], 'description_ar' => 'مسح رمز QR على البطاقة الكشفية.'],
            ['code' => 'M09', 'name_ar' => 'الحضور باستخدام NFC', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M04', 'M07'], 'affected_portals' => ['القادة'], 'description_ar' => 'تمرير البطاقة على أجهزة قراءة NFC المعتمدة.'],
            ['code' => 'M10', 'name_ar' => 'الحضور بالرمز المؤقت للاجتماع', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M07'], 'affected_portals' => ['الفرد', 'القادة'], 'description_ar' => 'تسجيل ذاتي مؤقت برمز يتحقق منه القائد.'],
            ['code' => 'M12', 'name_ar' => 'الجوانب والأهداف والمناهج والمهارات', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة', 'الفرد'], 'description_ar' => 'توصيف الجوانب والمناهج وإصداراتها والمهارات.'],
            ['code' => 'M13', 'name_ar' => 'بنك الأنشطة والقوالب', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06'], 'affected_portals' => ['القادة', 'الإدارة'], 'description_ar' => 'قوالب الفقرات والألعاب وورش العمل القابلة للاستخدام.'],
            ['code' => 'M14', 'name_ar' => 'التخطيط متعدد المستويات', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06', 'M12'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'خطط المجموعة والمرحلة والوحدة والجوانب وموازنة الساعات.'],
            ['code' => 'M15', 'name_ar' => 'إسقاط الخطة على التقويم', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M14'], 'affected_portals' => ['القادة', 'الإدارة'], 'description_ar' => 'توزيع بنود الخطة على الاجتماعات وفحص التعارضات.'],
            ['code' => 'M16', 'name_ar' => 'المهام والتكليفات التشغيلية', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['القادة', 'الإدارة'], 'description_ar' => 'إدارة مهام التحضير والتنفيذ والقرارات والاعتذار.'],
            ['code' => 'M17', 'name_ar' => 'الإسناد التلقائي والتحضير', 'category' => 'البرنامج التربوي', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M15', 'M16'], 'affected_portals' => ['القادة'], 'description_ar' => 'توليد مهام التحضير والتنفيذ والتقييم تلقائيًا للقادة.'],
            ['code' => 'M18', 'name_ar' => 'التقييم الفردي والجماعي', 'category' => 'التقدم والترقيات', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M12'], 'affected_portals' => ['القادة', 'الفرد', 'الإدارة'], 'description_ar' => 'تقييم المهارات والأدلة وحفظ مسودات التقييم الجماعي.'],
            ['code' => 'M19', 'name_ar' => 'التدرج والترقيات التربوية', 'category' => 'التقدم والترقيات', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M18'], 'affected_portals' => ['الإدارة', 'القادة', 'الفرد', 'ولي الأمر'], 'description_ar' => 'محرك الأهلية وترشيحات المستويات والمراسم.'],
            ['code' => 'M20', 'name_ar' => 'الشارات والشهادات المرتبطة بالمهارات', 'category' => 'التقدم والترقيات', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M18'], 'affected_portals' => ['القادة', 'الفرد', 'ولي الأمر'], 'description_ar' => 'منح الشارات التربوية وربط التسليم بالمخزن عند التفعيل.'],
            ['code' => 'M21', 'name_ar' => 'النقل العمري والترشيحات', 'category' => 'التقدم والترقيات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة', 'ولي الأمر'], 'description_ar' => 'فحص الأعمار وتوليد ترشيحات النقل وتنبيهاتها.'],
            ['code' => 'M22', 'name_ar' => 'المعسكرات والرحلات', 'category' => 'العمل الميداني', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06'], 'affected_portals' => ['الكل'], 'description_ar' => 'إدارة المعسكرات والتسجيل والمبيت والإعاشة والمواصلات.'],
            ['code' => 'M23', 'name_ar' => 'المسابقات والنقاط', 'category' => 'العمل الميداني', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['القادة', 'الفرد'], 'description_ar' => 'منافسات الطلائع والفرق ومعايير التحكيم والاعتراضات.'],
            ['code' => 'M24', 'name_ar' => 'خدمة المجتمع والمشاريع', 'category' => 'العمل الميداني', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06'], 'affected_portals' => ['القادة', 'الفرد', 'الإدارة'], 'description_ar' => 'مبادرات الخدمة وساعات التطوع والمخرجات.'],
            ['code' => 'M25', 'name_ar' => 'تأهيل القادة والدراسات', 'category' => 'الإدارة المؤسسية', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'مسارات تأهيل القادة والدورات واعتماد المؤهلات.'],
            ['code' => 'M26', 'name_ar' => 'المجالس واللجان ومحاضرها', 'category' => 'الإدارة المؤسسية', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'جلسات المجالس والمحاضر والقرارات وتحويلها لمهام.'],
            ['code' => 'M27', 'name_ar' => 'المالية والميزانيات', 'category' => 'المالية والموارد', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'الخزائن والقيود والميزانيات والتبرعات والإيصالات.'],
            ['code' => 'M28', 'name_ar' => 'الاشتراكات والإعفاءات', 'category' => 'المالية والموارد', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['M27'], 'affected_portals' => ['الإدارة', 'ولي الأمر'], 'description_ar' => 'المطالبات الدورية وتوزيع دفعة ولي الأمر والإعفاءات.'],
            ['code' => 'M29', 'name_ar' => 'المخازن والعهدة', 'category' => 'المالية والموارد', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'المخزون والحجز والصرف والإرجاع والجرد والصيانة.'],
            ['code' => 'M30', 'name_ar' => 'الزي وتسليم الشارات المادية', 'category' => 'المالية والموارد', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['M29'], 'affected_portals' => ['الإدارة', 'القادة', 'ولي الأمر'], 'description_ar' => 'إدارة مقاسات الزي وطلبات التسليم والاستبدال.'],
            ['code' => 'M31', 'name_ar' => 'المشتريات والسلف', 'category' => 'المالية والموارد', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['M27'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'طلبات الشراء والتوريد ودورة السلف وتسويتها.'],
            ['code' => 'M32', 'name_ar' => 'إدارة السلامة والحوادث الموسعة', 'category' => 'السلامة والحماية', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['CORE', 'M06'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'تقييم المخاطر وسجل الحوادث ومساحة بلاغات الحماية.'],
            ['code' => 'M33', 'name_ar' => 'المكتبة والأرشيف الموسع', 'category' => 'التواصل والمعرفة', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['الكل'], 'description_ar' => 'بنك المعرفة والأرشيف والموافقات الإعلامية.'],
            ['code' => 'M34', 'name_ar' => 'الشهادات العامة', 'category' => 'التقدم والترقيات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'الفرد', 'ولي الأمر'], 'description_ar' => 'إصدار الشهادات العامة والتحقق المحدود برمز مرجعي.'],
            ['code' => 'M35', 'name_ar' => 'التواصل والإعلانات الموسعة', 'category' => 'التواصل والمعرفة', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['الكل'], 'description_ar' => 'الإعلانات الموجهة وتأكيد القراءة وطلبات التواصل.'],
            ['code' => 'M36', 'name_ar' => 'التقارير المتقدمة', 'category' => 'التقارير والبيانات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'حزمة الـ 23 تقريرًا تحليليًا ومقارنات المواسم.'],
            ['code' => 'M37', 'name_ar' => 'الموقع التعريفي العام', 'category' => 'التواصل والمعرفة', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['CORE'], 'affected_portals' => ['الموقع العام'], 'description_ar' => 'واجهة تعريفية اختيارية للمجموعة دون كشف بيانات الأعضاء.'],
            ['code' => 'M38', 'name_ar' => 'التفتيش والجاهزية الميدانية', 'category' => 'الاجتماعات والحضور', 'is_core' => false, 'is_unit_splittable' => true, 'dependencies' => ['M06'], 'affected_portals' => ['القادة'], 'description_ar' => 'نماذج فحص الجاهزية قبل الاجتماعات والمعسكرات.'],
            ['code' => 'M39', 'name_ar' => 'حجز المقرات والمساحات', 'category' => 'العمل الميداني', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['M06'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'جدولة حجوزات المقرات والقاعات ومنع التعارضات.'],
            ['code' => 'M40', 'name_ar' => 'المتابعة والرعاية التربوية', 'category' => 'السلامة والحماية', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'القادة'], 'description_ar' => 'خطط الدعم الفردية والرعاية التربوية المنفصلة عن البلاغات.'],
            ['code' => 'M41', 'name_ar' => 'استيراد البيانات والتصدير الموسع', 'category' => 'التقارير والبيانات', 'is_core' => false, 'is_unit_splittable' => false, 'dependencies' => ['ORG'], 'affected_portals' => ['الإدارة', 'السوبر أدمن'], 'description_ar' => 'معاينة واستيراد الدفعات والتصدير الموسع المضبوط بالصلاحيات.'],
        ];
    }

    /**
     * Ready operating profiles from Specification Section 78.
     *
     * @return array<string, array{name_ar: string, description_ar: string, features: list<string>}>
     */
    public static function operatingProfiles(): array
    {
        return [
            'org_foundation' => [
                'name_ar' => 'الأساس التنظيمي',
                'description_ar' => 'تسجيل الأفراد والقادة والوحدات والأسر وإدارة الحسابات والمواسم.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03'],
            ],
            'weekly_ops' => [
                'name_ar' => 'التشغيل الأسبوعي',
                'description_ar' => 'الاجتماعات والتقويم والبطاقات والحضور والتفتيش دون منهج أو مالية.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M10', 'M38'],
            ],
            'educational_program' => [
                'name_ar' => 'البرنامج التربوي',
                'description_ar' => 'تخطيط الجوانب وإسقاطها وتكليف القادة وتحضير الفقرات.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M10', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M38'],
            ],
            'scout_progression' => [
                'name_ar' => 'التقدم الكشفي',
                'description_ar' => 'التقييم والشارات والترقيات والنقل والرعاية مع اعتماد بشري.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M10', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19', 'M20', 'M21', 'M34', 'M38', 'M40'],
            ],
            'extended_field' => [
                'name_ar' => 'العمل الميداني الموسع',
                'description_ar' => 'المعسكرات والرحلات والمسابقات والخدمة والمقرات والسلامة الموسعة.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M10', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19', 'M20', 'M21', 'M22', 'M23', 'M24', 'M32', 'M34', 'M38', 'M39', 'M40'],
            ],
            'institutional_admin' => [
                'name_ar' => 'الإدارة المؤسسية',
                'description_ar' => 'التأهيل والمجالس والمالية والاشتراكات والعهد والزي والمشتريات.',
                'features' => ['CORE', 'ORG', 'OPS', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M10', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19', 'M20', 'M21', 'M22', 'M23', 'M24', 'M25', 'M26', 'M27', 'M28', 'M29', 'M30', 'M31', 'M32', 'M34', 'M38', 'M39', 'M40'],
            ],
            'full_suite' => [
                'name_ar' => 'التواصل والذاكرة (التشغيل الكامل)',
                'description_ar' => 'تفعيل جميع الميزات وبوابات التواصل والمكتبة والتقارير والموقع العام والاستيراد.',
                'features' => array_column(self::catalog(), 'code'),
            ],
        ];
    }

    public function syncCatalog(bool $enableCoreByDefault = true): void
    {
        foreach (self::catalog() as $item) {
            SystemFeature::query()->updateOrCreate(
                ['code' => $item['code']],
                [
                    'name_ar' => $item['name_ar'],
                    'description_ar' => $item['description_ar'],
                    'category' => $item['category'],
                    'is_core' => $item['is_core'],
                    'is_unit_splittable' => $item['is_unit_splittable'],
                    'dependencies' => $item['dependencies'],
                    'affected_portals' => $item['affected_portals'],
                    'status' => $item['is_core'] && $enableCoreByDefault
                        ? FeatureStatus::Enabled
                        : (SystemFeature::where('code', $item['code'])->value('status') ?? ($item['is_core'] ? FeatureStatus::Enabled : FeatureStatus::Disabled)),
                ]
            );
        }
    }

    public function isEnabled(string $code, ?int $unitId = null): bool
    {
        $feature = SystemFeature::where('code', $code)->first();

        if (! $feature) {
            return false;
        }

        return $feature->isEnabled($unitId);
    }

    public function allowsSettlement(string $code): bool
    {
        $feature = SystemFeature::where('code', $code)->first();

        if (! $feature) {
            return false;
        }

        return $feature->is_core || $feature->status->allowsSettlement();
    }

    public function enable(string $code, User $actor, bool $cascadeDependencies = false, ?string $reason = null): SystemFeature
    {
        $feature = SystemFeature::where('code', $code)->firstOrFail();
        $missing = $this->missingDependencies($feature);

        if ($missing->isNotEmpty() && ! $cascadeDependencies) {
            throw ValidationException::withMessages([
                'dependencies' => 'لا يمكن تفعيل الميزة قبل تفعيل المتطلبات الأساسية: '.$missing->pluck('code')->implode('، '),
            ]);
        }

        if ($cascadeDependencies) {
            foreach ($missing as $dep) {
                $this->enable($dep->code, $actor, true, $reason ?? 'تفعيل تلقائي للاعتمادية');
            }
        }

        $old = ['status' => $feature->status->value];
        $feature->update([
            'status' => FeatureStatus::Enabled,
            'last_changed_by' => $actor->id,
            'last_changed_at' => now(),
            'effective_at' => now(),
        ]);

        $this->audit->log('feature.enabled', $actor, $feature, $reason, $old, ['status' => 'enabled']);

        return $feature->fresh();
    }

    /**
     * @return array{feature: SystemFeature, open_obligations: array<string, int>}
     */
    public function disable(string $code, User $actor, bool $allowPhasingOut = true, ?string $reason = null): array
    {
        $feature = SystemFeature::where('code', $code)->firstOrFail();

        if ($feature->is_core) {
            throw ValidationException::withMessages([
                'code' => 'لا يُسمح بإيقاف الميزات الأساسية التي يقوم عليها النظام وحمايته.',
            ]);
        }

        $activeDependents = $this->activeDependents($code);
        if ($activeDependents->isNotEmpty()) {
            throw ValidationException::withMessages([
                'dependents' => 'تعتمد ميزات مفعلة أخرى على هذه الميزة: '.$activeDependents->pluck('code')->implode('، ').'. أوقف الميزات التابعة أولًا.',
            ]);
        }

        $openObligations = $this->inspectOpenObligations($code);
        $hasOpenWork = array_sum($openObligations) > 0;
        $targetStatus = ($hasOpenWork && $allowPhasingOut) ? FeatureStatus::PhasingOut : FeatureStatus::Disabled;

        $old = ['status' => $feature->status->value];
        $feature->update([
            'status' => $targetStatus,
            'last_changed_by' => $actor->id,
            'last_changed_at' => now(),
        ]);

        $this->audit->log('feature.disabled', $actor, $feature, $reason, $old, [
            'status' => $targetStatus->value,
            'open_obligations' => $openObligations,
        ]);

        return [
            'feature' => $feature->fresh(),
            'open_obligations' => $openObligations,
        ];
    }

    public function setUnitOverride(string $code, int $unitId, bool $enabled, User $actor): UnitFeatureOverride
    {
        $feature = SystemFeature::where('code', $code)->firstOrFail();

        if (! $feature->is_unit_splittable) {
            throw ValidationException::withMessages([
                'code' => 'هذه الميزة لا تقبل التجزئة على مستوى وحدة واحدة حفاظًا على سلامة البيانات.',
            ]);
        }

        if ($enabled && $feature->status !== FeatureStatus::Enabled) {
            throw ValidationException::withMessages([
                'code' => 'الحد الأعلى العام للميزة غير مفعل؛ يجب تفعيلها على مستوى المجموعة أولًا.',
            ]);
        }

        $override = UnitFeatureOverride::updateOrCreate(
            ['system_feature_id' => $feature->id, 'unit_id' => $unitId],
            ['is_enabled' => $enabled, 'effective_at' => now(), 'updated_by' => $actor->id]
        );

        $this->audit->log('feature.unit_override', $actor, $override, null, [], [
            'feature_code' => $code,
            'unit_id' => $unitId,
            'is_enabled' => $enabled,
        ], 'unit', $unitId);

        return $override;
    }

    public function applyOperatingProfile(string $profileKey, User $actor): void
    {
        $profiles = self::operatingProfiles();
        if (! isset($profiles[$profileKey])) {
            throw ValidationException::withMessages(['profile' => 'ملف التشغيل المحدد غير موجود.']);
        }

        $this->syncCatalog(true);
        $enabledSet = $profiles[$profileKey]['features'];

        foreach (SystemFeature::where('is_core', false)->get() as $feature) {
            $shouldEnable = in_array($feature->code, $enabledSet, true);
            $feature->update([
                'status' => $shouldEnable ? FeatureStatus::Enabled : FeatureStatus::Disabled,
                'last_changed_by' => $actor->id,
                'last_changed_at' => now(),
                'effective_at' => now(),
            ]);
        }

        $this->audit->log('feature.profile_applied', $actor, null, $profiles[$profileKey]['name_ar'], [], [
            'profile' => $profileKey,
            'features' => $enabledSet,
        ]);
    }

    /**
     * Bulk activate all features, only selected features (+ prerequisite dependencies),
     * or deactivate all optional features while keeping core features always enabled.
     *
     * @param  list<string>  $selectedCodes
     * @return array{mode: string, enabled_count: int, phasing_out_count: int, disabled_count: int, auto_resolved_dependencies: list<string>}
     */
    public function applyBulkSelection(
        string $mode,
        User $actor,
        array $selectedCodes = [],
        bool $respectPhasingOut = false,
        ?string $reason = null,
    ): array {
        if (! in_array($mode, ['enable_all', 'enable_selected_only', 'disable_all'], true)) {
            throw ValidationException::withMessages(['mode' => 'وضع التحكم الجماعي غير صالح.']);
        }

        $this->syncCatalog(true);

        $allOptionalFeatures = SystemFeature::where('is_core', false)->get()->keyBy('code');
        $selectedNormalized = collect($selectedCodes)
            ->map(static fn (mixed $c): string => strtoupper(trim((string) $c)))
            ->filter(fn (string $c): bool => $allOptionalFeatures->has($c))
            ->unique()
            ->values();

        if ($mode === 'enable_selected_only' && $selectedNormalized->isEmpty()) {
            throw ValidationException::withMessages([
                'selected_codes' => 'يرجى تحديد ميزة واحدة على الأقل عند اختيار «تفعيل المختار فقط».',
            ]);
        }

        $autoResolvedDependencies = [];

        if ($mode === 'enable_all') {
            $targetEnabled = $allOptionalFeatures->keys()->all();
        } elseif ($mode === 'disable_all') {
            $targetEnabled = [];
        } else {
            $resolvedSet = $selectedNormalized->all();
            foreach ($selectedNormalized as $code) {
                $this->collectOptionalDependencies($code, $allOptionalFeatures, $resolvedSet);
            }

            $targetEnabled = array_values(array_unique($resolvedSet));
            $autoResolvedDependencies = array_values(array_diff($targetEnabled, $selectedNormalized->all()));
        }

        $stats = [
            'mode' => $mode,
            'enabled_count' => 0,
            'phasing_out_count' => 0,
            'disabled_count' => 0,
            'auto_resolved_dependencies' => $autoResolvedDependencies,
        ];

        DB::transaction(function () use ($allOptionalFeatures, $targetEnabled, $respectPhasingOut, $actor, &$stats): void {
            // Core features stay unconditionally enabled regardless of bulk action
            SystemFeature::where('is_core', true)->update([
                'status' => FeatureStatus::Enabled->value,
                'last_changed_by' => $actor->id,
                'last_changed_at' => now(),
            ]);

            foreach ($allOptionalFeatures as $feature) {
                if (in_array($feature->code, $targetEnabled, true)) {
                    $feature->update([
                        'status' => FeatureStatus::Enabled,
                        'last_changed_by' => $actor->id,
                        'last_changed_at' => now(),
                        'effective_at' => now(),
                    ]);
                    $stats['enabled_count']++;

                    continue;
                }

                $hasOpenWork = $respectPhasingOut && array_sum($this->inspectOpenObligations($feature->code)) > 0;
                $targetStatus = $hasOpenWork ? FeatureStatus::PhasingOut : FeatureStatus::Disabled;

                $feature->update([
                    'status' => $targetStatus,
                    'last_changed_by' => $actor->id,
                    'last_changed_at' => now(),
                ]);

                if ($targetStatus === FeatureStatus::PhasingOut) {
                    $stats['phasing_out_count']++;
                } else {
                    $stats['disabled_count']++;
                }
            }
        });

        $this->audit->log('feature.bulk_updated', $actor, null, $reason, [], [
            'mode' => $mode,
            'selected_codes' => $selectedNormalized->all(),
            'auto_resolved_dependencies' => $autoResolvedDependencies,
            'enabled_count' => $stats['enabled_count'],
            'phasing_out_count' => $stats['phasing_out_count'],
            'disabled_count' => $stats['disabled_count'],
        ]);

        return $stats;
    }

    /**
     * @param  Collection<string, SystemFeature>  $optionalFeatures
     * @param  list<string>  $resolvedSet
     */
    private function collectOptionalDependencies(string $code, Collection $optionalFeatures, array &$resolvedSet): void
    {
        $feature = $optionalFeatures->get($code);
        if (! $feature) {
            return;
        }

        foreach ($feature->dependencies ?? [] as $depCode) {
            if ($optionalFeatures->has($depCode) && ! in_array($depCode, $resolvedSet, true)) {
                $resolvedSet[] = $depCode;
                $this->collectOptionalDependencies($depCode, $optionalFeatures, $resolvedSet);
            }
        }
    }

    public function missingDependencies(SystemFeature $feature): Collection
    {
        $deps = $feature->dependencies ?? [];
        if (empty($deps)) {
            return collect();
        }

        return SystemFeature::whereIn('code', $deps)
            ->where('status', '!=', FeatureStatus::Enabled->value)
            ->get();
    }

    public function activeDependents(string $code): Collection
    {
        return SystemFeature::where('status', FeatureStatus::Enabled->value)
            ->get()
            ->filter(fn (SystemFeature $f): bool => in_array($code, $f->dependencies ?? [], true))
            ->values();
    }

    /**
     * @return array<string, int>
     */
    public function inspectOpenObligations(string $code): array
    {
        return match ($code) {
            'M27', 'M28' => [
                'unpaid_dues' => MemberDue::whereIn('status', ['unpaid', 'partial'])->count(),
            ],
            'M29', 'M30' => [
                'open_custodies' => CustodyRecord::whereIn('status', ['issued', 'partially_returned', 'overdue'])->count(),
            ],
            'M14', 'M15' => [
                'scheduled_meetings' => ScoutMeeting::whereIn('status', ['approved', 'scheduled', 'ready', 'running'])->count(),
            ],
            'M16', 'M17' => [
                'open_tasks' => OperationalTask::whereNotIn('status', ['approved_completed', 'cancelled'])->count(),
            ],
            'M22' => [
                'active_camps' => Camp::whereNotIn('status', ['closed', 'archived'])->count(),
            ],
            default => [],
        };
    }
}
