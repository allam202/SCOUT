@php
    $navItems = [
        ['label' => 'قمرة القيادة اليومية', 'href' => route('leader.index'), 'active' => false, 'icon' => '🧭'],
        ['label' => 'المهام والتكليفات', 'href' => route('leader.tasks'), 'active' => true, 'icon' => '✓'],
        ['label' => 'الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => false, 'icon' => '🪪'],
    ];
@endphp

<x-layouts.glass title="المهام والتكليفات" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>سجل المهام والتكليفات (M16 / M17)</h1>
            <p class="page-sub">استلام المهام، الإتمام، الاعتذار الموثّق، أو التحويل إلى قائد بديل مع حفظ الأثر.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s12 card space-y-3">
            @forelse($tasks as $task)
                <div class="pcard space-y-3 text-xs">
                    <div class="flex flex-wrap justify-between gap-2">
                        <div>
                            <strong class="text-sm block">{{ $task->title_ar }}</strong>
                            <span class="text-[var(--muted)]">المكلّف: {{ $task->assignee?->full_name_ar ?? '—' }} · {{ $task->unit?->name_ar ?? '' }}</span>
                        </div>
                        <span class="status {{ $task->status->value === 'approved_completed' ? 'on' : 'warn' }}">{{ $task->status->label() }}</span>
                    </div>

                    <div class="flex flex-wrap gap-2">
                        <form method="POST" action="{{ route('leader.tasks.update', $task) }}">
                            @csrf
                            <input type="hidden" name="action" value="confirm">
                            <button type="submit" class="btn glass sm">تأكيد البدء</button>
                        </form>
                        <form method="POST" action="{{ route('leader.tasks.update', $task) }}">
                            @csrf
                            <input type="hidden" name="action" value="complete">
                            <button type="submit" class="btn accent sm">إتمام المهمة</button>
                        </form>
                        <form method="POST" action="{{ route('leader.tasks.update', $task) }}" class="flex gap-1">
                            @csrf
                            <input type="hidden" name="action" value="apologize">
                            <input type="text" name="reason" placeholder="سبب الاعتذار..." class="glass-input !py-1 w-40" required>
                            <button type="submit" class="btn danger sm">اعتذار</button>
                        </form>
                        <form method="POST" action="{{ route('leader.tasks.update', $task) }}" class="flex gap-1">
                            @csrf
                            <input type="hidden" name="action" value="reassign">
                            <select name="new_assignee_id" class="glass-input !py-1 w-36">
                                @foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach
                            </select>
                            <input type="text" name="reason" value="تحويل للبديل" class="glass-input !py-1 w-28">
                            <button type="submit" class="btn dark sm">تحويل بديل</button>
                        </form>
                    </div>
                </div>
            @empty
                <p class="text-sm text-[var(--muted)]">لا توجد مهام مسجلة حالياً.</p>
            @endforelse
        </section>
    </div>
</x-layouts.glass>
