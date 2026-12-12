@props(['title' => 'مجموعة أُمّة الكشفية', 'activePortal' => 'portal', 'navItems' => []])
<!DOCTYPE html>
<html lang="ar" dir="rtl" data-accent="{{ auth()->user()?->accent_preference ?? 'burgundy' }}" data-motion="{{ auth()->user()?->motion_preference ?? 'full' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title ?? 'مجموعة أُمّة الكشفية' }} — UMMAH Scout</title>
    <link rel="icon" href="{{ asset('assets/ui/favicon.svg') }}" type="image/svg+xml">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="glass-body-shell">
@php
    $authUser = auth()->user();
    $groupName = \App\Models\ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية';
    $activeSeason = \App\Models\Season::query()->where('status', 'active')->first();
    $portals = $authUser ? $authUser->availablePortals() : [];
    $unreadCount = $authUser ? $authUser->portalNotifications()->whereNull('read_at')->count() : 0;
    $activeLiveSession = \App\Models\AttendanceSession::query()
        ->with('meeting.unit')
        ->where('status', 'open')
        ->whereNotNull('scout_meeting_id')
        ->latest('opens_at')
        ->first();
    $features = app(\App\Services\FeatureRegistryService::class);
    $portalMeta = [
        'super_admin' => ['label' => 'المدير الفائق', 'route' => 'super-admin.index'],
        'management' => ['label' => 'إدارة المجموعة', 'route' => 'management.index'],
        'leader' => ['label' => 'بوابة القادة', 'route' => 'leader.index'],
        'parent' => ['label' => 'ولي الأمر', 'route' => 'parent.index'],
        'member' => ['label' => 'الكشاف', 'route' => 'member.index'],
    ];
@endphp

<div class="room" aria-hidden="true">
    <img src="{{ asset('assets/ui/background.webp') }}" alt="" class="room-img">
    <div class="room-veil"></div>
</div>

<div id="glass-shell" class="shell">
    <div class="frame">
        <aside id="glass-rail" class="g-rail" aria-label="التنقل الرئيسي">
            <button id="rail-toggle-btn" type="button" class="rail-toggle" aria-expanded="false" aria-label="طي أو توسيع القائمة">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                    <path d="M9 18l6-6-6-6"/>
                </svg>
            </button>

            <div class="g-rail-pill">
                <div class="rail-brand">
                    <div class="rail-logo">أُمّة</div>
                    <div>
                        <b>{{ $groupName }}</b>
                        <small>{{ $activeSeason?->name_ar ?? 'موسم نشط' }}</small>
                    </div>
                </div>

                <button type="button" class="g-rail-btn rail-search" data-open-palette data-tip="بحث سريع (⌘K)">
                    <span class="g-orb small"><i></i><i></i><i></i></span>
                    <span class="rail-label">بحث وأوامر سريعة</span>
                </button>

                <div class="rail-group">
                    <span class="rail-title">التنقل</span>
                    @foreach(($navItems ?? []) as $item)
                        <a href="{{ $item['href'] }}"
                           class="g-rail-btn {{ !empty($item['active']) ? 'on' : '' }}"
                           data-tip="{{ $item['label'] }}">
                            <span aria-hidden="true">{{ $item['icon'] ?? '◈' }}</span>
                            <span class="rail-label">{{ $item['label'] }}</span>
                            @if(!empty($item['badge']))
                                <em class="rail-badge">{{ $item['badge'] }}</em>
                            @endif
                        </a>
                    @endforeach
                </div>

                @if(count($portals) > 1)
                    <div class="rail-group">
                        <span class="rail-title">تبديل البوابة</span>
                        @foreach($portals as $portal)
                            @php $meta = $portalMeta[$portal->value] ?? null; @endphp
                            @if($meta)
                                <a href="{{ route($meta['route']) }}"
                                   class="g-rail-btn {{ ($activePortal ?? '') === $portal->value ? 'on' : '' }}"
                                   data-tip="{{ $meta['label'] }}">
                                    <span aria-hidden="true">❖</span>
                                    <span class="rail-label">{{ $meta['label'] }}</span>
                                </a>
                            @endif
                        @endforeach
                    </div>
                @endif

                <div class="rail-foot">
                    <a href="{{ route('portal.home') }}" class="g-rail-btn" data-tip="مركز البوابات والإشعارات ({{ $unreadCount }})">
                        <span aria-hidden="true">🔔</span>
                        <span class="rail-label">البوابات والإشعارات</span>
                        @if($unreadCount > 0)
                            <em class="rail-badge">{{ $unreadCount }}</em>
                        @endif
                    </a>

                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit" class="g-rail-btn w-full" data-tip="تسجيل الخروج">
                            <span aria-hidden="true">⎋</span>
                            <span class="rail-label">تسجيل الخروج</span>
                        </button>
                    </form>
                </div>
            </div>
        </aside>

        <main class="g-panel">
            <div class="g-panel-light" aria-hidden="true"></div>

            <div class="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-black/10">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge accent">{{ $portalMeta[$activePortal ?? '']['label'] ?? 'بوابة أُمّة' }}</span>
                    @if($activeSeason)
                        <span class="status on">{{ $activeSeason->name_ar }}</span>
                    @endif
                    @if($features->isEnabled('CORE'))
                        <span class="text-xs text-[var(--muted)]">{{ $authUser?->name }}</span>
                    @endif
                </div>

                <div class="flex items-center gap-3 flex-wrap">
                    <div class="swatches" role="group" aria-label="سمة اللون">
                        @foreach(['burgundy' => 'العنابي', 'coral' => 'المرجاني', 'teal' => 'الفيروزي', 'ocean' => 'الأزرق', 'amber' => 'العنبري', 'violet' => 'البنفسجي'] as $key => $label)
                            <button type="button"
                                    class="swatch-btn"
                                    title="{{ $label }}"
                                    onclick="window.ummahGlass.setAccent('{{ $key }}')">
                                <span class="swatch" data-accent-swatch="{{ $key }}"></span>
                            </button>
                        @endforeach
                    </div>
                    <button type="button" class="btn glass sm" onclick="window.ummahGlass.toggleMotion()">تقليل الحركة</button>
                </div>
            </div>

            @if(!empty($activeRolePreview))
                <div class="card mb-4 border-amber-500/50 bg-amber-50/80 flex flex-wrap items-center justify-between gap-3" role="status">
                    <div class="text-xs">
                        <strong class="text-amber-900 block">وضع معاينة الدور المعلن (للقراءة فقط · §11.6): {{ $activeRolePreview->preview_role_key }}</strong>
                        <span class="text-amber-800">السبب: {{ $activeRolePreview->reason }} — أي إجراءات تعديل أو حفظ محجوبة أثناء المعاينة.</span>
                    </div>
                    <form method="POST" action="{{ route('super-admin.role-preview.stop') }}">
                        @csrf
                        <button type="submit" class="btn dark sm">إنهاء المعاينة والعودة للسوبر أدمن</button>
                    </form>
                </div>
            @endif

            @if(!empty($maintenanceModeActive) && ($authUser?->is_super_admin ?? false))
                <div class="card mb-4 border-red-400/50 bg-red-50/75 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <strong class="text-red-800">تنبيه: وضع الصيانة العام مفعّل الآن لجميع المستخدمين باستثناء السوبر أدمن.</strong>
                    <a href="{{ route('super-admin.system') }}" class="btn glass sm">إدارة الصيانة</a>
                </div>
            @endif

            @if($errors->any())
                <div class="card mb-4 border-red-400/50 bg-red-50/75" role="alert">
                    <strong class="block text-sm text-red-700 mb-1">يرجى مراجعة المدخلات:</strong>
                    <ul class="list-disc ps-5 text-xs text-red-700 space-y-1">
                        @foreach($errors->all() as $error)
                            <li>{{ $error }}</li>
                        @endforeach
                    </ul>
                </div>
            @endif

            {{ $slot }}

            <x-glass.footer :compact="true" />
        </main>
    </div>
</div>

@if($activeLiveSession?->scout_meeting_id && $authUser && $authUser->hasAnyRole(['super_admin', 'group_leader', 'deputy', 'unit_leader', 'assistant_leader', 'attendance_officer']))
    <div class="timer-pill" role="status">
        <span class="timer-dot"></span>
        <span class="text-xs font-semibold">جلسة حضور نشطة: {{ $activeLiveSession->meeting?->title_ar ?? 'لقاء كشفي' }}</span>
        <a href="{{ route('leader.meetings.live', $activeLiveSession->scout_meeting_id) }}" class="btn accent sm">فتح التنفيذ الحي</a>
    </div>
@endif

{{-- Command Palette (⌘K) --}}
<div id="command-palette" class="palette-wrap" hidden>
    <div class="palette" role="dialog" aria-modal="true" aria-label="لوحة الأوامر والبحث السريع">
        <div class="p-4 border-b border-black/10 flex items-center gap-3">
            <span class="g-orb small"><i></i><i></i><i></i></span>
            <input id="palette-search-input" type="search" class="glass-input" placeholder="ابحث عن بوابة، إجراء، شاشة، أو ميزة...">
            <button type="button" class="btn glass sm" data-close-palette>إغلاق</button>
        </div>
        <div class="p-3 max-h-80 overflow-y-auto space-y-1">
            @foreach($portals as $portal)
                @php $meta = $portalMeta[$portal->value] ?? null; @endphp
                @if($meta)
                    <a href="{{ route($meta['route']) }}" data-palette-item data-keywords="{{ $meta['label'] }}" class="flex items-center justify-between px-4 py-2.5 rounded-2xl hover:bg-white/70 text-sm font-semibold">
                        <span>الانتقال إلى: {{ $meta['label'] }}</span>
                        <span class="badge accent">بوابة</span>
                    </a>
                @endif
            @endforeach
            @if($features->isEnabled('M36') && $authUser?->hasAnyRole(['super_admin', 'group_leader', 'deputy', 'admin_officer', 'financial_officer', 'educational_officer']))
                <a href="{{ route('management.reports.index') }}" data-palette-item data-keywords="تقارير إحصاءات" class="flex items-center justify-between px-4 py-2.5 rounded-2xl hover:bg-white/70 text-sm font-semibold">
                    <span>مركز التقارير الشامل (23 تقريراً)</span>
                    <span class="badge paid">M36</span>
                </a>
            @endif
            @if($features->isEnabled('M37'))
                <a href="{{ route('public.home') }}" data-palette-item data-keywords="الموقع العام التعريف" class="flex items-center justify-between px-4 py-2.5 rounded-2xl hover:bg-white/70 text-sm font-semibold">
                    <span>الموقع التعريفي العام للمجموعة</span>
                    <span class="badge">M37</span>
                </a>
            @endif
        </div>
    </div>
</div>

{{-- Toasts --}}
<div class="toasts" aria-live="polite">
    @if(session('status'))
        <div class="toast">
            <span class="status on">تم</span>
            <p class="text-sm flex-1">{{ session('status') }}</p>
            <button type="button" class="text-xs opacity-75 hover:opacity-100" data-dismiss-toast>✕</button>
        </div>
    @endif
    @if(session('error'))
        <div class="toast">
            <span class="status late">تنبيه</span>
            <p class="text-sm flex-1">{{ session('error') }}</p>
            <button type="button" class="text-xs opacity-75 hover:opacity-100" data-dismiss-toast>✕</button>
        </div>
    @endif
</div>
</body>
</html>
