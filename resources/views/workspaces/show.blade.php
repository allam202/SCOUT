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
        'council' => 'مساحة عمل مقرر المجالس',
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
            <p class="page-sub">بيئة عمل متخصصة مقيّدة بالصلاحية والنطاق والميزات المفعّلة (§16).</p>
        </div>
    </div>

    <div class="bento">
        @if($workspace === 'safeguarding')
            <section class="s5 card space-y-3">
                <h2 class="text-lg font-bold">تسجيل بلاغ حماية أو سلامة سري (M32)</h2>
                <form method="POST" action="{{ route('safeguarding.store') }}" class="space-y-3">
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
                <div class="space-y-2">
                    @forelse($data['reports'] as $rep)
                        <div class="pcard text-xs space-y-1">
                            <div class="flex justify-between"><strong>#{{ $rep->id }} — {{ $rep->summary }}</strong><span class="status late">{{ $rep->severity }}</span></div>
                            <p class="text-[var(--muted)]">{{ $rep->confidential_details }}</p>
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد بلاغات حماية مفتوحة في نطاقك.</p>
                    @endforelse
                </div>
            </section>
        @else
            <section class="s12 card space-y-4">
                <h2 class="text-lg font-bold">ملخص بيانات المساحة التخصصية</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    @foreach($data as $key => $collection)
                        <div class="pcard space-y-2">
                            <strong class="block text-sm">{{ $key }} ({{ $collection->count() }})</strong>
                            @forelse($collection->take(8) as $item)
                                <div class="py-1 border-b border-black/5">
                                    {{ $item->title_ar ?? $item->name_ar ?? $item->applicant_name ?? ('#'.$item->id) }}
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
