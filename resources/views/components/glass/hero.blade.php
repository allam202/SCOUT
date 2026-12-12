@props(['groupName' => 'مجموعة أُمّة الكشفية', 'features' => null])

@php
    $features = $features ?? app(\App\Services\FeatureRegistryService::class);
@endphp

<header class="lh-nav">
    <a href="{{ $features->isEnabled('M37') ? route('public.home') : route('login') }}" class="flex items-center gap-3 font-bold text-base">
        <span class="w-9 h-9 rounded-xl bg-[var(--accent-deep)] text-white grid place-items-center font-black">أُمّة</span>
        <span>{{ $groupName }}</span>
    </a>

    <nav class="flex items-center gap-2 flex-wrap">
        @if($features->isEnabled('M01'))
            <a href="{{ route('public.join') }}" class="btn glass sm">طلب انضمام</a>
        @endif
        @if($features->isEnabled('M34'))
            <a href="{{ route('public.verify-certificate') }}" class="btn glass sm">التحقق من شهادة</a>
        @endif
        @auth
            <a href="{{ route('portal.home') }}" class="btn accent sm">الدخول إلى البوابة</a>
        @else
            <a href="{{ route('login') }}" class="btn dark sm">تسجيل الدخول</a>
        @endauth
    </nav>
</header>
