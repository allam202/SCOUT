@php
    $navItems = [
        ['label' => 'قمرة القيادة اليومية', 'href' => route('leader.index'), 'active' => false, 'icon' => '🧭'],
        ['label' => 'التنفيذ الحي والحضور', 'href' => route('leader.meetings.live', $meeting), 'active' => true, 'icon' => '⏱'],
        ['label' => 'المهام والتكليفات', 'href' => route('leader.tasks'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => false, 'icon' => '🪪'],
    ];
    $unitId = $meeting->unit_id;
@endphp

<x-layouts.glass :title="'التنفيذ الحي: ' . $meeting->title_ar" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>{{ $meeting->title_ar }}</h1>
            <p class="page-sub">{{ $meeting->unit?->name_ar }} · <span class="tabular">{{ $meeting->starts_at?->format('Y-m-d H:i') }}</span> · الحالة: <strong>{{ $meeting->status->value }}</strong></p>
        </div>
        <div class="page-actions">
            @if(! $session && $features->isEnabled('M07', $unitId))
                <form method="POST" action="{{ route('leader.meetings.open-attendance', $meeting) }}">
                    @csrf
                    <button type="submit" class="btn accent">فتح جلسة الحضور الميداني</button>
                </form>
            @elseif($session && $session->status === 'open')
                <form method="POST" action="{{ route('leader.attendance.close', $session) }}">
                    @csrf
                    <button type="submit" class="btn dark">إغلاق جلسة الحضور وتثبيت الغياب</button>
                </form>
            @endif
            @if(! in_array($meeting->status->value, ['closed', 'cancelled'], true))
                <form method="POST" action="{{ route('leader.meetings.close', $meeting) }}">
                    @csrf
                    <button type="submit" class="btn glass">إغلاق الاجتماع وإصدار التقرير (§35)</button>
                </form>
            @endif
        </div>
    </div>

    <div class="bento">
        @if($session)
            <section class="s7 card space-y-4">
                @if(session('lost_card_alarm'))
                    <div class="p-3 rounded-2xl bg-red-600 text-white border border-red-700 font-bold text-xs animate-pulse">
                        🚨 تنبيه أمني عاجل: {{ session('lost_card_alarm') }}
                    </div>
                @endif

                <div class="flex items-center justify-between flex-wrap gap-2">
                    <h2 class="text-lg font-bold">الحضور المتعدد والماسح الحي (يدوي / QR / NFC / رمز مؤقت / عريف)</h2>
                    @if($session->temp_code)
                        <span class="badge accent mono-id">رمز الحضور المؤقت (M10): {{ $session->temp_code }}</span>
                    @endif
                </div>

                @if($session->status === 'open')
                    {{-- Live Camera QR + Android Chrome Web NFC + USB HID Scanner Console --}}
                    <div
                        class="pcard space-y-3 text-xs"
                        data-scanner-root
                        data-scanner-mode="attendance"
                        data-attendance-url="{{ route('leader.attendance.record', $session) }}"
                        data-decode-url="{{ route('cards.decode-qr') }}"
                    >
                        <div class="flex items-center justify-between flex-wrap gap-2">
                            <strong class="text-sm">ماسح الحضور الحي المباشر (QR بالكاميرا / NFC / قارئ USB)</strong>
                            <div class="flex flex-wrap gap-1.5">
                                @if($features->isEnabled('M08', $unitId))
                                    <button type="button" data-qr-scanner-btn class="btn accent sm">📷 تشغيل كاميرا QR</button>
                                @endif
                                @if($features->isEnabled('M09', $unitId))
                                    <button type="button" data-nfc-scanner-btn class="btn dark sm">📡 مسح NFC (Chrome Android)</button>
                                @endif
                            </div>
                        </div>

                        <div data-video-wrap hidden class="p-3 rounded-2xl bg-black/85 text-white space-y-2 text-center">
                            <video class="mx-auto rounded-xl max-h-56 w-auto" playsinline muted></video>
                            <button type="button" data-qr-stop-btn class="btn danger sm">إيقاف الكاميرا</button>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                            <select data-hid-method class="glass-input">
                                @if($features->isEnabled('M08', $unitId))<option value="qr">قراءة QR (كاميرا/USB)</option>@endif
                                @if($features->isEnabled('M09', $unitId))<option value="nfc">قراءة NFC</option>@endif
                            </select>
                            <select data-scan-direction class="glass-input">
                                <option value="in">دخول</option>
                                <option value="out">انصراف</option>
                            </select>
                            <input
                                type="text"
                                data-hid-input
                                placeholder="وجّه قارئ USB هنا أو الصق رمز البطاقة واضغط Enter..."
                                class="glass-input mono-id sm:col-span-2"
                            >
                        </div>
                        <div class="flex justify-end">
                            <button type="button" data-hid-submit class="btn glass sm">تسجيل القراءة الآن</button>
                        </div>

                        <div data-scanner-status hidden></div>
                        <div data-scan-log class="space-y-1.5 max-h-40 overflow-y-auto"></div>
                    </div>

                    {{-- Traditional / Manual / Patrol / Temp Code Submission --}}
                    <form method="POST" action="{{ route('leader.attendance.record', $session) }}" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        @csrf
                        <div class="field">
                            <label class="block font-bold mb-1">وسيلة التسجيل اليدوي / البديل</label>
                            <select name="method" class="glass-input">
                                @if($features->isEnabled('M07', $unitId))<option value="manual">يدوي من القائد (M07)</option>@endif
                                @if($features->isEnabled('M08', $unitId))<option value="qr">إدخال رمز QR (M08)</option>@endif
                                @if($features->isEnabled('M09', $unitId))<option value="nfc">إدخال معرّف NFC (M09)</option>@endif
                                @if($features->isEnabled('M10', $unitId))<option value="temp_code">الرمز المؤقت (M10)</option>@endif
                                <option value="patrol_bulk">حصر عريف الطليعة</option>
                            </select>
                        </div>
                        <div class="field">
                            <label class="block font-bold mb-1">الفرد (للتسجيل اليدوي / العريف)</label>
                            <select name="person_id" class="glass-input">
                                <option value="">— اختياري عند المسح ببطاقة —</option>
                                @foreach($rosterMembers as $m)
                                    <option value="{{ $m->id }}">{{ $m->full_name_ar }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="field">
                            <label class="block font-bold mb-1">رمز QR أو NFC UID (عند الإدخال النصي)</label>
                            <input type="text" name="card_identifier" placeholder="QR token أو NFC UID" class="glass-input mono-id">
                        </div>
                        <div class="field">
                            <label class="block font-bold mb-1">الرمز المؤقت أو الاتجاه</label>
                            <div class="flex gap-2">
                                <input type="text" name="temp_code" placeholder="الرمز المؤقت" class="glass-input mono-id">
                                <select name="direction" class="glass-input w-24"><option value="in">دخول</option><option value="out">انصراف</option></select>
                            </div>
                        </div>
                        <div class="sm:col-span-2">
                            <button type="submit" class="btn accent w-full">تثبيت حركة الحضور</button>
                        </div>
                    </form>

                    {{-- Bulk Controls for All Remaining Unresolved Members --}}
                    @php
                        $unresolvedCount = $session->records->filter(fn ($r) => $r->expected && ($r->status->value ?? $r->status) === 'unresolved')->count();
                    @endphp
                    <div class="pcard space-y-2.5 text-xs">
                        <div class="flex items-center justify-between flex-wrap gap-2">
                            <strong>تحديد حالة جميع المتبقين غير المحسومين ({{ $unresolvedCount }} عضو)</strong>
                            <div class="flex flex-wrap gap-1.5">
                                <form method="POST" action="{{ route('leader.attendance.mark-remaining', $session) }}">
                                    @csrf
                                    <input type="hidden" name="status" value="absent_unexcused">
                                    <input type="hidden" name="reason" value="تحديد جميع المتبقين غائبين بدون عذر">
                                    <button type="submit" class="btn danger sm">تحديد كل المتبقين غائبين بدون عذر</button>
                                </form>
                                <form method="POST" action="{{ route('leader.attendance.mark-remaining', $session) }}">
                                    @csrf
                                    <input type="hidden" name="status" value="present_on_time">
                                    <input type="hidden" name="reason" value="تحضير جميع المتبقين">
                                    <button type="submit" class="btn accent sm">تحديد كل المتبقين حاضرين</button>
                                </form>
                                <form method="POST" action="{{ route('leader.attendance.mark-remaining', $session) }}">
                                    @csrf
                                    <input type="hidden" name="status" value="exempt">
                                    <input type="hidden" name="reason" value="إعفاء جماعي للمتبقين">
                                    <button type="submit" class="btn glass sm">تحديد كل المتبقين معفيين</button>
                                </form>
                            </div>
                        </div>
                        <form method="POST" action="{{ route('leader.attendance.mark-remaining', $session) }}" class="flex flex-wrap gap-2 items-center">
                            @csrf
                            <input type="hidden" name="status" value="absent_excused">
                            <input type="text" name="reason" placeholder="سبب العذر الجماعي للمتبقين (مثلاً: ارتباط دراسي / ظرف مناخي)..." class="glass-input flex-1" required>
                            <button type="submit" class="btn glass sm">تحديد كل المتبقين غائبين بعذر</button>
                        </form>
                    </div>
                @endif

                <div class="glass-table-wrap">
                    <table class="glass-table text-xs">
                        <thead><tr><th>العضو</th><th>الحالة</th><th>الوسيلة / الدخول</th><th>إجراء سريع وتصحيح مسبب (§38)</th></tr></thead>
                        <tbody>
                            @foreach($session->records as $rec)
                                <tr>
                                    <td><strong>{{ $rec->person?->full_name_ar }}</strong></td>
                                    <td>
                                        <span
                                            data-member-status="{{ $rec->person_id }}"
                                            class="status {{ in_array($rec->status->value, ['present_on_time', 'absent_excused', 'exempt'], true) ? 'on' : ($rec->status->value === 'late' ? 'warn' : 'late') }}"
                                        >
                                            {{ $rec->status->label() }}
                                        </span>
                                    </td>
                                    <td class="tabular">{{ $rec->check_in_method ?? '—' }} · {{ $rec->checked_in_at?->format('H:i') ?? '—' }}</td>
                                    <td class="space-y-1.5">
                                        <div class="flex flex-wrap gap-1">
                                            <form method="POST" action="{{ route('leader.attendance.correct', $rec) }}">
                                                @csrf
                                                <input type="hidden" name="status" value="present_on_time">
                                                <input type="hidden" name="reason" value="تحضير يدوي سريع">
                                                <button type="submit" class="btn accent sm">حاضر</button>
                                            </form>
                                            <form method="POST" action="{{ route('leader.attendance.correct', $rec) }}">
                                                @csrf
                                                <input type="hidden" name="status" value="absent_excused">
                                                <input type="hidden" name="reason" value="غائب بعذر مقبول من القائد">
                                                <button type="submit" class="btn glass sm">غائب بعذر</button>
                                            </form>
                                            <form method="POST" action="{{ route('leader.attendance.correct', $rec) }}">
                                                @csrf
                                                <input type="hidden" name="status" value="absent_unexcused">
                                                <input type="hidden" name="reason" value="غائب بدون عذر">
                                                <button type="submit" class="btn danger sm">غائب</button>
                                            </form>
                                        </div>
                                        <form method="POST" action="{{ route('leader.attendance.correct', $rec) }}" class="flex gap-1">
                                            @csrf
                                            <select name="status" class="glass-input !py-1 w-28">
                                                <option value="present_on_time">حاضر</option>
                                                <option value="late">متأخر</option>
                                                <option value="absent_excused">غائب بعذر</option>
                                                <option value="absent_unexcused">غائب بدون عذر</option>
                                                <option value="left_early">غادر مبكراً</option>
                                                <option value="exempt">معفى</option>
                                            </select>
                                            <input type="text" name="reason" placeholder="اكتب العذر أو السبب..." class="glass-input !py-1 w-28" required>
                                            <button type="submit" class="btn glass sm">اعتماد</button>
                                        </form>
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                @if($session->status === 'open')
                    <form method="POST" action="{{ route('leader.attendance.sync-offline', $session) }}" class="pt-2 border-t border-black/10 flex gap-2 text-xs">
                        @csrf
                        <input type="text" name="scans_json" placeholder='مزامنة دون اتصال JSON: [{"method":"manual","person_id":1}]' class="glass-input flex-1">
                        <button type="submit" class="btn dark sm">مزامنة الحضور دون اتصال</button>
                    </form>
                @endif
            </section>

            <section class="s5 card space-y-4">
                <h2 class="text-lg font-bold">التمام والتحقق من تسليم القُصّر</h2>
                <form method="POST" action="{{ route('leader.meetings.roll-call', $meeting) }}" class="flex gap-2">
                    @csrf
                    <input type="text" name="round_name_ar" value="تمام منتصف اللقاء" class="glass-input flex-1">
                    <button type="submit" class="btn dark sm">بدء جولة تمام</button>
                </form>

                @foreach($meeting->rollCallRounds as $round)
                    <div class="pcard space-y-2 text-xs">
                        <strong>{{ $round->round_name_ar }}</strong>
                        @foreach($round->entries as $entry)
                            <div class="flex items-center justify-between">
                                <span>{{ $entry->person?->full_name_ar }}</span>
                                @if($entry->is_verified)
                                    <span class="status on">موجود</span>
                                @else
                                    <form method="POST" action="{{ route('leader.roll-call.verify', $entry) }}">
                                        @csrf
                                        <button type="submit" class="btn glass sm">تأكيد</button>
                                    </form>
                                @endif
                            </div>
                        @endforeach
                    </div>
                @endforeach

                <hr class="border-black/10">
                <h3 class="text-sm font-bold">تسليم طفل آمن عند الانصراف</h3>
                <form method="POST" action="{{ route('leader.attendance.handover', $session) }}" class="space-y-2 text-xs">
                    @csrf
                    <select name="child_person_id" class="glass-input" required>
                        @foreach($rosterMembers as $m)<option value="{{ $m->id }}">{{ $m->full_name_ar }}</option>@endforeach
                    </select>
                    <select name="recipient_person_id" class="glass-input" required>
                        @foreach($handoverRecipients as $r)<option value="{{ $r->id }}">{{ $r->full_name_ar }}</option>@endforeach
                    </select>
                    <input type="hidden" name="verification_method" value="guardian_registry">
                    <button type="submit" class="btn glass w-full">التحقق من ولي الأمر وتوثيق التسليم</button>
                </form>
            </section>
        @endif

        <section class="s6 card space-y-3">
            <h2 class="text-lg font-bold">فقرات اللقاء وتوثيق التنفيذ الفعلي</h2>
            @foreach($meeting->segments as $seg)
                <form method="POST" action="{{ route('leader.segments.update', $seg) }}" class="pcard space-y-2 text-xs">
                    @csrf
                    <div class="flex justify-between"><strong class="text-sm">{{ $seg->title_ar }}</strong><span>{{ $seg->execution_status }}</span></div>
                    <div class="flex gap-2">
                        <input type="number" name="actual_minutes" value="{{ $seg->actual_duration_minutes ?? $seg->planned_duration_minutes }}" class="glass-input !py-1 w-24">
                        <input type="text" name="notes" value="{{ $seg->execution_notes }}" placeholder="ملاحظات التنفيذ أو التعذر الجزئي..." class="glass-input !py-1 flex-1" required>
                        <button type="submit" class="btn accent sm">حفظ</button>
                    </div>
                </form>
            @endforeach

            @if($features->isEnabled('M38', $unitId))
                <hr class="border-black/10">
                <h3 class="text-sm font-bold">تفتيش الجاهزية الميدانية (M38)</h3>
                <form method="POST" action="{{ route('leader.meetings.inspection', $meeting) }}" class="flex gap-2 text-xs">
                    @csrf
                    <input type="text" name="label_ar" placeholder="بند الفحص (حقيبة الإسعاف / طفاية / التهوية)" class="glass-input flex-1" required>
                    <select name="status" class="glass-input w-28"><option value="passed">سليم</option><option value="needs_fix">ملاحظة</option><option value="failed">مرفوض</option></select>
                    <button type="submit" class="btn glass sm">تسجيل</button>
                </form>
                @foreach($inspections as $ins)
                    @foreach($ins->items->whereIn('status', ['needs_fix', 'failed'])->whereNull('generated_task_id') as $it)
                        <form method="POST" action="{{ route('leader.inspection-items.to-task', $it) }}" class="pcard flex justify-between items-center text-xs">
                            @csrf
                            <span class="text-red-700">{{ $it->label_ar }} ({{ $it->status }})</span>
                            <button type="submit" class="btn danger sm">تحويل لمهمة معالجة</button>
                        </form>
                    @endforeach
                @endforeach
            @endif

            <hr class="border-black/10">
            <form method="POST" action="{{ route('leader.meetings.segments.store', $meeting) }}" class="flex gap-2 text-xs">
                @csrf
                <input type="text" name="title_ar" placeholder="إضافة فقرة جديدة للبرنامج..." class="glass-input flex-1" required>
                <input type="number" name="planned_duration_minutes" value="30" class="glass-input w-16" required>
                <button type="submit" class="btn glass sm">إضافة فقرة</button>
            </form>
            <form method="POST" action="{{ route('leader.meetings.external.store', $meeting) }}" class="flex gap-2 text-xs">
                @csrf
                <input type="text" name="name_ar" placeholder="ضيف / مدرب خارجي..." class="glass-input flex-1" required>
                <select name="role_label" class="glass-input w-28"><option value="external_trainer">مدرب خارجي</option><option value="guest">ضيف</option></select>
                <button type="submit" class="btn glass sm">تسجيل ضيف</button>
            </form>
        </section>

        <section class="s6 card space-y-3">
            @if($features->isEnabled('M18', $unitId))
                <h2 class="text-lg font-bold">التقييم التربوي السريع للمهارات (M18)</h2>
                <form method="POST" action="{{ route('leader.evaluations.store') }}" class="space-y-2 text-xs">
                    @csrf
                    <select name="person_id" class="glass-input" required>
                        @foreach($rosterMembers as $m)<option value="{{ $m->id }}">{{ $m->full_name_ar }}</option>@endforeach
                    </select>
                    <select name="skill_id" class="glass-input" required>
                        @foreach($skills as $sk)<option value="{{ $sk->id }}">{{ $sk->title_ar }}</option>@endforeach
                    </select>
                    <select name="result_status" class="glass-input">
                        <option value="mastered">متقن (Mastered)</option>
                        <option value="in_training">قيد التدريب</option>
                        <option value="needs_practice">يحتاج ممارسة</option>
                        <option value="needs_reeval">يحتاج إعادة تقييم</option>
                    </select>
                    <input type="text" name="evidence_notes" placeholder="ملاحظة / دليل الإتقان" class="glass-input">
                    <button type="submit" class="btn dark w-full">اعتماد التقييم الفوري</button>
                </form>
            @endif

            @if($meeting->status->value !== 'cancelled')
                <hr class="border-black/10">
                <form method="POST" action="{{ route('leader.meetings.cancel', $meeting) }}" class="flex gap-2 text-xs">
                    @csrf
                    <input type="text" name="reason" placeholder="سبب إلغاء الاجتماع..." class="glass-input flex-1" required>
                    <button type="submit" class="btn danger sm">إلغاء الاجتماع</button>
                </form>
            @endif
        </section>
    </div>
</x-layouts.glass>
