@php
    $navItems = [
        ['label' => 'لوحة التحكم والصحة', 'href' => route('super-admin.index'), 'active' => false, 'icon' => '◉'],
        ['label' => 'سجل الميزات M01–M41', 'href' => route('super-admin.features'), 'active' => false, 'icon' => '⚙'],
        ['label' => 'الحسابات والصلاحيات', 'href' => route('super-admin.accounts'), 'active' => false, 'icon' => '👤'],
        ['label' => 'النظام والنسخ والأتمتة', 'href' => route('super-admin.system'), 'active' => false, 'icon' => '🛡'],
        ['label' => 'إعدادات وقوالب واتساب', 'href' => route('super-admin.whatsapp'), 'active' => true, 'icon' => '💬'],
    ];
    $connResult = session('whatsapp_connection_result');
@endphp

<x-layouts.glass title="إعدادات ربط WhatsCRM وقوالب الرسائل" activePortal="super_admin" :navItems="$navItems">
    <div class="page-head">
        <div>
            <h1>بوابة إشعارات SWATLAP WhatsCRM وقوالب الرسائل</h1>
            <p class="page-sub">بديل SMTP المؤسسي: ربط تطبيق WhatsCRM (`WHATSCRM_API_URL`, `WHATSCRM_APP_ID`, `WHATSCRM_APP_KEY`) وتخصيص رسائل الترحيب، OTP، استعادة كلمة المرور، المهام، والتنبيهات.</p>
        </div>
        <div class="page-actions">
            <form method="POST" action="{{ route('super-admin.whatsapp.test-connection') }}">
                @csrf
                <button type="submit" class="btn accent">🔌 فحص الاتصال بالخادم</button>
            </form>
            <a href="{{ route('super-admin.system') }}" class="btn glass">النظام والأتمتة</a>
        </div>
    </div>

    <div class="bento">
        <div class="s4 kpi">
            <div class="kpi-top">
                <span class="kpi-ic">📡</span>
                <span class="status {{ $cfg['enabled'] ? 'on' : 'away' }}">{{ $cfg['enabled'] ? 'مفعّل' : 'معطّل' }}</span>
            </div>
            <div class="kpi-num tabular">{{ $cfg['has_app_key'] && $cfg['app_id'] !== '' ? 'جاهز' : 'ناقص' }}</div>
            <div class="kpi-foot"><strong>حالة مفاتيح WhatsCRM</strong><small class="mono-id">{{ $cfg['app_id'] ?: 'لم يُدخل APP_ID بعد' }}</small></div>
        </div>
        <div class="s4 kpi">
            <div class="kpi-top"><span class="kpi-ic">💬</span><span class="status on">القوالب</span></div>
            <div class="kpi-num tabular">{{ collect($cfg['templates'])->where('enabled', true)->count() }} / {{ count($cfg['templates']) }}</div>
            <div class="kpi-foot"><strong>قوالب الرسائل المفعّلة</strong><small>ترحيب، OTP، كلمة المرور، مهام، سلامة</small></div>
        </div>
        <div class="s4 kpi">
            <div class="kpi-top"><span class="kpi-ic">📨</span><span class="badge accent">سجل التتبع</span></div>
            <div class="kpi-num tabular">{{ $dispatches->whereIn('status', ['accepted', 'delivered', 'read'])->count() }} / {{ $dispatches->count() }}</div>
            <div class="kpi-foot"><strong>رسائل مقبولة / مسلمة</strong><small>تحديث تلقائي عبر Signed Webhooks</small></div>
        </div>

        @if(is_array($connResult))
            <section class="s12 card space-y-2 border {{ $connResult['ok'] ? 'border-emerald-400/50 bg-emerald-50/50' : 'border-red-400/50 bg-red-50/50' }}">
                <div class="flex items-center justify-between flex-wrap gap-2">
                    <strong class="text-sm">{{ $connResult['message'] }}</strong>
                    <span class="status {{ $connResult['ok'] ? 'on' : 'late' }}">{{ $connResult['ok'] ? 'متصل' : 'فشل الاتصال' }}</span>
                </div>
                @if(! empty($connResult['application']))
                    <pre class="text-[11px] mono-id bg-black/5 p-3 rounded-xl overflow-x-auto" dir="ltr">{{ json_encode(['application' => $connResult['application'], 'usage' => $connResult['usage'] ?? []], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) }}</pre>
                @endif
            </section>
        @endif

        {{-- Unified Settings & Templates Form --}}
        <section class="s12 card space-y-6">
            <form method="POST" action="{{ route('super-admin.whatsapp.update') }}" class="space-y-6 text-xs">
                @csrf

                <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/10">
                        <div>
                            <h2 class="text-lg font-bold">إعدادات الربط ومفاتيح التطبيق (SWATLAP WhatsCRM API v1)</h2>
                            <p class="text-[var(--muted)]">تُحفظ المفاتيح مشفّرة في قاعدة البيانات ويمكنك تعديلها أو تدويرها (`Regenerate`) في أي وقت دون تعديل ملفات الخادم.</p>
                        </div>
                        <label class="flex items-center gap-2 font-bold text-sm cursor-pointer">
                            <input type="checkbox" name="enabled" value="1" {{ $cfg['enabled'] ? 'checked' : '' }} class="w-4 h-4 accent-[var(--accent)]">
                            <span>تفعيل الإرسال التلقائي عبر WhatsCRM</span>
                        </label>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="field md:col-span-2">
                            <label class="block font-bold mb-1">WHATSCRM_API_URL (رابط بوابة API)</label>
                            <input
                                type="url"
                                name="api_url"
                                value="{{ old('api_url', $cfg['api_url']) }}"
                                placeholder="https://crm.your-domain.com/api/v1/whatsapp"
                                class="glass-input mono-id"
                                dir="ltr"
                            >
                        </div>

                        <div class="field">
                            <label class="block font-bold mb-1">WHATSCRM_APP_ID (معرّف التطبيق: X-App-Id)</label>
                            <input
                                type="text"
                                name="app_id"
                                value="{{ old('app_id', $cfg['app_id']) }}"
                                placeholder="wapp_..."
                                class="glass-input mono-id"
                                dir="ltr"
                            >
                        </div>

                        <div class="field">
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold">WHATSCRM_APP_KEY (Bearer Token)</label>
                                @if($cfg['has_app_key'])
                                    <span class="status on">مفتاح مخزن ومشفّر ✓</span>
                                @endif
                            </div>
                            <input
                                type="password"
                                name="app_key"
                                placeholder="{{ $cfg['has_app_key'] ? 'اتركه فارغاً للإبقاء على المفتاح الحالي أو أدخل مفتاحاً جديداً' : 'wapp_key_...' }}"
                                class="glass-input mono-id"
                                dir="ltr"
                                autocomplete="new-password"
                            >
                            @if($cfg['has_app_key'])
                                <label class="flex items-center gap-1.5 mt-1 text-[11px] text-red-700 cursor-pointer">
                                    <input type="checkbox" name="clear_app_key" value="1">
                                    <span>مسح المفتاح المخزن</span>
                                </label>
                            @endif
                        </div>

                        <div class="field">
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold">WHATSCRM_WEBHOOK_SECRET (توقيع X-WhatsCRM-Signature)</label>
                                @if($cfg['has_webhook_secret'])
                                    <span class="status on">مفعّل ✓</span>
                                @endif
                            </div>
                            <input
                                type="password"
                                name="webhook_secret"
                                placeholder="{{ $cfg['has_webhook_secret'] ? 'اتركه فارغاً للإبقاء على السر الحالي' : 'اختياري لتأمين استقبال تحديثات الحالة' }}"
                                class="glass-input mono-id"
                                dir="ltr"
                                autocomplete="new-password"
                            >
                            <span class="block text-[11px] text-[var(--muted)] mt-1">
                                رابط Webhook لاستقبال الحالات (`accepted`, `delivered`, `read`, `failed`):
                                <code class="mono-id select-all">{{ route('webhooks.whatscrm') }}</code>
                            </span>
                        </div>

                        <div class="grid grid-cols-2 gap-3">
                            <div class="field">
                                <label class="block font-bold mb-1">كود الدولة الافتراضي</label>
                                <input type="text" name="country_code" value="{{ old('country_code', $cfg['country_code']) }}" placeholder="20" class="glass-input mono-id" dir="ltr">
                                <span class="text-[11px] text-[var(--muted)]">مثال: 20 لمصر، 966 للسعودية</span>
                            </div>
                            <div class="field">
                                <label class="block font-bold mb-1">مهلة الطلب (ثانية)</label>
                                <input type="number" name="timeout_seconds" min="5" max="60" value="{{ old('timeout_seconds', $cfg['timeout_seconds']) }}" class="glass-input tabular">
                            </div>
                        </div>
                    </div>
                </div>

                <div class="space-y-4 pt-4 border-t border-black/10">
                    <div>
                        <h2 class="text-lg font-bold">قوالب الرسائل التلقائية القابلة للتخصيص (9 قوالب)</h2>
                        <p class="text-[var(--muted)]">فعّل أو عدّل صياغة كل قالب رسائل؛ تُستبدل المتغيرات بين الأقواس تلقائياً عند الإرسال.</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        @foreach($cfg['templates'] as $tplKey => $tpl)
                            <div class="pcard space-y-2.5">
                                <div class="flex items-start justify-between gap-2">
                                    <div>
                                        <strong class="text-sm block">{{ $tpl['title_ar'] }}</strong>
                                        <span class="text-[11px] text-[var(--muted)]">{{ $tpl['description_ar'] }}</span>
                                    </div>
                                    <label class="flex items-center gap-1.5 font-bold shrink-0 cursor-pointer">
                                        <input type="hidden" name="templates[{{ $tplKey }}][enabled]" value="0">
                                        <input type="checkbox" name="templates[{{ $tplKey }}][enabled]" value="1" {{ $tpl['enabled'] ? 'checked' : '' }} class="w-4 h-4 accent-[var(--accent)]">
                                        <span>مفعّل</span>
                                    </label>
                                </div>

                                <div class="flex flex-wrap gap-1">
                                    @foreach($tpl['variables'] as $varName)
                                        <span class="badge mono-id text-[10px]">{{ '{'.$varName.'}' }}</span>
                                    @endforeach
                                </div>

                                <textarea
                                    name="templates[{{ $tplKey }}][body]"
                                    rows="4"
                                    class="glass-input text-xs leading-relaxed"
                                >{{ old("templates.{$tplKey}.body", $tpl['body']) }}</textarea>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="flex justify-end pt-2">
                    <button type="submit" class="btn accent">💾 حفظ جميع مفاتيح الاتصال وقوالب الرسائل</button>
                </div>
            </form>
        </section>

        {{-- Direct Test Send Card --}}
        <section class="s5 card space-y-3">
            <h2 class="text-base font-bold">اختبار إرسال رسالة واتساب فورية</h2>
            <p class="text-xs text-[var(--muted)]">أرسل رسالة تجريبية مباشرة للتحقق من الربط واستلام التتبع من WhatsCRM.</p>
            <form method="POST" action="{{ route('super-admin.whatsapp.test-send') }}" class="space-y-3 text-xs">
                @csrf
                <div class="field">
                    <label class="block font-bold mb-1">رقم الواتساب المستهدف</label>
                    <input type="text" name="phone" placeholder="مثال: 01012345678 أو 201012345678" class="glass-input mono-id" dir="ltr" required>
                </div>
                <div class="field">
                    <label class="block font-bold mb-1">نص الرسالة التجريبية</label>
                    <textarea name="message" rows="3" class="glass-input" required>اختبار ربط إشعارات منظومة أُمّة الكشفية عبر SWATLAP WhatsCRM بنجاح ⚜️</textarea>
                </div>
                <button type="submit" class="btn dark w-full">إرسال رسالة تجريبية الآن</button>
            </form>
        </section>

        {{-- Tracked Dispatches & Webhook Log --}}
        <section class="s7 card space-y-3">
            <h2 class="text-base font-bold">سجل رسائل الواتساب وحالة التوصيل (Webhooks Tracking)</h2>
            <div class="glass-table-wrap max-h-96 overflow-y-auto">
                <table class="glass-table text-xs">
                    <thead>
                        <tr>
                            <th>المستلم</th>
                            <th>القالب</th>
                            <th>UUID / المرجع</th>
                            <th>الحالة</th>
                            <th>التفاصيل / التوقيت</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($dispatches as $d)
                            @php
                                $stCls = match($d->status) {
                                    'delivered', 'read', 'accepted' => 'on',
                                    'failed' => 'late',
                                    default => 'warn',
                                };
                            @endphp
                            <tr>
                                <td>
                                    <strong class="mono-id block">{{ $d->recipient_phone }}</strong>
                                    <span class="text-[11px] text-[var(--muted)]">{{ $d->user?->name ?? '—' }}</span>
                                </td>
                                <td class="mono-id">{{ $d->template_key ?? 'custom' }}</td>
                                <td class="mono-id text-[10px]">
                                    {{ $d->message_uuid ? \Illuminate\Support\Str::limit($d->message_uuid, 18) : '—' }}
                                    @if($d->external_reference)
                                        <span class="block text-[var(--muted)]">{{ $d->external_reference }}</span>
                                    @endif
                                </td>
                                <td><span class="status {{ $stCls }}">{{ $d->status }}</span></td>
                                <td class="text-[11px]">
                                    <span class="tabular block">{{ $d->created_at?->format('Y-m-d H:i:s') }}</span>
                                    @if($d->read_at)
                                        <span class="text-emerald-700 block">قُرئت: {{ $d->read_at->format('H:i:s') }}</span>
                                    @elseif($d->delivered_at)
                                        <span class="text-emerald-700 block">وصلت: {{ $d->delivered_at->format('H:i:s') }}</span>
                                    @elseif($d->error_message)
                                        <span class="text-red-700 block">{{ \Illuminate\Support\Str::limit($d->error_message, 60) }}</span>
                                    @endif
                                </td>
                            </tr>
                        @empty
                            <tr><td colspan="5" class="p-4 text-center text-[var(--muted)]">لم يتم إرسال رسائل واتساب بعد.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</x-layouts.glass>
