<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="utf-8">
    <title>إيصال مالي رسمي — {{ $tx->receipt_number ?? '#'.$tx->id }}</title>
    <style>
        body { font-family: system-ui, -apple-system, 'Cairo', sans-serif; background: #f4f1eb; padding: 30px; color: #17191c; }
        .receipt { max-width: 560px; margin: auto; background: #fff; padding: 28px; border-radius: 20px; border: 1px solid #ddd6ca; box-shadow: 0 16px 36px rgba(0,0,0,.08); }
        .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #e5e0d5; font-size: 13px; }
        .btn { padding: 9px 16px; border-radius: 999px; border: 0; background: #9b2343; color: #fff; font-weight: 700; cursor: pointer; }
        @media print { .no-print { display: none; } body { background: #fff; } .receipt { box-shadow: none; } }
    </style>
</head>
<body>
    <div class="receipt">
        <div class="no-print" style="text-align:left;margin-bottom:10px;">
            <button type="button" onclick="window.print()" class="btn">طباعة الإيصال</button>
        </div>
        <h2 style="margin:0 0 4px;">مجموعة أُمّة الكشفية — إيصال مالي</h2>
        <p style="margin:0 0 18px;font-size:12px;color:#666;">رقم الإيصال المرقّم: <strong>{{ $tx->receipt_number ?? 'PENDING-'.$tx->id }}</strong></p>

        <div class="row"><span>الخزينة / الصندوق</span><strong>{{ $tx->treasury?->name_ar }}</strong></div>
        <div class="row"><span>نوع الحركة</span><strong>{{ $tx->tx_type }}</strong></div>
        <div class="row"><span>البند / التصنيف</span><strong>{{ $tx->category_ar }}</strong></div>
        <div class="row"><span>الجهة / المستفيد</span><strong>{{ $tx->counterparty ?: '—' }}</strong></div>
        <div class="row"><span>المبلغ</span><strong>{{ number_format((float) $tx->amount, 2) }} {{ $tx->currency }}</strong></div>
        <div class="row"><span>التاريخ والحالة</span><strong>{{ $tx->tx_date?->format('Y-m-d') }} ({{ $tx->status }})</strong></div>
        @if($tx->notes)
            <div class="row"><span>ملاحظات</span><strong>{{ $tx->notes }}</strong></div>
        @endif

        <p style="margin-top:18px;font-size:11px;color:#777;">
            سند داخلي صادر من النظام المالي لمجموعة أُمّة الكشفية طبقاً للائحة المجموعة المعتمدة (§56).
        </p>
    </div>
</body>
</html>
