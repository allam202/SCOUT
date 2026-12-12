<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="utf-8">
    <title>بطاقة العضوية الكشفية — {{ $person->full_name_ar }}</title>
        <style>
        body { font-family: system-ui, -apple-system, 'Cairo', sans-serif; background: #f2eee8; display: grid; place-items: center; min-height: 100vh; margin: 0; color: #16181c; }
        .sheet { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; padding: 24px; }
        .card-face { width: 320px; height: 200px; border-radius: 18px; padding: 18px; box-sizing: border-box; background: linear-gradient(135deg, #1b1f26, #341621); color: #fff; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 18px 40px rgba(0,0,0,.18); }
        .card-face.back { background: #ffffff; color: #16181c; border: 1px solid #d9d3ca; }
        .qr-img { width: 108px; height: 108px; border: 1px solid #ddd; border-radius: 10px; background: #fff; padding: 4px; object-fit: contain; }
        .btn-print { padding: 10px 18px; border-radius: 999px; border: 0; background: #9b2343; color: #fff; font-weight: 700; cursor: pointer; margin-bottom: 12px; }
        @media print { .no-print { display: none; } body { background: #fff; } }
    </style>
</head>
<body>
    <div>
        <div class="no-print" style="text-align: center;">
            <button type="button" onclick="window.print()" class="btn-print">طباعة البطاقة المادية (M04)</button>
        </div>

        <div class="sheet">
            <div class="card-face">
                <div style="display:flex;justify-content:space-between;font-size:11px;opacity:.85;">
                    <span>مجموعة أُمّة الكشفية</span>
                    <span>{{ $card->card_number }}</span>
                </div>
                <div>
                    <div style="font-size:18px;font-weight:800;">{{ $person->full_name_ar }}</div>
                    <div style="font-size:12px;opacity:.8;">{{ $membership?->unit?->stage?->name_ar ?? 'مرحلة كشفية' }} · {{ $membership?->unit?->name_ar ?? '—' }}</div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:11px;border-top:1px solid rgba(255,255,255,.2);padding-top:8px;">
                    <span>الرقم الكشفي: {{ $person->membership_number }}</span>
                    <span>{{ $card->status->value }}</span>
                </div>
            </div>

            <div class="card-face back">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                    @if(!empty($qrDataUri))
                        <img src="{{ $qrDataUri }}" alt="QR Code {{ $card->card_number }}" class="qr-img">
                    @else
                        <div class="qr-img" style="display:grid;place-items:center;font-size:11px;font-weight:700;text-align:center;">NFC ONLY</div>
                    @endif
                    <div style="font-size:11px;flex:1;">
                        <strong>معرّف التحقق QR</strong>
                        <div style="font-family:monospace;font-size:9px;word-break:break-all;margin-top:4px;color:#555;">{{ $card->qr_token }}</div>
                        <div style="margin-top:6px;">NFC: <strong>{{ $card->nfc_uid ?: 'غير مرتبط' }}</strong></div>
                    </div>
                </div>
                <div style="font-size:10px;color:#666;border-top:1px solid #eee;padding-top:6px;">
                    وثيقة تعريف حضور كشفي رسمية (M04). تلتزم بسياسة حماية القُصّر ولا تتضمن بيانات صحية أو عائلية.
                </div>
            </div>
        </div>
    </div>
</body>
</html>
