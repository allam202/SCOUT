@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => true, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓', 'badge' => $openApprovals],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="بوابة إدارة المجموعة" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>إدارة {{ $group?->name_ar ?? 'مجموعة أُمّة الكشفية' }}</h1>
            <p class="page-sub">المؤشرات التنفيذية، صندوق الاعتمادات الموحد، الهيكل، التربية، العمليات والمالية.</p>
        </div>
        <div class="page-actions">
            <a href="{{ route('management.approvals') }}" class="btn accent">صندوق الاعتمادات ({{ $openApprovals }})</a>
            @if($features->isEnabled('M36'))
                <a href="{{ route('management.reports.index') }}" class="btn dark">مركز التقارير</a>
            @endif
        </div>
    </div>

    <div class="bento">
        <div class="s3 kpi revenue">
            <div class="kpi-top"><span class="kpi-ic">🏕</span><span class="badge">العضوية</span></div>
            <div class="kpi-num tabular">{{ $activeMembers }}</div>
            <div class="kpi-foot"><strong>أعضاء نشطون</strong><small>في {{ $unitsCount }} وحدات كشفية</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">📥</span><span class="status {{ $openApprovals > 0 ? 'warn' : 'on' }}">مراجعة</span></div>
            <div class="kpi-num tabular">{{ $openApprovals }}</div>
            <div class="kpi-foot"><strong>اعتمادات معلقة</strong><small>{{ $pendingJoins }} انضمام · {{ $pendingTransfers }} نقل</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">💳</span><span class="badge paid">المالية</span></div>
            <div class="kpi-num tabular">{{ number_format((float) $treasuriesBalance, 0) }}</div>
            <div class="kpi-foot"><strong>رصيد الخزائن (ج.م)</strong><small>{{ $pendingPayments }} دفعات قيد التحقق</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">🎒</span><span class="status busy">المخزن</span></div>
            <div class="kpi-num tabular">{{ $openCustodies }}</div>
            <div class="kpi-foot"><strong>عهد مصروفة مفتوحة</strong><small>{{ $activeSeason?->name_ar ?? 'الموسم الحالي' }}</small></div>
        </div>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">مسارات الإدارة والتشغيل</h2>
            <div class="flex flex-wrap gap-2">
                <a href="{{ route('management.people.index') }}" class="btn glass">سجل الأفراد والملفات (ORG)</a>
                <a href="{{ route('management.organization') }}" class="btn glass">الهيكل والمراحل والوحدات والمواسم</a>
                <a href="{{ route('management.education') }}" class="btn glass">الجوانب والمناهج والخطط والترقيات والشهادات</a>
                <a href="{{ route('management.operations') }}" class="btn glass">المالية والمخزن والمعسكرات والاستيراد</a>
                <a href="{{ route('management.approvals') }}" class="btn glass">صندوق الاعتمادات والفحص المزدوج</a>
                <a href="{{ route('management.settings') }}" class="btn glass">تعريف المجموعة واللائحة</a>
                @if($features->isEnabled('M36'))
                    <a href="{{ route('management.reports.index') }}" class="btn glass">حزمة الـ 23 تقريراً</a>
                @endif
            </div>
        </section>

        @if($pendingPlansList->isNotEmpty())
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">خطط تربوية بانتظار الاعتماد</h2>
                <div class="space-y-2">
                    @foreach($pendingPlansList as $plan)
                        <div class="pcard flex items-center justify-between gap-3">
                            <div>
                                <strong class="block">{{ $plan->title_ar }}</strong>
                                <small class="text-xs text-[var(--muted)]">{{ $plan->unit?->name_ar ?? 'على مستوى المجموعة' }} · {{ $plan->available_hours }} ساعة</small>
                            </div>
                            <form method="POST" action="{{ route('management.plans.approve', $plan) }}">
                                @csrf
                                <button type="submit" class="btn accent sm">اعتماد الخطة</button>
                            </form>
                        </div>
                    @endforeach
                </div>
            </section>
        @endif
    </div>
</x-layouts.glass>
