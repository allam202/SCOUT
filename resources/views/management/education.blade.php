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
            <p class="page-sub">الجوانب، المناهج والمستويات والمهارات، بنك الأنشطة، الخطط وإسقاطها، الشارات والمراسم، والشهادات الموثقة.</p>
        </div>
        <div class="page-actions">
            @if($features->isEnabled('M13'))
                <a href="{{ route('education.templates') }}" class="btn glass">بنك الأنشطة والقوالب (M13)</a>
            @endif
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
                        <div class="pcard flex justify-between items-center gap-2">
                            <div>
                                <strong class="block">{{ $plan->title_ar }}</strong>
                                <span>{{ $plan->status }} · {{ $plan->items->count() }} بند</span>
                            </div>
                            <div class="flex gap-1">
                                <a href="{{ route('management.plans.show', $plan) }}" class="btn glass sm">البنود والإسقاط</a>
                                @if($plan->status === 'submitted')
                                    <form method="POST" action="{{ route('management.plans.approve', $plan) }}">
                                        @csrf
                                        <button type="submit" class="btn accent sm">اعتماد</button>
                                    </form>
                                @endif
                            </div>
                        </div>
                    @endforeach
                </div>
                <div class="space-y-2">
                    <strong>أحدث الشهادات ({{ $certificates->count() }})</strong>
                    @foreach($certificates as $cert)
                        <div class="pcard space-y-1">
                            <strong class="block">{{ $cert->title_ar }} ({{ $cert->status }})</strong>
                            <span>{{ $cert->person?->full_name_ar }} · <code class="mono-id">{{ $cert->reference_code }}</code></span>
                            @if($cert->status === 'active')
                                <form method="POST" action="{{ route('management.certificates.replace', $cert) }}" class="flex gap-1 pt-1">
                                    @csrf
                                    <input type="text" name="new_title_ar" value="{{ $cert->title_ar }}" class="glass-input !py-1 flex-1" required>
                                    <input type="hidden" name="reason" value="تصحيح شهادة واستبدال">
                                    <button type="submit" class="btn danger sm">إلغاء وإصدار بديل</button>
                                </form>
                            @endif
                        </div>
                    @endforeach
                </div>
            </div>
        </section>

        @if($features->isEnabled('M12'))
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">بناء المناهج والمستويات والمهارات (M12)</h2>
                <form method="POST" action="{{ route('management.aspects.store') }}" class="flex gap-2">
                    @csrf
                    <input type="text" name="code" placeholder="كود" class="glass-input w-20" required>
                    <input type="text" name="name_ar" placeholder="جانب تربوي جديد" class="glass-input flex-1" required>
                    <input type="number" name="target_percentage" value="10" class="glass-input w-20" required>
                    <button type="submit" class="btn glass sm">إضافة جانب</button>
                </form>

                <form method="POST" action="{{ route('management.curricula.store') }}" class="flex gap-2 pt-2 border-t border-black/10">
                    @csrf
                    <select name="age_stage_id" class="glass-input w-32">@foreach($stages as $st)<option value="{{ $st->id }}">{{ $st->name_ar }}</option>@endforeach</select>
                    <input type="text" name="title_ar" placeholder="اسم المنهج الجديد" class="glass-input flex-1" required>
                    <input type="text" name="version" value="1.0" class="glass-input w-16" required>
                    <button type="submit" class="btn dark sm">إنشاء منهج</button>
                </form>

                @foreach($curricula as $curr)
                    <div class="pcard flex justify-between items-center">
                        <span>{{ $curr->title_ar }} ({{ $curr->version }} · {{ $curr->status }}) — {{ $curr->skills->count() }} مهارة</span>
                        @if($curr->status !== 'published')
                            <form method="POST" action="{{ route('management.curricula.publish', $curr) }}">@csrf<button class="btn accent sm">نشر المنهج</button></form>
                        @endif
                    </div>
                @endforeach

                @if($curricula->isNotEmpty())
                    <form method="POST" action="{{ route('management.curricula.levels.store') }}" class="flex gap-2 pt-2 border-t border-black/10">
                        @csrf
                        <select name="curriculum_id" class="glass-input flex-1">@foreach($curricula as $c)<option value="{{ $c->id }}">{{ $c->title_ar }}</option>@endforeach</select>
                        <input type="text" name="name_ar" placeholder="اسم المستوى" class="glass-input flex-1" required>
                        <input type="hidden" name="min_tenure_days" value="30">
                        <input type="hidden" name="min_required_optional_count" value="1">
                        <button type="submit" class="btn glass sm">إضافة مستوى</button>
                    </form>
                    <form method="POST" action="{{ route('management.skills.store') }}" class="grid grid-cols-2 gap-2 pt-2 border-t border-black/10">
                        @csrf
                        <select name="curriculum_id" class="glass-input">@foreach($curricula as $c)<option value="{{ $c->id }}">{{ $c->title_ar }}</option>@endforeach</select>
                        <select name="educational_aspect_id" class="glass-input">@foreach($aspects as $a)<option value="{{ $a->id }}">{{ $a->name_ar }}</option>@endforeach</select>
                        <input type="text" name="title_ar" placeholder="عنوان المهارة المطلوبة" class="glass-input col-span-2" required>
                        <select name="difficulty" class="glass-input"><option value="basic">أساسية</option><option value="intermediate">متوسطة</option><option value="advanced">متقدمة</option></select>
                        <input type="hidden" name="required_mastery_count" value="1">
                        <button type="submit" class="btn accent sm">إضافة مهارة إلزامية</button>
                    </form>
                @endif
            </section>
        @endif

        @if($features->isEnabled('M20') || $features->isEnabled('M19'))
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">الشارات والمراسم الكشفية (M19 / M20 · §44–§45)</h2>
                @if($skills->isNotEmpty())
                    <form method="POST" action="{{ route('management.badges.store') }}" class="space-y-2">
                        @csrf
                        <div class="grid grid-cols-2 gap-2">
                            <input type="text" name="name_ar" placeholder="اسم الشارة الجديدة" class="glass-input" required>
                            <select name="category" class="glass-input"><option value="merit">كفاية</option><option value="hobby">هواية</option><option value="leadership">قيادة</option><option value="honor">تكريم</option></select>
                        </div>
                        <select name="required_skill_ids[]" class="glass-input" required>
                            @foreach($skills as $sk)<option value="{{ $sk->id }}">المهارة المطلوبة: {{ $sk->title_ar }}</option>@endforeach
                        </select>
                        <button type="submit" class="btn dark w-full sm">تعريف الشارة</button>
                    </form>
                @endif

                @if($seasons->isNotEmpty())
                    <form method="POST" action="{{ route('management.ceremonies.store') }}" class="grid grid-cols-2 gap-2 pt-2 border-t border-black/10">
                        @csrf
                        <select name="season_id" class="glass-input">@foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach</select>
                        <select name="ceremony_type" class="glass-input"><option value="badges">منح شارات</option><option value="promise">حفل وعد</option><option value="transition">مراسم انتقال</option></select>
                        <input type="text" name="title_ar" placeholder="عنوان المراسم" class="glass-input" required>
                        <input type="datetime-local" name="scheduled_at" class="glass-input" required>
                        <button type="submit" class="btn glass sm col-span-2">جدولة مراسم تسليم</button>
                    </form>
                @endif

                @foreach($ceremonies as $cer)
                    <div class="pcard flex justify-between">
                        <strong>{{ $cer->title_ar }} ({{ $cer->ceremony_type }})</strong>
                        <span class="tabular">{{ $cer->scheduled_at?->format('Y-m-d') }}</span>
                    </div>
                @endforeach
            </section>
        @endif
    </div>
</x-layouts.glass>
