<x-layouts.public title="التحقق من الشهادات">
    <x-glass.hero />

    <main class="max-w-2xl mx-auto px-4 py-12 space-y-6">
        <div class="card space-y-4">
            <span class="badge accent">التحقق المحدود بالرمز المرجعي · M34</span>
            <h1 class="text-2xl font-extrabold">التحقق العام من صحة الشهادات</h1>
            <form method="GET" action="{{ route('public.verify-certificate') }}" class="flex gap-2">
                <input type="text" name="code" value="{{ $code }}" placeholder="أدخل الرمز المرجعي للشهادة..." class="glass-input flex-1">
                <button type="submit" class="btn dark">تحقق</button>
            </form>
        </div>

        @if($code !== '')
            <div class="card space-y-3">
                @if($certificate)
                    <span class="status {{ $certificate->status === 'active' ? 'on' : 'late' }}">
                        {{ $certificate->status === 'active' ? 'شهادة صحيحة ومعتمدة' : 'شهادة ملغاة / مستبدلة' }}
                    </span>
                    <h2 class="text-xl font-bold">{{ $certificate->title_ar }}</h2>
                    <div class="text-sm space-y-1">
                        <div>صادرة لـ: <strong>{{ $certificate->person?->full_name_ar }}</strong></div>
                        <div>الرمز المرجعي: <span class="mono-id">{{ $certificate->reference_code }}</span></div>
                        <div>تاريخ الإصدار: <span class="tabular">{{ $certificate->issued_date?->format('Y-m-d') }}</span></div>
                        <div>الجهة المصدرة: {{ $certificate->issuer_name }}</div>
                    </div>
                @else
                    <span class="status warn">غير موجودة</span>
                    <p class="text-sm text-[var(--muted)]">لم يتم العثور على شهادة مطابقة للرمز المدخل.</p>
                @endif
            </div>
        @endif

        <x-glass.footer />
    </main>
</x-layouts.public>
