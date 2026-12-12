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
    </div>
</x-layouts.glass>
