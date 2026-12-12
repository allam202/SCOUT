@php
    $navItems = [
        ['label' => 'العمليات والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'لوحة المعسكر', 'href' => route('camps.show', $camp), 'active' => true, 'icon' => '⛺'],
    ];
@endphp

<x-layouts.glass :title="'إدارة المعسكر: ' . $camp->title_ar" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>{{ $camp->title_ar }} <small class="badge accent">{{ $camp->status }}</small></h1>
            <p class="page-sub">{{ $camp->location ?: 'المقر الكشفي' }} · {{ $camp->starts_at?->format('Y-m-d') }} → {{ $camp->ends_at?->format('Y-m-d') }} · مشاركون: {{ $camp->registrations->where('status', 'accepted')->count() }}</p>
        </div>
        @if($camp->status !== 'closed')
            <form method="POST" action="{{ route('camps.close', $camp) }}" onsubmit="return confirm('سيتم إغلاق المعسكر وتوليد التقرير الختامي. متابعة؟');">
                @csrf
                <button type="submit" class="btn danger">إغلاق المعسكر وحفظ التقرير (§50)</button>
            </form>
        @endif
    </div>

    <div class="bento">
        <section class="s6 card space-y-3 text-xs">
            <h2 class="text-base font-bold">تسجيل مشارك والتحقق من السلامة والتصريح (§47)</h2>
            <form method="POST" action="{{ route('camps.members.store', $camp) }}" class="flex gap-2">
                @csrf
                <select name="person_id" class="glass-input flex-1" required>
                    @foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach
                </select>
                <button type="submit" class="btn accent sm">تسجيل</button>
            </form>

            <div class="space-y-2 max-h-80 overflow-y-auto">
                @forelse($camp->registrations as $reg)
                    <div class="pcard space-y-2">
                        <div class="flex justify-between">
                            <strong>{{ $reg->person?->full_name_ar }}</strong>
                            <span class="status {{ $reg->status === 'accepted' ? 'on' : 'warn' }}">{{ $reg->status }}</span>
                        </div>
                        <form method="POST" action="{{ route('camps.registrations.logistics', $reg) }}" class="grid grid-cols-3 gap-1">
                            @csrf
                            <select name="lodging_id" class="glass-input !py-1">
                                <option value="">خيمة/غرفة</option>
                                @foreach($camp->lodgings as $lg)<option value="{{ $lg->id }}" {{ $reg->lodging_id === $lg->id ? 'selected' : '' }}>{{ $lg->name_ar }}</option>@endforeach
                            </select>
                            <select name="transport_id" class="glass-input !py-1">
                                <option value="">حافلة/نقل</option>
                                @foreach($camp->transports as $tr)<option value="{{ $tr->id }}" {{ $reg->transport_id === $tr->id ? 'selected' : '' }}>{{ $tr->vehicle_label }}</option>@endforeach
                            </select>
                            <button type="submit" class="btn glass sm">توزيع</button>
                        </form>
                    </div>
                @empty
                    <span class="text-[var(--muted)]">لا يوجد مشاركون مسجلون بعد.</span>
                @endforelse
            </div>
        </section>

        <section class="s6 card space-y-3 text-xs">
            <h2 class="text-base font-bold">المبيت والمواصلات وفق ضوابط الحماية (§49)</h2>
            <form method="POST" action="{{ route('camps.lodgings.store', $camp) }}" class="grid grid-cols-4 gap-2">
                @csrf
                <input type="text" name="name_ar" placeholder="اسم الخيمة/الغرفة" class="glass-input col-span-2" required>
                <select name="lodging_type" class="glass-input"><option value="tent">خيمة</option><option value="room">غرفة</option></select>
                <select name="allowed_gender" class="glass-input"><option value="male">بنين</option><option value="female">بنات</option><option value="unspecified">مخصص</option></select>
                <input type="number" name="capacity" value="6" min="1" class="glass-input" required>
                <button type="submit" class="btn dark sm col-span-3">إضافة وحدة مبيت</button>
            </form>

            <form method="POST" action="{{ route('camps.transports.store', $camp) }}" class="grid grid-cols-4 gap-2 pt-2 border-t border-black/10">
                @csrf
                <input type="text" name="vehicle_label" placeholder="اسم/رقم الحافلة" class="glass-input col-span-2" required>
                <input type="number" name="capacity" value="40" min="1" class="glass-input" required>
                <button type="submit" class="btn glass sm">إضافة مركبة</button>
            </form>

            <div class="pt-2 border-t border-black/10">
                <strong>ملخص الحساسيات الغذائية للإعاشة (بدون كشف السجل الطبي الكامل):</strong>
                <p class="text-[var(--muted)]">{{ $allergySummary->isNotEmpty() ? $allergySummary->join(' · ') : 'لا توجد حساسيات غذائية مسجلة بين المشاركين.' }}</p>
            </div>
        </section>

        <section class="s6 card space-y-3 text-xs">
            <h2 class="text-base font-bold">برنامج المعسكر اليومي (§48)</h2>
            <form method="POST" action="{{ route('camps.slots.store', $camp) }}" class="grid grid-cols-2 gap-2">
                @csrf
                <input type="date" name="day_date" value="{{ $camp->starts_at?->toDateString() }}" class="glass-input" required>
                <select name="slot_type" class="glass-input"><option value="activity">نشاط</option><option value="meal">وجبة</option><option value="prayer">صلاة</option><option value="ceremony">حفل سمر/مراسم</option><option value="sleep">نوم</option></select>
                <input type="text" name="starts_at" value="09:00" class="glass-input" required>
                <input type="text" name="ends_at" value="10:30" class="glass-input" required>
                <input type="text" name="title_ar" placeholder="عنوان الفقرة" class="glass-input col-span-2" required>
                <button type="submit" class="btn accent sm col-span-2">إضافة للبرنامج</button>
            </form>
            @foreach($camp->programSlots as $slot)
                <div class="pcard flex justify-between">
                    <strong>{{ $slot->title_ar }} ({{ $slot->slot_type }})</strong>
                    <span class="tabular">{{ $slot->day_date?->format('Y-m-d') }} {{ $slot->starts_at }}–{{ $slot->ends_at }}</span>
                </div>
            @endforeach
        </section>

        <section class="s6 card space-y-3 text-xs">
            <h2 class="text-base font-bold">جدول الوجبات والإعاشة (§49)</h2>
            <form method="POST" action="{{ route('camps.meals.store', $camp) }}" class="grid grid-cols-3 gap-2">
                @csrf
                <input type="date" name="day_date" value="{{ $camp->starts_at?->toDateString() }}" class="glass-input" required>
                <select name="meal_type" class="glass-input"><option value="breakfast">إفطار</option><option value="lunch">غداء</option><option value="dinner">عشاء</option></select>
                <input type="number" name="expected_count" value="30" min="1" class="glass-input" required>
                <input type="text" name="allergy_notes" placeholder="تنبيهات وجبة آمنة..." class="glass-input col-span-2">
                <button type="submit" class="btn dark sm">تسجيل وجبة</button>
            </form>
            @foreach($camp->meals as $meal)
                <div class="pcard flex justify-between">
                    <span>{{ $meal->day_date?->format('Y-m-d') }} · {{ $meal->meal_type }} ({{ $meal->expected_count }} وجبة)</span>
                    <span class="text-[var(--muted)]">{{ $meal->allergy_notes ?: 'قياسية' }}</span>
                </div>
            @endforeach
        </section>
    </div>
</x-layouts.glass>
