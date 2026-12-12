@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'الأفراد والملفات', 'href' => route('management.people.index'), 'active' => true, 'icon' => '👥'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'إعدادات المجموعة', 'href' => route('management.settings'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="سجل الأفراد والملفات الكشفية" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>سجل الأفراد والإدخال الإداري المباشر (§18–§22)</h1>
            <p class="page-sub">البحث المقيّد بالاسم أو رقم العضوية، الإدخال المباشر مع كشف التكرار، وفتح الملف الكشفي الكامل.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s5 card space-y-3">
            <h2 class="text-base font-bold">إدخال عضو / قائد جديد إدارياً (بدون طلب إلكتروني)</h2>
            <form method="POST" action="{{ route('management.people.store') }}" class="space-y-3 text-xs">
                @csrf
                <input type="text" name="full_name_ar" value="{{ old('full_name_ar') }}" placeholder="الاسم الكامل بالعربية" class="glass-input" required>
                <div class="grid grid-cols-2 gap-2">
                    <select name="gender" class="glass-input">
                        <option value="male">ذكر</option>
                        <option value="female">أنثى</option>
                        <option value="unspecified">غير محدد</option>
                    </select>
                    <input type="date" name="birth_date" value="{{ old('birth_date') }}" class="glass-input">
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <input type="text" name="phone" value="{{ old('phone') }}" placeholder="رقم الهاتف" class="glass-input">
                    <input type="email" name="email" value="{{ old('email') }}" placeholder="البريد الإلكتروني" class="glass-input">
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <select name="membership_type" class="glass-input">
                        <option value="scout">كشاف / فتى</option>
                        <option value="leader">قائد</option>
                        <option value="volunteer">متطوع</option>
                    </select>
                    <select name="unit_id" class="glass-input">
                        <option value="">الوحدة (اختياري)</option>
                        @foreach($units as $u)
                            <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <select name="small_team_id" class="glass-input">
                    <option value="">الطليعة / السداسية (اختياري)</option>
                    @foreach($teams as $t)
                        <option value="{{ $t->id }}">{{ $t->name_ar }}</option>
                    @endforeach
                </select>
                <label class="flex items-center gap-2 text-xs">
                    <input type="checkbox" name="confirm_not_duplicate" value="1">
                    <span>تأكيد عدم التكرار في حال ظهور تشابه أسماء</span>
                </label>
                <button type="submit" class="btn accent w-full">إصدار العضوية وفتح الملف</button>
            </form>
        </section>

        <section class="s7 card space-y-3">
            <h2 class="text-base font-bold">دليل الأفراد ({{ $people->count() }})</h2>
            <form method="GET" action="{{ route('management.people.index') }}" class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                <input type="search" name="q" value="{{ $search }}" placeholder="الاسم، الرقم، الهاتف..." class="glass-input sm:col-span-2">
                <select name="unit_id" class="glass-input">
                    <option value="">كل الوحدات</option>
                    @foreach($units as $u)
                        <option value="{{ $u->id }}" {{ (string) $unitFilter === (string) $u->id ? 'selected' : '' }}>{{ $u->name_ar }}</option>
                    @endforeach
                </select>
                <button type="submit" class="btn dark sm">بحث وتصفية</button>
            </form>

            <div class="glass-table-wrap max-h-96 overflow-y-auto">
                <table class="glass-table text-xs">
                    <thead><tr><th>العضو والرقم</th><th>الوحدة والطليعة</th><th>الحالة</th><th>الملف</th></tr></thead>
                    <tbody>
                        @forelse($people as $p)
                            @php $ms = $p->currentMembership; @endphp
                            <tr>
                                <td>
                                    <strong class="block">{{ $p->full_name_ar }}</strong>
                                    <span class="mono-id text-[10px] text-[var(--muted)]">{{ $p->membership_number }}</span>
                                </td>
                                <td>{{ $ms?->unit?->name_ar ?? '—' }} · {{ $ms?->smallTeam?->name_ar ?? '' }}</td>
                                <td>
                                    @if($ms)
                                        <span class="status {{ $ms->status->value === 'active' ? 'on' : ($ms->status->value === 'temporary_leave' ? 'warn' : 'late') }}">
                                            {{ $ms->status->label() }}
                                        </span>
                                    @else
                                        <span class="status away">بلا تشكيل حالي</span>
                                    @endif
                                </td>
                                <td>
                                    <a href="{{ route('management.people.show', $p) }}" class="btn glass sm">فتح الملف</a>
                                </td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لا توجد نتائج مطابقة.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
