@php
    $navItems = [
        ['label' => 'ملخص الأبناء والمتابعة', 'href' => route('parent.index'), 'active' => false, 'icon' => '👨‍👧‍👦'],
        ['label' => 'السداد والرسوم (Checkout)', 'href' => route('parent.checkout'), 'active' => true, 'icon' => '💳'],
    ];
@endphp

<x-layouts.glass title="سداد مستحقات الأبناء" activePortal="parent" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>الدفع الزجاجي المتكامل للاشتراكات والرسوم (M28)</h1>
            <p class="page-sub">ادفع لاشتراك أو أكثر لأبنائك في دفعة واحدة مع إرفاق إثبات السداد ومتابعة حالته.</p>
        </div>
    </div>

    <div class="space-y-6">
        <x-glass.checkout :guardian="$guardian" :dues="$dues" :actionRoute="route('parent.checkout.submit')" />

        <section class="card space-y-3">
            <h2 class="text-lg font-bold">سجل الدفعات المرسلة</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>المرجع</th><th>المبلغ الإجمالي</th><th>الوسيلة</th><th>الحالة</th></tr></thead>
                    <tbody>
                        @forelse($submissions as $sub)
                            <tr>
                                <td class="mono-id">#{{ $sub->id }}</td>
                                <td class="tabular">{{ number_format((float) $sub->total_amount, 2) }} ج.م</td>
                                <td>{{ $sub->payment_method }}</td>
                                <td><span class="status {{ $sub->status === 'verified' ? 'on' : 'warn' }}">{{ $sub->status }}</span></td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لم ترسل دفعات بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
