@props(['guardian', 'dues' => collect(), 'actionRoute'])

<div data-checkout-root class="co-grid">
    <div class="co-stage card">
        <div class="pc">
            <div class="pc-tilt">
                <div class="flex items-center justify-between">
                    <span class="pc-chip"></span>
                    <span class="text-xs uppercase tracking-wider opacity-85">UMMAH PAY</span>
                </div>
                <div>
                    <div class="text-xs opacity-75">حساب ولي الأمر الموحد</div>
                    <div class="text-lg font-extrabold mt-0.5">{{ $guardian->full_name_ar }}</div>
                </div>
                <div class="flex items-center justify-between text-xs opacity-85">
                    <span class="mono-id">{{ $guardian->membership_number }}</span>
                    <span class="tabular">{{ number_format((float) $dues->sum(fn ($d) => $d->remainingAmount()), 2) }} ج.م مستحق</span>
                </div>
            </div>
        </div>
        <p class="text-xs text-[var(--muted)] text-center">سداد مرن لعدة أبناء مع إثبات تحويل أو دفع سريع متكامل</p>
    </div>

    <form method="POST" action="{{ $actionRoute }}" enctype="multipart/form-data" class="card space-y-4">
        @csrf
        <h3 class="text-lg font-bold">بيانات السداد وتوزيع المبلغ على الأبناء</h3>

        <div class="space-y-2 max-h-64 overflow-y-auto pe-1">
            @forelse($dues as $due)
                <label class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/60 border border-[var(--line)]">
                    <div class="text-sm">
                        <strong class="block">{{ $due->person?->full_name_ar }}</strong>
                        <span class="text-xs text-[var(--muted)]">{{ $due->feeDefinition?->title_ar ?? 'رسم/اشتراك' }} — متبقي <span class="tabular font-bold">{{ number_format($due->remainingAmount(), 2) }}</span></span>
                    </div>
                    <input type="number"
                           step="0.01"
                           min="0"
                           max="{{ $due->remainingAmount() }}"
                           name="allocations[{{ $due->id }}]"
                           value="{{ $due->remainingAmount() }}"
                           class="glass-input w-28 text-center tabular">
                </label>
            @empty
                <div class="p-4 rounded-2xl bg-white/50 text-sm text-[var(--muted)]">لا توجد مستحقات مفتوحة حالياً لأي من الأبناء.</div>
            @endforelse
        </div>

        <div class="field">
            <label class="block text-xs font-bold mb-1">وسيلة السداد</label>
            <select name="method" class="glass-input">
                <option value="bank_transfer">تحويل بنكي / إنستاباي (مع إثبات)</option>
                <option value="cash">سداد نقدي لأمين الصندوق</option>
                <option value="wallet">محفظة إلكترونية</option>
            </select>
        </div>

        <x-glass.hoop-upload name="proof_file" label="رفع إيصال / إثبات السداد (اختياري أو حسب السياسة)" />

        @if($dues->isNotEmpty())
            <button type="button" data-hold-pay class="co-hold">
                <span class="co-hold-fill"></span>
                <span class="relative z-10">اضغط مطولاً لتأكيد إرسال السداد</span>
            </button>
            <button type="submit" class="btn accent w-full">إرسال طلب السداد مباشرة</button>
        @endif
    </form>

    <div class="card space-y-3">
        <h3 class="text-base font-bold">ملخص الحساب العائلي</h3>
        <div class="flex justify-between text-sm">
            <span>عدد البنود المفتوحة</span>
            <strong class="tabular">{{ $dues->count() }}</strong>
        </div>
        <div class="flex justify-between text-sm">
            <span>إجمالي المستحقات</span>
            <strong class="tabular">{{ number_format((float) $dues->sum(fn ($d) => $d->remainingAmount()), 2) }} ج.م</strong>
        </div>
        <p class="text-xs text-[var(--muted)] pt-2 border-t border-[var(--line)]">
            عند رفع التحويل يتم تسجيله كـ "قيد المراجعة المالية" حتى يعتمد أمين الصندوق المطابقة وتصدر الإيصالات الفردية تلقائياً.
        </p>
    </div>
</div>
