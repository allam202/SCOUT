@php
    $navItems = [
        ['label' => 'قمرة القيادة اليومية', 'href' => route('leader.index'), 'active' => false, 'icon' => '🧭'],
        ['label' => 'المهام والتكليفات', 'href' => route('leader.tasks'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => false, 'icon' => '🪪'],
        ['label' => 'ملفي القيادي', 'href' => route('leader.profile'), 'active' => true, 'icon' => '🎖'],
    ];
@endphp

<x-layouts.glass title="ملفي القيادي والمؤهلات" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>الملف القيادي: {{ $person?->full_name_ar ?? $user->name }} (§13.5 · §54)</h1>
            <p class="page-sub">المناصب والتكليفات، ساعات التطوع والخدمة، والدارات والتأهيل المقدم للاعتماد.</p>
        </div>
    </div>

    <div class="bento">
        <div class="s4 kpi revenue"><div class="kpi-num tabular">{{ number_format((float) $serviceHours, 1) }}</div><div class="kpi-foot"><strong>ساعات الخدمة المجتمعية المعتمدة</strong></div></div>
        <div class="s4 kpi"><div class="kpi-num tabular">{{ $executedSegmentsCount }}</div><div class="kpi-foot"><strong>فقرات تدريبية منفذة</strong></div></div>
        <div class="s4 kpi"><div class="kpi-num tabular">{{ $assignments->count() }}</div><div class="kpi-foot"><strong>تكليفات ومناصب مسجلة</strong></div></div>

        @if($features->isEnabled('M25'))
            <section class="s5 card space-y-3 text-xs">
                <h2 class="text-base font-bold">تقديم مؤهل أو دراسة خارجية للمراجعة (§13.5)</h2>
                <form method="POST" action="{{ route('leader.profile.qualifications.store') }}" enctype="multipart/form-data" class="space-y-3">
                    @csrf
                    <input type="text" name="title_ar" placeholder="اسم الدراسة أو المؤهل (مثلاً: شارة خشبية / إسعافات أولية)" class="glass-input" required>
                    <select name="track_stage" class="glass-input">
                        <option value="candidate">مرشح قيادة</option>
                        <option value="assistant_in_training">مساعد تحت التأهيل</option>
                        <option value="studies">استكمال دراسات</option>
                        <option value="supervised_practice">ممارسة بإشراف</option>
                        <option value="qualified_assistant">مساعد قائد مؤهل</option>
                        <option value="unit_leader">قائد وحدة</option>
                        <option value="wood_badge">الشارة الخشبية</option>
                    </select>
                    <input type="text" name="issuing_body" placeholder="الجهة المانحة / الجمعية" class="glass-input">
                    <div class="grid grid-cols-2 gap-2">
                        <input type="date" name="issued_at" class="glass-input">
                        <input type="date" name="expires_at" placeholder="انتهاء الصلاحية" class="glass-input">
                    </div>
                    <x-glass.hoop-upload name="proof_file" label="رفع إثبات المؤهل أو الشهادة" />
                    <button type="submit" class="btn accent w-full">إرسال لمسؤول التأهيل</button>
                </form>
            </section>
        @endif

        <section class="s7 card space-y-3 text-xs">
            <h2 class="text-base font-bold">مؤهلاتي وتكليفاتي القيادية</h2>
            <div class="space-y-2">
                @forelse($qualifications as $q)
                    <div class="pcard flex justify-between items-center">
                        <div>
                            <strong class="block">{{ $q->title_ar }} ({{ $q->track_stage }})</strong>
                            <span class="text-[var(--muted)]">{{ $q->issuing_body ?: 'داخلي' }} · ينتهي: {{ $q->expires_at?->format('Y-m-d') ?? 'غير محدد' }}</span>
                        </div>
                        <span class="status {{ $q->status === 'approved' ? 'on' : ($q->status === 'rejected' ? 'late' : 'warn') }}">{{ $q->status }}</span>
                    </div>
                @empty
                    <p class="text-[var(--muted)]">لا توجد مؤهلات مسجلة بعد.</p>
                @endforelse
            </div>

            <hr class="border-black/10">
            <strong class="block">سجل التكليفات والمناصب</strong>
            @foreach($assignments as $as)
                <div class="pcard flex justify-between">
                    <span>{{ $as->title_ar }} ({{ $as->starts_at?->format('Y-m-d') }})</span>
                    <span class="status {{ $as->status->value === 'active' ? 'on' : 'away' }}">{{ $as->status->value }}</span>
                </div>
            @endforeach
        </section>
    </div>
</x-layouts.glass>
