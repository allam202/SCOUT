<x-layouts.public :title="$group?->name_ar ?? 'مجموعة أُمّة الكشفية'">
    <x-glass.hero :groupName="$group?->name_ar ?? 'مجموعة أُمّة الكشفية'" :features="$features" />

    <main class="max-w-6xl mx-auto px-4 py-12 space-y-12">
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 space-y-6">
                <span class="lh-badge">منظومة كشفية متكاملة · الميزة M37</span>
                <h1 class="lh-title">
                    {{ $group?->public_intro['headline'] ?? 'مجموعة أُمّة الكشفية — تربية وقيادة وخدمة' }}
                    <span class="lh-orb" aria-hidden="true"></span>
                </h1>
                <p class="text-base text-[var(--ink-2)] max-w-2xl leading-relaxed">
                    {{ $group?->public_intro['summary'] ?? 'منصة كشفية موحدة لإدارة المراحل والفرق، الأنشطة، التدرج التربوي، وبوابة ولي الأمر والفرد ضمن أعلى معايير حماية القُصّر.' }}
                </p>

                <div class="flex items-center gap-3 flex-wrap">
                    @if($features->isEnabled('M01'))
                        <a href="{{ route('public.join') }}" class="btn dark lg">التقديم للانضمام الكشفي</a>
                    @endif
                    @if($features->isEnabled('M34'))
                        <a href="{{ route('public.verify-certificate') }}" class="btn glass lg">التحقق من شهادة</a>
                    @endif
                    <a href="{{ route('login') }}" class="btn accent lg">بوابة القادة والأولياء</a>
                </div>
            </div>

            <div class="lg:col-span-5 grid grid-cols-2 gap-4">
                <div class="lh-stat col-span-2">
                    <span class="badge accent mb-2">حوكمة وخصوصية</span>
                    <div class="text-2xl font-extrabold tabular">{{ $stages->count() }} مراحل كشفية · {{ $activeUnitsCount }} وحدات نشطة</div>
                    <p class="text-xs text-[var(--muted)] mt-2">لا تُنشر أي بيانات شخصية أو صحية أو عائلية للأفراد على الواجهة العامة.</p>
                </div>
                @foreach($stages as $stage)
                    <div class="card">
                        <strong class="block text-base">{{ $stage->name_ar }}</strong>
                        <span class="text-xs text-[var(--muted)] tabular">من عمر {{ $stage->min_age }} إلى {{ $stage->max_age }} سنة</span>
                    </div>
                @endforeach
            </div>
        </section>

        @if(($publicNews ?? collect())->isNotEmpty() || ($publicGallery ?? collect())->isNotEmpty())
            <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
                @if(($publicNews ?? collect())->isNotEmpty())
                    <div class="card space-y-3">
                        <h2 class="text-lg font-bold">أخبار وإعلانات المجموعة المعتمدة</h2>
                        @foreach($publicNews as $news)
                            <div class="pcard text-xs space-y-1">
                                <strong class="block">{{ $news->title_ar }}</strong>
                                <p class="text-[var(--muted)]">{{ $news->body_ar }}</p>
                            </div>
                        @endforeach
                    </div>
                @endif
                @if(($publicGallery ?? collect())->isNotEmpty())
                    <div class="card space-y-3">
                        <h2 class="text-lg font-bold">توثيق الأنشطة العامة (بتصريح نشر ساري)</h2>
                        @foreach($publicGallery as $arch)
                            <div class="pcard text-xs">
                                <strong>{{ $arch->title_ar }}</strong> ({{ $arch->category }})
                            </div>
                        @endforeach
                    </div>
                @endif
            </section>
        @endif

        <x-glass.footer />
    </main>
</x-layouts.public>
