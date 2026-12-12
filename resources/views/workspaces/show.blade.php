@php
    $titles = [
        'educational' => 'مساحة عمل القائد التربوي',
        'administrative' => 'مساحة عمل القائد الإداري',
        'financial' => 'مساحة عمل أمين الصندوق',
        'quartermaster' => 'مساحة عمل مسؤول العهدة والمخازن',
        'safeguarding' => 'مساحة عمل مسؤول الحماية والسلامة السرية',
        'training' => 'مساحة عمل مسؤول تأهيل القادة والمدربين',
        'media' => 'مساحة عمل مسؤول الإعلام والأرشيف',
        'camp_leader' => 'مساحة عمل قائد المعسكر',
        'attendance' => 'مساحة عمل مسؤول الحضور',
        'council' => 'مساحة عمل مقرر المجالس والأنشطة',
    ];
    $navItems = [
        ['label' => 'الرجوع لمركز البوابات', 'href' => route('portal.home'), 'active' => false, 'icon' => '↩'],
        ['label' => $titles[$workspace] ?? $workspace, 'href' => route('workspace.show', $workspace), 'active' => true, 'icon' => '◈'],
    ];
@endphp

<x-layouts.glass :title="$titles[$workspace] ?? $workspace" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>{{ $titles[$workspace] ?? $workspace }}</h1>
            <p class="page-sub">بيئة عمل تخصصية تفاعلية مقيّدة بالصلاحية والنطاق والميزات المفعّلة (§16).</p>
        </div>
    </div>

    <div class="bento">
        @if($workspace === 'safeguarding')
            <section class="s5 card space-y-3">
                <h2 class="text-lg font-bold">تسجيل بلاغ حماية أو سلامة سري (M32)</h2>
                <form method="POST" action="{{ route('safeguarding.store') }}" class="space-y-3 text-xs">
                    @csrf
                    <div class="field"><input type="text" name="summary" placeholder="ملخص مختصر للحالة" required></div>
                    <div class="field">
                        <select name="severity">
                            <option value="high">عالية الخطورة</option>
                            <option value="critical">حرجة وفورية</option>
                            <option value="medium">متوسطة</option>
                            <option value="low">ملاحظة وقائية</option>
                        </select>
                    </div>
                    <div class="field"><textarea name="confidential_details" rows="4" placeholder="التفاصيل السرية المشفرة..." required></textarea></div>
                    <button type="submit" class="btn danger w-full">حفظ البلاغ السري</button>
                </form>
            </section>
            <section class="s7 card space-y-3">
                <h2 class="text-lg font-bold">البلاغات السرية ضمن نطاقك ({{ $data['reports']->count() }})</h2>
                <div class="space-y-2 text-xs">
                    @forelse($data['reports'] as $rep)
                        <div class="pcard space-y-2">
                            <div class="flex justify-between"><strong>#{{ $rep->id }} — {{ $rep->summary }}</strong><span class="status late">{{ $rep->severity }} · {{ $rep->status }}</span></div>
                            <p class="text-[var(--muted)]">{{ $rep->confidential_details }}</p>
                            <form method="POST" action="{{ route('safeguarding.update', $rep) }}" class="flex gap-2">
                                @csrf
                                <select name="status" class="glass-input !py-1 w-32"><option value="under_review">قيد المتابعة</option><option value="resolved">مغلق بمعالجة</option><option value="escalated">تصعيد</option></select>
                                <input type="text" name="note" placeholder="ملاحظة التدخل" class="glass-input !py-1 flex-1">
                                <button type="submit" class="btn dark sm">تحديث السجل</button>
                            </form>
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد بلاغات حماية مفتوحة في نطاقك.</p>
                    @endforelse
                </div>
            </section>
            @if($features->isEnabled('M32'))
                <section class="s6 card space-y-2 text-xs">
                    <h2 class="text-base font-bold">تقييم المخاطر التشغيلية (M32)</h2>
                    <form method="POST" action="{{ route('management.risks.store') }}" class="space-y-2">
                        @csrf
                        <input type="text" name="hazard_description" placeholder="وصف الخطر المحتمل" class="glass-input" required>
                        <input type="text" name="exposed_groups" placeholder="الفئات المعرضة" class="glass-input" required>
                        <div class="grid grid-cols-2 gap-2">
                            <input type="number" name="likelihood" min="1" max="5" value="2" class="glass-input" required>
                            <input type="number" name="impact" min="1" max="5" value="3" class="glass-input" required>
                        </div>
                        <input type="text" name="mitigations" placeholder="إجراءات الوقاية والتخفيف" class="glass-input" required>
                        <button type="submit" class="btn accent sm w-full">حفظ تقييم الخطر</button>
                    </form>
                </section>
                <section class="s6 card space-y-2 text-xs">
                    <h2 class="text-base font-bold">توثيق حادث أو إصابة ميدانية (§65)</h2>
                    <form method="POST" action="{{ route('management.incidents.store') }}" class="space-y-2">
                        @csrf
                        <select name="incident_type" class="glass-input"><option value="injury">إصابة خفيفة</option><option value="safety_near_miss">واقعة كادت تقع</option><option value="equipment">تلف معدة</option><option value="other">أخرى</option></select>
                        <input type="text" name="location" placeholder="المكان" class="glass-input" required>
                        <textarea name="immediate_actions" rows="2" placeholder="الإجراءات الفورية المتخذة..." class="glass-input" required></textarea>
                        <button type="submit" class="btn dark sm w-full">تسجيل الحادث</button>
                    </form>
                </section>
            @endif
        @elseif($workspace === 'quartermaster')
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">صرف عهدة وتقارير الصيانة والجرد (M29 / M30)</h2>
                @if($data['items']->isNotEmpty())
                    <form method="POST" action="{{ route('management.custody.issue') }}" class="space-y-2">
                        @csrf
                        <select name="inventory_item_id" class="glass-input">@foreach($data['items'] as $ii)<option value="{{ $ii->id }}">{{ $ii->name_ar }} (متاح {{ $ii->freeQuantity() }})</option>@endforeach</select>
                        <select name="holder_id" class="glass-input">@foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach</select>
                        <input type="number" name="quantity" value="1" min="1" class="glass-input" required>
                        <button type="submit" class="btn accent w-full sm">صرف عهدة</button>
                    </form>
                    <hr class="border-black/10">
                    <form method="POST" action="{{ route('management.maintenance.store') }}" class="space-y-2">
                        @csrf
                        <select name="inventory_item_id" class="glass-input">@foreach($data['items'] as $ii)<option value="{{ $ii->id }}">{{ $ii->name_ar }}</option>@endforeach</select>
                        <input type="text" name="issue_description" placeholder="وصف العطل (يحظر الحجز تلقائياً)" class="glass-input" required>
                        <button type="submit" class="btn danger w-full sm">إيقاف للصيانة</button>
                    </form>
                @endif
            </section>
            <section class="s6 card space-y-2 text-xs">
                <h2 class="text-base font-bold">العهد المفتوحة وطلبات الزي والصيانة</h2>
                @foreach($data['custodies']->whereIn('status', ['issued', 'partially_returned', 'overdue'])->take(6) as $cus)
                    <form method="POST" action="{{ route('management.custody.return', $cus) }}" class="pcard flex justify-between items-center gap-2">
                        @csrf
                        <span>{{ $cus->item?->name_ar }} ({{ $cus->outstandingQuantity() }})</span>
                        <input type="hidden" name="returned_quantity" value="{{ $cus->outstandingQuantity() }}">
                        <select name="return_condition" class="glass-input !py-1 w-24"><option value="good">سليم</option><option value="damaged">تالف</option></select>
                        <button type="submit" class="btn glass sm">استرجاع</button>
                    </form>
                @endforeach
                @foreach($data['maintenances']->where('status', 'reported') as $mnt)
                    <form method="POST" action="{{ route('management.maintenance.complete', $mnt) }}" class="pcard flex justify-between items-center">
                        @csrf
                        <span>صيانة: {{ $mnt->item?->name_ar }} — {{ $mnt->issue_description }}</span>
                        <button type="submit" class="btn accent sm">اعتماد الصلاحية</button>
                    </form>
                @endforeach
            </section>
        @elseif($workspace === 'media')
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">الأرشيف والتحقق من موافقات النشر الآمن (M33 · §68)</h2>
                <form method="POST" action="{{ route('management.archive.store') }}" class="space-y-2">
                    @csrf
                    <input type="text" name="title_ar" placeholder="عنوان الصورة أو المادة الأرشيفية" class="glass-input" required>
                    <select name="category" class="glass-input"><option value="photo">صورة</option><option value="video">فيديو</option><option value="document">وثيقة</option><option value="minutes">محضر</option></select>
                    <select name="publish_status" class="glass-input"><option value="internal_published">نشر داخلي فقط</option><option value="public_published">نشر بالموقع العام (يتحقق من الموافقات)</option></select>
                    <select name="tagged_person_ids[]" multiple class="glass-input h-24">
                        @foreach($people->take(30) as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach
                    </select>
                    <button type="submit" class="btn accent w-full sm">توثيق ونشر بعد فحص الموافقات</button>
                </form>
            </section>
            <section class="s6 card space-y-2 text-xs">
                <h2 class="text-base font-bold">رسائل أولياء الأمور والرد عليها (M35)</h2>
                @foreach($data['threads'] as $th)
                    <div class="pcard space-y-1">
                        <strong>{{ $th->subject }} ({{ $th->status }})</strong>
                        <p class="text-[var(--muted)]">{{ $th->messages->last()?->body }}</p>
                        <form method="POST" action="{{ route('threads.reply', $th) }}" class="flex gap-1">
                            @csrf
                            <input type="text" name="body" placeholder="اكتب الرد الرسمي..." class="glass-input !py-1 flex-1" required>
                            <button type="submit" class="btn dark sm">رد</button>
                        </form>
                    </div>
                @endforeach
            </section>
        @else
            <section class="s12 card space-y-4">
                <h2 class="text-lg font-bold">ملخص وإجراءات مساحة العمل التخصصية</h2>
                <div class="flex flex-wrap gap-2">
                    @if($workspace === 'educational')<a href="{{ route('management.education') }}" class="btn accent sm">لوحة التربية والمناهج والخطط</a><a href="{{ route('education.templates') }}" class="btn glass sm">بنك الأنشطة M13</a>@endif
                    @if($workspace === 'administrative')<a href="{{ route('management.people.index') }}" class="btn accent sm">دليل الأفراد والملفات</a><a href="{{ route('management.approvals') }}" class="btn glass sm">صندوق الاعتمادات</a>@endif
                    @if($workspace === 'financial')<a href="{{ route('management.operations') }}" class="btn accent sm">وحدة المالية والمشتريات والسلف الكاملة</a>@endif
                    @if($workspace === 'camp_leader')<a href="{{ route('management.operations') }}" class="btn accent sm">فتح معسكر جديد</a>@endif
                    @if($workspace === 'training')<a href="{{ route('management.operations') }}" class="btn accent sm">اعتماد المؤهلات والدورات (M25)</a>@endif
                    @if($workspace === 'council')<a href="{{ route('management.operations') }}" class="btn accent sm">إدارة المجالس والمنافسات والمبادرات</a>@endif
                    @if($workspace === 'attendance')<a href="{{ route('leader.index') }}" class="btn accent sm">جلسات الحضور وقمرة القيادة</a>@endif
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    @foreach($data as $key => $collection)
                        <div class="pcard space-y-2">
                            <strong class="block text-sm">{{ $key }} ({{ $collection->count() }})</strong>
                            @forelse($collection->take(8) as $item)
                                <div class="py-1 border-b border-black/5 flex justify-between items-center">
                                    <span>{{ $item->title_ar ?? $item->name_ar ?? $item->applicant_name ?? ('#'.$item->id) }}</span>
                                    @if($item instanceof \App\Models\Camp)
                                        <a href="{{ route('camps.show', $item) }}" class="btn glass sm">فتح المعسكر</a>
                                    @elseif($item instanceof \App\Models\FinancialTransaction)
                                        <a href="{{ route('finance.transactions.receipt', $item) }}" target="_blank" class="btn glass sm">إيصال</a>
                                    @elseif($item instanceof \App\Models\EducationalPlan)
                                        <a href="{{ route('management.plans.show', $item) }}" class="btn glass sm">إدارة البنود</a>
                                    @endif
                                </div>
                            @empty
                                <span class="text-[var(--muted)]">لا توجد سجلات حالية.</span>
                            @endforelse
                        </div>
                    @endforeach
                </div>
            </section>
        @endif
    </div>
</x-layouts.glass>
