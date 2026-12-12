@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => false, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => true, 'icon' => '🛡'],
    ];
@endphp

<x-layouts.glass title="العمليات والنسخ والأتمتة" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>الصحة التشغيلية والنسخ الاحتياطية والأتمتة (OPS)</h1>
            <p class="page-sub">النسخ الاحتياطية المشفرة بالتحقق، قواعد الأتمتة الـ 28 (§72)، الترحيلات، وسجل الرقابة.</p>
        </div>
        <div class="page-actions">
            <form method="POST" action="{{ route('super-admin.backups.store') }}">
                @csrf
                <button type="submit" class="btn accent">إنشاء نسخة احتياطية الآن</button>
            </form>
        </div>
    </div>

    <div class="bento">
        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">سجل النسخ الاحتياطية</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>اسم النسخة</th><th>النطاق</th><th>الحالة</th><th>التاريخ</th></tr></thead>
                    <tbody>
                        @forelse($backups as $b)
                            <tr>
                                <td class="mono-id">{{ $b->backup_name }}</td>
                                <td>{{ $b->scope }}</td>
                                <td><span class="status on">{{ $b->status }}</span></td>
                                <td class="tabular">{{ $b->verified_at?->format('Y-m-d H:i') }}</td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لم يتم أخذ نسخة بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">قواعد الأتمتة وشرط الإيقاف (§72)</h2>
            <div class="space-y-2 max-h-96 overflow-y-auto">
                @forelse($automations as $rule)
                    <div class="pcard flex items-center justify-between gap-2 text-xs">
                        <div>
                            <strong class="block">{{ $rule->rule_key }} — {{ $rule->name_ar }}</strong>
                            <span class="text-[var(--muted)]">الشرط: {{ $rule->event_condition }} | الإيقاف: {{ $rule->stop_condition }}</span>
                        </div>
                        <form method="POST" action="{{ route('super-admin.automations.run', $rule) }}">
                            @csrf
                            <button type="submit" class="btn glass sm">تشغيل</button>
                        </form>
                    </div>
                @empty
                    <div class="p-4 text-xs text-[var(--muted)]">لا توجد قواعد مسجلة.</div>
                @endforelse
            </div>
        </section>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">سجل الرقابة الكامل (Audit Log)</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>العملية</th><th>المستخدم</th><th>الملخص</th><th>IP</th><th>التوقيت</th></tr></thead>
                    <tbody>
                        @forelse($audits as $log)
                            <tr>
                                <td class="mono-id">{{ $log->action }}</td>
                                <td>{{ $log->actor?->name ?? 'النظام' }}</td>
                                <td>{{ $log->reason ?? '—' }}</td>
                                <td class="mono-id">{{ $log->ip_address ?? '—' }}</td>
                                <td class="tabular">{{ $log->occurred_at?->format('Y-m-d H:i:s') }}</td>
                            </tr>
                        @empty
                            <tr><td colspan="5" class="text-center text-[var(--muted)]">لا توجد سجلات بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
