@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => true, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="مركز التقارير التحليلية الـ 23" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>مركز التقارير المتقدمة الـ 23 (M36 · §74)</h1>
            <p class="page-sub">حسابات فورية مقيّدة بنطاق وحداتك والميزات المفعّلة، مع تصدير CSV عربي لكل تقرير نشط.</p>
        </div>
    </div>

    <div class="bento">
        <div class="s4 kpi revenue"><div class="kpi-num tabular">{{ $stats['active_members'] }}</div><div class="kpi-foot"><strong>الأعضاء النشطون</strong></div></div>
        <div class="s4 kpi"><div class="kpi-num tabular">{{ number_format((float) $stats['treasury_balance'], 2) }}</div><div class="kpi-foot"><strong>إجمالي رصيد الخزائن (ج.م)</strong></div></div>
        <div class="s4 kpi"><div class="kpi-num tabular">{{ number_format((float) $stats['open_dues'], 2) }}</div><div class="kpi-foot"><strong>مستحقات اشتراكات مفتوحة (ج.م)</strong></div></div>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">دليل التقارير الشامل ({{ count($catalog) }} تقريراً)</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                @foreach($catalog as $report)
                    <div class="pcard flex flex-col justify-between gap-3">
                        <div class="space-y-2">
                            <div class="flex justify-between items-center text-xs">
                                <span class="badge accent mono-id">{{ $report['feature_code'] }}</span>
                                <span class="status {{ $report['enabled'] ? 'on' : 'away' }}">{{ $report['enabled'] ? 'مفعّل' : 'ميزة متوقفة' }}</span>
                            </div>
                            <strong class="block text-sm">{{ $report['title_ar'] }}</strong>
                            <div class="space-y-1 text-[11px] text-[var(--muted)]">
                                @foreach(($report['metrics'] ?? []) as $mk => $mv)
                                    <div class="flex justify-between gap-2">
                                        <span>{{ $mk }}</span>
                                        <strong class="tabular text-[var(--ink)]">{{ is_scalar($mv) ? $mv : '—' }}</strong>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                        @if($report['enabled'])
                            <a href="{{ route('management.reports.export', $report['key']) }}" class="btn glass sm w-full">تصدير CSV</a>
                        @else
                            <span class="btn glass sm w-full opacity-50 pointer-events-none">غير مفعّل حالياً</span>
                        @endif
                    </div>
                @endforeach
            </div>
        </section>
    </div>
</x-layouts.glass>
