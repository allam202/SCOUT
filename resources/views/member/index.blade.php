@php
    $navItems = [
        ['label' => 'رحلتي الكشفية وبطاقتي', 'href' => route('member.index'), 'active' => true, 'icon' => '⚜'],
    ];
    $unitId = $membership?->unit_id;
@endphp

<x-layouts.glass title="بوابة الكشاف والفرد" activePortal="member" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>أهلاً بك يا {{ $person?->full_name_ar ?? $user->name }}</h1>
            <p class="page-sub">{{ $membership?->unit?->name_ar ?? 'عضو كشفي' }} · {{ $membership?->smallTeam?->name_ar ?? '' }}</p>
        </div>
    </div>

    <div class="bento">
        @if($card && $features->isEnabled('M04', $unitId))
            <section class="s5">
                <x-glass.hanging-card
                    :person="$person"
                    :card="$card"
                    :qrDataUri="$cardQrDataUri ?? null"
                    :unitName="$membership?->unit?->name_ar ?? '—'"
                    :stageName="$membership?->unit?->stage?->name_ar ?? '—'"
                    :roleTitle="$user->hasRole('patrol_leader') ? 'عريف طليعة' : 'عضو كشفي'" />
            </section>
        @endif

        <section class="{{ $card && $features->isEnabled('M04', $unitId) ? 's7' : 's12' }} card space-y-4">
            @if($features->isEnabled('M10', $unitId))
                <div class="pcard space-y-2 text-xs">
                    <strong class="text-sm block">تسجيل الحضور بالرمز المؤقت (M10)</strong>
                    <form method="POST" action="{{ route('member.check-in') }}" class="flex flex-wrap gap-2">
                        @csrf
                        <select name="attendance_session_id" class="glass-input flex-1">
                            @foreach($upcomingMeetings->filter(fn($m) => $m->attendanceSession?->status === 'open') as $m)
                                <option value="{{ $m->attendanceSession->id }}">{{ $m->title_ar }}</option>
                            @endforeach
                        </select>
                        <input type="text" name="temp_code" placeholder="أدخل الرمز الميداني" class="glass-input w-40" required>
                        <button type="submit" class="btn accent sm">تسجيل حضوري</button>
                    </form>
                </div>
            @endif

            @if($features->isEnabled('M18', $unitId))
                <div class="space-y-2">
                    <h2 class="text-base font-bold">رحلتي والمهارات ({{ $progress->count() }})</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        @foreach($progress as $pr)
                            <div class="pcard flex justify-between">
                                <span>{{ $pr->skill?->title_ar }}</span>
                                <span class="status {{ $pr->current_status === 'mastered' ? 'on' : 'warn' }}">{{ $pr->current_status }}</span>
                            </div>
                        @endforeach
                    </div>

                    <form method="POST" action="{{ route('member.self-assess') }}" class="pcard space-y-2 text-xs">
                        @csrf
                        <strong>إرسال تقييم ذاتي لمهارة (يراجعه القائد)</strong>
                        <select name="skill_id" class="glass-input">
                            @foreach($skills as $sk)<option value="{{ $sk->id }}">{{ $sk->title_ar }}</option>@endforeach
                        </select>
                        <input type="text" name="evidence_notes" placeholder="اكتب ما نفذته لإثبات المهارة..." class="glass-input" required>
                        <button type="submit" class="btn glass w-full">إرسال للقائد للمراجعة</button>
                    </form>
                </div>
            @endif
        </section>

        @if($features->isEnabled('M22', $unitId) && $openCamps->isNotEmpty())
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">المعسكرات والرحلات المفتوحة للتسجيل</h2>
                @foreach($openCamps as $camp)
                    <div class="pcard flex justify-between items-center text-xs">
                        <div>
                            <strong class="text-sm block">{{ $camp->title_ar }}</strong>
                            <span>{{ $camp->starts_at?->format('Y-m-d') }}</span>
                        </div>
                        <form method="POST" action="{{ route('member.camps.register', $camp) }}">
                            @csrf
                            <button type="submit" class="btn accent sm">تسجيل</button>
                        </form>
                    </div>
                @endforeach
            </section>
        @endif

        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">سجل حضوري وطلبات البطاقة والبيانات (§15.1)</h2>
            @if($card && $features->isEnabled('M04', $unitId))
                <div class="flex flex-wrap gap-2">
                    <a href="{{ route('cards.print', $card) }}" target="_blank" class="btn glass sm">نسخة البطاقة للطباعة</a>
                    @if(($card->status->value ?? $card->status) === 'active')
                        <form method="POST" action="{{ route('member.cards.report-lost', $card) }}" onsubmit="return confirm('هل أنت متأكد من الإبلاغ عن فقدان بطاقتك وإيقافها فوراً؟');">
                            @csrf
                            <button type="submit" class="btn danger sm">الإبلاغ عن بطاقة مفقودة</button>
                        </form>
                    @endif
                </div>
            @endif

            <form method="POST" action="{{ route('member.requests.correction') }}" class="flex gap-2 text-xs">
                @csrf
                <input type="text" name="details" placeholder="طلب تصحيح بيانات شخصية (يرسل لقائد الوحدة)..." class="glass-input flex-1" required>
                <button type="submit" class="btn dark sm">إرسال</button>
            </form>

            <div class="space-y-1 text-xs max-h-40 overflow-y-auto">
                @forelse($attendanceHistory as $ah)
                    <div class="pcard flex justify-between">
                        <span>{{ $ah->session?->meeting?->title_ar ?? 'لقاء' }}</span>
                        <span class="status {{ $ah->status->value === 'present_on_time' ? 'on' : 'warn' }}">{{ $ah->status->label() }}</span>
                    </div>
                @empty
                    <span class="text-[var(--muted)]">لا يوجد سجل حضور بعد.</span>
                @endforelse
            </div>
        </section>

        @if($membership?->smallTeam)
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-lg font-bold">مساحة الفريق الصغير: {{ $membership->smallTeam->name_ar }} (§15.4)</h2>
                <p class="text-[var(--muted)]">الشعار: {{ $membership->smallTeam->slogan ?: '—' }} · الصيحة: {{ $membership->smallTeam->chant ?: '—' }}</p>
                <div class="flex flex-wrap gap-1">
                    @foreach($membership->smallTeam->currentMemberships as $tm)
                        <span class="badge">{{ $tm->person?->first_name_ar }}</span>
                    @endforeach
                </div>
                @if($user->hasAnyRole(['patrol_leader', 'patrol_deputy']))
                    <form method="POST" action="{{ route('member.patrol.tasks.store') }}" class="space-y-2 pt-2 border-t border-black/10">
                        @csrf
                        <strong>مقترح عريف الطليعة / رئيس السداسية (تحت إشراف القائد)</strong>
                        <input type="text" name="title_ar" placeholder="مقترح اجتماع طليعة أو توزيع مهمة بسيطة" class="glass-input" required>
                        <button type="submit" class="btn glass sm w-full">إرسال المقترح للمشرف البالغ</button>
                    </form>
                @endif
            </section>
        @endif

        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">بلاغ سري للحماية والأمان (Safeguarding)</h2>
            <p class="text-xs text-[var(--muted)]">يصل هذا البلاغ بسرية تامة إلى مسؤول الحماية المعتمد فقط.</p>
            <form method="POST" action="{{ route('safeguarding.store') }}" class="space-y-2 text-xs">
                @csrf
                <input type="text" name="summary" placeholder="ملخص الموضوع..." class="glass-input" required>
                <input type="hidden" name="severity" value="high">
                <textarea name="confidential_details" rows="2" placeholder="التفاصيل السرية..." class="glass-input" required></textarea>
                <button type="submit" class="btn danger w-full">إرسال بلاغ حماية سري</button>
            </form>
        </section>
    </div>
</x-layouts.glass>
