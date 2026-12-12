@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => true, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => false, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
    ];
@endphp

<x-layouts.glass title="سجل الميزات M01–M41" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>سجل الميزات والباقات التشغيلية (43 ميزة)</h1>
            <p class="page-sub">تحكم عالمي بالاعتماديات والإيقاف التدريجي، وتخصيص الميزات القابلة للتجزئة على مستوى كل وحدة.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s12 card space-y-3">
            <h2 class="text-base font-bold">الباقات الجاهزة (7 باقات تشغيلية)</h2>
            <div class="flex flex-wrap gap-2">
                @foreach($profiles as $key => $profile)
                    <form method="POST" action="{{ route('super-admin.features.profile') }}">
                        @csrf
                        <input type="hidden" name="profile" value="{{ $key }}">
                        <button type="submit" class="btn glass sm">{{ $profile['name_ar'] }}</button>
                    </form>
                @endforeach
            </div>
        </section>

        <section class="s12 card space-y-3">
            <h2 class="text-base font-bold">مسودات تغيير الميزات ومعاينة الأثر قبل السريان (§11.5)</h2>
            <form method="POST" action="{{ route('super-admin.features.drafts.store') }}" class="grid grid-cols-1 md:grid-cols-12 gap-2 text-xs items-end">
                @csrf
                <div class="md:col-span-4 field">
                    <label class="block font-bold mb-1">الميزة</label>
                    <select name="feature_code" class="glass-input">
                        @foreach($featuresList->where('is_core', false) as $feat)
                            <option value="{{ $feat->code }}">{{ $feat->code }} — {{ $feat->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="md:col-span-3 field">
                    <label class="block font-bold mb-1">الحالة المقترحة</label>
                    <select name="proposed_status" class="glass-input">
                        <option value="enabled">تفعيل (enabled)</option>
                        <option value="phasing_out">إيقاف تدريجي (phasing_out)</option>
                        <option value="disabled">إيقاف (disabled)</option>
                    </select>
                </div>
                <div class="md:col-span-3 field">
                    <label class="block font-bold mb-1">تاريخ السريان المخطط</label>
                    <input type="datetime-local" name="effective_at" class="glass-input">
                </div>
                <div class="md:col-span-2">
                    <button type="submit" class="btn dark w-full">إنشاء مسودة أثر</button>
                </div>
            </form>

            @if($featureDrafts->isNotEmpty())
                <div class="space-y-2 text-xs">
                    @foreach($featureDrafts as $dr)
                        <div class="pcard flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <strong class="mono-id">{{ $dr->feature?->code }} → {{ $dr->proposed_status }}</strong>
                                <span class="text-[var(--muted)] block">
                                    الأثر المتوقع: التزامات مفتوحة {{ json_encode($dr->impact_report['open_obligations'] ?? [], JSON_UNESCAPED_UNICODE) }}
                                </span>
                            </div>
                            @if($dr->status === 'draft')
                                <form method="POST" action="{{ route('super-admin.features.drafts.approve', $dr) }}">
                                    @csrf
                                    <button type="submit" class="btn accent sm">اعتماد وتنفيذ المسودة</button>
                                </form>
                            @else
                                <span class="status on">معتمدة</span>
                            @endif
                        </div>
                    @endforeach
                </div>
            @endif
        </section>

        <section class="s12 card">
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead>
                        <tr>
                            <th>الرمز</th>
                            <th>الميزة والتصنيف</th>
                            <th>الاعتماديات</th>
                            <th>الحالة</th>
                            <th>التحكم</th>
                            <th>تخصيص حسب الوحدة</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($featuresList as $feat)
                            @php
                                $statusVal = $feat->status->value;
                                $badgeClass = match($statusVal) {
                                    'enabled' => 'on',
                                    'phasing_out' => 'warn',
                                    default => 'away',
                                };
                                $statusAr = match($statusVal) {
                                    'enabled' => 'مفعّلة',
                                    'phasing_out' => 'إيقاف تدريجي',
                                    default => 'متوقفة',
                                };
                            @endphp
                            <tr>
                                <td class="mono-id font-bold">{{ $feat->code }}</td>
                                <td>
                                    <strong class="block text-sm">{{ $feat->name_ar }}</strong>
                                    <span class="text-[11px] text-[var(--muted)]">{{ $feat->category }} · {{ $feat->description_ar }}</span>
                                </td>
                                <td class="mono-id">{{ empty($feat->dependencies) ? '—' : implode(', ', $feat->dependencies) }}</td>
                                <td><span class="status {{ $badgeClass }}">{{ $statusAr }}</span></td>
                                <td>
                                    @if($feat->is_core)
                                        <span class="badge accent">أساسية إلزامية</span>
                                    @else
                                        <div class="flex flex-wrap gap-1.5">
                                            @if($statusVal !== 'enabled')
                                                <form method="POST" action="{{ route('super-admin.features.enable', $feat->code) }}">
                                                    @csrf
                                                    <input type="hidden" name="cascade_dependencies" value="1">
                                                    <button type="submit" class="btn accent sm">تفعيل</button>
                                                </form>
                                            @endif
                                            @if($statusVal !== 'disabled')
                                                <form method="POST" action="{{ route('super-admin.features.disable', $feat->code) }}">
                                                    @csrf
                                                    <input type="hidden" name="allow_phasing_out" value="1">
                                                    <button type="submit" class="btn danger sm">إيقاف</button>
                                                </form>
                                            @endif
                                        </div>
                                    @endif
                                </td>
                                <td>
                                    @if($feat->is_unit_splittable && $units->isNotEmpty())
                                        <form method="POST" action="{{ route('super-admin.features.unit-override', $feat->code) }}" class="flex items-center gap-1">
                                            @csrf
                                            <select name="unit_id" class="glass-input !py-1 !px-2 text-xs w-32">
                                                @foreach($units as $u)
                                                    <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                                                @endforeach
                                            </select>
                                            <select name="is_enabled" class="glass-input !py-1 !px-2 text-xs w-20">
                                                <option value="1">تشغيل</option>
                                                <option value="0">إيقاف</option>
                                            </select>
                                            <button type="submit" class="btn glass sm">حفظ</button>
                                        </form>
                                    @else
                                        <span class="text-[var(--faint)]">عالمية فقط</span>
                                    @endif
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
