<div align="center">

# ⚜️ منظومة أُمّة لإدارة المجموعات الكشفية — UMMAH Scout Management System

**منصة مؤسسية وتربوية متكاملة بواجهة عربية `RTL` وتصميم Liquid Glass Studio**

*تم التطوير والهندسة بواسطة شركة **[Swatlap](https://swatlap.com)** — [https://swatlap.com](https://swatlap.com)*

[![Developed by Swatlap](https://img.shields.io/badge/Developed%20by-Swatlap-9b2343?style=for-the-badge)](https://swatlap.com)
[![PHP 8.3+](https://img.shields.io/badge/PHP-8.3+-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://php.net)
[![Laravel 13](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Pest PHP](https://img.shields.io/badge/Tested%20with-Pest%204-13a487?style=for-the-badge)](https://pestphp.com)

</div>

---

## نظرة عامة على النظام

**منظومة أُمّة الكشفية (UMMAH Scout)** هي نظام إدارة كشفي شامل ومفتوح التخصيص مصمّم لإدارة مجموعة كشفية واحدة بكامل مراحلها ووحداتها وطلائعها دون فرض قواعد جمعيات خارجية مسبقة، ووفق أعلى معايير **حماية القُصّر، الخصوصية، الفصل بين الصلاحيات، وسجل الرقابة الكامل (Audit Log)**.

### أبرز الركائز المعمارية
- **حوكمة مرنة لـ 43 ميزة (`CORE`, `ORG`, `OPS`, `M01`–`M10`, `M12`–`M41`)**: تفعيل وإيقاف ديناميكي مع فحص الاعتماديات، **الإيقاف التدريجي (`phasing_out`)** لتسوية الالتزامات المفتوحة، وتخصيص الميزات القابلة للتجزئة على مستوى كل وحدة (`UnitFeatureOverride`).
- **7 باقات تشغيلية جاهزة (§78)**: من الأساس التنظيمي (`org_foundation`) حتى التشغيل المؤسسي الكامل (`full_suite`).
- **5 بوابات مستقلة + 10 مساحات عمل تخصصية**: فصل كامل بين بوابة المدير الفائق، إدارة المجموعة، القادة، ولي الأمر، والفرد الكشفي.
- **حماية ثلاثية الشروط على كل مسار وإجراء**: لا يُكتفى بإخفاء الأزرار في الواجهة؛ كل مسار خادمي يتحقق من (1) تفعيل الميزة عالمياً وللوحدة، (2) صلاحية الحساب والدور، (3) النطاق المكاني وحالة السجل.
- **تثبيت نظيف بلا بيانات وهمية (`/setup`)**: معالج إعداد أولي نظيف مع خيار تطبيق القوالب المرجعية القابلة للمراجعة دون إدخال أعضاء مصطنعين.
- **تصميم Liquid Glass RTL مستوحى من 7 حزم واجهات (`ummah-glass-ui`)**: تجربة عربية حديثة تدعم 6 لوحات ألوان حية (`burgundy`, `coral`, `teal`, `ocean`, `amber`, `violet`) ووضع تقليل الحركة (`reduced motion`) ولوحة أوامر سريعة (`⌘K / Ctrl+K`).

---

## المعمارية العامة للنظام (System Architecture)

```mermaid
flowchart TB
    subgraph Public["الواجهة العامة والتأسيس"]
        Setup["/setup معالج التهيئة النظيف"]
        Hero["/ الموقع التعريفي العام (M37)"]
        Join["/join طلب الانضمام (M01)"]
        Cert["/verify-certificate التحقق المحدود (M34)"]
        Lamp["/login الدخول الآمن (Lamp Login)"]
    end

    subgraph Gate["طبقة الحماية والوصول (Middleware + Scope)"]
        InitMW["EnsureSystemInitialized"]
        OpsMW["EnsureOperationalAccess (Maintenance & Read-Only Preview)"]
        ActiveMW["EnsureUserActive"]
        FeatMW["EnsureFeatureEnabled (Global + Unit)"]
        PortalMW["EnsurePortalAccess + AuthorizationScopeService"]
    end

    subgraph Portals["البوابات الخمس + 10 مساحات تخصصية"]
        SA["بوابة المدير الفائق (/super-admin)"]
        MG["بوابة إدارة المجموعة (/management)"]
        LD["بوابة القادة والتنفيذ الحي (/leader)"]
        PR["بوابة ولي الأمر (/parent)"]
        MB["بوابة الكشاف والفرد (/member)"]
        WS["10 مساحات عمل تخصصية (/workspace/{role})"]
    end

    subgraph Services["طبقة الخدمات المجالية (11 Domain Services)"]
        S1["FeatureRegistryService"]
        S2["AuthorizationScopeService"]
        S3["SetupAndTemplatesService"]
        S4["MembershipAndTransferService"]
        S5["EducationAndPlanningService"]
        S6["AttendanceAndSafetyService"]
        S7["OperationsFinanceInventoryService"]
        S8["OpsBackupAndMigrationService"]
        S9["ReportEngineService (23 Reports)"]
        S10["NotificationService"]
        S11["AuditService"]
    end

    DB[("قاعدة البيانات العلائقية\nMySQL / SQLite (90+ جدول)")]

    Public --> Gate
    Gate --> Portals
    Portals --> Services
    Services --> DB
```

---

## بوابة التحقق ثلاثية الشروط (Three-Condition Authorization Flow)

```mermaid
sequenceDiagram
    actor User as المستخدم
    participant MW as Middleware Layer
    participant FR as FeatureRegistryService
    participant AZ as AuthorizationScopeService
    participant CTRL as Controller & Domain Service
    participant AUD as AuditService

    User->>MW: طلب HTTP / إجراء على مسار محمي
    MW->>MW: 1) التأكد من اكتمال التهيئة (/setup) ونشاط الحساب
    alt حساب معلّق أو مجمّد
        MW-->>User: تسجيل خروج فوري + توجيه إلى /login
    end
    MW->>FR: 2) فحص تفعيل الميزة (عالمياً + استثناء الوحدة)
    alt الميزة معطّلة
        FR-->>User: 403 Forbidden (شاشة feature-disabled)
    end
    MW->>AZ: 3) فحص الدور والنطاق (مجموعة / مرحلة / وحدة / ولي أمر موثّق)
    alt خارج النطاق أو فصل صلاحيات
        AZ-->>User: 403 Forbidden (حماية البيانات وعزل القُصّر)
    end
    MW->>CTRL: تنفيذ منطق الأعمال عبر Domain Service
    CTRL->>AUD: توثيق الأثر في AuditLog
    CTRL-->>User: استجابة آمنة + إشعار Toast
```

---

## خريطة البوابات الخمس ومساحات العمل العشر

| البوابة / المساحة | المسار الرئيسي | الميزات والقدرات الأساسية |
|---|---|---|
| **1. المدير الفائق (Super Admin)** | `/super-admin` | الصحة التشغيلية، سجل الميزات الـ 43 (`M01`–`M41`)، الباقات السبع، استثناءات الوحدات، الحسابات والدعوات، النسخ الاحتياطية (`OPS`)، قواعد الأتمتة، سجل الرقابة (`AuditLog`). |
| **2. إدارة المجموعة (Management)** | `/management` | المؤشرات التنفيذية، صندوق الاعتمادات الموحّد مع فصل الصلاحيات، الهيكل والمراحل والوحدات والطلائع والمواسم، الجوانب والمناهج والخطط والترقيات والشهادات، المالية والاشتراكات والمخازن والمعسكرات والاستيراد (`M41`)، وحزمة **الـ 23 تقريراً (`M36`)** مع تصدير CSV. |
| **3. بوابة القادة (Leader Portal)** | `/leader` | قمرة القيادة، جدولة الاجتماعات والفقرات، التنفيذ الحي، الحضور متعدد الوسائل (يدوي `M07` / QR `M08` / NFC `M09` / رمز مؤقت `M10` / العريف)، جولات التمام، التحقق من تسليم القُصّر، التقييم الفوري `M18`، تفتيش الجاهزية `M38`، المهام والاعتذار والتحويل للبديل `M16`/`M17`، وإصدار البطاقات `M04`. |
| **4. بوابة ولي الأمر (Parent Portal)** | `/parent` | حساب موحّد معزول لمتابعة الأبناء الموثّقين فقط (`GuardianLink`)، سجل الحضور، تقديم الأعذار، الموافقات والتصاريح، اقتراح التحديثات الصحية الخاضعة لمراجعة القائد، التواصل الرسمي `M35`، وشاشة السداد الزجاجية الموزّعة على الأبناء (`/parent/checkout` · `M28`). |
| **5. بوابة الكشاف والفرد (Member Portal)** | `/member` | البطاقة الكشفية الرقمية ثلاثية الأبعاد (`M04`)، التسجيل بالرمز المؤقت (`M10`)، رحلتي الكشفية والتقييم الذاتي قيد المراجعة (`M18`)، التسجيل في المعسكرات (`M22`)، وبلاغ الحماية السري المباشر. |
| **مساحات العمل العشر (§16)** | `/workspace/{role}` | `educational` (التربوي)، `administrative` (الإداري)، `financial` (المالي)، `quartermaster` (العهدة)، `safeguarding` (الحماية السرية المعزولة)، `training` (التأهيل)، `media` (الإعلام والأرشيف)، `camp_leader` (قائد المعسكر)، `attendance` (مسؤول الحضور)، `council` (مقرر المجالس). |

---

## مخطط علاقات البيانات المرجعي (Core ERD Overview)

```mermaid
erDiagram
    SCOUT_GROUPS ||--o{ AGE_STAGES : defines
    SCOUT_GROUPS ||--o{ SEASONS : runs
    SCOUT_GROUPS ||--o{ UNITS : organizes
    AGE_STAGES ||--o{ UNITS : categorizes
    UNITS ||--o{ SMALL_TEAMS : divides_into

    USERS ||--o| PEOPLE : owns_profile
    USERS ||--o{ USER_ROLES : holds_scoped_roles
    PEOPLE ||--o{ SCOUT_MEMBERSHIPS : tracks_history
    PEOPLE ||--o{ SCOUT_CARDS : carries_qr_nfc
    PEOPLE ||--o{ GUARDIAN_LINKS : links_parent_and_child

    SYSTEM_FEATURES ||--o{ UNIT_FEATURE_OVERRIDES : overrides_per_unit
    UNITS ||--o{ SCOUT_MEETINGS : schedules
    SCOUT_MEETINGS ||--o| ATTENDANCE_SESSIONS : opens
    ATTENDANCE_SESSIONS ||--o{ ATTENDANCE_RECORDS : records
    ATTENDANCE_SESSIONS ||--o{ CHILD_HANDOVERS : verifies_pickup

    SEASONS ||--o{ EDUCATIONAL_PLANS : plans
    SCOUT_MEETINGS ||--o{ MEETING_SEGMENTS : executes
    MEETING_SEGMENTS ||--o{ OPERATIONAL_TASKS : generates
    PEOPLE ||--o{ EVALUATIONS : assessed_in
    PEOPLE ||--o{ PROMOTION_NOMINATIONS : nominated_for

    SEASONS ||--o{ FEE_DEFINITIONS : defines
    PEOPLE ||--o{ MEMBER_DUES : billed_with
    PAYMENT_SUBMISSIONS ||--o| FINANCIAL_TRANSACTIONS : settles_into
    TREASURIES ||--o{ FINANCIAL_TRANSACTIONS : tracks_balance
    WAREHOUSES ||--o{ INVENTORY_ITEMS : stores
    INVENTORY_ITEMS ||--o{ CUSTODY_RECORDS : issued_as
```

---

## دورة حياة الميزات والباقات السبع (Feature Lifecycle)

```mermaid
stateDiagram-v2
    [*] --> Disabled : افتراضي للميزات الاختيارية
    Disabled --> Enabled : تفعيل مع فحص الاعتماديات (أو Cascade)
    Enabled --> PhasingOut : إيقاف ميزة بها التزامات مفتوحة (عهد / اشتراكات)
    Enabled --> Disabled : إيقاف فوري (دون التزامات معلّقة)
    PhasingOut --> Disabled : استكمال تسوية جميع الالتزامات
    PhasingOut --> Enabled : إعادة تفعيل بلا تكرار أو فقد تاريخ
    Disabled --> Enabled : تطبيق باقة تشغيلية (§78)
```

### الباقات التشغيلية الجاهزة
1. `org_foundation` — **الأساس التنظيمي**: الهوية، الهيكل، المواسم، وبوابتي ولي الأمر والفرد.
2. `weekly_ops` — **التشغيل الأسبوعي**: إضافة الاجتماعات، البطاقات، الحضور اليدوي وQR والرمز المؤقت، والتفتيش `M38`.
3. `educational_program` — **البرنامج التربوي**: الجوانب والمناهج وبنك الأنشطة والخطط والإسقاط والمهام `M12`–`M17`.
4. `scout_progression` — **التقدم الكشفي**: التقييم، الترقيات، الشارات، النقل العمري، الشهادات، والرعاية `M18`–`M21, M34, M40`.
5. `extended_field` — **العمل الميداني الموسع**: المعسكرات، المسابقات، خدمة المجتمع، السلامة الموسعة، وحجز المقرات `M22`–`M24, M32, M39`.
6. `institutional_admin` — **الإدارة المؤسسية**: تأهيل القادة، المجالس، المالية، الاشتراكات، المخازن، الزي، والمشتريات `M25`–`M31`.
7. `full_suite` — **التشغيل الكامل**: تفعيل جميع الميزات الـ 43 بما فيها المكتبة والأرشيف والتواصل والتقارير الـ 23 والموقع العام والاستيراد.

---

## نظام التصميم والواجهات (`ummah-glass-ui`)

يعتمد المشروع على مهارة التصميم القابلة لإعادة الاستخدام [ummah-glass-ui](.agents/skills/ummah-glass-ui/SKILL.md) المكيّفة بالكامل للعربية `RTL` والمستوحاة من 7 حزم UI متكاملة:

| الحزمة | الاستخدام داخل المنظومة | المكون البرمجي |
|---|---|---|
| **Dashboard V63** | الصدفة الزجاجية لجميع البوابات (شريط جانبي قابل للطي، شبكة Bento، بحث `⌘K`، شريط الحضور الحي العائم) | `components/layouts/glass.blade.php` |
| **Lamp Login V5** | شاشة تسجيل الدخول وتفعيل الدعوات بمصباح تفاعلي و3 ألوان إضاءة وصوت نقر وزر وصول سهل | `components/glass/lamp-login.blade.php` |
| **Liquid Glass Hero** | الموقع التعريفي الاختياري (`M37`) وطلبات الانضمام والتحقق من الشهادات | `components/glass/hero.blade.php` |
| **Glassy Footer** | تذييل زجاجي موحّد مع مؤشر الحالة الحية وشعار أُمّة المائي | `components/glass/footer.blade.php` |
| **Hanging Cards** | البطاقة الكشفية الرقمية القابلة للقلب ثلاثي الأبعاد (`M04`) مع 4 سمات ورمز QR وNFC دون تسريب بيانات حساسة | `components/glass/hanging-card.blade.php` |
| **Glassy Checkout V2** | شاشة سداد ولي الأمر الموزّع على عدة أبناء مع بطاقة مائلة ثلاثية الأبعاد وزر الضغط المطوّل (`M28`) | `components/glass/checkout.blade.php` |
| **Basketball Upload** | أداة رفع إثباتات الدفع والمرفقات بالسحب والإفلات مع بديل وصول قياسي فوري | `components/glass/hoop-upload.blade.php` |

---

## متطلبات التشغيل والتثبيت (Installation & Setup)

### المتطلبات
- **PHP 8.3+** مع إضافات `pdo_mysql`, `pdo_sqlite`, `mbstring`, `openssl`, `fileinfo`
- **Composer 2+**
- **Node.js 20+** و **NPM**
- **MySQL 8+ / MariaDB** (أو SQLite للبيئة الاختبارية)

### خطوات التشغيل السريع

```bash
# 1. استنساخ المستودع وتثبيت حزم PHP و Node
composer install
npm install

# 2. إعداد ملف البيئة ومفتاح التشفير
cp .env.example .env
php artisan key:generate

# 3. ترحيل قاعدة البيانات (أكثر من 60 جدولاً منظّماً في 6 ترحيلات متماسكة)
php artisan migrate

# 4. ربط التخزين العام وبناء حزم الواجهة (Tailwind v4 + Vite 8)
php artisan storage:link
npm run build

# 5. تشغيل الخادم المحلي
php artisan serve
```

> **عند فتح النظام للمرة الأولى (`http://localhost:8000`)**:
> سيتم تحويلك تلقائياً إلى معالج التهيئة الأولية النظيف **`/setup`** لإنشاء حساب المدير الفائق واختيار باقة التشغيل والقوالب المرجعية الاختيارية — دون إدخال أي بيانات أعضاء وهمية.

---

## الاختبارات والتحقق (Automated Testing & Code Quality)

تغطي اختبارات **Pest 4** دورة التهيئة النظيفة، حوكمة الـ 43 ميزة، استثناءات الوحدات، العزل الأمني لأولياء الأمور وحماية القُصّر، عزل بلاغات الحماية، الحضور متعدد الوسائل ومنع التكرار، تسليم الأطفال، الجولات الطارئة، الخطط والمهام والاعتذار والتحويل، الشارات عند نفاد المخزون، النقل العمري المجدول، السداد الموزّع للخزينة، العهد، الاستيراد، إغلاق الموسم، والتصدير المقيّد للتقارير الـ 23.

```bash
# تشغيل جميع اختبارات Pest (تعمل على SQLite :memory: بسرعة عالية)
php artisan test --compact

# فحص وتنسيق شيفرة PHP وفق معايير Laravel Pint
vendor/bin/pint --dirty --format agent

# إعادة بناء الواجهة الأمامية
npm run build
```

---

## هيكل المشروع (Project Structure)

```text
├── .agents/skills/ummah-glass-ui/   # مهارة نظام التصميم Liquid Glass RTL
├── app/
│   ├── Enums/                       # 16 تعداداً (PHP 8.3 Backed Enums)
│   ├── Http/
│   │   ├── Controllers/             # متحكمات التهيئة، البوابات الـ 5، والمساحات الـ 10 والتنظيم والتربية والميدان
│   │   └── Middleware/              # بوابة التهيئة، الصيانة ومعاينة الدور، نشاط الحساب، الميزات، البوابات
│   ├── Models/                      # نماذج Eloquent لجميع الجداول والعلاقات
│   └── Services/                    # 15 خدمة مجالية تشمل المثبّت الحقيقي، WhatsCRM، QR، والنسخ الاحتياطي
├── database/migrations/             # 8 ترحيلات شاملة متوافقة مع MySQL و SQLite
├── public/assets/ui/                # خلفيات وخطوط وأيقونات حزم Liquid Glass
├── resources/
│   ├── css/
│   │   ├── ummah-glass.css          # متغيرات وأنماط الـ 7 حزم مع دعم RTL والسمات الـ 6
│   │   └── lamp-login-v5.css        # أنماط مسرح المصباح والزجاج الكاوستيك لصفحة الدخول
│   ├── js/
│   │   ├── ummah-glass.js           # تفاعلات القوائم و⌘K والماسح الحي والاختيار الجماعي للميزات والأتمتة
│   │   └── lamp-login-v5.js         # فيزياء سلسلة السحب (Verlet) وطيات المصباح والصوت والغبار
│   └── views/                       # قوالب Blade ومكونات Glass لجميع البوابات وصفحات الطباعة والمعسكرات
├── routes/web.php                   # مسارات المنظومة (إجمالي 260 مساراً مسجلاً في التطبيق)
└── tests/Feature/                   # حزم اختبارات القبول والأمان الشاملة (Pest)
```

---

## الخصوصية والأمان وحماية القُصّر

- **عزل كامل لبلاغات الحماية (`M32`)**: محتوى البلاغات مشفّر (`encrypted` cast) ومقيّد بمسؤول الحماية المعيّن والمبلّغ فقط، مع منع تلقائي لأي شخص يرد اسمه كموضوع للبلاغ حتى لو حمل دوراً قيادياً.
- **حماية بيانات القُصّر**: الموقع التعريفي العام (`M37`) والتحقق من الشهادات (`M34`) والبطاقة الكشفية (`M04`) لا تكشف أبداً أي بيانات طبية أو عائلية أو أرقام هواتف أو عناوين.
- **عزل أولياء الأمور**: التحقق الصارم عبر `GuardianLink` الموثّق يمنع أي ولي أمر من الوصول لبيانات طفل آخر عبر الروابط المباشرة أو الطلبات البرمجية (`403 Forbidden`).
- **تأمين المخرجات**: جميع قوالب Blade تستخدم التهريب التلقائي `{{ ... }}` لمنع ثغرات XSS، مع حماية CSRF وتوليد جلسات جديدة عند تسجيل الدخول والخروج.

---

## سجل الإصدارات والتحديثات (Changelog / Release History)

### `v2.0.1` — صفحة ماسح وفحص البطاقات التفاعلي على `/cards/decode-qr` وتقييد مسارات `{card}` (2026-12-20)
- **إصلاح خطأ `405 Method Not Allowed` وتوفير واجهة فحص البطاقات ([routes/web.php](routes/web.php)، [ScoutCardController.php](app/Http/Controllers/ScoutCardController.php)، و[scanner.blade.php](resources/views/cards/scanner.blade.php))**:
  - إضافة المسار `GET /cards/decode-qr` (`cards.scanner`) لعرض شاشة تفاعلية لفحص بطاقات `QR` و`NFC` و`USB` مع الوصول السريع لجلسات الحضور المفتوحة بدلاً من رمي خطأ `405`.
  - إضافة نقطة الفحص `POST /cards/lookup` (`cards.lookup`) للتحقق الفوري من حالة البطاقة (نشطة / غير نشطة / مفقودة مع تنبيه أمني فوري `lost_alarm`).
  - تقييد جميع مسارات `{card}` بـ `->whereNumber('card')` لمنع تداخل `DELETE /cards/{card}` مع المسارات النصية مثل `/cards/decode-qr`.
- **التحقق والاختبارات**: إضافة اختبارات `GET /cards/decode-qr` و`POST /cards/lookup` في [CardsQrNfcAndAttendanceControlsTest.php](tests/Feature/CardsQrNfcAndAttendanceControlsTest.php)، واجتياز كامل اختبارات المنصة (`33` اختباراً / `466` تحققاً) عبر Pest 4.

### `v2.0.0` — مثبّت الاستضافة وcPanel الحقيقي (فحص الصلاحيات، قاعدة البيانات، بناء المخطط، وحزمة التثبيت ZIP) (2026-12-13)
- **خدمة التثبيت والفحص المسبق ([SystemInstallerService.php](app/Services/SystemInstallerService.php)، [SetupController.php](app/Http/Controllers/SetupController.php)، و[wizard.blade.php](resources/views/setup/wizard.blade.php))**:
  - **فحص جاهزية السيرفر (`runPreflightChecks`)**: التحقق التلقائي من إصدار PHP (`8.2+`)، إضافات الخادم (`pdo`, `pdo_mysql`, `pdo_sqlite`, `mbstring`, `openssl`, `gd`, `curl`, `zip`, `fileinfo`, إلخ)، صلاحيات الكتابة للمجلدات الحرجة (`.env`, `storage/`, `storage/framework/*`, `storage/logs/`, `bootstrap/cache/`)، وتوفر أصول Vite المبنية.
  - **تهيئة قاعدة البيانات وبناء الجداول تلقائياً**: إدخال بيانات الاتصال (`MySQL / MariaDB` أو `SQLite`) مع زر **اختبار الاتصال الحي قبل البناء (`POST /setup/test-db`)** عبر `PDO` مباشرة، ثم الكتابة الآمنة في `.env` (مع توليد `APP_KEY` تلقائياً والهروب السليم لكلمات المرور الخاصة)، وتبديل الاتصال في نفس الطلب، وتنفيذ `php artisan migrate --force` لبناء كامل الـ Schema الـ 60+ جدولاً، وربط `storage:link`، وإنشاء حساب المدير الفائق، وختم بصمات الترحيلات `SHA-256`.
- **حماية الإقلاع قبل التثبيت وتوافق cPanel ([public/index.php](public/index.php)، [.htaccess](.htaccess)، [AppServiceProvider.php](app/Providers/AppServiceProvider.php)، و[SetupAndTemplatesService.php](app/Services/SetupAndTemplatesService.php))**:
  - توليد تلقائي لملف `.env` مبدئي بمفتاح `APP_KEY` جديد على الاستضافات النظيفة عند أول زيارة للموقع، مع تحويل مؤقت آمن لجلسات التخزين (`file`) قبل وجود جدول `sessions` لمنع أخطاء `500` تماماً، ثم ترقيتها إلى `database` فور انتهاء التثبيت.
  - إضافة ملف [.htaccess](.htaccess) في الجذر لتمرير الطلبات تلقائياً إلى `public/` مع حماية `.env` و`storage/` و`vendor/` و`.git` من الوصول المباشر على استضافات cPanel.
- **حزمة النشر النظيفة لأول مرة (`UMMAH-Scout-v2.0.0-cpanel.zip`)**: توليد نسخة ZIP نظيفة جاهزة للرفع وفك الضغط مباشرة على cPanel متضمنةً `vendor/` وأصول `public/build/` دون `.env` محلي أو `node_modules/` أو `public/hot` أو ملفات التطوير.
- **التحقق والاختبارات**: إضافة اختبارات المثبّت الكاملة في [SetupAndFeatureGovernanceTest.php](tests/Feature/SetupAndFeatureGovernanceTest.php)، واجتياز كامل اختبارات المنصة (`33` اختباراً / `458` تحققاً) عبر Pest 4.

### `v1.9.0` — منظومة إشعارات SWATLAP WhatsCRM وقوالب الرسائل وOTP واستعادة كلمة المرور (2026-12-13)
- **دمج عميل SWATLAP WhatsCRM API v1 ومخزن الإعدادات المشفّرة ([SwatlapWhatsCrmClient.php](app/Services/SwatlapWhatsCrmClient.php)، [WhatsAppService.php](app/Services/WhatsAppService.php)، و[services.php](config/services.php))**:
  - دمج SDK الربط الخارجي (`X-App-Id` + `Authorization: Bearer`) مع دعم كامل لتكوين القيم من واجهة السوبر أدمن أو من `.env` (`WHATSCRM_API_URL`، `WHATSCRM_APP_ID`، `WHATSCRM_APP_KEY`، `WHATSCRM_WEBHOOK_SECRET`، `WHATSCRM_COUNTRY_CODE`).
  - تشفير `APP_KEY` و`WEBHOOK_SECRET` عبر `Crypt::encryptString` مع الإبقاء التلقائي على المفاتيح المحفوظة عند تحديث القوالب، وتطبيع أرقام الهواتف المحلية والدولية تلقائياً.
  - إضافة ترحيل ونماذج تتبع مستقلة ([create_whatsapp_otps_and_dispatches_tables](database/migrations/2026_12_13_023937_create_whatsapp_otps_and_dispatches_tables.php)، [WhatsappOtp.php](app/Models/WhatsappOtp.php)، و[WhatsappDispatch.php](app/Models/WhatsappDispatch.php)).
- **شاشة المدير الفائق لإعدادات الربط والقوالب وتتبع التوصيل ([whatsapp.blade.php](resources/views/super-admin/whatsapp.blade.php) و[SuperAdminController.php](app/Http/Controllers/SuperAdminController.php))**:
  - صفحة `/super-admin/whatsapp` لإدارة الخانات الثلاث (`WHATSCRM_API_URL`, `WHATSCRM_APP_ID`, `WHATSCRM_APP_KEY`)، وزر **فحص الاتصال واستهلاك الحصة (`GET /application` و`/usage`)**، واختبار الإرسال المباشر، وسجل تتبع الحالات (`pending`, `accepted`, `delivered`, `read`, `failed`).
  - **9 قوالب رسائل عربية قابلة للتعديل والتعطيل الفردي**: الترحيب وتفعيل الحساب (`welcome_account`)، رابط الدعوة (`invite_link`)، دخول OTP (`otp_login`)، استعادة كلمة المرور (`password_reset_otp`)، التذكير بالمهام (`task_reminder`)، إشعارات البوابة (`portal_notification`)، تنبيهات السلامة العاجلة (`urgent_safety_alert`)، إشعار حضور الكشاف (`attendance_notice`)، وتذكير الاشتراكات (`due_reminder`).
- **الأحداث التلقائية ونسيت كلمة المرور وOTP والويبهوك الموقّع ([AuthController.php](app/Http/Controllers/AuthController.php)، [NotificationService.php](app/Services/NotificationService.php)، [MembershipAndTransferService.php](app/Services/MembershipAndTransferService.php)، [OpsBackupAndMigrationService.php](app/Services/OpsBackupAndMigrationService.php))**:
  - ربط الإشعارات، الترحيب عند قبول الدعوة أو الانضمام، إرسال روابط الدعوة، والتذكير بالمهام غير المؤكدة/المتأخرة تلقائياً عبر WhatsCRM.
  - بناء شاشات **نسيت كلمة المرور عبر OTP واتساب** (`/forgot-password`) و**الدخول السريع عبر OTP واتساب** (`/login/otp`) بتصميم `Lamp Login V5` في [forgot-password.blade.php](resources/views/auth/forgot-password.blade.php) و[otp-login.blade.php](resources/views/auth/otp-login.blade.php).
  - استقبال تحديثات حالة الرسائل (`POST /webhooks/whatscrm`) مع التحقق الصارم من التوقيع عبر `X-WhatsCRM-Signature`.
- **التحقق والاختبارات**: إضافة حزمة [WhatsCrmNotificationsAndOtpTest.php](tests/Feature/WhatsCrmNotificationsAndOtpTest.php) (`2` اختبار شامل)، واجتياز كامل اختبارات المنصة (`32` اختباراً / `439` تحققاً) عبر Pest 4.

### `v1.8.0` — منح المدير الفائق (`Super Admin`) وصولاً شاملاً لكافة البوابات والمساحات والبيانات (2026-12-13)
- **تعميم صلاحيات المدير الفائق ([User.php](app/Models/User.php) و[AuthorizationScopeService.php](app/Services/AuthorizationScopeService.php))**:
  - جعل `User::hasRole()` و`User::hasAnyRole()` تمنح صلاحية جميع الأدوار لحساب `is_super_admin = true`، وإرجاع جميع البوابات الخمس (`PortalType::cases()`) في `User::availablePortals()` لتظهر مباشرة في مبدّل البوابات الجانبي ومركز `/portal`.
  - فتح `canAccessPortal()` و`canViewChildAsGuardian()` و`canViewSafeguardingReport()` أمام المدير الفائق للوصول المباشر لجميع البوابات والمساحات والتقارير والملفات دون عوائق `403`، مع الإبقاء على وضع معاينة الدور (`RolePreviewSession`) للقراءة فقط وتقييد بلاغات الحماية أثناء المعاينة المعلنة.
- **فتح المساحات الـ 10 ومعاينة بوابتي ولي الأمر والكشاف ([WorkspaceController.php](app/Http/Controllers/WorkspaceController.php)، [ParentPortalController.php](app/Http/Controllers/ParentPortalController.php)، [MemberPortalController.php](app/Http/Controllers/MemberPortalController.php)، [PortalController.php](app/Http/Controllers/PortalController.php)، [LeaderController.php](app/Http/Controllers/LeaderController.php))**:
  - فتح مساحة العمل التخصصية العاشرة (`/workspace/safeguarding`) أمام المدير الفائق مع بقائها مقفولة أمام الأدوار غير المخوّلة (`group_leader`).
  - عرض بيانات الكشافة والالتزامات المالية تلقائياً للمدير الفائق في `/parent` و`/parent/checkout` عند عدم ارتباطه بأبناء شخصيين، وفتح مهام القادة وإشعارات البوابة وتقارير البطاقات للمدير الفائق.
- **التحقق والاختبارات**: إضافة اختبار شمولية وصول المدير الفائق في [PortalsAuthorizationAndSecurityTest.php](tests/Feature/PortalsAuthorizationAndSecurityTest.php)، واجتياز كامل اختبارات المنصة (`30` اختباراً / `386` تحققاً) عبر Pest 4.

### `v1.7.0` — توضيح حالة وآلية قواعد الأتمتة وشرط الإيقاف (§72) وتفعيلها وتعطيلها فردياً وجماعياً (2026-12-13)
- **تطوير محرك قواعد الأتمتة ([OpsBackupAndMigrationService.php](app/Services/OpsBackupAndMigrationService.php) و[SuperAdminController.php](app/Http/Controllers/SuperAdminController.php))**:
  - إضافة مسارَي `POST /super-admin/automations/{rule}/toggle` (`super-admin.automations.toggle`) و`POST /super-admin/automations/bulk` (`super-admin.automations.bulk`) مع تسجيل `AuditLog` (`automation.toggled` و`automation.bulk_updated`).
  - تطبيق حماية إلزامية لقواعد السلامة والنظام الأربعة (`consent_missing`, `roll_call_incomplete`, `backup_failed`, `scheduled_job_failed`) بحيث لا يمكن تعطيلها، ومنع تشغيل أي قاعدة اختيارية معطّلة قبل إعادة تفعيلها.
  - توسيع الفحص المباشر للبيانات ليشمل `task_unconfirmed`, `prep_overdue`, `consent_missing`, `consecutive_absences`, `backup_failed`, و`scheduled_job_failed`، وتوصيف كل قاعدة من الـ `28` قاعدة بين **فحص دوري ومباشر** و**رصد سلامة إلزامي** و**قاعدة حدثية لحظية**.
- **واجهة بوابة المدير الفائق ([system.blade.php](resources/views/super-admin/system.blade.php) و[ummah-glass.js](resources/js/ummah-glass.js))**:
  - تحديث مؤشر القواعد في الأعلى ليُظهر عدد القواعد الشغّالة فعلياً من إجمالي `28` قاعدة وعدد المعطّلة والإلزامية.
  - توسيع قسم **قواعد الأتمتة وشرط الإيقاف (§72)** لعرض: شارة الحالة (**شغّالة ومفعّلة** / **معطّلة**)، شارة آلية التشغيل، شرط التفعيل والإجراء والمستلم، شرط الإيقاف (§72)، وقت وملخص آخر تنفيذ، زر **تفعيل / تعطيل** لكل قاعدة اختيارية، وشريط تصفية وبحث وتحكم جماعي (**تفعيل الكل** / **تفعيل المختار فقط (+ الإلزامية)** / **تعطيل كل الاختيارية**).
- **التحقق والاختبارات**: إضافة اختبارات قواعد الأتمتة والتحكم في التعطيل في [BackupAndMigrationCenterTest.php](tests/Feature/BackupAndMigrationCenterTest.php)، واجتياز كامل اختبارات المنصة (`29` اختباراً / `351` تحققاً) عبر Pest 4.

### `v1.6.0` — التحكم الجماعي والانتقائي في الميزات مع حماية الأساسيات (`/super-admin/features`) (2026-12-13)
- **التحكم الجماعي في سجل الميزات ([FeatureRegistryService.php](app/Services/FeatureRegistryService.php) و[SuperAdminController.php](app/Http/Controllers/SuperAdminController.php))**:
  - إضافة مسار `POST /super-admin/features/bulk` (`super-admin.features.bulk`) ومنهجية `applyBulkSelection()` داخل معاملة قاعدة بيانات (`DB::transaction`) مع توثيق كامل في `AuditLog` (`feature.bulk_updated`).
  - دعم أوضاع التشغيل الثلاثة مع **حماية صارمة وإلزامية للميزات الأساسية (`CORE`, `ORG`, `OPS`)** التي تبقى مفعّلة دائماً في كل الأوضاع:
    1. **تفعيل الكل (`enable_all`)**: تفعيل كافة الميزات الـ `43` دفعة واحدة.
    2. **تفعيل المختار فقط (`enable_selected_only`)**: تفعيل الميزات المحددة بالجدول مع حل وتفعيل متطلباتها التبعية تلقائياً (`auto_resolved_dependencies`) وإيقاف الميزات الاختيارية غير المختارة.
    3. **تعطيل الكل (`disable_all`)**: إيقاف جميع الميزات الاختيارية (`M01`–`M41`) مع بقاء الميزات الأساسية مفعّلة دون مساس.
  - إضافة خيار احترام **الإيقاف التدريجي (`respect_phasing_out`)** للميزات ذات الالتزامات المفتوحة بدلاً من التعطيل الفوري عند الحاجة.
- **الواجهة التفاعلية في بوابة المدير الفائق ([features.blade.php](resources/views/super-admin/features.blade.php) و[ummah-glass.js](resources/js/ummah-glass.js))**:
  - إضافة عمود تحديد الميزات بالجدول مع قفل الميزات الأساسية (`is_core`) كإلزامية، وأزرار تحديد سريعة (تحديد الكل / إلغاء التحديد / تحديد المفعّلة حالياً)، وبحث لحظي بالرمز والاسم، وعدّاد حي للميزات المختارة والمفعّلة.
- **التحقق والاختبارات**: توسيع [SetupAndFeatureGovernanceTest.php](tests/Feature/SetupAndFeatureGovernanceTest.php) (`6` اختبارات / `55` تحققاً)، واجتياز كامل اختبارات المنصة (`28` اختباراً / `325` تحققاً) عبر Pest 4.

### `v1.5.0` — منظومة البطاقات الكشفية الكاملة (QR / NFC) والماسح الحي والتحديد الجماعي للحضور (2026-12-13)
- **محرك QR القياسي ومسح البطاقات من الحساب والملف الشخصي ([QrCodeService.php](app/Services/QrCodeService.php) و[ScoutCardController.php](app/Http/Controllers/ScoutCardController.php))**:
  - توليد رموز **QR ISO قياسية بصيغة SVG** جاهزة للطباعة والمسح الفوري عبر مكتبة `chillerlan/php-qrcode` مع نقطة نهاية خادمية لفك تشفير صور الكاميرا (`/cards/decode-qr`) للمتصفحات التي لا تدعم `BarcodeDetector`.
  - إضافة شاشة تعديل الحساب وإدارة البطاقات في بوابة المدير الفائق (`/super-admin/accounts/{user}/edit` — [account-edit.blade.php](resources/views/super-admin/account-edit.blade.php)) مع الربط التلقائي بملف شخصي (`Person`) وإتاحة تسجيل بطاقة **QR فقط** أو **NFC فقط** أو **الاثنين معاً**.
  - دمج المكوّن التفاعلي الموحّد [card-manager.blade.php](resources/views/components/glass/card-manager.blade.php) في تعديل الحساب والملف الكشفي وسجل الوحدة [roster.blade.php](resources/views/leader/roster.blade.php) مع دعم **المسح المباشر بالكاميرا (QR)**، **Web NFC عبر Chrome Android**، وقارئ **USB HID**.
  - تغطية كاملة لدورة حياة البطاقة: **إصدار بطاقات إضافية أو بديلة** مع منع تكرار المعرفات، **تحديث NFC UID**، **تعطيل مؤقت (`suspended`)**، **إعادة تنشيط (`active`)**، **بلاغ فقدان (`lost`)**، و**حذف نهائي آمن (`DELETE /cards/{card}`)** يحافظ على سجلات الحضور عبر `nullOnDelete`.
- **الماسح الحي للحضور والتنبيه الفوري للبطاقة المفقودة والتحديد الجماعي ([meeting-live.blade.php](resources/views/leader/meeting-live.blade.php) و[AttendanceAndSafetyService.php](app/Services/AttendanceAndSafetyService.php))**:
  - إضافة وحدة المسح الحي المباشر بالاجتماع (`data-scanner-mode="attendance"`) عبر AJAX JSON بدون إعادة تحميل الصفحة مع نغمات صوتية وتحديث فوري لحالة العضو في الجدول.
  - تفعيل **إنذار أمني عاجل (`lost_alarm`)** مع إشعار إلزامي للسوبر أدمن وسجل رقابة (`card.lost_scanned_attempt`) عند مسح أي بطاقة مبلغ عن فقدانها.
  - إضافة أزرار سريعة لتسجيل الحالة الفردية (حاضر / متأخر / غائب بعذر مع السبب / غائب بدون عذر / معفى / غادر مبكراً)، بالإضافة إلى **أزرار التحديد الجماعي لجميع المتبقين غير المحسومين** (`/leader/attendance/{session}/mark-remaining`) كغائبين بدون عذر أو بعذر مشترك أو حاضرين أو معفيين، وتصحيح خيار حصر العريف إلى `patrol_bulk`.
- **التحقق والاختبارات**: إضافة [CardsQrNfcAndAttendanceControlsTest.php](tests/Feature/CardsQrNfcAndAttendanceControlsTest.php) (`4` اختبارات / `54` تحققاً)، واجتياز جميع الاختبارات (`27` اختباراً / `297` تحققاً) عبر Pest 4.

### `v1.4.0` — استكمال التغطية الوظيفية الكاملة لوثيقة المتطلبات (`215` مساراً) (2026-12-13)
- **طبقة الحوكمة والأمان السوبر أدمن ([EnsureOperationalAccess.php](app/Http/Middleware/EnsureOperationalAccess.php) و[SuperAdminController.php](app/Http/Controllers/SuperAdminController.php))**:
  - تفعيل **وضع الصيانة العام (`503 Maintenance`)** برسالة قابلة للتخصيص مع استثناء السوبر أدمن، وتنظيف الذاكرة المؤقتة الآمنة، وإغلاق الحوادث التشغيلية الموثّق.
  - تفعيل **معاينة الدور المعلنة للقراءة فقط (`RolePreviewSession`)** مع حظر التعديلات وعزل بلاغات الحماية السرية أثناء المعاينة، بالإضافة إلى إلغاء جلسات الحسابات النشطة، تجديد روابط الدعوات، مسودات تغيير الميزات ومعاينة أثرها (`FeatureDraft`)، حماية آخر حساب سوبر أدمن/قائد مجموعة من التعطيل، وإدارة أجهزة الحضور (`AttendanceDevice`)، وتشغيل قواعد الأتمتة الـ 28 فعلياً.
- **التنظيم والأفراد والملفات والإعدادات ([GroupOrganizationController.php](app/Http/Controllers/GroupOrganizationController.php))**:
  - الإدخال الإداري المباشر للأفراد مع كشف التكرار التلقائي، صفحة **الملف الكشفي الموحد (`management/people/{person}`)**، التحولات الكشفية (الإجازة المؤقتة، الانسحاب مع كشف العهد والمستحقات، العودة بنفس الرقم)، ربط الأسرة وأولياء الأمور وقيود الحماية، وخطط الرعاية التربوية (`M40`).
  - تعريف وإعدادات المجموعة عبر مسودات وتقارير أثر (`SettingDraft`)، إدارة الإدارات واللجان والمقرات وحجز المساحات بدون تعارض زمني (`M39`)، دورة التكليفات التنظيمية (`OrganizationalAssignment`) وإيقاف الصلاحيات عند انتهائها، مسودات إعادة تشكيل الوحدات (`UnitReorgDraft`)، والرفض/الاستكمال/التأجيل لطلبات الانضمام والنقل العمري.
- **التربية والمناهج والخطط والشارات والبطاقات ([EducationHubController.php](app/Http/Controllers/EducationHubController.php))**:
  - بناء الجوانب والمناهج والمستويات والمهارات والشارات والمراسم (`Ceremony`) واستبدال الشهادات، وبنك الأنشطة والقوالب (`M13` — اقتراح/اعتماد/نسخ للاجتماع).
  - منشئ الخطط التربوية (`M14`/`M15`) بالأهداف والبنود وفحص الأوزان، ومعاينة واعتماد **إسقاط الخطة على التقويم**، ونماذج التحضير (`M16`/`M17`)، واعتماد التقييم الذاتي ومصفوفة التقييم الجماعي وتصحيح التقييمات والفقرات العلاجية الفورية (`M18`–`M20`)، وإضافة **بطاقة الطباعة المادية بـ QR (`cards/{card}/print`)** وطلبات الفرد وعريف الطليعة.
- **المعسكرات والمالية والمخازن والمجالس والمنافسات والإعلام ([FieldOpsController.php](app/Http/Controllers/FieldOpsController.php) و[workspaces/show.blade.php](resources/views/workspaces/show.blade.php))**:
  - **الميدان والحضور**: سلاسل الاجتماعات الدورية، إغلاق الاجتماع الميداني المشروط بإغلاق جولات التمام، تصحيح الحضور المسبب، مزامنة الحضور دون اتصال، تحويل بنود التفتيش (`M38`) إلى مهام، ومتابعات الغياب، وملف القائد القيادي وتقديم المؤهلات (`M25`).
  - **العمليات المتكاملة**: لوحة المعسكرات الكاملة (`/camps/{camp}` المبيت والمواصلات والإعاشة والبرنامج والإغلاق)، المنافسات ونقاط الطلائع والاعتراضات (`M23`)، خدمة المجتمع (`M24`)، المجالس والقرارات وتحويلها لمهام (`M26`)، الخزائن والقيود وعكسها والإيصالات القابلة للطباعة والميزانيات والتبرعات النقدية والعينية (`M27`)، الإعفاءات (`M28`)، المشتريات والسلف (`M31`)، العهد والصيانة والجرد والزي (`M29`–`M30`)، المكتبة والأرشيف المشروط بموافقات النشر للقُصّر (`M33`)، والإعلانات الموجهة وتأكيد القراءة والرد على الرسائل (`M35`) عبر البوابات ومساحات العمل الـ `10` التفاعلية.
- **التحقق الشامل**: إضافة حزمة اختبارات القبول [FullSpecificationAcceptanceTest.php](tests/Feature/FullSpecificationAcceptanceTest.php) (`23` اختباراً / `243` تحققاً عبر Pest 4).

### `v1.3.0` — مركز النسخ الاحتياطي والاستعادة ومراقب الترحيلات ببصمة SHA-256 (2026-12-13)
- **منظومة النسخ الاحتياطي الفعلية وإعدادات الجدولة والاحتفاظ ([OpsBackupAndMigrationService.php](app/Services/OpsBackupAndMigrationService.php))**:
  - إنشاء لقطات قاعدة بيانات JSON كاملة مع التحقق الفعلي عبر بصمة `SHA-256` وحجم الملف الفعلي وتخزينها بأمان على قرص التخزين المحلي.
  - إضافة إمكانية **التحميل (`Download`)**، **فحص السلامة (`Verify`)**، و**الاستعادة الكاملة (`Restore`)** بترتيب طوبولوجي للجداول يحترم المفاتيح الأجنبية عبر MySQL وSQLite مع أخذ نسخة أمان تلقائية (`PRE-RST`) قبل أي استعادة.
  - إضافة إعدادات التحكم في **دورية النسخ التلقائي** (`hourly`, `every_6_hours`, `every_12_hours`, `daily`, `weekly`, `manual`)، **عدد النسخ المحتفظ بها (`Retention Count`)** مع الحذف التلقائي للأقدم، وأمر `php artisan ops:backup-check` المجدول في [routes/console.php](routes/console.php).
- **مركز الترحيلات وبصمات الملفات لاكتشاف تعديلات وترقيات الإصدارات ([MigrationFingerprint.php](app/Models/MigrationFingerprint.php))**:
  - مسح تلقائي لملفات `database/migrations/*.php` ومقارنتها بجدول `migrations` وبصمة `SHA-256` المسجلة في جدول `migration_fingerprints`.
  - تمييز فوري للملفات **الجديدة (`Pending`)**، **المعدّلة بعد التنفيذ (`Modified ⚠️`)**، غير المختومة (`Unbaselined`)، والمفقودة، مع إتاحة **تنفيذ الترحيلات الجديدة مع نسخة أمان تلقائية** أو **إعادة تطبيق الملفات المعدّلة (`Re-apply`)** أو اعتماد بصمتها عبر بوابة المدير الفائق [system.blade.php](resources/views/super-admin/system.blade.php).
- **اختبارات القبول الآلية**: إضافة [BackupAndMigrationCenterTest.php](tests/Feature/BackupAndMigrationCenterTest.php) (`17` اختباراً / `171` تحققاً عبر Pest 4).

### `v1.2.0` — إعادة بناء شاشة تسجيل الدخول `Lamp Login V5` (2026-12-13)
- **مطابقة بصرية وتفاعلية 100% لحزمة `ui/lamp-login-v5`** مع دعم العربية `RTL` في [lamp-login-v5.css](resources/css/lamp-login-v5.css)، [lamp-login-v5.js](resources/js/lamp-login-v5.js)، و[lamp-login.blade.php](resources/views/components/glass/lamp-login.blade.php):
  - بناء المصباح ثلاثي القوائم الكامل (خشب الجوز + الأكمام النحاسية + القوس العلوي والفتيل + سلك الكهرباء + طيات المظلة المحسوبة هندسياً).
  - محرك فيزياء **Verlet (`14` خرزة)** لسلسلة السحب ومقبض الخشب مع التفاعل بالسحب أو النقر أو لوحة المفاتيح وارتداد المصباح عند التبديل.
  - محرك جزيئات الغبار العائمة في مخروط الضوء (`<canvas class="dust">`)، اليراعات الليلية (`<canvas class="fireflies">`)، ومضات البوكيه (`bokeh`)، وتوليف صوت المفتاح الميكانيكي عبر Web Audio API.
  - بطاقة الدخول الزجاجية بتأثير الكاوستيك المائل الثلاثي الأبعاد وميول تتبع المؤشر (`--rx`, `--ry`, `--mx`, `--my`) مع منتقي ألوان الإضاءة الثلاثة (`Tungsten / Ember / Frost`) وزر إظهار كلمة المرور ومؤشر `Caps Lock`.

### `v1.1.0` — مراجعة الاستعلامات، التحسينات الأمنية، والتوثيق المؤسسي (2026-12-13)
- **إصلاحات قاعدة البيانات والعلاقات (MySQL & SQLite Parity)**:
  - تصحيح استعلام المراحل والوحدات النشطة في [PublicController.php](app/Http/Controllers/PublicController.php) لاستخدام `status = 'active'` وعرض جميع المراحل النشطة في الصفحة التعريفية.
  - تصحيح مرجع `scout_meeting_id` في شريط الجلسة النشطة بالقالب الرئيسي [glass.blade.php](resources/views/components/layouts/glass.blade.php)، وعلاقة `segments.aspect` في [LeaderController.php](app/Http/Controllers/LeaderController.php).
  - إضافة علاقات `AuditLog::actor()`، `AutomationRule::executions()`، `SystemBackup::creator()`، وتوافق `whereDate()` في `Person::verifiedGuardianLinks()`.
  - التحرير التلقائي لحجوزات المقرات (`VenueBooking`) عند إلغاء أي اجتماع كشفي في [AttendanceAndSafetyService.php](app/Services/AttendanceAndSafetyService.php).
  - توحيد مفاتيح التصدير وحساب المتبقي في [ReportEngineService.php](app/Services/ReportEngineService.php) و[ManagementController.php](app/Http/Controllers/ManagementController.php).
- **توسيع حزمة اختبارات Pest 4 (`15` اختباراً / `140` تحققاً)**:
  - تغطية عملية عبر HTTP لجميع البوابات الخمس، مساحات العمل العشر (`/workspace/{role}`)، شاشة التنفيذ الحي، السداد الموزّع لولي الأمر، والصفحات العامة.

### `v1.0.0` — الإطلاق التأسيسي لمنظومة أُمّة الكشفية (2026-12-12)
- **طبقة البيانات والنماذج والخدمات**:
  - تصميم `6` ملفات ترحيل متوافقة مع MySQL وSQLite لأكثر من `60` جدولاً، مع `16` تعداداً (`Backed Enums`) و`68+` نموذج `Eloquent`.
  - بناء جميع الخدمات المجالية الـ `10`: الحوكمة والميزات (`FeatureRegistryService`)، الصلاحيات ونطاقها (`AuthorizationScopeService`)، التأسيس النظيف والقوالب (`SetupAndTemplatesService`)، العضويات والنقل والبطاقات (`MembershipAndTransferService`)، التربية والتخطيط والمهام (`EducationAndPlanningService`)، الحضور والسلامة (`AttendanceAndSafetyService`)، المعسكرات والمالية والمخازن والمجالس والمواسم (`OperationsFinanceInventoryService`)، محرك الـ `23` تقريراً (`ReportEngineService`)، الإشعارات (`NotificationService`)، وسجل الرقابة (`AuditService`).
- **الحوكمة والبوابات والواجهات (`84` مساراً)**:
  - تفعيل التحقق ثلاثي الشروط (الميزة عالمياً/وحدة + الدور + النطاق)، معالج التأسيس النظيف (`/setup`) دون بيانات مصطنعة، البوابات الـ `5`، ومساحات العمل التخصصية الـ `10`.
  - إنشاء مهارة التصميم العربية القابلة لإعادة الاستخدام [ummah-glass-ui](.agents/skills/ummah-glass-ui/SKILL.md) ودمج حزم واجهات `dashboard-v63`، `liquid-glass-hero`، `glassy-footer`، `hanging-cards`، `glassy-checkout-v2`، و`basketball-upload`.

---

<div align="center">

### مطوّر بواسطة شركة **Swatlap**
🌐 **[swatlap.com](https://swatlap.com)**

*هندسة برمجيات مؤسسية وحلول ويب متكاملة*

</div>
