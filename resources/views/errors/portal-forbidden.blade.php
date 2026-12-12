<x-layouts.public title="صلاحية غير كافية">
    <x-glass.hero />
    <main class="max-w-xl mx-auto my-20 p-6">
        <div class="card text-center space-y-4">
            <span class="status late mx-auto">وصول مرفوض · 403</span>
            <h1 class="text-2xl font-extrabold">هذه البوابة خارج نطاق صلاحياتك</h1>
            <p class="text-sm text-[var(--muted)]">
                بوابة ({{ $portal->label() }}) غير متاحة لهذا الحساب أو أن الميزة المرتبطة بها متوقفة حالياً.
            </p>
            <a href="{{ route('portal.home') }}" class="btn dark">العودة إلى بواباتي المتاحة</a>
        </div>
    </main>
</x-layouts.public>
