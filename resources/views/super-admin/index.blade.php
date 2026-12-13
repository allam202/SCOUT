@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => true, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => false, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
        ['label' => 'إعدادات وقوالب واتساب', 'href' => route('super-admin.whatsapp'), 'active' => false, 'icon' => '💬'],
    ];
@endphp

<x-layouts.glass title="بوابة المدير الفائق" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>بوابة المدير الفائق (Super Admin)</h1>
            <p class="page-sub">حوكمة الميزات الـ 43، الباقات التشغيلية السبع، الصلاحيات والأمن التشغيلي.</p>
        </div>
        <div class="page-actions">
            <a href="{{ route('super-admin.features') }}" class="btn accent">إدارة الميزات M01–M41</a>
            <a href="{{ route('super-admin.accounts') }}" class="btn dark">الدعوات والصلاحيات</a>
            <a href="{{ route('super-admin.whatsapp') }}" class="btn glass">💬 واتساب WhatsCRM</a>
        </div>
    </div>

    <div class="bento">
        <div class="s3 kpi revenue">
            <div class="kpi-top"><span class="kpi-ic">⚡</span><span class="badge">M01–M41</span></div>
            <div class="kpi-num tabular">{{ $enabledCount }} / {{ $totalFeatures }}</div>
            <div class="kpi-foot"><strong>ميزات مفعّلة</strong><small>{{ $phasingOutCount }} إيقاف تدريجي · {{ $disabledCount }} متوقفة</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">👥</span><span class="status on">نشط</span></div>
            <div class="kpi-num tabular">{{ $activeUsersCount }} / {{ $usersCount }}</div>
            <div class="kpi-foot"><strong>حسابات المستخدمين</strong><small>جميع الصلاحيات مقيدة بالنطاق</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">🗄</span><span class="status on">DB OK</span></div>
            <div class="kpi-num tabular">{{ $migrationsCount }}</div>
            <div class="kpi-foot"><strong>ترحيلات قاعدة البيانات</strong><small>الإصدار PHP {{ PHP_VERSION }}</small></div>
        </div>
        <div class="s3 kpi">
            <div class="kpi-top"><span class="kpi-ic">⏱</span><span class="status {{ $failedJobsCount > 0 ? 'late' : 'on' }}">Queue</span></div>
            <div class="kpi-num tabular">{{ $pendingJobsCount }} / {{ $failedJobsCount }}</div>
            <div class="kpi-foot"><strong>طابور المهام / الفاشلة</strong><small>Laravel {{ app()->version() }}</small></div>
        </div>

        <section class="s6 card space-y-4">
            <h2 class="text-lg font-bold">التطبيق السريع لباقات التشغيل (§78)</h2>
            <div class="space-y-2">
                @foreach($profiles as $key => $profile)
                    <form method="POST" action="{{ route('super-admin.features.profile') }}" class="pcard flex items-center justify-between gap-3">
                        @csrf
                        <input type="hidden" name="profile" value="{{ $key }}">
                        <div>
                            <strong class="block text-sm">{{ $profile['name_ar'] }}</strong>
                            <span class="text-xs text-[var(--muted)]">{{ $profile['description_ar'] }}</span>
                        </div>
                        <button type="submit" class="btn glass sm">تطبيق</button>
                    </form>
                @endforeach
            </div>
        </section>

        <section class="s6 card space-y-3">
            <div class="flex items-center justify-between">
                <h2 class="text-lg font-bold">أحدث عمليات سجل الرقابة (Audit Log)</h2>
                <a href="{{ route('super-admin.system') }}" class="btn glass sm">عرض الكل</a>
            </div>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead>
                        <tr><th>الإجراء</th><th>الفاعل</th><th>الوصف</th><th>الوقت</th></tr>
                    </thead>
                    <tbody>
                        @forelse($recentAudits as $audit)
                            <tr>
                                <td class="mono-id">{{ $audit->action }}</td>
                                <td>{{ $audit->actor?->name ?? 'النظام' }}</td>
                                <td>{{ $audit->reason ?? '—' }}</td>
                                <td class="tabular">{{ $audit->occurred_at?->format('m-d H:i') }}</td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لا توجد سجلات بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
