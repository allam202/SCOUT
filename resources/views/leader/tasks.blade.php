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
            <h2 class="text-base font-bold">إنشاء مهمة وتكليف يدوي جديد (§31)</h2>
            <form method="POST" action="{{ route('leader.tasks.store') }}" class="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                @csrf
                <input type="text" name="title_ar" placeholder="عنوان المهمة..." class="glass-input sm:col-span-2" required>
                <select name="assignee_person_id" class="glass-input" required>
                    @foreach($people as $p)<option value="{{ $p->id }}">{{ $p->full_name_ar }}</option>@endforeach
                </select>
                <input type="datetime-local" name="due_at" class="glass-input" required>
                <div class="flex gap-1">
                    <select name="priority" class="glass-input w-24"><option value="high">عاجل</option><option value="medium" selected>عادي</option></select>
                    <button type="submit" class="btn accent sm">إسناد</button>
                </div>
            </form>
        </section>

        <section class="s12 card space-y-3">
            @forelse($tasks as $task)
                <div class="pcard space-y-3 text-xs">
                    <div class="flex flex-wrap justify-between gap-2">
                        <div>
                            <strong class="text-sm block">{{ $task->title_ar }}</strong>
                            <span class="text-[var(--muted)]">المكلّف: {{ $task->assignee?->full_name_ar ?? '—' }} · {{ $task->unit?->name_ar ?? '' }} · نوع: {{ $task->task_kind }}</span>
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

                    @if($task->source_type === 'meeting_segment' && $task->task_kind === 'prep')
                        @php $prep = $task->preparation; @endphp
                        <form method="POST" action="{{ route('leader.tasks.preparation', $task) }}" class="p-3 rounded-xl bg-white/50 space-y-2 border border-black/10">
                            @csrf
                            <strong>نموذج التحضير الميداني للفقرة (§31): {{ $prep?->status ?? 'draft' }}</strong>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input type="text" name="objective_ar" value="{{ $prep?->objective_ar }}" placeholder="الهدف التربوي للفقرة" class="glass-input" required>
                                <input type="text" name="items_to_bring" value="{{ $prep?->items_to_bring }}" placeholder="ما يجب إحضاره من الكشافين" class="glass-input">
                            </div>
                            <textarea name="execution_steps" rows="2" placeholder="التمهيد، تقسيم الأفراد، وخطوات التنفيذ..." class="glass-input" required>{{ $prep?->execution_steps }}</textarea>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input type="text" name="safety_precautions" value="{{ $prep?->safety_precautions }}" placeholder="احتياطات السلامة" class="glass-input">
                                <input type="text" name="alternatives" value="{{ $prep?->alternatives }}" placeholder="بدائل الطقس والمكان" class="glass-input">
                            </div>
                            <button type="submit" class="btn glass sm">حفظ وإرسال التحضير للمراجعة</button>
                        </form>
                        @if($prep && $prep->status === 'submitted')
                            <form method="POST" action="{{ route('leader.preparations.review', $prep) }}" class="flex gap-2">
                                @csrf
                                <button type="submit" name="decision" value="ready" class="btn accent sm">اعتماد جاهزية التحضير</button>
                                <button type="submit" name="decision" value="needs_revision" class="btn danger sm">إعادة للتعديل</button>
                            </form>
                        @endif
                    @endif
                </div>
            @empty
                <p class="text-sm text-[var(--muted)]">لا توجد مهام مسجلة حالياً.</p>
            @endforelse
        </section>
    </div>
</x-layouts.glass>
