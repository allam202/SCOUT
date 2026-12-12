@props(['title' => 'مجموعة أُمّة الكشفية', 'accent' => 'burgundy', 'dark' => false])
<!DOCTYPE html>
<html lang="ar" dir="rtl" data-accent="{{ $accent ?? 'burgundy' }}" data-motion="full">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title ?? 'مجموعة أُمّة الكشفية' }} — UMMAH Scout</title>
    <link rel="icon" href="{{ asset('assets/ui/favicon.svg') }}" type="image/svg+xml">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="{{ ($dark ?? false) ? 'bg-[#050508] text-white' : 'lh-stage' }}">
    @if(session('status'))
        <div class="toasts">
            <div class="toast">
                <span class="status on">تم</span>
                <p class="text-sm flex-1">{{ session('status') }}</p>
                <button type="button" class="text-xs opacity-75" data-dismiss-toast>✕</button>
            </div>
        </div>
    @endif
    @if(session('error'))
        <div class="toasts">
            <div class="toast">
                <span class="status late">تنبيه</span>
                <p class="text-sm flex-1">{{ session('error') }}</p>
                <button type="button" class="text-xs opacity-75" data-dismiss-toast>✕</button>
            </div>
        </div>
    @endif

    {{ $slot }}
</body>
</html>
