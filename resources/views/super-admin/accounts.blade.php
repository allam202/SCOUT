@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => true, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
        ['label' => 'إعدادات وقوالب واتساب', 'href' => route('super-admin.whatsapp'), 'active' => false, 'icon' => '💬'],
    ];
@endphp

<x-layouts.glass title="الحسابات والصلاحيات" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>الحسابات والدعوات وإسناد الصلاحيات</h1>
            <p class="page-sub">إصدار دعوات التفعيل المشفرة، ربط الأدوار بالنطاق (مجموعة / مرحلة / وحدة)، وتعليق الحسابات عند الحاجة.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s5 card space-y-4">
            <h2 class="text-lg font-bold">إصدار دعوة حساب جديد</h2>
            <form method="POST" action="{{ route('super-admin.accounts.invite') }}" class="space-y-3">
                @csrf
                <div class="field">
                    <label class="block text-xs font-bold mb-1">البريد الإلكتروني</label>
                    <input type="email" name="email" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الهاتف (اختياري)</label>
                    <input type="text" name="phone">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الدور / البوابة المقصودة</label>
                    <select name="portal_scope">
                        @foreach($roles as $role)
                            <option value="{{ $role->value }}">{{ $role->label() }} ({{ $role->value }})</option>
                        @endforeach
                    </select>
                </div>
                <button type="submit" class="btn accent w-full">إنشاء رابط دعوة آمن</button>
            </form>
        </section>

        <section class="s7 card space-y-4">
            <h2 class="text-lg font-bold">منح دور بنطاق لمستخدم قائم</h2>
            @if($users->isNotEmpty())
                <form method="POST" action="{{ route('super-admin.accounts.assign-role', $users->first()) }}" id="assign-role-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      onsubmit="this.action='{{ url('/super-admin/accounts') }}/' + document.getElementById('role-user-select').value + '/roles'">
                    @csrf
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">المستخدم</label>
                        <select id="role-user-select" required>
                            @foreach($users as $u)
                                <option value="{{ $u->id }}">{{ $u->name }} ({{ $u->email }})</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">الدور</label>
                        <select name="role_key">
                            @foreach($roles as $role)
                                <option value="{{ $role->value }}">{{ $role->label() }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">نوع النطاق</label>
                        <select name="scope_type">
                            <option value="group">المجموعة كاملة (group)</option>
                            <option value="unit">وحدة محددة (unit)</option>
                            <option value="stage">مرحلة محددة (stage)</option>
                            <option value="guardian">ولي أمر (guardian)</option>
                            <option value="self">شخصي (self)</option>
                        </select>
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">الوحدة (عند اختيار unit)</label>
                        <select name="scope_id">
                            <option value="">بدون تحديد / كل النطاق</option>
                            @foreach($units as $unit)
                                <option value="{{ $unit->id }}">{{ $unit->name_ar }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="sm:col-span-2">
                        <button type="submit" class="btn dark w-full">تثبيت الدور في سجل الصلاحيات</button>
                    </div>
                </form>
            @endif
        </section>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">معاينة دور معلنة للقراءة فقط (§11.6)</h2>
            <form method="POST" action="{{ route('super-admin.role-preview.start') }}" class="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs items-end">
                @csrf
                <div class="md:col-span-4 field">
                    <label class="block font-bold mb-1">الدور المراد معاينته</label>
                    <select name="preview_role_key" class="glass-input">
                        @foreach($roles as $role)
                            @if($role->value !== 'safeguarding_officer')
                                <option value="{{ $role->value }}">{{ $role->label() }} ({{ $role->portal()->label() }})</option>
                            @endif
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-6 field">
                    <label class="block font-bold mb-1">مبرر المعاينة المسجّل في سجل الرقابة</label>
                    <input type="text" name="reason" placeholder="مثلاً: مراجعة ظهور الواجهة لولي الأمر بعد التحديث..." class="glass-input" required>
                </div>
                <div class="md:col-span-2">
                    <button type="submit" class="btn glass w-full">بدء المعاينة</button>
                </div>
            </form>
        </section>

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">قائمة الحسابات والجلسات</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>الاسم</th><th>البريد</th><th>آخر دخول</th><th>الحالة</th><th>الأدوار النشطة</th><th>التحكم بالحالة والجلسات</th></tr></thead>
                    <tbody>
                        @foreach($users as $u)
                            <tr>
                                <td><strong>{{ $u->name }}</strong></td>
                                <td>{{ $u->email }}</td>
                                <td class="tabular text-[var(--muted)]">{{ $u->last_login_at?->format('Y-m-d H:i') ?? 'لم يدخل' }}</td>
                                <td><span class="status {{ $u->isAccountActive() ? 'on' : 'late' }}">{{ $u->status?->value }}</span></td>
                                <td>{{ $u->roles->where('is_active', true)->pluck('role_key')->join(', ') ?: '—' }}</td>
                                <td class="space-y-1.5">
                                    @php
                                        $cardsCount = $u->person?->scoutCards->count() ?? 0;
                                        $activeCardsCount = $u->person?->scoutCards->filter(fn ($c) => ($c->status->value ?? $c->status) === 'active')->count() ?? 0;
                                    @endphp
                                    <div class="flex flex-wrap items-center gap-1">
                                        <a href="{{ route('super-admin.accounts.edit', $u) }}" class="btn accent sm">تعديل والبطاقات (QR/NFC)</a>
                                        @if($cardsCount > 0)
                                            <span class="badge mono-id">{{ $activeCardsCount }}/{{ $cardsCount }} نشطة</span>
                                        @endif
                                    </div>
                                    <form method="POST" action="{{ route('super-admin.accounts.status', $u) }}" class="flex items-center gap-1">
                                        @csrf
                                        <select name="status" class="glass-input !py-1 !px-2 text-xs w-28">
                                            <option value="active" {{ $u->status?->value === 'active' ? 'selected' : '' }}>نشط</option>
                                            <option value="suspended" {{ $u->status?->value === 'suspended' ? 'selected' : '' }}>معلّق</option>
                                            <option value="archived" {{ $u->status?->value === 'archived' ? 'selected' : '' }}>مؤرشف</option>
                                        </select>
                                        <button type="submit" class="btn glass sm">تحديث</button>
                                    </form>
                                    @if((int) $u->id !== (int) auth()->id())
                                        <form method="POST" action="{{ route('super-admin.accounts.revoke-sessions', $u) }}">
                                            @csrf
                                            <button type="submit" class="btn danger sm">إلغاء جميع الجلسات</button>
                                        </form>
                                    @endif
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>

        @if($invitations->isNotEmpty())
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">سجل الدعوات الصادرة</h2>
                <div class="glass-table-wrap">
                    <table class="glass-table text-xs">
                        <thead><tr><th>البريد</th><th>الدور</th><th>الحالة / الصلاحية</th><th>الإجراء</th></tr></thead>
                        <tbody>
                            @foreach($invitations as $inv)
                                <tr>
                                    <td>{{ $inv->email }}</td>
                                    <td class="mono-id">{{ $inv->portal_scope }}</td>
                                    <td class="tabular">{{ $inv->accepted_at ? 'مفعّل '.$inv->accepted_at->format('Y-m-d') : 'ينتهي '.$inv->expires_at?->format('Y-m-d H:i') }}</td>
                                    <td>
                                        @if(! $inv->accepted_at)
                                            <form method="POST" action="{{ route('super-admin.invitations.resend', $inv) }}">
                                                @csrf
                                                <button type="submit" class="btn glass sm">تجديد وإعادة توليد رابط</button>
                                            </form>
                                        @else
                                            <span class="status on">مستخدمة</span>
                                        @endif
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </section>
        @endif
    </div>
</x-layouts.glass>
