@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => true, 'icon' => '👤'],
        ['label' => 'النسخ والترحيلات والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
        ['label' => 'إعدادات وقوالب واتساب', 'href' => route('super-admin.whatsapp'), 'active' => false, 'icon' => '💬'],
    ];
@endphp

<x-layouts.glass :title="'تعديل الحساب والبطاقات: ' . $account->name" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>تعديل بيانات الحساب والبطاقات (QR / NFC): {{ $account->name }}</h1>
            <p class="page-sub">{{ $account->email }} · الرقم الكشفي: <span class="mono-id">{{ $person->membership_number }}</span></p>
        </div>
        <div class="page-actions">
            <a href="{{ route('super-admin.accounts') }}" class="btn glass">رجوع لقائمة الحسابات</a>
        </div>
    </div>

    <div class="bento">
        <section class="s5 card space-y-3 text-xs">
            <h2 class="text-base font-bold">تعديل البيانات الأساسية للحساب</h2>
            <form method="POST" action="{{ route('super-admin.accounts.update', $account) }}" class="space-y-3">
                @csrf
                <div class="field">
                    <label class="block font-bold mb-1">الاسم الكامل</label>
                    <input type="text" name="name" value="{{ $account->name }}" class="glass-input" required>
                </div>
                <div class="field">
                    <label class="block font-bold mb-1">البريد الإلكتروني</label>
                    <input type="email" name="email" value="{{ $account->email }}" class="glass-input" required>
                </div>
                <div class="field">
                    <label class="block font-bold mb-1">رقم الهاتف</label>
                    <input type="text" name="phone" value="{{ $account->phone }}" class="glass-input">
                </div>
                <div class="field">
                    <label class="block font-bold mb-1">حالة الحساب</label>
                    <select name="status" class="glass-input">
                        <option value="active" {{ ($account->status?->value ?? $account->status) === 'active' ? 'selected' : '' }}>نشط</option>
                        <option value="suspended" {{ ($account->status?->value ?? $account->status) === 'suspended' ? 'selected' : '' }}>معلّق</option>
                        <option value="archived" {{ ($account->status?->value ?? $account->status) === 'archived' ? 'selected' : '' }}>مؤرشف</option>
                    </select>
                </div>
                <button type="submit" class="btn dark w-full">حفظ بيانات الحساب</button>
            </form>
        </section>

        <section class="s7 card space-y-3">
            <h2 class="text-base font-bold">إدارة وتسجيل بطاقات QR و NFC بالمسح المباشر (M04 / M08 / M09)</h2>
            @if($features->isEnabled('M04'))
                <x-glass.card-manager
                    :person="$person"
                    :cards="$cards"
                    :cardQrImages="$cardQrImages"
                    :issueAction="route('super-admin.accounts.cards.store', $account)" />
            @else
                <div class="p-4 rounded-2xl bg-amber-50 text-xs text-amber-800">
                    ميزة البطاقات الكشفية (M04) معطلة حالياً. يمكنك تفعيلها من سجل الميزات لتسجيل بطاقات QR وNFC.
                </div>
            @endif
        </section>
    </div>
</x-layouts.glass>
