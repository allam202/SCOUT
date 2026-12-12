@php
    $navItems = [
        ['label' => 'لوحة القيادة', 'href' => route('management.index'), 'active' => false, 'icon' => '◈'],
        ['label' => 'صندوق الاعتمادات', 'href' => route('management.approvals'), 'active' => true, 'icon' => '✓'],
        ['label' => 'الهيكل والمواسم', 'href' => route('management.organization'), 'active' => false, 'icon' => '⌘'],
        ['label' => 'التربية والمناهج', 'href' => route('management.education'), 'active' => false, 'icon' => '★'],
        ['label' => 'المالية والميدان', 'href' => route('management.operations'), 'active' => false, 'icon' => '⚖'],
        ['label' => 'التقارير الـ 23', 'href' => route('management.reports.index'), 'active' => false, 'icon' => '📊'],
    ];
@endphp

<x-layouts.glass title="صندوق الاعتمادات الموحد" activePortal="management" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>صندوق الاعتمادات (مع فصل الصلاحيات §17)</h1>
            <p class="page-sub">اعتماد طلبات الانضمام، ترشيحات النقل العمري، الخطط التربوية، الترقيات، ومطابقة مدفوعات أولياء الأمور.</p>
        </div>
        <div class="flex flex-wrap gap-2">
            @if($features->isEnabled('M21'))
                <form method="POST" action="{{ route('management.transfers.scan') }}">
                    @csrf
                    <button type="submit" class="btn dark">تشغيل فحص النقل العمري الآن</button>
                </form>
                <form method="POST" action="{{ route('management.transfers.execute-due') }}">
                    @csrf
                    <button type="submit" class="btn glass">تنفيذ قرارات النقل التي حل موعدها</button>
                </form>
            @endif
        </div>
    </div>

    <div class="bento">
        @if($features->isEnabled('M01'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">طلبات الانضمام ({{ $joinRequests->count() }})</h2>
                <div class="space-y-2 max-h-96 overflow-y-auto">
                    @forelse($joinRequests as $req)
                        <div class="pcard space-y-2 text-xs">
                            <div class="flex justify-between">
                                <strong class="text-sm">{{ $req->applicant_name }}</strong>
                                <span class="status {{ $req->status === 'approved' ? 'on' : 'warn' }}">{{ $req->status }}</span>
                            </div>
                            <div class="text-[var(--muted)]">هاتف: {{ $req->phone }} · ولي الأمر: {{ $req->guardian_name ?: '—' }}</div>
                            @if(! in_array($req->status, ['approved', 'rejected'], true) && $units->isNotEmpty())
                                <form method="POST" action="{{ route('management.join-requests.approve', $req) }}" class="flex gap-2">
                                    @csrf
                                    <select name="unit_id" class="glass-input !py-1.5 flex-1">
                                        @foreach($units as $u)
                                            <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                                        @endforeach
                                    </select>
                                    <button type="submit" class="btn accent sm">قبول وتنسيب</button>
                                </form>
                                <form method="POST" action="{{ route('management.join-requests.reject', $req) }}" class="flex gap-2">
                                    @csrf
                                    <input type="text" name="rejection_reason" placeholder="سبب الرفض أو الاستكمال..." class="glass-input !py-1 flex-1" required>
                                    <button type="submit" name="needs_info" value="1" class="btn glass sm">استكمال</button>
                                    <button type="submit" class="btn danger sm">رفض</button>
                                </form>
                            @endif
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد طلبات انضمام معلقة.</p>
                    @endforelse
                </div>
            </section>
        @endif

        @if($features->isEnabled('M21'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">ترشيحات النقل العمري ({{ $transfers->count() }})</h2>
                <div class="space-y-2 max-h-96 overflow-y-auto">
                    @forelse($transfers as $tr)
                        <div class="pcard space-y-2 text-xs">
                            <div class="flex justify-between">
                                <strong class="text-sm">{{ $tr->person?->full_name_ar }}</strong>
                                <span class="status {{ $tr->status === 'executed' ? 'on' : 'warn' }}">{{ $tr->status }}</span>
                            </div>
                            <div class="text-[var(--muted)]">من: {{ $tr->fromUnit?->name_ar ?? '—' }}</div>
                            @if(! in_array($tr->status, ['executed', 'rejected'], true) && $units->isNotEmpty())
                                <form method="POST" action="{{ route('management.transfers.approve', $tr) }}" class="flex flex-wrap gap-2">
                                    @csrf
                                    <select name="to_unit_id" class="glass-input !py-1.5 flex-1">
                                        @foreach($units as $u)
                                            <option value="{{ $u->id }}">{{ $u->name_ar }}</option>
                                        @endforeach
                                    </select>
                                    <input type="date" name="effective_at" value="{{ now()->toDateString() }}" class="glass-input !py-1.5 w-36">
                                    <button type="submit" class="btn accent sm">اعتماد النقل</button>
                                </form>
                                <form method="POST" action="{{ route('management.transfers.defer', $tr) }}" class="flex flex-wrap gap-2">
                                    @csrf
                                    <input type="date" name="deferred_until" value="{{ now()->addMonths(2)->toDateString() }}" class="glass-input !py-1 w-32" required>
                                    <input type="text" name="reason" placeholder="مبرر التأجيل للمراجعة" class="glass-input !py-1 flex-1" required>
                                    <button type="submit" class="btn glass sm">تأجيل بمراجعة</button>
                                </form>
                            @endif
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد ترشيحات نقل حالياً.</p>
                    @endforelse
                </div>
            </section>
        @endif

        @if($features->isEnabled('M19'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">ترشيحات الترقيات والشارات ({{ $nominations->count() }})</h2>
                <div class="space-y-2">
                    @forelse($nominations as $nom)
                        <div class="pcard flex items-center justify-between gap-2 text-xs">
                            <div>
                                <strong class="block text-sm">{{ $nom->person?->full_name_ar }}</strong>
                                <span class="text-[var(--muted)]">{{ $nom->nomination_type }} · الحالة: {{ $nom->status->value }}</span>
                            </div>
                            @if(! in_array($nom->status->value, ['approved', 'rejected'], true))
                                <div class="flex flex-wrap gap-1">
                                    <form method="POST" action="{{ route('management.nominations.approve', $nom) }}">
                                        @csrf
                                        <button type="submit" class="btn accent sm">اعتماد بشري</button>
                                    </form>
                                    <form method="POST" action="{{ route('management.nominations.reject', $nom) }}" class="flex gap-1">
                                        @csrf
                                        <input type="text" name="reason" placeholder="السبب..." class="glass-input !py-1 w-24" required>
                                        <button type="submit" name="decision" value="defer" class="btn glass sm">تأجيل</button>
                                        <button type="submit" name="decision" value="reject" class="btn danger sm">رفض</button>
                                    </form>
                                </div>
                            @endif
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد ترشيحات ترقية مفتوحة.</p>
                    @endforelse
                </div>
            </section>
        @endif

        @if($features->isEnabled('M28'))
            <section class="s6 card space-y-3">
                <h2 class="text-lg font-bold">مدفوعات أولياء الأمور بانتظار التحقق ({{ $paymentSubmissions->count() }})</h2>
                <div class="space-y-2">
                    @forelse($paymentSubmissions as $pay)
                        <div class="pcard space-y-2 text-xs">
                            <div class="flex justify-between">
                                <strong class="text-sm">{{ $pay->guardian?->full_name_ar }}</strong>
                                <span class="badge paid tabular">{{ number_format((float) $pay->total_amount, 2) }} ج.م</span>
                            </div>
                            @if($pay->status === 'pending_verification' && $treasuries->isNotEmpty())
                                <form method="POST" action="{{ route('management.payments.verify', $pay) }}" class="flex gap-2">
                                    @csrf
                                    <select name="treasury_id" class="glass-input !py-1.5 flex-1">
                                        @foreach($treasuries as $t)
                                            <option value="{{ $t->id }}">{{ $t->name_ar }}</option>
                                        @endforeach
                                    </select>
                                    <button type="submit" class="btn accent sm">مطابقة وتسوية</button>
                                </form>
                            @else
                                <span class="status on">{{ $pay->status }}</span>
                            @endif
                        </div>
                    @empty
                        <p class="text-xs text-[var(--muted)]">لا توجد دفعات معلقة.</p>
                    @endforelse
                </div>
            </section>
        @endif
    </div>
</x-layouts.glass>
