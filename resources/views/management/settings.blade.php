@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'الأفراد والملفات', 'href' => route('management.people.index'), 'active' => false, 'icon' => '👥'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'إعدادات المجموعة', 'href' => route('management.settings'), 'active' => true, 'icon' => '⚙'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
    $agePol = $group->age_calculation_policy ?? [];
    $gov = $group->governance_rules ?? [];
@endphp

<x-layouts.glass title="تعريف وإعدادات المجموعة واللائحة" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>إعدادات ولائحة {{ $group->name_ar }} (§4 · §12.5)</h1>
            <p class="page-sub">حفظ مسودات التعديل ومعاينة أثرها على الأعضاء قبل الاعتماد وتحديد موعد السريان.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">تعديل الهوية وقواعد الأعمار والحوكمة (كمسودة)</h2>
            <form method="POST" action="{{ route('management.settings.drafts.store') }}" class="space-y-3 text-xs">
                @csrf
                <div class="grid grid-cols-2 gap-2">
                    <input type="text" name="name_ar" value="{{ $group->name_ar }}" placeholder="اسم المجموعة بالعربية" class="glass-input" required>
                    <input type="text" name="name_alt" value="{{ $group->name_alt }}" placeholder="الاسم الآخر الاختياري" class="glass-input">
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <input type="email" name="contact_email" value="{{ $group->contact_email }}" placeholder="البريد الرسمي" class="glass-input">
                    <input type="text" name="contact_phone" value="{{ $group->contact_phone }}" placeholder="الهاتف الرسمي" class="glass-input">
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <input type="text" name="timezone" value="{{ $group->timezone }}" placeholder="المنطقة الزمنية" class="glass-input" required>
                    <select name="calendar_display" class="glass-input">
                        <option value="gregorian_hijri" {{ $group->calendar_display === 'gregorian_hijri' ? 'selected' : '' }}>ميلادي وهجري معاً</option>
                        <option value="gregorian" {{ $group->calendar_display === 'gregorian' ? 'selected' : '' }}>ميلادي فقط</option>
                        <option value="hijri" {{ $group->calendar_display === 'hijri' ? 'selected' : '' }}>هجري فقط</option>
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <div>
                        <label class="block font-bold mb-1">شهر المرجع لحساب السن</label>
                        <input type="number" name="cutoff_month" min="1" max="12" value="{{ $agePol['cutoff_month'] ?? 9 }}" class="glass-input" required>
                    </div>
                    <div>
                        <label class="block font-bold mb-1">يوم المرجع لحساب السن</label>
                        <input type="number" name="cutoff_day" min="1" max="31" value="{{ $agePol['cutoff_day'] ?? 1 }}" class="glass-input" required>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <div>
                        <label class="block font-bold mb-1">تنبيه الغياب المتكرر (مرات)</label>
                        <input type="number" name="absence_alert_consecutive" min="1" max="10" value="{{ $gov['absence_alert_consecutive'] ?? 3 }}" class="glass-input" required>
                    </div>
                    <div>
                        <label class="block font-bold mb-1">مدة الاحتفاظ بالبيانات (أيام)</label>
                        <input type="number" name="retention_days" min="90" max="3650" value="{{ $gov['retention_days'] ?? 1825 }}" class="glass-input" required>
                    </div>
                </div>
                <button type="submit" class="btn accent w-full">حفظ مسودة ومعاينة الأثر</button>
            </form>
        </section>

        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">مسودات التعديل وتقرير الأثر ({{ $drafts->count() }})</h2>
            <div class="space-y-2 max-h-96 overflow-y-auto text-xs">
                @forelse($drafts as $dr)
                    <div class="pcard space-y-2">
                        <div class="flex justify-between">
                            <strong>مسودة #{{ $dr->id }}</strong>
                            <span class="status {{ $dr->status === 'approved' ? 'on' : 'warn' }}">{{ $dr->status }}</span>
                        </div>
                        <p class="text-[var(--muted)]">
                            الأعضاء المتأثرون بالحساب: {{ $dr->impact_summary['active_members_count'] ?? 0 }}
                            @if(!empty($dr->impact_summary['age_cutoff_changed'])) · <strong>يتضمن تعديل مرجع حساب العمر</strong> @endif
                        </p>
                        @if($dr->status === 'draft')
                            <form method="POST" action="{{ route('management.settings.drafts.approve', $dr) }}">
                                @csrf
                                <button type="submit" class="btn dark sm">اعتماد وتطبيق المسودة</button>
                            </form>
                        @endif
                    </div>
                @empty
                    <p class="text-xs text-[var(--muted)]">لا توجد مسودات إعدادات محفوظة بعد.</p>
                @endforelse
            </div>
        </section>
    </div>
</x-layouts.glass>
