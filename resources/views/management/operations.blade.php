@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => true, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="المالية والمخزن والمعسكرات والاستيراد" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>المالية، الاشتراكات، المخازن، المعسكرات، والاستيراد</h1>
            <p class="page-sub">حركات الخزينة والمطالبات المالية، العهد والمخازن، المعسكرات، والمسابقات ودفعات الاستيراد (M22–M31, M41).</p>
        </div>
    </div>

    <div class="bento">
        @if($features->isEnabled('M28'))
            <section class="s4 card space-y-3">
                <h2 class="text-base font-bold">تعريف رسم وتوليد مطالبات</h2>
                <form method="POST" action="{{ route('management.fees.store') }}" class="space-y-3">
                    @csrf
                    <div class="field">
                        <select name="season_id" required>
                            @foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach
                        </select>
                    </div>
                    <div class="field"><input type="text" name="title_ar" placeholder="اسم الاشتراك أو الرسم" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field">
                            <select name="fee_type">
                                <option value="annual_subscription">اشتراك موسمي</option>
                                <option value="monthly_subscription">اشتراك شهري</option>
                                <option value="camp">رسوم معسكر</option>
                            </select>
                        </div>
                        <div class="field"><input type="number" step="0.01" name="amount" placeholder="المبلغ" required></div>
                    </div>
                    <button type="submit" class="btn accent w-full">توليد المطالبات للنشطين</button>
                </form>
            </section>
        @endif

        @if($features->isEnabled('M29'))
            <section class="s4 card space-y-3">
                <h2 class="text-base font-bold">إضافة صنف للمخزن</h2>
                <form method="POST" action="{{ route('management.inventory.store') }}" class="space-y-3">
                    @csrf
                    <div class="field"><input type="text" name="name_ar" placeholder="اسم الصنف / المعدة" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field">
                            <select name="item_type">
                                <option value="returnable">عهدة مستردة</option>
                                <option value="consumable">مستهلكة</option>
                                <option value="uniform">زي كشفي</option>
                                <option value="badge">شارة / وسام</option>
                            </select>
                        </div>
                        <div class="field"><input type="number" name="qty_available" value="10" min="1" required></div>
                    </div>
                    <button type="submit" class="btn dark w-full">إضافة للمخزن</button>
                </form>
            </section>
        @endif

        @if($features->isEnabled('M22'))
            <section class="s4 card space-y-3">
                <h2 class="text-base font-bold">إعلان معسكر / رحلة</h2>
                <form method="POST" action="{{ route('management.camps.store') }}" class="space-y-3">
                    @csrf
                    <div class="field">
                        <select name="season_id" required>
                            @foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach
                        </select>
                    </div>
                    <div class="field"><input type="text" name="title_ar" placeholder="اسم المعسكر أو الرحلة" required></div>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="field"><input type="date" name="starts_at" required></div>
                        <div class="field"><input type="date" name="ends_at" required></div>
                    </div>
                    <div class="field"><input type="number" step="0.01" name="fee_amount" value="0" placeholder="رسوم الاشتراك"></div>
                    <button type="submit" class="btn glass w-full">فتح المعسكر للتسجيل</button>
                </form>
            </section>
        @endif

        @if($features->isEnabled('M41'))
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">الاستيراد الجماعي بالمعاينة والاعتماد (M41)</h2>
                <form method="POST" action="{{ route('management.import.process') }}" class="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                    @csrf
                    <div class="md:col-span-3 field">
                        <label class="block text-xs font-bold mb-1">نوع البيانات</label>
                        <select name="import_type">
                            <option value="people">أفراد جدد</option>
                            <option value="fees">اشتراكات</option>
                            <option value="inventory">أرصدة مخزن</option>
                        </select>
                    </div>
                    <div class="md:col-span-6 field">
                        <label class="block text-xs font-bold mb-1">صفوف CSV (الاسم، الهاتف، البريد)</label>
                        <textarea name="csv_rows" rows="3" placeholder="أحمد محمود، 01000000001، ahmed@example.com"></textarea>
                    </div>
                    <div class="md:col-span-3 space-y-2 pt-5">
                        <label class="flex items-center gap-2 text-xs">
                            <input type="checkbox" name="commit" value="1">
                            <span>اعتماد الحفظ الفعلي بعد المعاينة</span>
                        </label>
                        <button type="submit" class="btn accent w-full">معاينة / استيراد</button>
                    </div>
                </form>
            </section>
        @endif
    </div>
</x-layouts.glass>
