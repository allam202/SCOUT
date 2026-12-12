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
                                            <span class="status on mono-id">{{ $activeCard->card_number }}</span>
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
    </div>
</x-layouts.glass>
