<x-layouts.public title="ميزة غير مفعّلة">
    <x-glass.hero />
    <main class="max-w-xl mx-auto my-20 p-6">
        <div class="card text-center space-y-4">
            <span class="status warn mx-auto">Feature Toggle · {{ $featureCode }}</span>
            <h1 class="text-2xl font-extrabold">هذه الميزة غير مفعّلة حالياً</h1>
            <p class="text-sm text-[var(--muted)]">
                تم إيقاف الميزة ({{ $featureCode }}) على مستوى المجموعة أو على مستوى هذه الوحدة من إعدادات المدير الفائق. لا يمكن تنفيذ هذه العملية من المسار المباشر أيضاً.
            </p>
            <div class="flex items-center justify-center gap-3">
                <a href="{{ url()->previous() !== url()->current() ? url()->previous() : route('portal.home') }}" class="btn dark">العودة للخلف</a>
            </div>
        </div>
    </main>
</x-layouts.public>
