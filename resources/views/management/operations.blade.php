@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'الأفراد والملفات', 'href' => route('management.people.index'), 'active' => false, 'icon' => '👥'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => true, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="المالية والمخزن والمعسكرات والعمليات الشاملة" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>المالية، المخازن، المعسكرات، المجالس، المسابقات، والإعلام (M22–M41)</h1>
            <p class="page-sub">إدارة الخزائن والميزانيات والمشتريات والسلف، العهد والجرد، المعسكرات والمنافسات، التأهيل والمجالس، والسلامة والإعلام.</p>
        </div>
    </div>

    <div class="bento">
        {{-- M27 Finance: Treasuries, Transactions, Reversals, Budgets & Donations --}}
        @if($features->isEnabled('M27'))
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">الخزائن والقيود المالية والميزانيات والتبرعات (M27)</h2>
                <form method="POST" action="{{ route('management.treasuries.store') }}" class="flex gap-2">
                    @csrf
                    <input type="text" name="name_ar" placeholder="اسم الخزينة (مثلاً: صندوق المجموعة الرئيسي)" class="glass-input flex-1" required>
                    <input type="number" step="0.01" name="opening_balance" value="0" placeholder="رصيد افتتاحي" class="glass-input w-28" required>
                    <button type="submit" class="btn glass sm">إضافة خزينة</button>
                </form>

                @if($treasuries->isNotEmpty())
                    <form method="POST" action="{{ route('management.transactions.store') }}" class="grid grid-cols-2 gap-2 pt-2 border-t border-black/10">
                        @csrf
                        <select name="treasury_id" class="glass-input">@foreach($treasuries as $t)<option value="{{ $t->id }}">{{ $t->name_ar }} ({{ number_format((float)$t->current_balance, 2) }})</option>@endforeach</select>
                        <select name="tx_type" class="glass-input"><option value="income">إيراد</option><option value="expense">مصروف</option><option value="transfer">تحويل</option></select>
                        <input type="text" name="category_ar" placeholder="البند المالي" class="glass-input" required>
                        <input type="number" step="0.01" name="amount" placeholder="المبلغ" class="glass-input" required>
                        <input type="text" name="counterparty" placeholder="المستفيد / الدافع" class="glass-input">
                        <button type="submit" class="btn accent sm">اعتماد وتحصيل/صرف</button>
                    </form>
                @endif

                <div class="space-y-1 max-h-44 overflow-y-auto">
                    @foreach($transactions->take(8) as $tx)
                        <div class="pcard flex flex-wrap justify-between items-center gap-2">
                            <div>
                                <strong class="mono-id">{{ $tx->receipt_number ?? '#'.$tx->id }}</strong> — {{ $tx->category_ar }}
                                <span class="tabular font-bold">({{ number_format((float)$tx->amount, 2) }})</span>
                                <small class="text-[var(--muted)]">{{ $tx->tx_type }} · {{ $tx->status }}</small>
                            </div>
                            <div class="flex gap-1">
                                <a href="{{ route('finance.transactions.receipt', $tx) }}" target="_blank" class="btn glass sm">إيصال</a>
                                @if($tx->status === 'settled')
                                    <form method="POST" action="{{ route('management.transactions.reverse', $tx) }}">
                                        @csrf
                                        <input type="hidden" name="reason" value="تصحيح قيد مالي">
                                        <button type="submit" class="btn danger sm">عكس</button>
                                    </form>
                                @endif
                            </div>
                        </div>
                    @endforeach
                </div>

                @if($seasons->isNotEmpty())
                    <form method="POST" action="{{ route('management.budgets.store') }}" class="grid grid-cols-3 gap-2 pt-2 border-t border-black/10">
                        @csrf
                        <input type="hidden" name="season_id" value="{{ $seasons->first()->id }}">
                        <input type="text" name="title_ar" placeholder="اسم الميزانية" class="glass-input" required>
                        <input type="text" name="category_ar" placeholder="البند" class="glass-input" required>
                        <div class="flex gap-1">
                            <input type="number" step="1" name="planned_amount" placeholder="المبلغ" class="glass-input flex-1" required>
                            <button type="submit" class="btn dark sm">اعتماد</button>
                        </div>
                    </form>
                @endif

                <form method="POST" action="{{ route('management.donations.store') }}" class="grid grid-cols-3 gap-2 pt-2 border-t border-black/10">
                    @csrf
                    <input type="text" name="donor_name" placeholder="اسم المتبرع/الراعي" class="glass-input" required>
                    <select name="donation_type" class="glass-input"><option value="cash">نقدي</option><option value="in_kind">عيني بالمخزن</option></select>
                    <input type="number" step="0.01" name="amount" value="0" placeholder="القيمة" class="glass-input">
                    <select name="treasury_id" class="glass-input"><option value="">خزينة (للنقدي)</option>@foreach($treasuries as $t)<option value="{{ $t->id }}">{{ $t->name_ar }}</option>@endforeach</select>
                    <select name="inventory_item_id" class="glass-input"><option value="">صنف (للعيني)</option>@foreach($inventoryItems as $ii)<option value="{{ $ii->id }}">{{ $ii->name_ar }}</option>@endforeach</select>
                    <div class="flex gap-1"><input type="number" name="in_kind_qty" value="1" class="glass-input w-16"><button type="submit" class="btn glass sm flex-1">تبرع</button></div>
                </form>
            </section>
        @endif

        {{-- M28 Subscriptions, Exemptions & M31 Purchases / Cash Advances --}}
        @if($features->isEnabled('M28') || $features->isEnabled('M31'))
            <section class="s6 card space-y-3 text-xs">
                @if($features->isEnabled('M28'))
                    <h2 class="text-base font-bold">الاشتراكات والإعفاءات (M28)</h2>
                    <form method="POST" action="{{ route('management.fees.store') }}" class="grid grid-cols-4 gap-2">
                        @csrf
                        <select name="season_id" class="glass-input">@foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach</select>
                        <input type="text" name="title_ar" placeholder="اسم الاشتراك" class="glass-input" required>
                        <input type="hidden" name="fee_type" value="annual_subscription">
                        <input type="number" step="0.01" name="amount" placeholder="المبلغ" class="glass-input" required>
                        <button type="submit" class="btn accent sm">توليد مطالبات</button>
                    </form>
                    @foreach($openDues->take(4) as $due)
                        <form method="POST" action="{{ route('management.dues.exemptions.store', $due) }}" class="pcard flex flex-wrap gap-1 items-center justify-between">
                            <span>{{ $due->person?->full_name_ar }} · {{ $due->feeDefinition?->title_ar }} (متبقي {{ $due->remainingAmount() }})</span>
                            @csrf
                            <div class="flex gap-1">
                                <input type="number" step="0.01" name="amount" value="{{ $due->remainingAmount() }}" class="glass-input !py-1 w-20" required>
                                <input type="hidden" name="request_type" value="exemption">
                                <input type="text" name="reason" value="إعفاء اجتماعي معتمد" class="glass-input !py-1 w-28" required>
                                <button type="submit" class="btn glass sm">إعفاء</button>
                            </div>
                        </form>
                    @endforeach
                @endif

                @if($features->isEnabled('M31'))
                    <hr class="border-black/10">
                    <h2 class="text-base font-bold">طلبات الشراء والسلف النقدية (M31)</h2>
                    <form method="POST" action="{{ route('management.purchases.store') }}" class="grid grid-cols-3 gap-2">
                        @csrf
                        <input type="text" name="title_ar" placeholder="طلب شراء معدات..." class="glass-input" required>
                        <input type="number" step="0.01" name="estimated_total" placeholder="التكلفة" class="glass-input" required>
                        <input type="hidden" name="reason" value="احتياج تشغيلي للوحدات">
                        <button type="submit" class="btn dark sm">رفع طلب شراء</button>
                    </form>
                    @foreach($purchases->take(4) as $pr)
                        <div class="pcard flex justify-between items-center">
                            <span>{{ $pr->title_ar }} ({{ $pr->estimated_total }} · {{ $pr->status }})</span>
                            @if($pr->status === 'submitted')
                                <form method="POST" action="{{ route('management.purchases.advance', $pr) }}">@csrf<input type="hidden" name="action" value="approve"><button class="btn accent sm">اعتماد</button></form>
                            @elseif($pr->status === 'approved' && $treasuries->isNotEmpty())
                                <form method="POST" action="{{ route('management.purchases.advance', $pr) }}" class="flex gap-1">@csrf<input type="hidden" name="action" value="pay"><input type="hidden" name="treasury_id" value="{{ $treasuries->first()->id }}"><button class="btn dark sm">صرف</button></form>
                            @endif
                        </div>
                    @endforeach

                    @if($treasuries->isNotEmpty() && $people->isNotEmpty())
                        <form method="POST" action="{{ route('management.advances.store') }}" class="grid grid-cols-4 gap-2 pt-2 border-t border-black/10">
                            @csrf
                            <select name="custodian_person_id" class="glass-input">@foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach</select>
                            <select name="treasury_id" class="glass-input">@foreach($treasuries as $t)<option value="{{ $t->id }}">{{ $t->name_ar }}</option>@endforeach</select>
                            <input type="number" step="0.01" name="amount_issued" placeholder="سلفة" class="glass-input" required>
                            <input type="hidden" name="purpose" value="سلفة أنشطة">
                            <input type="hidden" name="settlement_due_at" value="{{ now()->addDays(10)->toDateString() }}">
                            <button type="submit" class="btn glass sm">صرف سلفة</button>
                        </form>
                        @foreach($advances->where('status', 'disbursed')->take(3) as $adv)
                            <form method="POST" action="{{ route('management.advances.settle', $adv) }}" class="pcard flex justify-between gap-2">
                                @csrf
                                <span>سلفة {{ $adv->custodian?->full_name_ar }} ({{ $adv->amount_issued }})</span>
                                <input type="number" step="0.01" name="spent_amount" value="{{ $adv->amount_issued }}" class="glass-input !py-1 w-20" required>
                                <input type="hidden" name="notes" value="فواتير مؤيدة">
                                <button type="submit" class="btn accent sm">تسوية</button>
                            </form>
                        @endforeach
                    @endif
                @endif
            </section>
        @endif

        {{-- M29 Inventory, Custody, Maintenance, Audit & M30 Uniforms --}}
        @if($features->isEnabled('M29'))
            <section class="s6 card space-y-3 text-xs">
                <div class="flex justify-between items-center">
                    <h2 class="text-base font-bold">المخازن والعهد والجرد والصيانة والزي (M29–M30)</h2>
                    <form method="POST" action="{{ route('management.inventory-audits.store') }}">@csrf<button type="submit" class="btn glass sm">جرد دوري للمخزن</button></form>
                </div>
                <form method="POST" action="{{ route('management.inventory.store') }}" class="grid grid-cols-3 gap-2">
                    @csrf
                    <input type="text" name="name_ar" placeholder="اسم الصنف" class="glass-input" required>
                    <select name="item_type" class="glass-input"><option value="returnable">عهدة مستردة</option><option value="consumable">مستهلكة</option><option value="uniform">زي كشفي</option><option value="badge">شارة</option></select>
                    <div class="flex gap-1"><input type="number" name="qty_available" value="10" min="1" class="glass-input w-16"><button type="submit" class="btn dark sm flex-1">إضافة</button></div>
                </form>
                @if($inventoryItems->isNotEmpty() && $people->isNotEmpty())
                    <form method="POST" action="{{ route('management.custody.issue') }}" class="grid grid-cols-3 gap-2">
                        @csrf
                        <select name="inventory_item_id" class="glass-input">@foreach($inventoryItems as $ii)<option value="{{ $ii->id }}">{{ $ii->name_ar }} ({{ $ii->freeQuantity() }})</option>@endforeach</select>
                        <select name="holder_id" class="glass-input">@foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach</select>
                        <div class="flex gap-1"><input type="number" name="quantity" value="1" min="1" class="glass-input w-14"><button type="submit" class="btn accent sm flex-1">صرف عهدة</button></div>
                    </form>
                @endif
                @foreach($custodies->whereIn('status', ['issued', 'partially_returned', 'overdue'])->take(5) as $cus)
                    <form method="POST" action="{{ route('management.custody.return', $cus) }}" class="pcard flex flex-wrap justify-between gap-1 items-center">
                        @csrf
                        <span>{{ $cus->item?->name_ar }} · متبقي {{ $cus->outstandingQuantity() }}</span>
                        <div class="flex gap-1">
                            <input type="number" name="returned_quantity" value="{{ $cus->outstandingQuantity() }}" min="1" max="{{ $cus->outstandingQuantity() }}" class="glass-input !py-1 w-14">
                            <select name="return_condition" class="glass-input !py-1 w-20"><option value="good">سليم</option><option value="damaged">تالف</option><option value="lost">مفقود</option></select>
                            <button type="submit" class="btn glass sm">استرجاع</button>
                        </div>
                    </form>
                @endforeach
                @foreach($uniforms->take(4) as $uni)
                    <div class="pcard flex justify-between items-center">
                        <span>طلب زي/شارة: {{ $uni->person?->full_name_ar }} ({{ $uni->status }})</span>
                        @if($uni->status !== 'delivered')
                            <form method="POST" action="{{ route('management.uniforms.deliver', $uni) }}">@csrf<button class="btn accent sm">تسليم</button></form>
                        @endif
                    </div>
                @endforeach
            </section>
        @endif

        {{-- M22 Camps, M23 Competitions, M24 Service Projects --}}
        <section class="s6 card space-y-3 text-xs">
            @if($features->isEnabled('M22'))
                <h2 class="text-base font-bold">المعسكرات والرحلات (M22)</h2>
                <form method="POST" action="{{ route('management.camps.store') }}" class="grid grid-cols-3 gap-2">
                    @csrf
                    <select name="season_id" class="glass-input">@foreach($seasons as $s)<option value="{{ $s->id }}">{{ $s->name_ar }}</option>@endforeach</select>
                    <input type="text" name="title_ar" placeholder="اسم المعسكر" class="glass-input col-span-2" required>
                    <input type="date" name="starts_at" class="glass-input" required>
                    <input type="date" name="ends_at" class="glass-input" required>
                    <button type="submit" class="btn accent sm">فتح معسكر</button>
                </form>
                @foreach($camps->take(4) as $camp)
                    <div class="pcard flex justify-between items-center">
                        <span><strong>{{ $camp->title_ar }}</strong> ({{ $camp->status }})</span>
                        <a href="{{ route('camps.show', $camp) }}" class="btn dark sm">إدارة المعسكر والمبيت</a>
                    </div>
                @endforeach
            @endif

            @if($features->isEnabled('M23'))
                <hr class="border-black/10">
                <h2 class="text-base font-bold">المنافسات ونقاط الطلائع (M23)</h2>
                @if($seasons->isNotEmpty())
                    <form method="POST" action="{{ route('management.competitions.store') }}" class="flex gap-2">
                        @csrf
                        <input type="hidden" name="season_id" value="{{ $seasons->first()->id }}">
                        <input type="text" name="title_ar" placeholder="اسم المسابقة / الدوري الكشفي" class="glass-input flex-1" required>
                        <input type="hidden" name="category" value="pioneering">
                        <button type="submit" class="btn glass sm">إنشاء مسابقة</button>
                    </form>
                @endif
                @foreach($competitions->take(3) as $comp)
                    @if($teams->isNotEmpty())
                        <form method="POST" action="{{ route('management.competitions.score', $comp) }}" class="pcard grid grid-cols-4 gap-1 items-center">
                            @csrf
                            <strong class="col-span-4">{{ $comp->title_ar }}</strong>
                            <select name="small_team_id" class="glass-input !py-1">@foreach($teams as $tm)<option value="{{ $tm->id }}">{{ $tm->name_ar }}</option>@endforeach</select>
                            <input type="text" name="event_key" value="ev-{{ now()->format('mdHi') }}" class="glass-input !py-1" required>
                            <input type="number" step="0.5" name="points" value="10" class="glass-input !py-1" required>
                            <input type="hidden" name="reason" value="تحكيم ميداني">
                            <button type="submit" class="btn accent sm">رصد نقاط</button>
                        </form>
                    @endif
                @endforeach
            @endif

            @if($features->isEnabled('M24'))
                <hr class="border-black/10">
                <h2 class="text-base font-bold">مبادرات خدمة المجتمع (M24)</h2>
                @if($seasons->isNotEmpty())
                    <form method="POST" action="{{ route('management.service-projects.store') }}" class="grid grid-cols-3 gap-2">
                        @csrf
                        <input type="hidden" name="season_id" value="{{ $seasons->first()->id }}">
                        <input type="text" name="title_ar" placeholder="اسم المبادرة المجتمعية" class="glass-input" required>
                        <input type="text" name="beneficiary_group" placeholder="الفئة المستفيدة" class="glass-input" required>
                        <button type="submit" class="btn dark sm">بدء مبادرة</button>
                    </form>
                @endif
                @foreach($projects->take(3) as $proj)
                    @if($people->isNotEmpty())
                        <form method="POST" action="{{ route('management.service-projects.hours', $proj) }}" class="pcard flex gap-1 items-center justify-between">
                            @csrf
                            <span>{{ $proj->title_ar }} ({{ $proj->participations->sum('hours') }} س)</span>
                            <div class="flex gap-1">
                                <select name="person_id" class="glass-input !py-1 w-28">@foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach</select>
                                <input type="number" step="0.5" name="hours" value="4" class="glass-input !py-1 w-14">
                                <button type="submit" class="btn glass sm">توثيق ساعات</button>
                            </div>
                        </form>
                    @endif
                @endforeach
            @endif
        </section>

        {{-- M25 Training, M26 Councils, M32 Safety, M33/M35 Media/Announcements & M41 CSV Import --}}
        <section class="s12 card space-y-4 text-xs">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                @if($features->isEnabled('M26'))
                    <div class="pcard space-y-2">
                        <strong class="text-sm block">المجالس والقرارات → مهام (M26)</strong>
                        <form method="POST" action="{{ route('management.councils.store') }}" class="flex gap-1">
                            @csrf
                            <input type="text" name="name_ar" placeholder="اسم المجلس" class="glass-input flex-1" required>
                            <input type="hidden" name="council_type" value="group_leadership">
                            <input type="hidden" name="quorum_count" value="2">
                            <button type="submit" class="btn dark sm">إنشاء</button>
                        </form>
                        @foreach($councils->take(2) as $coun)
                            <form method="POST" action="{{ route('management.councils.meetings.store', $coun) }}" class="flex gap-1">
                                @csrf
                                <input type="text" name="title_ar" placeholder="جلسة {{ $coun->name_ar }}" class="glass-input flex-1" required>
                                <input type="hidden" name="scheduled_at" value="{{ now()->toDateTimeString() }}">
                                <button type="submit" class="btn glass sm">جلسة</button>
                            </form>
                            @foreach($coun->meetings->take(2) as $cm)
                                <form method="POST" action="{{ route('management.councils.decisions.store', $cm) }}" class="flex gap-1">
                                    @csrf
                                    <input type="text" name="title_ar" placeholder="عنوان القرار" class="glass-input flex-1" required>
                                    <input type="hidden" name="decision_text" value="قرار معتمد بالمحضر">
                                    <button type="submit" class="btn accent sm">قرار</button>
                                </form>
                                @foreach($cm->decisions->where('status', 'open')->take(2) as $dec)
                                    <form method="POST" action="{{ route('management.councils.decisions.to-task', $dec) }}" class="flex justify-between items-center pt-1">
                                        @csrf
                                        <span>{{ $dec->decision_number }}</span>
                                        <button type="submit" class="btn glass sm">تحويل لمهمة</button>
                                    </form>
                                @endforeach
                            @endforeach
                        @endforeach
                    </div>
                @endif

                @if($features->isEnabled('M25'))
                    <div class="pcard space-y-2">
                        <strong class="text-sm block">تأهيل القادة والدورات (M25)</strong>
                        <form method="POST" action="{{ route('management.courses.store') }}" class="flex gap-1">
                            @csrf
                            <input type="text" name="title_ar" placeholder="اسم دورة تدريبية" class="glass-input flex-1" required>
                            <input type="hidden" name="starts_at" value="{{ now()->toDateString() }}">
                            <input type="hidden" name="ends_at" value="{{ now()->addDays(3)->toDateString() }}">
                            <button type="submit" class="btn dark sm">إنشاء</button>
                        </form>
                        @foreach($qualifications->where('status', 'submitted')->take(4) as $qual)
                            <form method="POST" action="{{ route('management.qualifications.review', $qual) }}" class="flex justify-between items-center">
                                @csrf
                                <span>{{ $qual->person?->full_name_ar }}: {{ $qual->title_ar }}</span>
                                <div class="flex gap-1">
                                    <button type="submit" name="status" value="approved" class="btn accent sm">اعتماد</button>
                                    <button type="submit" name="status" value="rejected" class="btn danger sm">رفض</button>
                                </div>
                            </form>
                        @endforeach
                    </div>
                @endif

                @if($features->isEnabled('M35') || $features->isEnabled('M33'))
                    <div class="pcard space-y-2">
                        <strong class="text-sm block">الإعلانات الموجهة والمكتبة (M33 / M35)</strong>
                        @if($features->isEnabled('M35'))
                            <form method="POST" action="{{ route('management.announcements.store') }}" class="space-y-1">
                                @csrf
                                <input type="text" name="title_ar" placeholder="عنوان الإعلان" class="glass-input" required>
                                <input type="text" name="body_ar" placeholder="نص الإعلان الموجه..." class="glass-input" required>
                                <div class="flex gap-1">
                                    <select name="target_portal" class="glass-input flex-1"><option value="all">كل البوابات</option><option value="parent">أولياء الأمور</option><option value="leader">القادة</option><option value="public">الموقع العام</option></select>
                                    <input type="hidden" name="priority" value="important">
                                    <input type="hidden" name="requires_read_receipt" value="1">
                                    <button type="submit" class="btn accent sm">نشر إعلان</button>
                                </div>
                            </form>
                        @endif
                        @if($features->isEnabled('M33'))
                            <form method="POST" action="{{ route('management.library.store') }}" class="flex gap-1 pt-1 border-t border-black/10">
                                @csrf
                                <input type="text" name="title_ar" placeholder="مرجع مكتبة جديد" class="glass-input flex-1" required>
                                <input type="hidden" name="category" value="guide">
                                <input type="hidden" name="visibility_scope" value="leaders_only">
                                <button type="submit" class="btn glass sm">إضافة</button>
                            </form>
                        @endif
                    </div>
                @endif
            </div>
        </section>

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
