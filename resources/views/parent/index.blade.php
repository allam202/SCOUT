@php
    $navItems = [
        ['label' => 'ملخص الأبناء والمتابعة', 'href' => route('parent.index'), 'active' => true, 'icon' => '👨‍👧‍👦'],
    ];
    if ($features->isEnabled('M28')) {
        $navItems[] = ['label' => 'السداد والرسوم (Checkout)', 'href' => route('parent.checkout'), 'active' => false, 'icon' => '💳'];
    }
@endphp

<x-layouts.glass title="بوابة ولي الأمر" activePortal="parent" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>مرحباً {{ $guardian?->full_name_ar ?? auth()->user()->name }}</h1>
            <p class="page-sub">متابعة الأبناء الموثّقين، الحضور، الموافقات، التحديثات الصحية، والمدفوعات الموحدة.</p>
        </div>
        @if($features->isEnabled('M28'))
            <a href="{{ route('parent.checkout') }}" class="btn accent">سداد المستحقات ({{ $openDues->count() }})</a>
        @endif
    </div>

    <div class="bento">
        <section class="s12 card space-y-3">
            <h2 class="text-base font-bold">الأبناء المرتبطون بحسابك</h2>
            <div class="flex flex-wrap gap-2">
                @forelse($children as $child)
                    <a href="{{ route('parent.index', ['child' => $child->id]) }}"
                       class="btn {{ $selectedChild?->id === $child->id ? 'dark' : 'glass' }} sm">
                        {{ $child->full_name_ar }} · {{ $child->currentMembership?->unit?->name_ar ?? '—' }}
                    </a>
                @empty
                    <span class="text-sm text-[var(--muted)]">لا يوجد أبناء موثّقون على هذا الحساب حالياً.</span>
                @endforelse
            </div>
        </section>

        @if($selectedChild)
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">سجل حضور {{ $selectedChild->full_name_ar }}</h2>
                <div class="space-y-2 text-xs">
                    @forelse($childAttendance as $rec)
                        <div class="pcard flex justify-between">
                            <span>{{ $rec->session?->meeting?->title_ar ?? 'لقاء' }}</span>
                            <span class="status {{ in_array($rec->status->value, ['present_on_time', 'absent_excused', 'exempt'], true) ? 'on' : 'warn' }}">{{ $rec->status->label() }}</span>
                        </div>
                    @empty
                        <p class="text-[var(--muted)]">لا توجد سجلات حضور بعد.</p>
                    @endforelse
                </div>

                @if($openSessions->isNotEmpty())
                    <form method="POST" action="{{ route('parent.excuses.store') }}" class="space-y-2 pt-3 border-t border-black/10 text-xs">
                        @csrf
                        <input type="hidden" name="person_id" value="{{ $selectedChild->id }}">
                        <strong>تقديم عذر غياب لاجتماع</strong>
                        <select name="attendance_session_id" class="glass-input">
                            @foreach($openSessions as $sess)
                                <option value="{{ $sess->id }}">{{ $sess->meeting?->title_ar }}</option>
                            @endforeach
                        </select>
                        <input type="text" name="reason" placeholder="سبب الغياب..." class="glass-input" required>
                        <button type="submit" class="btn glass w-full">إرسال العذر</button>
                    </form>
                @endif
            </section>

            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">الموافقات والبيانات الصحية الآمنة</h2>
                <form method="POST" action="{{ route('parent.consents.respond') }}" class="space-y-2 text-xs">
                    @csrf
                    <input type="hidden" name="child_person_id" value="{{ $selectedChild->id }}">
                    <select name="consent_type" class="glass-input">
                        <option value="camp">موافقة معسكر/رحلة</option>
                        <option value="media_publish">موافقة التصوير والنشر الآمن</option>
                        <option value="medical_transport">إقرار الإسعاف والطوارئ</option>
                    </select>
                    <select name="status" class="glass-input">
                        <option value="approved">موافق</option>
                        <option value="rejected">غير موافق</option>
                    </select>
                    <input type="text" name="conditions" placeholder="شروط أو ملاحظات خاصة (اختياري)" class="glass-input">
                    <button type="submit" class="btn accent w-full">توثيق الموافقة</button>
                </form>

                <hr class="border-black/10">
                <form method="POST" action="{{ route('parent.health.propose') }}" class="space-y-2 text-xs">
                    @csrf
                    <input type="hidden" name="child_person_id" value="{{ $selectedChild->id }}">
                    <strong>اقتراح تحديث الحالة الصحية (يخضع لمراجعة القائد)</strong>
                    <input type="text" name="allergies" value="{{ $selectedChild->healthRecord?->allergies }}" placeholder="الحساسية الغذائية أو الدوائية" class="glass-input">
                    <input type="text" name="emergency_contact_phone" value="{{ $selectedChild->healthRecord?->emergency_contact_phone }}" placeholder="هاتف الطوارئ" class="glass-input">
                    <button type="submit" class="btn glass w-full">إرسال التحديث للمراجعة</button>
                </form>
            </section>

            @if($features->isEnabled('M35'))
                <section class="s12 card space-y-3">
                    <h2 class="text-lg font-bold">الإعلانات والتواصل الرسمي مع القادة</h2>
                    @foreach(($announcements ?? collect()) as $ann)
                        <form method="POST" action="{{ route('announcements.read', $ann) }}" class="pcard flex flex-wrap justify-between items-center gap-2 text-xs">
                            @csrf
                            <div>
                                <strong class="block">{{ $ann->title_ar }}</strong>
                                <span class="text-[var(--muted)]">{{ $ann->body_ar }}</span>
                            </div>
                            @if($ann->requires_read_receipt)
                                <button type="submit" class="btn glass sm">تأكيد القراءة</button>
                            @endif
                        </form>
                    @endforeach
                    <form method="POST" action="{{ route('parent.threads.store') }}" class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        @csrf
                        <input type="hidden" name="child_person_id" value="{{ $selectedChild->id }}">
                        <input type="text" name="subject" placeholder="عنوان الرسالة" class="glass-input" required>
                        <input type="text" name="body" placeholder="نص الاستفسار أو الملاحظة..." class="glass-input" required>
                        <button type="submit" class="btn dark">إرسال للقيادة</button>
                    </form>
                    @foreach($threads as $th)
                        <div class="pcard text-xs space-y-1">
                            <strong>{{ $th->subject }} ({{ $th->status }})</strong>
                            @foreach($th->messages as $msg)
                                <div class="text-[var(--muted)]">{{ $msg->sender?->name }}: {{ $msg->body }}</div>
                            @endforeach
                        </div>
                    @endforeach
                </section>
            @endif
        @endif
    </div>
</x-layouts.glass>
