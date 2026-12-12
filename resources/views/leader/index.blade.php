@php
    $navItems = [
        ['label' => 'قمرة القيادة اليومية', 'href' => route('leader.index'), 'active' => true, 'icon' => '🧭'],
        ['label' => 'المهام والتكليفات', 'href' => route('leader.tasks'), 'active' => false, 'icon' => '✓', 'badge' => $tasks->filter(fn ($t) => ($t->status->value ?? $t->status) === 'awaiting_confirmation')->count()],
        ['label' => 'الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => false, 'icon' => '🪪'],
        ['label' => 'بنك الأنشطة M13', 'href' => route('education.templates'), 'active' => false, 'icon' => '📚'],
        ['label' => 'ملفي القيادي', 'href' => route('leader.profile'), 'active' => false, 'icon' => '🎖'],
    ];
@endphp

<x-layouts.glass title="بوابة القادة والوحدة" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>قمرة قيادة الوحدة (Leader Portal)</h1>
            <p class="page-sub">إدارة الاجتماعات والتنفيذ الميداني، الحضور المتعدد، المهام التربوية، وأعذار أولياء الأمور.</p>
        </div>
    </div>

    <div class="bento">
        <div class="s4 kpi revenue">
            <div class="kpi-num tabular">{{ $units->count() }}</div>
            <div class="kpi-foot"><strong>وحدات في نطاق قيادتك</strong><small>{{ $units->pluck('name_ar')->join(' · ') ?: '—' }}</small></div>
        </div>
        <div class="s4 kpi">
            <div class="kpi-num tabular">{{ $meetings->count() }}</div>
            <div class="kpi-foot"><strong>اجتماعات وأنشطة مسجلة</strong></div>
        </div>
        <div class="s4 kpi">
            <div class="kpi-num tabular">{{ $pendingExcuses->count() }}</div>
            <div class="kpi-foot"><strong>أعذار غياب بانتظار المراجعة</strong></div>
        </div>

        @if($features->isEnabled('M06') && $units->isNotEmpty() && $seasons->isNotEmpty())
            <section class="s5 card space-y-3">
                <h2 class="text-lg font-bold">جدولة اجتماع أو نشاط جديد (M06 / M17)</h2>
                <form method="POST" action="{{ route('leader.meetings.store') }}" class="space-y-3">
                    @csrf
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field">
                            <select name="season_id" required>
                                @foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach
                            </select>
                        </div>
                        <div class="field">
                            <select name="unit_id" required>
                                @foreach($units as $u)<option value="{{ $u->id }}">{{ $u->name_ar }}</option>@endforeach
                            </select>
                        </div>
                    </div>
                    <div class="field"><input type="text" name="title_ar" placeholder="عنوان الاجتماع (مثلاً: لقاء الجمعة التربوي)" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field"><input type="datetime-local" name="starts_at" required></div>
                        <div class="field"><input type="datetime-local" name="ends_at" required></div>
                    </div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field"><input type="text" name="segment_title_ar" placeholder="اسم فقرة أولى اختيارية"></div>
                        <div class="field"><input type="number" name="weeks_count" value="1" min="1" max="12" title="تكرار السلسلة أسبوعياً"></div>
                    </div>
                    <button type="submit" class="btn accent w-full">إنشاء الاجتماع وفتح لوحة التنفيذ</button>
                </form>
            </section>
        @endif

        <section class="s7 card space-y-3">
            <h2 class="text-lg font-bold">الاجتماعات واللقاءات في نطاقك</h2>
            <div class="space-y-2 max-h-96 overflow-y-auto">
                @forelse($meetings as $m)
                    <div class="pcard flex items-center justify-between gap-3 text-xs">
                        <div>
                            <strong class="block text-sm">{{ $m->title_ar }}</strong>
                            <span class="text-[var(--muted)]">{{ $m->unit?->name_ar }} · <span class="tabular">{{ $m->starts_at?->format('Y-m-d H:i') }}</span></span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="status {{ $m->status->value === 'cancelled' ? 'late' : 'on' }}">{{ $m->status->label() }}</span>
                            <a href="{{ route('leader.meetings.live', $m) }}" class="btn dark sm">التنفيذ الحي والحضور</a>
                        </div>
                    </div>
                @empty
                    <p class="text-xs text-[var(--muted)]">لا توجد اجتماعات مسجلة حتى الآن.</p>
                @endforelse
            </div>
        </section>

        @if($pendingExcuses->isNotEmpty())
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">أعذار الغياب المقدمة من أولياء الأمور</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    @foreach($pendingExcuses as $exc)
                        <div class="pcard flex items-center justify-between gap-3">
                            <div>
                                <strong class="block text-sm">{{ $exc->person?->full_name_ar }}</strong>
                                <span>{{ $exc->session?->meeting?->title_ar }} — {{ $exc->reason }}</span>
                            </div>
                            <form method="POST" action="{{ route('leader.excuses.approve', $exc) }}">
                                @csrf
                                <button type="submit" class="btn accent sm">قبول العذر</button>
                            </form>
                        </div>
                    @endforeach
                </div>
            </section>
        @endif

        @if($openFollowups->isNotEmpty())
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">متابعات الغياب المتكرر (§39)</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    @foreach($openFollowups as $fu)
                        <form method="POST" action="{{ route('leader.followups.update', $fu) }}" class="pcard space-y-2">
                            @csrf
                            <div class="flex justify-between">
                                <strong class="text-sm">{{ $fu->person?->full_name_ar }} ({{ $fu->consecutive_absences }} غيابات متتالية)</strong>
                                <span class="status warn">{{ $fu->status }}</span>
                            </div>
                            <div class="flex gap-2">
                                <input type="text" name="note" placeholder="سجل نتيجة التواصل مع الأسرة..." class="glass-input !py-1 flex-1" required>
                                <button type="submit" class="btn glass sm">تدوين تواصل</button>
                                <button type="submit" name="close" value="1" class="btn accent sm">إغلاق</button>
                            </div>
                        </form>
                    @endforeach
                </div>
            </section>
        @endif
    </div>
</x-layouts.glass>
