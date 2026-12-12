@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'الأفراد والملفات', 'href' => route('management.people.index'), 'active' => true, 'icon' => '👥'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => false, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'إعدادات المجموعة', 'href' => route('management.settings'), 'active' => false, 'icon' => '⚙'],
    ];
    $current = $person->currentMembership;
@endphp

<x-layouts.glass :title="'الملف الكشفي: ' . $person->full_name_ar" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>{{ $person->full_name_ar }} <small class="mono-id text-base">{{ $person->membership_number }}</small></h1>
            <p class="page-sub">
                {{ $current?->unit?->stage?->name_ar ?? 'مرحلة غير محددة' }} · {{ $current?->unit?->name_ar ?? 'بدون وحدة' }} · {{ $current?->smallTeam?->name_ar ?? 'بدون طليعة' }}
                @if($person->birth_date) · السن التقريبي: {{ $person->ageAt() }} سنة @endif
            </p>
        </div>
        <div class="page-actions">
            @if($person->activeCard && $features->isEnabled('M04'))
                <a href="{{ route('cards.print', $person->activeCard) }}" target="_blank" class="btn accent">طباعة البطاقة الكشفية</a>
            @endif
            <a href="{{ route('management.people.index') }}" class="btn glass">دليل الأفراد</a>
        </div>
    </div>

    <div class="bento">
        {{-- Membership Status & History (§20) --}}
        <section class="s6 card space-y-3">
            <h2 class="text-base font-bold">دورة حالات العضوية والعودة (§20)</h2>
            <form method="POST" action="{{ route('management.people.status', $person) }}" class="space-y-2 text-xs">
                @csrf
                <select name="status" class="glass-input">
                    @foreach($statuses as $st)
                        <option value="{{ $st->value }}" {{ $current?->status === $st ? 'selected' : '' }}>{{ $st->label() }}</option>
                    @endforeach
                </select>
                <div class="grid grid-cols-2 gap-2">
                    <input type="date" name="effective_from" value="{{ now()->toDateString() }}" class="glass-input">
                    <input type="date" name="leave_ends_at" placeholder="انتهاء الإجازة" class="glass-input">
                </div>
                <input type="text" name="reason" placeholder="سبب التغيير التنظيمي الموثق..." class="glass-input" required>
                <button type="submit" class="btn dark w-full">اعتماد تحديث حالة العضوية</button>
            </form>

            <form method="POST" action="{{ route('management.people.team', $person) }}" class="flex gap-2 pt-2 border-t border-black/10 text-xs">
                @csrf
                <select name="small_team_id" class="glass-input flex-1">
                    <option value="">إزالة من الطليعة / تعيين طليعة</option>
                    @foreach($teams as $t)
                        <option value="{{ $t->id }}" {{ $current?->small_team_id === $t->id ? 'selected' : '' }}>{{ $t->name_ar }}</option>
                    @endforeach
                </select>
                <input type="text" name="reason" value="توزيع ضمن الطلائع" class="glass-input w-36" required>
                <button type="submit" class="btn glass sm">تثبيت</button>
            </form>
        </section>

        {{-- Family & Guardian Registry (§21) --}}
        <section class="s6 card space-y-3">
            <h2 class="text-base font-bold">الأسرة والأشخاص المصرح لهم وقيود الحماية (§21)</h2>
            <form method="POST" action="{{ route('management.people.guardians.link', $person) }}" class="space-y-2 text-xs">
                @csrf
                <div class="grid grid-cols-2 gap-2">
                    <select name="guardian_person_id" class="glass-input" required>
                        @foreach($allPeople as $gp)
                            <option value="{{ $gp->id }}">{{ $gp->full_name_ar }}</option>
                        @endforeach
                    </select>
                    <select name="relationship_type" class="glass-input">
                        <option value="father">أب</option>
                        <option value="mother">أم</option>
                        <option value="legal_guardian">وصي شرعي</option>
                        <option value="authorized_pickup">شخص مخول بالاستلام فقط</option>
                        <option value="emergency_contact">جهة طوارئ فقط (بلا بوابة)</option>
                    </select>
                </div>
                <div class="flex flex-wrap gap-3">
                    <label class="flex items-center gap-1"><input type="checkbox" name="has_portal_access" value="1" checked> دخول البوابة</label>
                    <label class="flex items-center gap-1"><input type="checkbox" name="can_pickup_child" value="1" checked> حق الاستلام</label>
                    <label class="flex items-center gap-1"><input type="checkbox" name="can_approve_activities" value="1" checked> التصاريح</label>
                    <label class="flex items-center gap-1"><input type="checkbox" name="can_manage_finance" value="1"> المالية</label>
                    <label class="flex items-center gap-1 text-red-700"><input type="checkbox" name="protection_restriction" value="1"> قيد حماية مانع</label>
                </div>
                <button type="submit" class="btn accent w-full">ربط / تحديث علاقة الأسرة</button>
            </form>

            <div class="space-y-1 text-xs">
                @foreach($person->guardianLinksAsChild as $gl)
                    <div class="pcard flex justify-between items-center">
                        <div>
                            <strong>{{ $gl->guardian?->full_name_ar }}</strong>
                            <span class="text-[var(--muted)]">({{ $gl->relationship_type }})</span>
                        </div>
                        <span class="status {{ $gl->protection_restriction ? 'late' : 'on' }}">
                            {{ $gl->protection_restriction ? 'قيد حماية' : ($gl->can_pickup_child ? 'مخوّل بالاستلام' : 'بلا استلام') }}
                        </span>
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Support Plans (M40) --}}
        @if($features->isEnabled('M40'))
            <section class="s6 card space-y-3">
                <h2 class="text-base font-bold">خطط الرعاية والمتابعة التربوية (M40 · §66)</h2>
                <form method="POST" action="{{ route('management.people.support-plans.store', $person) }}" class="space-y-2 text-xs">
                    @csrf
                    <div class="grid grid-cols-2 gap-2">
                        <select name="reason_category" class="glass-input">
                            <option value="integration">دعم الاندماج</option>
                            <option value="attendance">متابعة الغياب</option>
                            <option value="skill_support">تقوية مهارية</option>
                            <option value="family_liaison">تواصل أسري</option>
                        </select>
                        <input type="date" name="review_date" value="{{ now()->addDays(14)->toDateString() }}" class="glass-input">
                    </div>
                    <input type="text" name="objective_description" placeholder="وصف موضوعي للحالة التربوية (منفصل عن البلاغات)" class="glass-input" required>
                    <input type="text" name="goal_ar" placeholder="الهدف وإجراء الدعم المطلوب..." class="glass-input" required>
                    <label class="flex items-center gap-2"><input type="checkbox" name="parent_shared" value="1"> مشاركة الملخص مع ولي الأمر</label>
                    <button type="submit" class="btn glass w-full">فتح خطة متابعة تربوية</button>
                </form>
                @foreach($person->supportPlans as $sp)
                    <div class="pcard text-xs">
                        <strong>{{ $sp->reason_category }} — {{ $sp->goal_ar }}</strong>
                        <span class="text-[var(--muted)] block">مراجعة: {{ $sp->review_date?->format('Y-m-d') }} · {{ $sp->status }}</span>
                    </div>
                @endforeach
            </section>
        @endif

        {{-- Unified History Timeline Grid (§19) --}}
        <section class="s6 card space-y-3 text-xs">
            <h2 class="text-base font-bold">السجل التاريخي الموحد (§19)</h2>
            <div class="grid grid-cols-2 gap-2">
                <div class="pcard"><strong>التشكيلات السابقة والحالية:</strong> {{ $person->memberships->count() }}</div>
                <div class="pcard"><strong>الحضور المسجل:</strong> {{ $attendanceRecords->count() }}</div>
                <div class="pcard"><strong>المهارات المتقنة:</strong> {{ $person->skillProgress->where('current_status', 'mastered')->count() }}</div>
                <div class="pcard"><strong>الترقيات والشارات:</strong> {{ $person->promotionNominations->count() }}</div>
                <div class="pcard"><strong>المعسكرات:</strong> {{ $campRegistrations->count() }}</div>
                <div class="pcard"><strong>المطالبات المالية:</strong> {{ $memberDues->count() }}</div>
                <div class="pcard"><strong>العهد الشخصية:</strong> {{ $custodies->count() }}</div>
                <div class="pcard"><strong>الموافقات الصحية/الأسرية:</strong> {{ $consents->count() }}</div>
            </div>
        </section>

        {{-- Digital & Physical Cards: QR / NFC Enrollment & Lifecycle (M04) --}}
        @if($features->isEnabled('M04', $current?->unit_id))
            <section class="s12 card space-y-3">
                <div class="flex items-center justify-between flex-wrap gap-2">
                    <h2 class="text-base font-bold">إدارة البطاقات الكشفية (QR / NFC) والإيقاف والتنشيط والمفقودة</h2>
                    <span class="badge mono-id">{{ $person->scoutCards->count() }} بطاقة مسجلة</span>
                </div>
                <x-glass.card-manager
                    :person="$person"
                    :cards="$person->scoutCards"
                    :cardQrImages="$cardQrImages ?? []"
                />
            </section>
        @endif
    </div>
</x-layouts.glass>
