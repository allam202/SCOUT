@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => true, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="التربية والمناهج والخطط والشهادات" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>المنظومة التربوية والمناهج والشهادات (M12–M20, M34)</h1>
            <p class="page-sub">الجوانب الستة، المناهج والمهارات، الخطط السنوية واعتمادها، التقدم والشهادات الموثقة برمز مرجعي.</p>
        </div>
    </div>

    <div class="bento">
        @if($features->isEnabled('M14'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">إعداد خطة تربوية جديدة</h2>
                <form method="POST" action="{{ route('management.plans.store') }}" class="space-y-3">
                    @csrf
                    <div class="field"><input type="text" name="title_ar" placeholder="عنوان الخطة التربوية" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field">
                            <select name="season_id" required>
                                @foreach($seasons as $s)
                                    <option value="{{ $s->id }}">{{ $s->name_ar }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="field">
                            <select name="level">
                                <option value="unit">خطة وحدة</option>
                                <option value="stage">خطة مرحلة</option>
                                <option value="group">خطة المجموعة السنوية</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-3 gap-2">
                        <div class="field">
                            <select name="unit_id">
                                <option value="">الوحدة (اختياري)</option>
                                @foreach($units as $u)
                                    <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="field"><input type="number" step="0.5" name="available_hours" value="40" required></div>
                        <div class="field"><input type="number" name="meeting_count" value="16" required></div>
                    </div>
                    <button type="submit" class="btn accent w-full">إرسال الخطة للاعتماد</button>
                </form>
            </section>
        @endif

        @if($features->isEnabled('M34'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">إصدار شهادة كشفية عامة (M34)</h2>
                <form method="POST" action="{{ route('management.certificates.store') }}" class="space-y-3">
                    @csrf
                    <div class="field">
                        <select name="person_id" required>
                            @foreach($people as $p)
                                <option value="{{ $p->id }}">{{ $p->full_name_ar }} ({{ $p->membership_number }})</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="field"><input type="text" name="title_ar" placeholder="عنوان الشهادة (مثلاً: شهادة إتمام مخيم الشتاء)" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field">
                            <select name="certificate_type">
                                <option value="participation">مشاركة</option>
                                <option value="appreciation">شكر وتقدير</option>
                                <option value="completion">إتمام دورة/مخيم</option>
                            </select>
                        </div>
                        <div class="field"><input type="text" name="event_name" placeholder="اسم الفعالية"></div>
                    </div>
                    <button type="submit" class="btn dark w-full">إصدار الشهادة وتوليد رمز التحقق</button>
                </form>
            </section>
        @endif

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">الجوانب التربوية والخطط والشهادات</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div class="space-y-2">
                    <strong>الجوانب التربوية ({{ $aspects->count() }})</strong>
                    @foreach($aspects as $a)
                        <div class="pcard">{{ $a->name_ar }} <small class="text-[var(--muted)]">({{ $a->code }})</small></div>
                    @endforeach
                </div>
                <div class="space-y-2">
                    <strong>الخطط التربوية ({{ $plans->count() }})</strong>
                    @foreach($plans as $plan)
                        <div class="pcard flex justify-between items-center">
                            <div>
                                <strong class="block">{{ $plan->title_ar }}</strong>
                                <span>{{ $plan->status }}</span>
                            </div>
                            @if($plan->status === 'submitted')
                                <form method="POST" action="{{ route('management.plans.approve', $plan) }}">
                                    @csrf
                                    <button type="submit" class="btn accent sm">اعتماد</button>
                                </form>
                            @endif
                        </div>
                    @endforeach
                </div>
                <div class="space-y-2">
                    <strong>أحدث الشهادات ({{ $certificates->count() }})</strong>
                    @foreach($certificates as $cert)
                        <div class="pcard">
                            <strong class="block">{{ $cert->title_ar }}</strong>
                            <span>{{ $cert->person?->full_name_ar }} · <code class="mono-id">{{ $cert->reference_code }}</code></span>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>
    </div>
</x-layouts.glass>
