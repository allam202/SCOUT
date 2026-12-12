<x-layouts.public title="النظام في وضع الصيانة">
    <main class="max-w-2xl mx-auto px-4 py-16">
        <section class="card text-center space-y-5">
            <span class="badge accent">وضع الصيانة المجدول (OPS)</span>
            <h1 class="text-3xl font-extrabold">نعمل حالياً على تحديث المنظومة</h1>
            <p class="text-sm text-[var(--muted)] leading-relaxed">
                {{ $maintenanceMessage ?? 'النظام في وضع الصيانة المجدولة لتحسين الخدمة وسنعود للعمل قريباً.' }}
            </p>
            <div class="flex justify-center gap-3 pt-2">
                @auth
                    @if(auth()->user()->is_super_admin)
                        <a href="{{ route('super-admin.system') }}" class="btn accent">لوحة السوبر أدمن وإنهاء الصيانة</a>
                    @endif
                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit" class="btn glass">تسجيل الخروج</button>
                    </form>
                @else
                    <a href="{{ route('login') }}" class="btn dark">دخول مسؤول الصيانة</a>
                @endauth
            </div>
        </section>
    </main>
</x-layouts.public>
