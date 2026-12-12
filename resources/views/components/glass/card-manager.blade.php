@props(['person', 'cards', 'cardQrImages' => [], 'issueAction'])

<div class="space-y-4 text-xs" data-scanner-root data-scanner-mode="enroll" data-decode-url="{{ route('cards.decode-qr') }}">
    <form method="POST" action="{{ $issueAction ?? route('cards.issue-person', $person) }}" class="pcard space-y-3">
        @csrf
        <div class="flex items-center justify-between flex-wrap gap-2">
            <strong class="text-sm">إصدار / إضافة بطاقة جديدة (QR أو NFC أو الاثنين معاً)</strong>
            <div class="flex flex-wrap gap-1.5">
                <button type="button" data-qr-scanner-btn class="btn glass sm">📷 مسح QR بالكاميرا</button>
                <button type="button" data-nfc-scanner-btn class="btn glass sm">📡 مسح NFC (Chrome Android)</button>
            </div>
        </div>

        <div data-video-wrap hidden class="p-3 rounded-2xl bg-black/80 text-white space-y-2 text-center">
            <video class="mx-auto rounded-xl max-h-56 w-auto" playsinline muted></video>
            <button type="button" data-qr-stop-btn class="btn danger sm">إيقاف الكاميرا</button>
        </div>

        <div data-scanner-status hidden></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="field">
                <label class="block font-bold mb-1">نوع البطاقة المطلوب تسجيلها</label>
                <select name="mode" class="glass-input">
                    <option value="both">QR + NFC معاً</option>
                    <option value="qr">QR فقط (رقمية ومطبوعة)</option>
                    <option value="nfc">شريحة NFC فقط</option>
                </select>
            </div>
            <div class="field">
                <label class="block font-bold mb-1">تصميم البطاقة</label>
                <select name="template_style" class="glass-input">
                    <option value="obsidian">سبج (Obsidian)</option>
                    <option value="holo">هولو (Holo)</option>
                    <option value="cyber">سيبر (Cyber)</option>
                    <option value="titanium">تيتانيوم (Titanium)</option>
                </select>
            </div>
            <div class="field">
                <label class="block font-bold mb-1">رمز QR (اتركه فارغاً للتوليد التلقائي أو امسحه بالكاميرا)</label>
                <input type="text" name="qr_token" data-qr-input placeholder="يمتلئ تلقائياً عند المسح أو اتركه للتوليد الآلي" class="glass-input mono-id">
            </div>
            <div class="field">
                <label class="block font-bold mb-1">معرّف NFC UID (امسح بالهاتف أو بقارئ USB NFC)</label>
                <input type="text" name="nfc_uid" data-nfc-input placeholder="مثال: 04:A2:B9:11..." class="glass-input mono-id">
            </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label class="flex items-center gap-2">
                <input type="checkbox" name="replace_existing" value="1">
                <span>استبدال البطاقات النشطة السابقة تلقائياً (اتركه فارغاً للإبقاء عليها)</span>
            </label>
            <button type="submit" class="btn accent">حفظ وتسجيل البطاقة للمستخدم</button>
        </div>
    </form>

    <div class="space-y-3">
        <strong class="block text-sm">البطاقات المسجّلة لهذا الحساب ({{ $cards->count() }})</strong>
        @forelse($cards as $card)
            @php
                $st = $card->status?->value ?? $card->status;
                $badgeCls = $st === 'active' ? 'on' : ($st === 'lost' ? 'late' : 'warn');
            @endphp
            <div class="pcard flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                <div class="flex items-center gap-3">
                    @if(!empty($cardQrImages[$card->id]))
                        <img src="{{ $cardQrImages[$card->id] }}" alt="QR {{ $card->card_number }}" class="w-20 h-20 rounded-xl bg-white p-1 border border-black/10 shrink-0">
                    @else
                        <div class="w-20 h-20 rounded-xl bg-black/5 grid place-items-center text-[10px] font-bold shrink-0">NFC</div>
                    @endif
                    <div class="space-y-1">
                        <div class="flex items-center gap-2 flex-wrap">
                            <strong class="mono-id text-sm">{{ $card->card_number }}</strong>
                            <span class="status {{ $badgeCls }}">{{ $st }}</span>
                        </div>
                        @if(! str_starts_with($card->qr_token, 'NFC-ONLY-'))
                            <div class="text-[11px] text-[var(--muted)] mono-id">QR: {{ \Illuminate\Support\Str::limit($card->qr_token, 26) }}</div>
                        @endif
                        <div class="text-[11px] text-[var(--muted)] mono-id">NFC UID: <strong>{{ $card->nfc_uid ?: 'غير مرتبط' }}</strong></div>
                        @if($card->status_reason)
                            <div class="text-[11px] text-amber-800">السبب: {{ $card->status_reason }}</div>
                        @endif
                    </div>
                </div>

                <div class="flex flex-wrap gap-1.5 items-center">
                    <a href="{{ route('cards.print', $card) }}" target="_blank" class="btn glass sm">طباعة QR</a>

                    <form method="POST" action="{{ route('cards.identifiers', $card) }}" class="flex gap-1">
                        @csrf
                        <input type="text" name="nfc_uid" value="{{ $card->nfc_uid }}" placeholder="NFC UID" class="glass-input !py-1 !px-2 w-28 mono-id">
                        <button type="submit" class="btn glass sm">تحديث NFC</button>
                    </form>

                    @if($st !== 'active')
                        <form method="POST" action="{{ route('cards.reactivate', $card) }}">
                            @csrf
                            <button type="submit" class="btn accent sm">إعادة تنشيط</button>
                        </form>
                    @endif

                    @if($st === 'active')
                        <form method="POST" action="{{ route('cards.suspend-manage', $card) }}">
                            @csrf
                            <input type="hidden" name="status" value="suspended">
                            <input type="hidden" name="reason" value="تعطيل مؤقت من الإدارة">
                            <button type="submit" class="btn dark sm">تعطيل مؤقت</button>
                        </form>
                        <form method="POST" action="{{ route('cards.suspend-manage', $card) }}">
                            @csrf
                            <input type="hidden" name="status" value="lost">
                            <input type="hidden" name="reason" value="بلاغ بطاقة مفقودة — تنبيه عند المسح">
                            <button type="submit" class="btn danger sm">تسجيل كمفقودة</button>
                        </form>
                    @endif

                    <form method="POST" action="{{ route('cards.destroy', $card) }}" onsubmit="return confirm('هل تريد حذف البطاقة ({{ $card->card_number }}) نهائياً من النظام؟');">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn danger sm">حذف نهائي</button>
                    </form>
                </div>
            </div>
        @empty
            <div class="p-4 rounded-2xl bg-white/50 text-center text-[var(--muted)]">لا توجد بطاقات QR أو NFC مسجلة لهذا الحساب حتى الآن.</div>
        @endforelse
    </div>
</div>
