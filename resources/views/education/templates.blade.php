@php
    $navItems = [
        ['label' => 'قمرة القيادة / البوابة', 'href' => route('portal.home'), 'active' => false, 'icon' => '↩'],
        ['label' => 'بنك الأنشطة والقوالب (M13)', 'href' => route('education.templates'), 'active' => true, 'icon' => '📚'],
    ];
@endphp

<x-layouts.glass title="بنك الأنشطة والفقرات والألعاب (M13)" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>بنك الأنشطة والقوالب التربوية (M13 · §25)</h1>
            <p class="page-sub">استعراض قوالب الأنشطة المعتمدة، اقتراح قوالب جديدة واعتمادها، ونسخ أي قالب مباشرة كفقرة مستقلة في اجتماع.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s5 card space-y-3">
            <h2 class="text-base font-bold">اقتراح / إضافة قالب نشاط جديد</h2>
            <form method="POST" action="{{ route('education.templates.store') }}" class="space-y-2 text-xs">
                @csrf
                <input type="text" name="title_ar" placeholder="اسم القالب (لعبة / ورشة / تدريب عملي...)" class="glass-input" required>
                <div class="grid grid-cols-2 gap-2">
                    <select name="content_type" class="glass-input">
                        <option value="training_segment">فقرة تدريبية</option>
                        <option value="game">لعبة كشفية</option>
                        <option value="workshop">ورشة عمل</option>
                        <option value="story">قصة / عبرة</option>
                        <option value="religious_activity">نشاط ديني</option>
                        <option value="service_activity">نشاط خدمة</option>
                    </select>
                    <select name="primary_aspect_id" class="glass-input" required>
                        @foreach($aspects as $a)<option value="{{ $a->id }}">{{ $a->name_ar }}</option>@endforeach
                    </select>
                </div>
                <input type="number" name="duration_minutes" value="30" min="5" placeholder="المدة بالدقائق" class="glass-input" required>
                <input type="text" name="tools_text" placeholder="الأدوات (مفصولة بفاصلة)" class="glass-input">
                <textarea name="prep_steps" rows="2" placeholder="خطوات التحضير..." class="glass-input"></textarea>
                <textarea name="execution_steps" rows="2" placeholder="خطوات التنفيذ والختام..." class="glass-input"></textarea>
                <input type="text" name="safety_criteria" placeholder="معايير السلامة" class="glass-input">
                <button type="submit" class="btn accent w-full">إضافة القالب للبنك</button>
            </form>
        </section>

        <section class="s7 card space-y-3">
            <h2 class="text-base font-bold">القوالب المتاحة ({{ $templates->count() }})</h2>
            <div class="space-y-2 max-h-[34rem] overflow-y-auto text-xs">
                @forelse($templates as $tpl)
                    <div class="pcard space-y-2">
                        <div class="flex justify-between items-center">
                            <strong class="text-sm">{{ $tpl->title_ar }}</strong>
                            <span class="status {{ $tpl->status === 'approved' ? 'on' : 'warn' }}">{{ $tpl->status }} · {{ $tpl->duration_minutes }} د</span>
                        </div>
                        <p class="text-[var(--muted)]">{{ $tpl->primaryAspect?->name_ar }} · {{ $tpl->content_type }} · أدوات: {{ implode('، ', $tpl->tools_list ?? []) ?: '—' }}</p>
                        <div class="flex flex-wrap gap-2 items-center">
                            @if($tpl->status !== 'approved' && auth()->user()->hasAnyRole(['super_admin', 'group_leader', 'educational_officer']))
                                <form method="POST" action="{{ route('education.templates.approve', $tpl) }}">
                                    @csrf
                                    <button type="submit" class="btn accent sm">اعتماد للبنك العام</button>
                                </form>
                            @endif
                            @if($tpl->status === 'approved' && $meetings->isNotEmpty())
                                <form method="POST" action="{{ route('education.templates.instantiate', $tpl) }}" class="flex gap-1 flex-1">
                                    @csrf
                                    <select name="scout_meeting_id" class="glass-input !py-1 flex-1">
                                        @foreach($meetings as $m)<option value="{{ $m->id }}">{{ $m->title_ar }}</option>@endforeach
                                    </select>
                                    <button type="submit" class="btn dark sm">نسخ لاجتماع</button>
                                </form>
                            @endif
                        </div>
                    </div>
                @empty
                    <p class="text-xs text-[var(--muted)]">لا توجد قوالب أنشطة في البنك بعد.</p>
                @endforelse
            </div>
        </section>
    </div>
</x-layouts.glass>
