@php
    $navItems = [
        ['label' => 'مركز البوابات', 'href' => route('portal.home'), 'active' => false, 'icon' => '❖'],
        ['label' => 'ماسح البطاقات QR / NFC', 'href' => route('cards.scanner'), 'active' => true, 'icon' => '📷'],
        ['label' => 'سجل الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => false, 'icon' => '🪪'],
    ];
@endphp

<x-layouts.glass title="ماسح وفحص البطاقات الكشفية (QR / NFC)" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>ماسح وفحص البطاقات الكشفية (QR / NFC)</h1>
            <p class="page-sub">فحص فوري لصلاحية البطاقات بالكاميرا أو Chrome Android Web NFC أو قارئ USB، مع الوصول السريع لجلسات الحضور المفتوحة.</p>
        </div>
        <div class="page-actions">
            @if(auth()->user()?->is_super_admin)
                <a href="{{ route('super-admin.accounts') }}" class="btn glass">إدارة حسابات وبطاقات المستخدمين</a>
            @endif
            <a href="{{ route('leader.roster') }}" class="btn accent">الأفراد والبطاقات</a>
        </div>
    </div>

    <div class="bento">
        <section class="s7 card space-y-4">
            <h2 class="text-lg font-bold">الفحص الفوري للبطاقة (QR / NFC / USB)</h2>

            <div
                class="pcard space-y-3 text-xs"
                data-scanner-root
                data-scanner-mode="attendance"
                data-attendance-url="{{ route('cards.lookup') }}"
                data-decode-url="{{ route('cards.decode-qr') }}"
            >
                <div class="flex items-center justify-between flex-wrap gap-2">
                    <strong class="text-sm">اختر وسيلة المسح</strong>
                    <div class="flex flex-wrap gap-1.5">
                        <button type="button" data-qr-scanner-btn class="btn accent sm">📷 تشغيل كاميرا QR</button>
                        <button type="button" data-nfc-scanner-btn class="btn dark sm">📡 مسح NFC (Chrome Android)</button>
                    </div>
                </div>

                <div data-video-wrap hidden class="p-3 rounded-2xl bg-black/85 text-white space-y-2 text-center">
                    <video class="mx-auto rounded-xl max-h-64 w-auto" playsinline muted></video>
                    <button type="button" data-qr-stop-btn class="btn danger sm">إيقاف الكاميرا</button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <select data-hid-method class="glass-input">
                        <option value="qr">قراءة QR</option>
                        <option value="nfc">قراءة NFC</option>
                    </select>
                    <input
                        type="text"
                        data-hid-input
                        placeholder="مرّر قارئ USB هنا أو الصق رمز QR / NFC UID واضغط Enter..."
                        class="glass-input mono-id sm:col-span-3"
                    >
                </div>
                <div class="flex justify-end">
                    <button type="button" data-hid-submit class="btn glass sm">فحص البطاقة الآن</button>
                </div>

                <div data-scanner-status hidden></div>
                <div data-scan-log class="space-y-1.5 max-h-56 overflow-y-auto"></div>
            </div>
        </section>

        <section class="s5 card space-y-4">
            <h2 class="text-lg font-bold">جلسات الحضور المفتوحة الآن</h2>
            <p class="text-xs text-[var(--muted)]">لتسجيل حضور فعلي بالمسح داخل اجتماع، افتح جلسة الاجتماع النشطة مباشرة:</p>

            <div class="space-y-2 text-xs">
                @forelse($openSessions as $sess)
                    <div class="pcard flex items-center justify-between gap-2">
                        <div>
                            <strong class="block text-sm">{{ $sess->meeting?->title_ar }}</strong>
                            <span class="text-[var(--muted)]">{{ $sess->meeting?->unit?->name_ar }} · فُتحت {{ $sess->opens_at?->format('H:i') }}</span>
                        </div>
                        @if($sess->meeting)
                            <a href="{{ route('leader.meetings.live', $sess->meeting) }}" class="btn accent sm">فتح ماسح الحضور</a>
                        @endif
                    </div>
                @empty
                    <div class="p-4 rounded-2xl bg-white/50 text-center text-[var(--muted)]">لا توجد جلسات حضور مفتوحة حالياً.</div>
                @endforelse
            </div>
        </section>
    </div>
</x-layouts.glass>
