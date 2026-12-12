@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => true, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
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
            <h2 class="text-lg font-bold">قائمة الحسابات</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>الاسم</th><th>البريد</th><th>الحالة</th><th>الأدوار النشطة</th><th>التحكم بالحالة</th></tr></thead>
                    <tbody>
                        @foreach($users as $u)
                            <tr>
                                <td><strong>{{ $u->name }}</strong></td>
                                <td>{{ $u->email }}</td>
                                <td><span class="status {{ $u->isAccountActive() ? 'on' : 'late' }}">{{ $u->status?->value }}</span></td>
                                <td>{{ $u->roles->where('is_active', true)->pluck('role_key')->join(', ') ?: '—' }}</td>
                                <td>
                                    <form method="POST" action="{{ route('super-admin.accounts.status', $u) }}" class="flex items-center gap-1">
                                        @csrf
                                        <select name="status" class="glass-input !py-1 !px-2 text-xs w-28">
                                            <option value="active" {{ $u->status?->value === 'active' ? 'selected' : '' }}>نشط</option>
                                            <option value="suspended" {{ $u->status?->value === 'suspended' ? 'selected' : '' }}>معلّق</option>
                                            <option value="archived" {{ $u->status?->value === 'archived' ? 'selected' : '' }}>مؤرشف</option>
                                        </select>
                                        <button type="submit" class="btn glass sm">تحديث</button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
