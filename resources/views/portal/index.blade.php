@php
    $navItems = [
        ['label' => 'مركز البوابات والإشعارات', 'href' => route('portal.home'), 'active' => true, 'icon' => '❖'],
    ];
    $portalMeta = [
        'super_admin' => ['label' => 'بوابة المدير الفائق', 'desc' => 'الصحة التشغيلية، سجل الميزات M01–M41، الحسابات والصلاحيات', 'route' => 'super-admin.index'],
        'management' => ['label' => 'بوابة إدارة المجموعة', 'desc' => 'الاعتمادات، الهيكل، المناهج، المالية، المخازن، المعسكرات، التقارير', 'route' => 'management.index'],
        'leader' => ['label' => 'بوابة القادة والوحدة', 'desc' => 'قمرة اليوم، المهام، التنفيذ الحي، الحضور متعدد الطرق، التقييم', 'route' => 'leader.index'],
        'parent' => ['label' => 'بوابة ولي الأمر', 'desc' => 'ملخص الأبناء، التقويم الموحّد، الأعذار والموافقات، Checkout السداد', 'route' => 'parent.index'],
        'member' => ['label' => 'بوابة الفرد والكشاف', 'desc' => 'البطاقة الكشفية ثلاثية الأبعاد، الرحلة والشارات، الطليعة، بلاغ الحماية', 'route' => 'member.index'],
    ];
    $workspaces = [
        ['key' => 'educational', 'label' => 'مساحة التربوي', 'roles' => ['super_admin', 'group_leader', 'educational_officer']],
        ['key' => 'administrative', 'label' => 'مساحة الإداري', 'roles' => ['super_admin', 'group_leader', 'admin_officer']],
        ['key' => 'financial', 'label' => 'مساحة المالي', 'roles' => ['super_admin', 'group_leader', 'financial_officer']],
        ['key' => 'quartermaster', 'label' => 'مساحة العهدة والمخازن', 'roles' => ['super_admin', 'group_leader', 'quartermaster']],
        ['key' => 'safeguarding', 'label' => 'مساحة الحماية والسلامة', 'roles' => ['super_admin', 'safeguarding_officer']],
        ['key' => 'training', 'label' => 'مساحة تأهيل القادة', 'roles' => ['super_admin', 'group_leader', 'training_officer', 'trainer']],
        ['key' => 'media', 'label' => 'مساحة الإعلام والأرشيف', 'roles' => ['super_admin', 'group_leader', 'media_officer']],
        ['key' => 'camp_leader', 'label' => 'مساحة قائد المعسكر', 'roles' => ['super_admin', 'group_leader', 'camp_leader']],
        ['key' => 'attendance', 'label' => 'مساحة مسؤول الحضور', 'roles' => ['super_admin', 'group_leader', 'attendance_officer', 'unit_leader']],
        ['key' => 'council', 'label' => 'مساحة مقرر المجالس', 'roles' => ['super_admin', 'group_leader', 'council_officer']],
    ];
@endphp

<x-layouts.glass title="مركز البوابات والإشعارات" activePortal="portal" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>مرحباً {{ $user->name }}</h1>
            <p class="page-sub">اختر البوابة أو مساحة العمل المتخصصة حسب نطاق صلاحياتك، أو راجع إشعاراتك الفورية.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s12 card space-y-4">
            <h2 class="text-lg font-bold">بواباتك المتاحة</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                @forelse($portals as $portal)
                    @php $meta = $portalMeta[$portal->value] ?? null; @endphp
                    @if($meta)
                        <a href="{{ route($meta['route']) }}" class="pcard hover:bg-white transition space-y-2 block">
                            <span class="badge accent">{{ $portal->value }}</span>
                            <strong class="block text-base">{{ $meta['label'] }}</strong>
                            <p class="text-xs text-[var(--muted)]">{{ $meta['desc'] }}</p>
                        </a>
                    @endif
                @empty
                    <div class="p-4 rounded-2xl bg-white/60 text-sm text-[var(--muted)]">لا توجد بوابات نشطة مسندة لهذا الحساب حالياً.</div>
                @endforelse
            </div>
        </section>

        @php
            $myWorkspaces = collect($workspaces)->filter(fn ($w) => $user->is_super_admin || $user->hasAnyRole($w['roles']));
        @endphp
        @if($myWorkspaces->isNotEmpty())
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">مساحات العمل المتخصصة (10 تخصصات · §16)</h2>
                <div class="flex flex-wrap gap-2">
                    @foreach($myWorkspaces as $ws)
                        <a href="{{ route('workspace.show', $ws['key']) }}" class="btn glass sm">{{ $ws['label'] }}</a>
                    @endforeach
                </div>
            </section>
        @endif

        <section class="s7 card space-y-3">
            <div class="flex items-center justify-between">
                <h2 class="text-lg font-bold">مركز الإشعارات ({{ $notifications->whereNull('read_at')->count() }} غير مقروء)</h2>
            </div>
            <div class="space-y-2 max-h-96 overflow-y-auto">
                @forelse($notifications as $notif)
                    <div class="pcard flex items-start justify-between gap-3 {{ $notif->read_at ? 'opacity-70' : '' }}">
                        <div>
                            <strong class="block text-sm">{{ $notif->title_ar }}</strong>
                            <p class="text-xs text-[var(--muted)]">{{ $notif->body_ar }}</p>
                            <small class="text-[11px] text-[var(--faint)]">{{ $notif->created_at?->diffForHumans() }}</small>
                        </div>
                        @if(! $notif->read_at)
                            <form method="POST" action="{{ route('portal.notifications.read', $notif) }}">
                                @csrf
                                <button type="submit" class="btn glass sm">تعليم كمقروء</button>
                            </form>
                        @else
                            <span class="status on">مقروء</span>
                        @endif
                    </div>
                @empty
                    <div class="p-6 text-center text-sm text-[var(--muted)]">لا توجد إشعارات جديدة حالياً.</div>
                @endforelse
            </div>
        </section>

        <section class="s5 card space-y-4">
            <h2 class="text-lg font-bold">تخصيص المظهر والحركة</h2>
            <form method="POST" action="{{ route('portal.preferences') }}" class="space-y-4">
                @csrf
                <div class="field">
                    <label class="block text-xs font-bold mb-1">سمة اللون المحفوظة في الحساب</label>
                    <select name="accent_preference">
                        @foreach(['burgundy' => 'العنابي الملكي (افتراضي)', 'coral' => 'المرجاني الدافئ', 'teal' => 'الفيروزي الزمردي', 'ocean' => 'الأزرق الكشفي', 'amber' => 'العنبري', 'violet' => 'البنفسجي'] as $k => $v)
                            <option value="{{ $k }}" {{ $user->accent_preference === $k ? 'selected' : '' }}>{{ $v }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">نمط الحركة</label>
                    <select name="motion_preference">
                        <option value="full" {{ $user->motion_preference === 'full' ? 'selected' : '' }}>كاملة (Spring Liquid Glass)</option>
                        <option value="reduced" {{ $user->motion_preference === 'reduced' ? 'selected' : '' }}>مخفضة لراحة العين</option>
                    </select>
                </div>
                <button type="submit" class="btn accent w-full">حفظ التفضيلات</button>
            </form>
        </section>
    </div>
</x-layouts.glass>
