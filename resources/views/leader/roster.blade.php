@php
    $navItems = [
        ['label' => 'قمرة القيادة اليومية', 'href' => route('leader.index'), 'active' => false, 'icon' => '🧭'],
        ['label' => 'المهام والتكليفات', 'href' => route('leader.tasks'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الأفراد والبطاقات', 'href' => route('leader.roster'), 'active' => true, 'icon' => '🪪'],
    ];
@endphp

<x-layouts.glass title="أفراد الوحدة والبطاقات الكشفية" activePortal="leader" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>سجل أعضاء الوحدة وإصدار البطاقات (M04)</h1>
            <p class="page-sub">إصدار وإيقاف البطاقات الكشفية برمز QR وربط NFC، ومراجعة التحديثات الصحية المقترحة من أولياء الأمور.</p>
        </div>
    </div>

    <div class="bento">
        <section class="s12 card">
            <div class="glass-table-wrap">
                <table class="glass-table text-xs">
                    <thead><tr><th>الاسم والرقم الكشفي</th><th>الوحدة / الطليعة</th><th>البطاقة الحالية</th><th>إجراءات البطاقة والصحة</th></tr></thead>
                    <tbody>
                        @foreach($memberships as $ms)
                            @php
                                $person = $ms->person;
                                $cards = $person?->scoutCards->sortByDesc('id') ?? collect();
                                $activeCard = $cards->filter(fn ($c) => ($c->status->value ?? $c->status) === 'active')->first();
                                $health = $person?->healthRecord;
                            @endphp
                            @if($person)
                                <tr>
                                    <td>
                                        <a href="{{ route('management.people.show', $person) }}" class="font-bold hover:underline">{{ $person->full_name_ar }}</a>
                                        <small class="mono-id block text-[var(--muted)]">{{ $person->membership_number }}</small>
                                    </td>
                                    <td>{{ $ms->unit?->name_ar }} · {{ $ms->smallTeam?->name_ar ?? '—' }}</td>
                                    <td>
                                        @if($cards->isNotEmpty())
                                            <div class="space-y-2">
                                                @foreach($cards as $c)
                                                    @php
                                                        $st = $c->status->value ?? $c->status;
                                                        $stClass = $st === 'active' ? 'on' : ($st === 'lost' ? 'late' : 'warn');
                                                        $stLabel = $st === 'active' ? 'نشطة' : ($st === 'lost' ? 'مفقودة' : ($st === 'suspended' ? 'معطلة مؤقتاً' : 'ملغاة'));
                                                    @endphp
                                                    <div class="pcard !p-2 space-y-1.5">
                                                        <div class="flex items-center gap-2 flex-wrap">
                                                            @if(isset($cardQrImages[$c->id]))
                                                                <img src="{{ $cardQrImages[$c->id] }}" alt="QR" class="w-10 h-10 rounded-lg bg-white p-0.5 border border-black/10 shrink-0">
                                                            @endif
                                                            <div class="min-w-0">
                                                                <span class="status {{ $stClass }} mono-id">{{ $c->card_number }} ({{ $stLabel }})</span>
                                                                <div class="text-[10px] text-[var(--muted)] mono-id truncate">
                                                                    @if(! str_starts_with($c->qr_token, 'NFC-ONLY-')) QR @endif
                                                                    @if($c->nfc_uid) · NFC: {{ $c->nfc_uid }} @endif
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="flex flex-wrap gap-1">
                                                            <a href="{{ route('cards.print', $c) }}" target="_blank" class="btn glass sm">طباعة</a>
                                                            @if($features->isEnabled('M04', $ms->unit_id))
                                                                @if($st === 'active')
                                                                    <form method="POST" action="{{ route('cards.suspend-manage', $c) }}">
                                                                        @csrf
                                                                        <input type="hidden" name="status" value="suspended">
                                                                        <input type="hidden" name="reason" value="تعطيل مؤقت من سجل الوحدة">
                                                                        <button type="submit" class="btn glass sm">تعطيل مؤقت</button>
                                                                    </form>
                                                                    <form method="POST" action="{{ route('cards.suspend-manage', $c) }}">
                                                                        @csrf
                                                                        <input type="hidden" name="status" value="lost">
                                                                        <input type="hidden" name="reason" value="بلاغ بطاقة مفقودة">
                                                                        <button type="submit" class="btn danger sm">بلاغ فقدان</button>
                                                                    </form>
                                                                @else
                                                                    <form method="POST" action="{{ route('cards.reactivate', $c) }}">
                                                                        @csrf
                                                                        <button type="submit" class="btn accent sm">إعادة تنشيط</button>
                                                                    </form>
                                                                @endif
                                                                <form method="POST" action="{{ route('cards.destroy', $c) }}" onsubmit="return confirm('هل أنت متأكد من حذف هذه البطاقة نهائياً؟')">
                                                                    @csrf
                                                                    @method('DELETE')
                                                                    <button type="submit" class="btn danger sm">حذف</button>
                                                                </form>
                                                            @endif
                                                        </div>
                                                    </div>
                                                @endforeach
                                            </div>
                                        @else
                                            <span class="status away">بدون بطاقات مسجلة</span>
                                        @endif
                                    </td>
                                    <td class="space-y-1.5">
                                        @if($features->isEnabled('M04', $ms->unit_id))
                                            <form method="POST" action="{{ route('cards.issue-person', $person) }}" class="flex flex-wrap gap-1 items-center">
                                                @csrf
                                                <select name="mode" class="glass-input !py-1 !px-2 w-24">
                                                    <option value="both">QR+NFC</option>
                                                    <option value="qr">QR فقط</option>
                                                    <option value="nfc">NFC فقط</option>
                                                </select>
                                                <select name="template_style" class="glass-input !py-1 !px-2 w-24">
                                                    <option value="obsidian">سبج</option>
                                                    <option value="holo">هولو</option>
                                                    <option value="cyber">سيبر</option>
                                                    <option value="titanium">تيتانيوم</option>
                                                </select>
                                                <input type="text" name="nfc_uid" placeholder="NFC UID" class="glass-input !py-1 !px-2 w-24 mono-id">
                                                <input type="hidden" name="replace_existing" value="0">
                                                <button type="submit" class="btn accent sm">إضافة بطاقة</button>
                                            </form>
                                            <a href="{{ route('management.people.show', $person) }}" class="btn glass sm inline-flex">📷 مسح وإدارة متقدمة (QR / NFC)</a>
                                        @endif

                                        @if($health && $health->pending_parent_update)
                                            <form method="POST" action="{{ route('leader.health.approve', $health) }}">
                                                @csrf
                                                <button type="submit" class="btn glass sm">اعتماد تحديث صحي مقترح</button>
                                            </form>
                                        @endif
                                    </td>
                                </tr>
                            @endif
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>

        @if($features->isEnabled('M18'))
            {{-- Batch Matrix Evaluation (§40) --}}
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">مصفوفة التقييم الجماعي للأفراد والمهارات (§40)</h2>
                @if($skills->isNotEmpty() && $memberships->isNotEmpty())
                    <form method="POST" action="{{ route('leader.evaluations.batch') }}" class="space-y-2">
                        @csrf
                        <select name="skill_id" class="glass-input" required>
                            @foreach($skills as $sk)<option value="{{ $sk->id }}">{{ $sk->title_ar }}</option>@endforeach
                        </select>
                        <div class="grid grid-cols-2 gap-1 max-h-32 overflow-y-auto p-2 rounded-xl bg-white/50">
                            @foreach($memberships as $ms)
                                @if($ms->person)
                                    <label class="flex items-center gap-1.5">
                                        <input type="checkbox" name="person_ids[]" value="{{ $ms->person->id }}">
                                        <span>{{ $ms->person->full_name_ar }}</span>
                                    </label>
                                @endif
                            @endforeach
                        </div>
                        <div class="flex gap-2">
                            <select name="result_status" class="glass-input flex-1">
                                <option value="mastered">متقن (Mastered)</option>
                                <option value="in_training">قيد التدريب</option>
                                <option value="needs_practice">يحتاج ممارسة</option>
                            </select>
                            <button type="submit" class="btn accent sm">اعتماد للمختارين</button>
                        </div>
                    </form>
                @endif

                <hr class="border-black/10">
                <strong class="block">طلبات التقييم الذاتي بانتظار المراجعة ({{ $draftSelfAssessments->count() }})</strong>
                @forelse($draftSelfAssessments as $de)
                    <div class="pcard space-y-1">
                        <strong>{{ $de->person?->full_name_ar }} — {{ $de->skill?->title_ar }}</strong>
                        <p class="text-[var(--muted)]">{{ $de->evidence_notes }}</p>
                        <form method="POST" action="{{ route('leader.evaluations.approve-draft', $de) }}" class="flex gap-1">
                            @csrf
                            <select name="official_status" class="glass-input !py-1 flex-1">
                                <option value="mastered">اعتماد كـ متقن</option>
                                <option value="needs_practice">إبقاء كـ يحتاج ممارسة</option>
                            </select>
                            <button type="submit" class="btn dark sm">اعتماد النتيجة</button>
                        </form>
                    </div>
                @empty
                    <span class="text-[var(--muted)]">لا توجد مسودات تقييم ذاتي معلقة.</span>
                @endforelse
            </section>

            {{-- Shared Skill Gaps + 1-click Therapeutic Remedy (§41) + Correction (§40) --}}
            <section class="s6 card space-y-3 text-xs">
                <h2 class="text-base font-bold">رصد الاحتياجات المشتركة والفقرات العلاجية (§41)</h2>
                @forelse($skillGaps->take(6) as $gap)
                    <div class="pcard flex justify-between items-center gap-2">
                        <div>
                            <strong class="block">{{ $gap['skill']->title_ar }}</strong>
                            <span class="text-[var(--muted)]">{{ $gap['missing_count'] }} من أصل {{ $gap['total_members'] }} لم يتقنوها بعد</span>
                        </div>
                        @if($upcomingMeetings->isNotEmpty())
                            <form method="POST" action="{{ route('leader.meetings.therapeutic', $upcomingMeetings->first()) }}">
                                @csrf
                                <input type="hidden" name="skill_id" value="{{ $gap['skill']->id }}">
                                <button type="submit" class="btn glass sm">إنشاء فقرة علاجية</button>
                            </form>
                        @endif
                    </div>
                @empty
                    <span class="text-[var(--muted)]">لا توجد فجوات مهارية مسجلة.</span>
                @endforelse
            </section>
        @endif
    </div>
</x-layouts.glass>
