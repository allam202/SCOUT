@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => false, 'icon' => '👤'],
        ['label' => 'النسخ والترحيلات والأتمتة', 'href' => route('super-admin.system'), 'active' => true, 'icon' => '🛡'],
        ['label' => 'إعدادات وقوالب واتساب', 'href' => route('super-admin.whatsapp'), 'active' => false, 'icon' => '💬'],
    ];

    $pendingCount = $migrationItems->where('status', 'pending')->count();
    $modifiedCount = $migrationItems->where('status', 'modified')->count();
    $unbaselinedCount = $migrationItems->where('status', 'unbaselined')->count();
    $syncedCount = $migrationItems->where('status', 'synced')->count();
@endphp

<x-layouts.glass title="النسخ الاحتياطية والترحيلات والأتمتة" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>مركز النسخ الاحتياطي، الترحيلات ببصمة SHA-256، والأتمتة (OPS)</h1>
            <p class="page-sub">أخذ وتحميل واستعادة النسخ الاحتياطية الكاملة، جدولة الحفظ التلقائي، ومراقبة ملفات الترحيل الجديدة والمعدّلة بعد رفع الإصدارات.</p>
        </div>
        <div class="page-actions">
            <form method="POST" action="{{ route('super-admin.backups.store') }}">
                @csrf
                <button type="submit" class="btn accent">إنشاء نسخة احتياطية الآن</button>
            </form>
            <form method="POST" action="{{ route('super-admin.backups.run-scheduled') }}">
                @csrf
                <button type="submit" class="btn dark">تشغيل النسخ المجدول</button>
            </form>
        </div>
    </div>

    <div class="bento">
        {{-- KPI Cards --}}
        <div class="s3 kpi revenue">
            <div class="kpi-top"><span class="kpi-ic">💾</span><span class="badge">{{ $backupConfig['frequency'] }}</span></div>
            <div class="kpi-num tabular">{{ $backups->count() }} / {{ $backupConfig['retention_count'] }}</div>
            <div class="kpi-foot"><strong>النسخ المحفوظة / حد الاحتفاظ</strong><small>يُحذف الأقدم تلقائياً عند تجاوز الحد</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">📦</span><span class="status {{ $pendingCount > 0 ? 'warn' : 'on' }}">{{ $pendingCount > 0 ? 'جديد' : 'محدّث' }}</span></div>
            <div class="kpi-num tabular">{{ $pendingCount }}</div>
            <div class="kpi-foot"><strong>ترحيلات جديدة بانتظار التنفيذ</strong><small>تظهر فوراً بعد فك ضغط أي إصدار</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">🧬</span><span class="status {{ $modifiedCount > 0 ? 'late' : 'on' }}">{{ $modifiedCount > 0 ? 'تحذير بصمة' : 'متطابق' }}</span></div>
            <div class="kpi-num tabular">{{ $modifiedCount }}</div>
            <div class="kpi-foot"><strong>ملفات ترحيل معدّلة على القرص</strong><small>{{ $syncedCount }} مطابقة · {{ $unbaselinedCount }} دون بصمة</small></div>
        </div>
        @php
            $enabledAutoCount = $automations->where('is_enabled', true)->count();
            $disabledAutoCount = $automations->where('is_enabled', false)->count();
            $mandatoryAutoCount = $automations->where('is_mandatory', true)->count();
        @endphp
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">🛡</span><span class="status {{ $incidents->isNotEmpty() ? 'late' : 'on' }}">{{ $incidents->count() }} حوادث</span></div>
            <div class="kpi-num tabular">{{ $enabledAutoCount }} / {{ $automations->count() }}</div>
            <div class="kpi-foot"><strong>قواعد الأتمتة الشغّالة</strong><small>{{ $disabledAutoCount }} معطّلة · {{ $mandatoryAutoCount }} إلزامية محمية</small></div>
        </div>

        {{-- Backup Settings & Schedule Control --}}
        <section class="s4 card space-y-4">
            <h2 class="text-lg font-bold">إعدادات جدولة والاحتفاظ بالنسخ</h2>
            <form method="POST" action="{{ route('super-admin.backups.settings') }}" class="space-y-3 text-xs">
                @csrf
                <div class="field">
                    <label class="block font-bold mb-1">تكرار النسخ الاحتياطي التلقائي</label>
                    <select name="frequency" class="glass-input">
                        @foreach([
                            'hourly' => 'كل ساعة',
                            'every_6_hours' => 'كل 6 ساعات',
                            'every_12_hours' => 'كل 12 ساعة',
                            'daily' => 'يومياً',
                            'weekly' => 'أسبوعياً',
                            'manual' => 'يدوي فقط',
                        ] as $freqVal => $freqLabel)
                            <option value="{{ $freqVal }}" {{ $backupConfig['frequency'] === $freqVal ? 'selected' : '' }}>{{ $freqLabel }}</option>
                        @endforeach
                    </select>
                </div>

                <div class="field">
                    <label class="block font-bold mb-1">عدد النسخ المحتفظ بها (Retention Count)</label>
                    <input type="number" name="retention_count" min="1" max="100" value="{{ $backupConfig['retention_count'] }}" class="glass-input tabular" required>
                    <small class="text-[var(--muted)] block mt-1">عند إنشاء نسخة تتجاوز هذا العدد يتم حذف الأقدم تلقائياً.</small>
                </div>

                <label class="flex items-center gap-2 p-3 rounded-2xl bg-white/60 border border-[var(--line)] cursor-pointer">
                    <input type="checkbox" name="auto_backup_before_migration" value="1" {{ $backupConfig['auto_backup_before_migration'] ? 'checked' : '' }}>
                    <span>أخذ نسخة احتياطية أمان تلقائياً قبل أي ترحيل جديد</span>
                </label>

                <button type="submit" class="btn accent w-full">حفظ سياسة النسخ الاحتياطي</button>
            </form>

            @if($backupConfig['last_auto_backup_at'])
                <div class="text-[11px] text-[var(--muted)] pt-2 border-t border-black/10 tabular">
                    آخر تشغيل تلقائي: {{ \Carbon\Carbon::parse($backupConfig['last_auto_backup_at'])->format('Y-m-d H:i') }}
                </div>
            @endif
        </section>

        {{-- Backups History + Download + Verify + Real Restore --}}
        <section class="s8 card space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
                <h2 class="text-lg font-bold">سجل النسخ الاحتياطية (تحميل / تحقق / استعادة)</h2>
            </div>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead>
                        <tr>
                            <th>النسخة وبصمة SHA-256</th>
                            <th>الحجم والنطاق</th>
                            <th>الحالة</th>
                            <th>الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($backups as $b)
                            <tr>
                                <td>
                                    <strong class="block mono-id">{{ $b->backup_name }}</strong>
                                    <span class="mono-id text-[10px] text-[var(--muted)]">{{ \Illuminate\Support\Str::limit($b->checksum ?? '—', 18) }}</span>
                                    <span class="block text-[10px] text-[var(--faint)] tabular">{{ $b->created_at?->format('Y-m-d H:i') }}</span>
                                </td>
                                <td class="tabular">
                                    <strong>{{ number_format($b->size_bytes / 1024, 1) }} KB</strong>
                                    <span class="block text-[11px] text-[var(--muted)]">{{ $b->scope }}</span>
                                </td>
                                <td>
                                    <span class="status {{ $b->status === 'verified' ? 'on' : ($b->status === 'corrupted' || $b->status === 'missing' ? 'late' : 'warn') }}">
                                        {{ $b->status }}
                                    </span>
                                    @if($b->last_restore_tested_at)
                                        <span class="block text-[10px] text-[var(--muted)] tabular">فُحص: {{ $b->last_restore_tested_at->format('m-d H:i') }}</span>
                                    @endif
                                </td>
                                <td>
                                    <div class="flex flex-wrap gap-1.5">
                                        <a href="{{ route('super-admin.backups.download', $b) }}" class="btn glass sm">تحميل</a>
                                        <form method="POST" action="{{ route('super-admin.backups.verify', $b) }}">
                                            @csrf
                                            <button type="submit" class="btn glass sm">فحص</button>
                                        </form>
                                        <form method="POST" action="{{ route('super-admin.backups.restore', $b) }}" onsubmit="return confirm('سيتم أخذ نسخة أمان حالية ثم استعادة بيانات النظام من هذه النسخة. هل تريد المتابعة؟');">
                                            @csrf
                                            <button type="submit" class="btn danger sm">استعادة</button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لم يتم أخذ نسخة احتياطية فعلية بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        {{-- Release Migrations Inspector with SHA-256 Fingerprints --}}
        <section class="s12 card space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h2 class="text-lg font-bold">مركز الترحيلات وبصمات الملفات (Release Migrations Inspector)</h2>
                    <p class="text-xs text-[var(--muted)]">
                        يعرض كل ملفات الترحيل في <code>database/migrations</code> ويقارن بصمة <code>SHA-256</code> الحالية على القرص بالبصمة المسجلة عند الترحيل لاكتشاف أي ملف جديد أو معدّل.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2">
                    @if($unbaselinedCount > 0)
                        <form method="POST" action="{{ route('super-admin.migrations.baseline') }}">
                            @csrf
                            <button type="submit" class="btn glass sm">تثبيت بصمات الملفات السابقة ({{ $unbaselinedCount }})</button>
                        </form>
                    @endif
                    <form method="POST" action="{{ route('super-admin.migrations.run') }}">
                        @csrf
                        <button type="submit" class="btn accent sm">
                            تنفيذ الترحيلات الجديدة الآن ({{ $pendingCount }})
                        </button>
                    </form>
                </div>
            </div>

            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead>
                        <tr>
                            <th>ملف الترحيل</th>
                            <th>البصمة الحالية / المسجلة</th>
                            <th>الدفعة والحجم</th>
                            <th>الحالة</th>
                            <th>المعالجة</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($migrationItems as $mig)
                            @php
                                $badgeClass = match($mig['status']) {
                                    'synced' => 'on',
                                    'pending' => 'warn',
                                    'modified', 'missing_from_disk' => 'late',
                                    default => 'busy',
                                };
                            @endphp
                            <tr>
                                <td>
                                    <strong class="block mono-id">{{ $mig['file_name'] }}</strong>
                                    @if($mig['modified_at'])
                                        <span class="text-[10px] text-[var(--muted)] tabular">تعديل القرص: {{ $mig['modified_at'] }}</span>
                                    @endif
                                </td>
                                <td class="mono-id text-[10px]">
                                    <div>القرص: {{ $mig['disk_hash'] ? substr($mig['disk_hash'], 0, 16).'…' : 'غير موجود' }}</div>
                                    <div class="text-[var(--muted)]">المسجل: {{ $mig['recorded_hash'] ? substr($mig['recorded_hash'], 0, 16).'…' : '—' }}</div>
                                </td>
                                <td class="tabular">
                                    <div>Batch: <strong>{{ $mig['batch'] ?? '—' }}</strong></div>
                                    <div class="text-[var(--muted)]">{{ number_format($mig['file_size'] / 1024, 1) }} KB</div>
                                </td>
                                <td><span class="status {{ $badgeClass }}">{{ $mig['status_label'] }}</span></td>
                                <td>
                                    <div class="flex flex-wrap gap-1.5">
                                        @if($mig['status'] === 'modified')
                                            <form method="POST" action="{{ route('super-admin.migrations.reapply', $mig['name']) }}" onsubmit="return confirm('إعادة تطبيق الملف المعدّل ستُنشئ نسخة أمان ثم تنفذ migrate:refresh لهذا الملف فقط. متابعة؟');">
                                                @csrf
                                                <button type="submit" class="btn danger sm">إعادة تطبيق المعدّل</button>
                                            </form>
                                            <form method="POST" action="{{ route('super-admin.migrations.seal', $mig['name']) }}">
                                                @csrf
                                                <button type="submit" class="btn glass sm">اعتماد البصمة الحالية</button>
                                            </form>
                                        @elseif($mig['status'] === 'unbaselined')
                                            <form method="POST" action="{{ route('super-admin.migrations.seal', $mig['name']) }}">
                                                @csrf
                                                <button type="submit" class="btn glass sm">حفظ البصمة</button>
                                            </form>
                                        @elseif($mig['status'] === 'pending')
                                            <span class="text-[var(--muted)]">يُنفّذ بالزر العلوي ↑</span>
                                        @else
                                            <span class="text-[var(--green)]">✓ متزامن</span>
                                        @endif
                                    </div>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>

        @if($incidents->isNotEmpty())
            <section class="s12 card space-y-3 border-red-400/50">
                <h2 class="text-lg font-bold text-red-700">تنبيهات وحوادث النظام المفتوحة</h2>
                @foreach($incidents as $inc)
                    <div class="pcard text-xs space-y-2">
                        <strong class="text-sm text-red-700">{{ $inc->title_ar }}</strong>
                        <p>{{ $inc->details }}</p>
                        @if($inc->resolution_steps)
                            <p class="text-[var(--muted)]"><strong>خطة المعالجة المقترحة:</strong> {{ $inc->resolution_steps }}</p>
                        @endif
                        <form method="POST" action="{{ route('super-admin.incidents.resolve', $inc) }}" class="flex flex-wrap gap-2 pt-1">
                            @csrf
                            <input type="text" name="resolution_steps" placeholder="وثّق خطوات الحل المنفذة لإغلاق الحادث..." class="glass-input flex-1 !py-1.5" required>
                            <button type="submit" class="btn accent sm">تسجيل الحل وإغلاق الحادث</button>
                        </form>
                    </div>
                @endforeach
            </section>
        @endif

        {{-- Maintenance Mode & Attendance Hardware Devices (§11.4, §36) --}}
        <section class="s6 card space-y-4">
            <h2 class="text-lg font-bold">وضع الصيانة وتنظيف الذاكرة المؤقتة (§11.4)</h2>
            <form method="POST" action="{{ route('super-admin.maintenance.toggle') }}" class="space-y-3 text-xs">
                @csrf
                <input type="hidden" name="enabled" value="{{ $backupConfig['maintenance_mode'] ? '0' : '1' }}">
                <div class="field">
                    <label class="block font-bold mb-1">رسالة الصيانة للمستخدمين</label>
                    <textarea name="maintenance_message" rows="2" class="glass-input">{{ $backupConfig['maintenance_message'] }}</textarea>
                </div>
                <button type="submit" class="btn {{ $backupConfig['maintenance_mode'] ? 'accent' : 'danger' }} w-full">
                    {{ $backupConfig['maintenance_mode'] ? 'إنهاء وضع الصيانة وتشغيل المنظومة' : 'تفعيل وضع الصيانة (مع استثناء السوبر أدمن)' }}
                </button>
            </form>
            <form method="POST" action="{{ route('super-admin.cache.clear') }}">
                @csrf
                <button type="submit" class="btn glass w-full sm">تنظيف الملفات المؤقتة الآمنة (Views/Cache)</button>
            </form>
        </section>

        <section class="s6 card space-y-4">
            <h2 class="text-lg font-bold">أجهزة قراءة الحضور (QR / NFC Devices · §36)</h2>
            <form method="POST" action="{{ route('super-admin.devices.store') }}" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                @csrf
                <input type="text" name="name_ar" placeholder="اسم الجهاز (مثلاً: جهاز بوابة المقر NFC-01)" class="glass-input" required>
                <select name="venue_id" class="glass-input">
                    <option value="">المقر (اختياري)</option>
                    @foreach($venues as $v)<option value="{{ $v->id }}">{{ $v->name_ar }}</option>@endforeach
                </select>
                <div class="sm:col-span-2 flex items-center gap-4">
                    <label class="flex items-center gap-1"><input type="checkbox" name="supported_methods[]" value="qr" checked> QR</label>
                    <label class="flex items-center gap-1"><input type="checkbox" name="supported_methods[]" value="nfc" checked> NFC</label>
                    <button type="submit" class="btn dark sm ms-auto">إضافة جهاز</button>
                </div>
            </form>
            <div class="space-y-2 max-h-52 overflow-y-auto text-xs">
                @forelse($devices as $dev)
                    <div class="pcard flex items-center justify-between gap-2">
                        <div>
                            <strong class="block">{{ $dev->name_ar }}</strong>
                            <span class="text-[var(--muted)]">{{ $dev->venue?->name_ar ?? 'عام' }} · {{ implode(', ', $dev->supported_methods ?? []) }} · {{ $dev->last_tested_at ? 'آخر اختبار '.$dev->last_tested_at->format('m-d H:i') : 'لم يُختبر' }}</span>
                        </div>
                        <div class="flex gap-1">
                            <form method="POST" action="{{ route('super-admin.devices.test', $dev) }}">@csrf<button class="btn glass sm">اختبار</button></form>
                            <form method="POST" action="{{ route('super-admin.devices.toggle', $dev) }}">@csrf<button class="btn {{ $dev->status === 'active' ? 'danger' : 'accent' }} sm">{{ $dev->status === 'active' ? 'تعطيل' : 'تفعيل' }}</button></form>
                        </div>
                    </div>
                @empty
                    <p class="text-xs text-[var(--muted)]">لا توجد أجهزة مسجلة بعد.</p>
                @endforelse
            </div>
        </section>

        <section class="s12 card space-y-4" data-automation-bulk-root>
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 class="text-lg font-bold">قواعد الأتمتة وشرط الإيقاف (§72)</h2>
                    <p class="text-xs text-[var(--muted)]">يوضح هذا الجدول حالة كل قاعدة (شغّالة أم معطّلة)، وآلية عملها (فحص مجدول/يدوي أم حدث لحظي)، وشرط إيقافها التلقائي، مع تحكم فردي وجماعي يحفظ القواعد الإلزامية.</p>
                </div>
                <div class="flex flex-wrap gap-1.5 text-xs">
                    <span class="status on tabular">شغّالة: {{ $enabledAutoCount }}</span>
                    <span class="status away tabular">معطّلة: {{ $disabledAutoCount }}</span>
                    <span class="badge accent tabular">إلزامية للسلامة (§72): {{ $mandatoryAutoCount }}</span>
                    <span class="badge tabular">المحددة: <strong data-auto-selected-count>0</strong></span>
                </div>
            </div>

            <form id="bulk-automations-form" method="POST" action="{{ route('super-admin.automations.bulk') }}" class="space-y-2 text-xs">
                @csrf
                <div class="flex flex-wrap items-center justify-between gap-2 pcard !p-2.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <button type="button" data-auto-filter="all" class="btn accent sm">الكل ({{ $automations->count() }})</button>
                        <button type="button" data-auto-filter="enabled" class="btn glass sm">الشغّالة ({{ $enabledAutoCount }})</button>
                        <button type="button" data-auto-filter="disabled" class="btn glass sm">المعطّلة ({{ $disabledAutoCount }})</button>
                        <button type="button" data-auto-filter="mandatory" class="btn glass sm">الإلزامية ({{ $mandatoryAutoCount }})</button>
                        <span class="mx-1 text-[var(--faint)]">|</span>
                        <button type="button" data-auto-select="all" class="btn glass sm">تحديد الاختياري</button>
                        <button type="button" data-auto-select="none" class="btn glass sm">إلغاء التحديد</button>
                    </div>
                    <input type="search" data-auto-search placeholder="بحث بالرمز أو الاسم أو الشرط..." class="glass-input !py-1.5 w-full sm:w-64">
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2">
                    <input type="text" name="reason" placeholder="سبب التعديل الجماعي على القواعد (اختياري)..." class="glass-input !py-1.5 w-full sm:w-72">
                    <div class="flex flex-wrap gap-1.5">
                        <button type="submit" name="mode" value="enable_all" class="btn accent sm">✓ تفعيل الكل</button>
                        <button type="submit" name="mode" value="enable_selected_only" class="btn dark sm">☑ تفعيل المختار فقط (+ الإلزامية)</button>
                        <button type="submit" name="mode" value="disable_all_optional" class="btn danger sm" onclick="return confirm('سيتم تعطيل جميع القواعد الاختيارية والإبقاء على القواعد الإلزامية للسلامة (§72) فقط. هل تريد المتابعة؟');">✕ تعطيل كل الاختيارية</button>
                    </div>
                </div>
            </form>

            <div class="glass-table-wrap max-h-[34rem] overflow-y-auto">
                <table class="glass-table text-xs">
                    <thead>
                        <tr>
                            <th class="w-10 text-center">تحديد</th>
                            <th>القاعدة وآلية العمل</th>
                            <th>شرط التفعيل والإجراء</th>
                            <th>شرط الإيقاف (§72)</th>
                            <th>الحالة وآخر تشغيل</th>
                            <th>التحكم</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($automations as $rule)
                            @php
                                $cap = $automationCapabilities[$rule->rule_key] ?? null;
                                $modeLabel = $cap['mode_label_ar'] ?? 'قاعدة حدثية تلقائية عند وقوع الحدث';
                                $lastExec = $rule->executions->sortByDesc('executed_at')->first();
                            @endphp
                            <tr
                                data-auto-row
                                data-enabled="{{ $rule->is_enabled ? '1' : '0' }}"
                                data-mandatory="{{ $rule->is_mandatory ? '1' : '0' }}"
                                data-search="{{ mb_strtolower($rule->rule_key.' '.$rule->name_ar.' '.$rule->event_condition.' '.$rule->stop_condition.' '.$modeLabel) }}"
                            >
                                <td class="text-center">
                                    @if($rule->is_mandatory)
                                        <input type="checkbox" checked disabled title="قاعدة إلزامية محمية (§72) لا تتعطل" class="w-4 h-4 accent-[var(--accent)] opacity-60 cursor-not-allowed">
                                    @else
                                        <input
                                            type="checkbox"
                                            name="selected_rules[]"
                                            value="{{ $rule->id }}"
                                            form="bulk-automations-form"
                                            data-auto-checkbox
                                            {{ $rule->is_enabled ? 'checked' : '' }}
                                            aria-label="تحديد القاعدة {{ $rule->rule_key }}"
                                            class="w-4 h-4 accent-[var(--accent)] cursor-pointer"
                                        >
                                    @endif
                                </td>
                                <td>
                                    <strong class="block text-sm">{{ $rule->name_ar }}</strong>
                                    <div class="flex flex-wrap items-center gap-1 mt-1">
                                        <span class="mono-id text-[10px] text-[var(--muted)]">{{ $rule->rule_key }}</span>
                                        <span class="badge {{ $cap ? 'accent' : '' }}">{{ $modeLabel }}</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="font-semibold">عند: {{ $rule->event_condition }}</div>
                                    <div class="text-[var(--muted)] mt-0.5">الإجراء: {{ $rule->action_description }} · المستلم: <span class="mono-id">{{ $rule->recipient_role }}</span></div>
                                </td>
                                <td>
                                    <span class="badge">{{ $rule->stop_condition }}</span>
                                </td>
                                <td class="space-y-1">
                                    <div class="flex flex-wrap gap-1">
                                        <span class="status {{ $rule->is_enabled ? 'on' : 'away' }}">{{ $rule->is_enabled ? 'شغّالة ومفعّلة' : 'معطّلة' }}</span>
                                        @if($rule->is_mandatory)
                                            <span class="badge accent">إلزامية (§72)</span>
                                        @endif
                                    </div>
                                    @if($lastExec)
                                        <div class="text-[11px] text-[var(--muted)]">
                                            <span class="tabular block">آخر فحص: {{ $lastExec->executed_at?->format('Y-m-d H:i') }}</span>
                                            <span>{{ $lastExec->result_summary['message'] ?? 'نُفّذت' }}</span>
                                        </div>
                                    @else
                                        <span class="text-[11px] text-[var(--faint)] block">لم تُختبر يدوياً بعد</span>
                                    @endif
                                </td>
                                <td>
                                    <div class="flex flex-wrap gap-1.5">
                                        @if(! $rule->is_mandatory)
                                            <form method="POST" action="{{ route('super-admin.automations.toggle', $rule) }}">
                                                @csrf
                                                <input type="hidden" name="enabled" value="{{ $rule->is_enabled ? '0' : '1' }}">
                                                <button type="submit" class="btn {{ $rule->is_enabled ? 'danger' : 'accent' }} sm">
                                                    {{ $rule->is_enabled ? 'تعطيل' : 'تفعيل' }}
                                                </button>
                                            </form>
                                        @else
                                            <span class="text-[11px] text-[var(--muted)] px-1">محمية (§72)</span>
                                        @endif

                                        <form method="POST" action="{{ route('super-admin.automations.run', $rule) }}">
                                            @csrf
                                            <button type="submit" class="btn glass sm" {{ $rule->is_enabled ? '' : 'disabled' }}>تشغيل الآن</button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @empty
                            <tr><td colspan="6" class="p-4 text-center text-xs text-[var(--muted)]">لا توجد قواعد مسجلة.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">سجل عمليات الترحيل والرقابة</h2>
            <div class="glass-table-wrap max-h-96 overflow-y-auto">
                <table class="glass-table text-xs">
                    <thead><tr><th>العملية</th><th>المستخدم</th><th>الملخص</th><th>التوقيت</th></tr></thead>
                    <tbody>
                        @forelse($audits as $log)
                            <tr>
                                <td class="mono-id">{{ $log->action }}</td>
                                <td>{{ $log->actor?->name ?? 'النظام' }}</td>
                                <td>{{ $log->reason ?? '—' }}</td>
                                <td class="tabular">{{ $log->occurred_at?->format('Y-m-d H:i:s') }}</td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لا توجد سجلات بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
