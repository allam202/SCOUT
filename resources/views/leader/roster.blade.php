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
                                $activeCard = $person?->scoutCards->filter(fn ($c) => ($c->status->value ?? $c->status) === 'active')->first();
                                $health = $person?->healthRecord;
                            @endphp
                            @if($person)
                                <tr>
                                    <td><strong>{{ $person->full_name_ar }}</strong> <small class="mono-id">{{ $person->membership_number }}</small></td>
                                    <td>{{ $ms->unit?->name_ar }} · {{ $ms->smallTeam?->name_ar ?? '—' }}</td>
                                    <td>
                                        @if($activeCard)
                                            <div class="space-y-1">
                                                <span class="status on mono-id">{{ $activeCard->card_number }}</span>
                                                <a href="{{ route('cards.print', $activeCard) }}" target="_blank" class="block text-[11px] underline">طباعة البطاقة</a>
                                            </div>
                                        @else
                                            <span class="status away">بدون بطاقة نشطة</span>
                                        @endif
                                    </td>
                                    <td class="space-y-1">
                                        @if($features->isEnabled('M04', $ms->unit_id))
                                            <form method="POST" action="{{ route('leader.cards.issue', $person) }}" class="flex gap-1">
                                                @csrf
                                                <select name="template_style" class="glass-input !py-1 !px-2 w-24">
                                                    <option value="obsidian">سبج</option>
                                                    <option value="holo">هولو</option>
                                                    <option value="cyber">سيبر</option>
                                                    <option value="titanium">تيتانيوم</option>
                                                </select>
                                                <input type="text" name="nfc_uid" placeholder="NFC UID" class="glass-input !py-1 !px-2 w-24">
                                                <button type="submit" class="btn accent sm">إصدار بطاقة</button>
                                            </form>
                                            @if($activeCard)
                                                <form method="POST" action="{{ route('leader.cards.suspend', $activeCard) }}" class="flex gap-1">
                                                    @csrf
                                                    <input type="hidden" name="status" value="lost">
                                                    <input type="hidden" name="reason" value="بلاغ فقدان/تعليق">
                                                    <button type="submit" class="btn danger sm">بلاغ فقدان/إيقاف</button>
                                                </form>
                                            @endif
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
