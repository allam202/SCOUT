@props(['person', 'card', 'unitName' => 'وحدة غير محددة', 'stageName' => 'مرحلة غير محددة', 'roleTitle' => 'عضو كشفي', 'qrDataUri' => null])

@php
    $skin = $card->template_style ?? 'obsidian';
    $statusLabel = match ($card->status?->value ?? $card->status) {
        'active' => 'نشطة ومفعّلة',
        'suspended' => 'معلّقة',
        'lost' => 'مفقودة / ملغاة',
        default => 'قيد الإصدار',
    };
@endphp

<div data-hanging-card class="hanging-stage p-5">
    <div class="hanging-rail rounded-full mb-3"></div>
    <div class="w-1 h-8 bg-white/30 rounded-full mb-1"></div>

    <div class="scout-card-3d" title="اضغط لقلب البطاقة">
        <div class="scout-card-inner">
            <div class="scout-card-face theme-{{ $skin }}">
                <div class="flex items-center justify-between">
                    <span class="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold">مجموعة أُمّة الكشفية</span>
                    <span class="mono-id text-xs text-white/80">{{ $card->card_number }}</span>
                </div>

                <div class="my-auto text-center space-y-2">
                    <div class="w-16 h-16 mx-auto rounded-2xl bg-white/15 border border-white/25 grid place-items-center text-2xl font-black">
                        {{ mb_substr($person->full_name_ar, 0, 1) }}
                    </div>
                    <h3 class="text-lg font-extrabold">{{ $person->full_name_ar }}</h3>
                    <p class="text-xs text-white/75">{{ $roleTitle }} · {{ $stageName }}</p>
                    <p class="text-xs text-white/60">{{ $unitName }}</p>
                </div>

                <div class="flex items-center justify-between text-[11px] pt-3 border-t border-white/15">
                    <span class="mono-id">{{ $person->membership_number }}</span>
                    <span>{{ $statusLabel }}</span>
                </div>
            </div>

            <div class="scout-card-face back theme-{{ $skin }}">
                <div class="h-8 -mx-5 mt-2 bg-black/75 border-y border-white/15"></div>

                <div class="my-auto space-y-2 text-center">
                    <div class="mx-auto w-28 h-28 rounded-2xl bg-white text-black p-1.5 grid place-items-center overflow-hidden">
                        @if(!empty($qrDataUri))
                            <img src="{{ $qrDataUri }}" alt="QR {{ $card->card_number }}" class="w-full h-full object-contain">
                        @else
                            <span class="text-[10px] font-mono break-all">{{ $card->qr_token }}</span>
                        @endif
                    </div>
                    <div class="text-xs text-white/80 space-y-1">
                        <div>رمز NFC: <span class="mono-id">{{ $card->nfc_uid ?: 'غير مرتبط بعد' }}</span></div>
                        <div>الحالة: {{ $statusLabel }}</div>
                    </div>
                </div>

                <div class="text-[11px] text-white/65 border-t border-white/15 pt-2">
                    بطاقة حضور كشفي رسمية — تلتزم بسياسة حماية القُصّر ولا تعرض أي بيانات صحية أو عائلية حساسة.
                </div>
            </div>
        </div>
    </div>

    <div class="flex items-center gap-2 flex-wrap justify-center mt-5 z-10">
        <button type="button" data-flip-card class="btn glass sm text-xs">قلب البطاقة 3D</button>
        @foreach(['obsidian' => 'سبج', 'holo' => 'هولو', 'cyber' => 'سيبر', 'titanium' => 'تيتانيوم'] as $style => $label)
            <button type="button" data-card-skin="{{ $style }}" class="px-3 py-1 rounded-full bg-white/15 text-white text-xs hover:bg-white/25">{{ $label }}</button>
        @endforeach
    </div>
</div>
