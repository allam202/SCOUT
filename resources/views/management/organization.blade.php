@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => true, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="الهيكل التنظيمي والمواسم" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>المراحل، الوحدات، الطلائع/السداسيات، والمواسم (ORG)</h1>
            <p class="page-sub">تكوين الهيكل الكشفي الخاص بالمجموعة مع الترحيل والأرشفة السنوية الآمنة للمواسم.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s4 card space-y-3">
            <h2 class="text-base font-bold">إضافة مرحلة سنية</h2>
            <form method="POST" action="{{ route('management.stages.store') }}" class="space-y-3">
                @csrf
                <div class="field"><input type="text" name="name_ar" placeholder="اسم المرحلة (مثلاً: الأشبال)" required></div>
                <div class="grid grid-cols-2 gap-2">
                    <div class="field"><input type="number" step="0.1" name="min_age" placeholder="من سن" required></div>
                    <div class="field"><input type="number" step="0.1" name="max_age" placeholder="إلى سن" required></div>
                </div>
                <button type="submit" class="btn accent w-full">إضافة مرحلة</button>
            </form>
        </section>

        <section class="s4 card space-y-3">
            <h2 class="text-base font-bold">إنشاء وحدة جديدة</h2>
            <form method="POST" action="{{ route('management.units.store') }}" class="space-y-3">
                @csrf
                <div class="field"><input type="text" name="name_ar" placeholder="اسم الوحدة" required></div>
                <div class="field">
                    <select name="age_stage_id" required>
                        @foreach($stages as $stage)
                            <option value="{{ $stage->id }}">{{ $stage->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <select name="venue_id">
                        <option value="">المقر الرئيسي / الافتراضي</option>
                        @foreach($venues as $venue)
                            <option value="{{ $venue->id }}">{{ $venue->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <button type="submit" class="btn dark w-full">إنشاء وحدة</button>
            </form>
        </section>

        <section class="s4 card space-y-3">
            <h2 class="text-base font-bold">إضافة طليعة / سداسية</h2>
            <form method="POST" action="{{ route('management.teams.store') }}" class="space-y-3">
                @csrf
                <div class="field"><input type="text" name="name_ar" placeholder="الاسم (طليعة الأسود / سداسية النور)" required></div>
                <div class="field">
                    <select name="unit_id" required>
                        @foreach($units as $u)
                            <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <select name="team_type">
                        <option value="patrol">طليعة (Patrol)</option>
                        <option value="sixer">سداسية (Sixer)</option>
                        <option value="team">رهط / فريق (Team)</option>
                    </select>
                </div>
                <button type="submit" class="btn glass w-full">حفظ الفريق الصغير</button>
            </form>
        </section>

        <section class="s7 card space-y-3">
            <h2 class="text-lg font-bold">الوحدات والطلائع الحالية</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>الوحدة</th><th>المرحلة</th><th>المقر</th><th>السعة</th></tr></thead>
                    <tbody>
                        @forelse($units as $u)
                            <tr>
                                <td><strong>{{ $u->name_ar }}</strong> <small class="mono-id">{{ $u->code }}</small></td>
                                <td>{{ $u->stage?->name_ar }}</td>
                                <td>{{ $u->venue?->name_ar ?? '—' }}</td>
                                <td class="tabular">{{ $u->capacity }}</td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لا توجد وحدات بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        <section class="s5 card space-y-3">
            <h2 class="text-lg font-bold">المواسم الكشفية وإغلاق الموسم</h2>
            @foreach($seasons as $season)
                <div class="pcard space-y-2 text-xs">
                    <div class="flex justify-between items-center">
                        <strong class="text-sm">{{ $season->name_ar }}</strong>
                        <span class="status {{ $season->status->value === 'active' ? 'on' : 'away' }}">{{ $season->status->value }}</span>
                    </div>
                    <div class="tabular text-[var(--muted)]">{{ $season->starts_at?->format('Y-m-d') }} → {{ $season->ends_at?->format('Y-m-d') }}</div>
                    @if($season->status->value === 'active')
                        <form method="POST" action="{{ route('management.seasons.close', $season) }}" class="space-y-2 pt-2 border-t border-black/10">
                            @csrf
                            <input type="text" name="next_name_ar" placeholder="اسم الموسم الجديد" class="glass-input !py-1.5" required>
                            <div class="grid grid-cols-2 gap-2">
                                <input type="date" name="next_starts_at" class="glass-input !py-1.5" required>
                                <input type="date" name="next_ends_at" class="glass-input !py-1.5" required>
                            </div>
                            <button type="submit" class="btn danger sm w-full">إغلاق هذا الموسم وفتح التالي</button>
                        </form>
                    @endif
                </div>
            @endforeach
        </section>

        {{-- Organizational Assignments (§6) --}}
        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">التكليفات والمناصب التنظيمية (§6)</h2>
            <form method="POST" action="{{ route('management.assignments.store') }}" class="space-y-2 text-xs">
                @csrf
                <div class="grid grid-cols-2 gap-2">
                    <select name="person_id" class="glass-input" required>
                        @foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach
                    </select>
                    <input type="text" name="title_ar" placeholder="المسمى الوظيفي للتكليف" class="glass-input" required>
                </div>
                <div class="grid grid-cols-3 gap-2">
                    <select name="role_key" class="glass-input">
                        @foreach($roles as $r)<option value="{{ $r->value }}">{{ $r->label() }}</option>@endforeach
                    </select>
                    <select name="scope_type" class="glass-input">
                        <option value="unit">وحدة</option>
                        <option value="group">المجموعة</option>
                        <option value="stage">مرحلة</option>
                        <option value="department">إدارة</option>
                    </select>
                    <select name="scope_id" class="glass-input">
                        <option value="">عام</option>
                        @foreach($units as $u)<option value="{{ $u->id }}">{{ $u->name_ar }}</option>@endforeach
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <input type="date" name="starts_at" value="{{ now()->toDateString() }}" class="glass-input" required>
                    <input type="date" name="ends_at" class="glass-input">
                </div>
                <button type="submit" class="btn accent w-full">اعتماد وتفعيل التكليف</button>
            </form>

            <div class="space-y-2 max-h-60 overflow-y-auto text-xs">
                @foreach($assignments as $as)
                    <div class="pcard flex justify-between items-center gap-2">
                        <div>
                            <strong class="block">{{ $as->person?->full_name_ar }} — {{ $as->title_ar }}</strong>
                            <span class="text-[var(--muted)]">{{ $as->status->value }} · {{ $as->starts_at?->format('Y-m-d') }}</span>
                        </div>
                        @if($as->status->value === 'active')
                            <form method="POST" action="{{ route('management.assignments.end', $as) }}" class="flex gap-1">
                                @csrf
                                <input type="hidden" name="reason" value="تسليم واستكمال الفترة">
                                <button type="submit" class="btn danger sm">إنهاء وتسليم</button>
                            </form>
                        @endif
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Departments & Venues & Bookings (M39 · §5.1 · §51) --}}
        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">الإدارات واللجان والمقرات (M39)</h2>
            <form method="POST" action="{{ route('management.departments.store') }}" class="flex flex-wrap gap-2 text-xs">
                @csrf
                <input type="text" name="name_ar" placeholder="اسم الإدارة أو اللجنة" class="glass-input flex-1" required>
                <select name="type" class="glass-input w-28">
                    <option value="permanent">دائمة</option>
                    <option value="seasonal">موسمية</option>
                    <option value="camp_committee">لجنة معسكر</option>
                </select>
                <button type="submit" class="btn dark sm">إضافة إدارة</button>
            </form>

            <form method="POST" action="{{ route('management.venues.store') }}" class="flex flex-wrap gap-2 text-xs pt-2 border-t border-black/10">
                @csrf
                <input type="text" name="name_ar" placeholder="اسم مقر / قاعة / ملعب" class="glass-input flex-1" required>
                <select name="type" class="glass-input w-28">
                    <option value="hall">قاعة</option>
                    <option value="field">ملعب</option>
                    <option value="hq">مقر</option>
                    <option value="campground">أرض معسكر</option>
                </select>
                <button type="submit" class="btn glass sm">إضافة مقر</button>
            </form>

            @if($features->isEnabled('M39'))
                <form method="POST" action="{{ route('management.venues.book') }}" class="space-y-2 pt-2 border-t border-black/10 text-xs">
                    @csrf
                    <strong>حجز مقر بدون تعارض زمني (M39)</strong>
                    <select name="venue_id" class="glass-input" required>
                        @foreach($venues as $v)<option value="{{ $v->id }}">{{ $v->name_ar }}</option>@endforeach
                    </select>
                    <div class="grid grid-cols-2 gap-2">
                        <input type="datetime-local" name="starts_at" class="glass-input" required>
                        <input type="datetime-local" name="ends_at" class="glass-input" required>
                    </div>
                    <div class="flex gap-2">
                        <input type="text" name="setup_notes" placeholder="غرض الحجز والتجهيز المطلوب" class="glass-input flex-1" required>
                        <button type="submit" class="btn accent sm">حجز المقر</button>
                    </div>
                </form>

                <div class="space-y-1 max-h-40 overflow-y-auto text-xs">
                    @foreach($bookings as $bk)
                        <div class="pcard flex justify-between items-center">
                            <span>{{ $bk->venue?->name_ar }} · {{ $bk->starts_at?->format('m-d H:i') }} ({{ $bk->status }})</span>
                            @if($bk->status === 'approved')
                                <form method="POST" action="{{ route('management.venues.cancel', $bk) }}">
                                    @csrf
                                    <button type="submit" class="btn danger sm">إلغاء</button>
                                </form>
                            @endif
                        </div>
                    @endforeach
                </div>
            @endif
        </section>

        {{-- Unit Reorganization Drafts (§5.3) --}}
        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">مسودات دمج أو تقسيم وإعادة تشكيل الوحدات (§5.3)</h2>
            <form method="POST" action="{{ route('management.reorg.store') }}" class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                @csrf
                <select name="action_type" class="glass-input">
                    <option value="rebalance">إعادة توازن السداسيات/الطلائع</option>
                    <option value="split">تقسيم وحدة</option>
                    <option value="merge">دمج وحدتين</option>
                </select>
                <select name="source_unit_id" class="glass-input">
                    @foreach($units as $u)<option value="{{ $u->id }}">{{ $u->name_ar }}</option>@endforeach
                </select>
                <input type="text" name="target_name" placeholder="التوصيف المقترح بعد التشكيل" class="glass-input" required>
                <div class="flex gap-2">
                    <input type="date" name="effective_at" value="{{ now()->toDateString() }}" class="glass-input flex-1" required>
                    <button type="submit" class="btn glass sm">حفظ كمسودة</button>
                </div>
            </form>
            @foreach($reorgDrafts as $rd)
                <div class="pcard flex justify-between items-center text-xs">
                    <span>{{ $rd->action_type }} · {{ $rd->target_snapshot['source_unit_name'] ?? '' }} → {{ $rd->target_snapshot['target_name'] ?? '' }} ({{ $rd->status }})</span>
                    @if($rd->status === 'draft')
                        <form method="POST" action="{{ route('management.reorg.approve', $rd) }}">
                            @csrf
                            <button type="submit" class="btn dark sm">اعتماد التشكيل</button>
                        </form>
                    @endif
                </div>
            @endforeach
        </section>
    </div>
</x-layouts.glass>
