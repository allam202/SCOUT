@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => true, 'icon' => '★'],
        ['label' => 'بنك الأنشطة والقوالب', 'href' => route('education.templates'), 'active' => false, 'icon' => '📚'],
    ];
@endphp

<x-layouts.glass :title="'إدارة الخطة: ' . $plan->title_ar" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>{{ $plan->title_ar }} <small class="badge accent">{{ $plan->status }}</small></h1>
            <p class="page-sub">{{ $plan->season?->name_ar }} · {{ $plan->unit?->name_ar ?? 'خطة عامة للمجموعة' }} · المخطط {{ $variance['planned_hours'] }} س / المجدول {{ $variance['scheduled_hours'] }} س / المنفذ {{ $variance['executed_hours'] }} س (§32)</p>
        </div>
        <div class="page-actions">
            @if($plan->status === 'submitted' || $plan->status === 'needs_revision')
                <form method="POST" action="{{ route('management.plans.approve', $plan) }}">
                    @csrf
                    <button type="submit" class="btn accent">اعتماد الخطة</button>
                </form>
            @endif
            <a href="{{ route('management.education') }}" class="btn glass">العودة للتربية</a>
        </div>
    </div>

    <div class="bento">
        @if($plan->review_comments)
            <div class="s12 card bg-amber-50/70 border-amber-400/50 text-xs">
                <strong>ملاحظات المراجعة وإعادة التعديل (§28):</strong> {{ $plan->review_comments }}
            </div>
        @endif

        <section class="s5 card space-y-3">
            <h2 class="text-base font-bold">إضافة هدف تربوي للخطة (§26)</h2>
            <form method="POST" action="{{ route('management.plans.objectives.store', $plan) }}" class="space-y-2 text-xs">
                @csrf
                <select name="educational_aspect_id" class="glass-input" required>
                    @foreach($aspects as $a)<option value="{{ $a->id }}">{{ $a->name_ar }}</option>@endforeach
                </select>
                <input type="text" name="title_ar" placeholder="عنوان الهدف التربوي المراد قياسه" class="glass-input" required>
                <div class="grid grid-cols-3 gap-2">
                    <input type="number" step="0.5" name="target_value" value="10" class="glass-input" required>
                    <select name="measurement_unit" class="glass-input">
                        <option value="hours">ساعات</option>
                        <option value="sessions">فقرات</option>
                        <option value="rate_pct">نسبة %</option>
                        <option value="count">عدد</option>
                    </select>
                    <input type="text" name="indicator_ar" placeholder="المؤشر" class="glass-input">
                </div>
                <button type="submit" class="btn dark w-full">إضافة الهدف</button>
            </form>

            @if($plan->status === 'submitted')
                <form method="POST" action="{{ route('management.plans.return', $plan) }}" class="flex gap-2 pt-2 border-t border-black/10 text-xs">
                    @csrf
                    <input type="text" name="review_comments" placeholder="ملاحظة لإعادة الخطة للتعديل..." class="glass-input flex-1" required>
                    <button type="submit" class="btn danger sm">إعادة للتعديل</button>
                </form>
            @endif
        </section>

        <section class="s7 card space-y-3">
            <h2 class="text-base font-bold">إضافة بند نشاط / تدريب للخطة (§26)</h2>
            <form method="POST" action="{{ route('management.plans.items.store', $plan) }}" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                @csrf
                <input type="text" name="title_ar" placeholder="عنوان النشاط أو التدريب المخطط" class="glass-input sm:col-span-2" required>
                <select name="primary_aspect_id" class="glass-input" required>
                    @foreach($aspects as $a)<option value="{{ $a->id }}">{{ $a->name_ar }}</option>@endforeach
                </select>
                <select name="plan_objective_id" class="glass-input">
                    <option value="">ربط بهدف الخطة (اختياري)</option>
                    @foreach($plan->objectives as $obj)<option value="{{ $obj->id }}">{{ $obj->title_ar }}</option>@endforeach
                </select>
                <select name="activity_template_id" class="glass-input">
                    <option value="">من بنك القوالب (اختياري)</option>
                    @foreach($templates as $tpl)<option value="{{ $tpl->id }}">{{ $tpl->title_ar }}</option>@endforeach
                </select>
                <div class="grid grid-cols-3 gap-1">
                    <input type="number" name="required_count" value="1" min="1" title="التكرار" class="glass-input">
                    <input type="number" name="duration_minutes" value="35" min="10" title="المدة د" class="glass-input">
                    <select name="priority" class="glass-input"><option value="high">عالية</option><option value="medium" selected>متوسطة</option><option value="low">منخفضة</option></select>
                </div>
                <input type="number" name="secondary_weight" min="0" max="100" placeholder="وزن الجانب الثانوي (<=100%)" class="glass-input">
                <button type="submit" class="btn accent w-full">إضافة بند للخطة</button>
            </form>
        </section>

        {{-- M15 Plan to Calendar Projection Draft & Commit (§29) --}}
        @if($features->isEnabled('M15', $plan->unit_id))
            <section class="s12 card space-y-3">
                <h2 class="text-lg font-bold">إسقاط الخطة على التقويم والاجتماعات (M15 · §29)</h2>
                <form method="POST" action="{{ route('management.plans.projection.preview', $plan) }}" class="flex flex-wrap items-end gap-2 text-xs">
                    @csrf
                    <div><label class="block font-bold mb-1">من تاريخ</label><input type="date" name="from_date" value="{{ now()->toDateString() }}" class="glass-input" required></div>
                    <div><label class="block font-bold mb-1">إلى تاريخ</label><input type="date" name="to_date" value="{{ now()->addMonths(2)->toDateString() }}" class="glass-input" required></div>
                    <button type="submit" class="btn dark">معاينة مسودة التوزيع التلقائي</button>
                </form>

                @if(!empty($projectionPreview))
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div class="pcard space-y-2">
                            <strong class="block text-sm text-[var(--green)]">فقرات مقترحة للإسقاط ({{ count($projectionPreview['scheduled'] ?? []) }})</strong>
                            @foreach(($projectionPreview['scheduled'] ?? []) as $sc)
                                <div class="py-1 border-b border-black/5">{{ $sc['title_ar'] }} → {{ $sc['meeting_title'] }} ({{ $sc['starts_at'] }})</div>
                            @endforeach
                            @if(!empty($projectionPreview['scheduled']))
                                <form method="POST" action="{{ route('management.plans.projection.commit', $plan) }}">
                                    @csrf
                                    <input type="hidden" name="allocations_json" value="{{ json_encode($projectionPreview['scheduled']) }}">
                                    <button type="submit" class="btn accent sm w-full">اعتماد الإسقاط وتوليد فقرات الاجتماعات والمهام</button>
                                </form>
                            @endif
                        </div>
                        <div class="pcard space-y-2">
                            <strong class="block text-sm text-red-700">بنود متعذرة أو متعارضة ({{ count($projectionPreview['blocked'] ?? []) }})</strong>
                            @foreach(($projectionPreview['blocked'] ?? []) as $bl)
                                <div class="py-1 border-b border-black/5">{{ $bl['item']->title_ar ?? 'بند' }} — <span class="text-red-700">{{ $bl['reason'] }}</span></div>
                            @endforeach
                        </div>
                    </div>
                @endif
            </section>
        @endif

        <section class="s12 card space-y-3">
            <h2 class="text-lg font-bold">بنود الخطة ومتابعة التنفيذ ({{ $plan->items->count() }})</h2>
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>البند</th><th>الجانب</th><th>الأولوية</th><th>مطلوب / مجدول / منفذ</th></tr></thead>
                    <tbody>
                        @forelse($plan->items as $it)
                            <tr>
                                <td><strong>{{ $it->title_ar }}</strong></td>
                                <td>{{ $it->primaryAspect?->name_ar }}</td>
                                <td>{{ $it->priority }}</td>
                                <td class="tabular">{{ $it->required_count }} / {{ $it->scheduled_count }} / <strong>{{ $it->executed_count }}</strong></td>
                            </tr>
                        @empty
                            <tr><td colspan="4" class="text-center text-[var(--muted)]">لم تُضف بنود لهذه الخطة بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
