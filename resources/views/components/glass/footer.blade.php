@props(['compact' => false])

@php
    $groupName = \App\Models\ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية';
@endphp

<footer class="gf-panel mt-10">
    <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
            <span class="gf-dot" aria-hidden="true"></span>
            <span class="text-sm font-bold">{{ $groupName }}</span>
            <span class="text-xs text-[var(--muted)]">النظام الكشفي الموحّد — خصوصية القُصّر والأمان التشغيلي مفعّلان</span>
        </div>

        @if(! $compact)
            <div class="flex items-center gap-2 flex-wrap text-xs">
                <a href="{{ route('public.verify-certificate') }}" class="btn glass sm">التحقق من الشهادات</a>
                <a href="{{ route('public.join') }}" class="btn glass sm">الانضمام للمجموعة</a>
                <a href="{{ route('login') }}" class="btn dark sm">بوابة الأعضاء والقادة</a>
            </div>
        @else
            <span class="text-xs text-[var(--muted)] tabular">إصدار أُمّة الكشفي · جميع الصلاحيات محكومة بالنطاق والميزات</span>
        @endif
    </div>

    <div class="gf-wordmark" aria-hidden="true">أُمّة</div>
</footer>
