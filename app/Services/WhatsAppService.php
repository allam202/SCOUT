<?php

namespace App\Services;

use App\Enums\UserStatus;
use App\Models\AuditLog;
use App\Models\NotificationLog;
use App\Models\ScoutGroup;
use App\Models\SystemFeature;
use App\Models\User;
use App\Models\WhatsappDispatch;
use App\Models\WhatsappOtp;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

class WhatsAppService
{
    public function __construct(
        private AuditService $audit,
    ) {}

    /**
     * Default editable message templates used across UMMAH Scout lifecycle events.
     *
     * @return array<string, array{title_ar: string, description_ar: string, enabled: bool, variables: list<string>, body: string}>
     */
    public static function defaultTemplates(): array
    {
        return [
            'welcome_account' => [
                'title_ar' => 'رسالة الترحيب وتفعيل الحساب',
                'description_ar' => 'تُرسل عند تفعيل حساب جديد أو قبول طلب انضمام.',
                'enabled' => true,
                'variables' => ['name', 'group_name', 'membership_number', 'email', 'login_url'],
                'body' => "مرحباً {name} ⚜️\nأهلاً بك في {group_name}!\nتم تفعيل حسابك الكشفي بنجاح (الرقم الكشفي: {membership_number}).\nيمكنك تسجيل الدخول إلى بوابتك عبر الرابط:\n{login_url}",
            ],
            'invite_link' => [
                'title_ar' => 'إرسال رابط الدعوة للحساب الجديد',
                'description_ar' => 'تُرسل عند إنشاء دعوة مستخدم جديد أو تجديد رابط الدعوة.',
                'enabled' => true,
                'variables' => ['name', 'group_name', 'role', 'invite_url', 'expires_at'],
                'body' => "مرحباً {name} ⚜️\nتمت دعوتك للانضمام إلى {group_name} بدور ({role}).\nرابط إعداد كلمة المرور وتفعيل الحساب (صالح حتى {expires_at}):\n{invite_url}",
            ],
            'otp_login' => [
                'title_ar' => 'رمز التحقق للدخول السريع (OTP)',
                'description_ar' => 'رمز مؤقت للدخول إلى البوابة عبر واتساب بدون كلمة المرور.',
                'enabled' => true,
                'variables' => ['name', 'otp_code', 'expires_minutes', 'group_name'],
                'body' => "رمز الدخول الآمن الخاص بك في {group_name} هو: *{otp_code}*\nصالح لمدة {expires_minutes} دقائق. لا تشارك هذا الرمز مع أي شخص.",
            ],
            'password_reset_otp' => [
                'title_ar' => 'نسيت كلمة المرور / استعادة الحساب (OTP)',
                'description_ar' => 'رمز تحقق لإعادة تعيين كلمة المرور عبر واتساب.',
                'enabled' => true,
                'variables' => ['name', 'otp_code', 'expires_minutes', 'group_name'],
                'body' => "مرحباً {name}،\nرمز التحقق لإعادة تعيين كلمة المرور في {group_name} هو: *{otp_code}*\nصالح لمدة {expires_minutes} دقائق. إذا لم تطلب تغيير كلمة المرور فتجاهل هذه الرسالة.",
            ],
            'task_reminder' => [
                'title_ar' => 'التذكير بالمهام والتكليفات القيادية',
                'description_ar' => 'تُرسل عند إسناد مهمة جديدة أو تذكير بمهام معلّقة أو تحضير فقرات.',
                'enabled' => true,
                'variables' => ['name', 'task_title', 'due_at', 'unit_name', 'action_url', 'group_name'],
                'body' => "تذكير بمهمة كشفية في {group_name} ⚜️\nالمكلّف: {name}\nالمهمة: {task_title}\nالوحدة: {unit_name}\nالموعد المستهدف: {due_at}\nرابط المتابعة:\n{action_url}",
            ],
            'portal_notification' => [
                'title_ar' => 'إشعارات النظام والأتمتة العامة',
                'description_ar' => 'تُرسل تلقائياً مع إشعارات البوابة (انتهاء مؤهل، نقل عمري، اعتمادات).',
                'enabled' => true,
                'variables' => ['name', 'title', 'body', 'action_url', 'group_name'],
                'body' => "إشعار من {group_name} ⚜️\nمرحباً {name}،\n*{title}*\n{body}\n{action_url}",
            ],
            'urgent_safety_alert' => [
                'title_ar' => 'التنبيهات الأمنية والسلامة العاجلة',
                'description_ar' => 'تُرسل فوراً عند مسح بطاقة مفقودة أو تنبيهات السلامة الإلزامية.',
                'enabled' => true,
                'variables' => ['name', 'title', 'body', 'group_name'],
                'body' => "🚨 تنبيه سلامة عاجل — {group_name}\nمرحباً {name}،\n*{title}*\n{body}",
            ],
            'attendance_notice' => [
                'title_ar' => 'إشعار حضور أو غياب الكشاف لولي الأمر',
                'description_ar' => 'إبلاغ ولي الأمر بتسجيل الوصول أو الانصراف أو الغياب المتكرر.',
                'enabled' => true,
                'variables' => ['guardian_name', 'scout_name', 'meeting_title', 'status', 'time', 'group_name'],
                'body' => "مرحباً {guardian_name}،\nنحيطكم علماً بتسجيل حالة ({scout_name}) في ({meeting_title}): *{status}* الساعة {time}.\n— {group_name}",
            ],
            'due_reminder' => [
                'title_ar' => 'تذكير سداد الاشتراكات المالية',
                'description_ar' => 'تنبيه ولي الأمر بمطالبة أو اشتراك مستحق السداد.',
                'enabled' => true,
                'variables' => ['guardian_name', 'scout_name', 'amount', 'group_name', 'checkout_url'],
                'body' => "مرحباً {guardian_name}،\nيوجد مستحق مالي بقيمة ({amount}) لـ ({scout_name}) في {group_name}.\nللسداد عبر البوابة:\n{checkout_url}",
            ],
        ];
    }

    /**
     * Resolve effective WhatsCRM configuration (Super Admin DB settings merged with .env defaults).
     *
     * @return array{
     *     enabled: bool,
     *     api_url: string,
     *     app_id: string,
     *     app_key: string,
     *     has_app_key: bool,
     *     webhook_secret: string,
     *     has_webhook_secret: bool,
     *     country_code: string,
     *     timeout_seconds: int,
     *     templates: array<string, array{title_ar: string, description_ar: string, enabled: bool, variables: list<string>, body: string}>
     * }
     */
    public function getConfig(): array
    {
        $m05 = SystemFeature::where('code', 'M05')->first();
        $stored = is_array($m05?->config['whatscrm'] ?? null) ? $m05->config['whatscrm'] : [];

        $envApiUrl = (string) config('services.whatscrm.api_url', '');
        $envAppId = (string) config('services.whatscrm.app_id', '');
        $envAppKey = (string) config('services.whatscrm.app_key', '');
        $envWebhookSecret = (string) config('services.whatscrm.webhook_secret', '');

        $apiUrl = trim((string) ($stored['api_url'] ?? '')) ?: $envApiUrl;
        $appId = trim((string) ($stored['app_id'] ?? '')) ?: $envAppId;
        $appKey = $this->decryptSecret($stored['app_key_encrypted'] ?? null) ?: $envAppKey;
        $webhookSecret = $this->decryptSecret($stored['webhook_secret_encrypted'] ?? null) ?: $envWebhookSecret;

        $defaults = self::defaultTemplates();
        $customTemplates = is_array($stored['templates'] ?? null) ? $stored['templates'] : [];
        $templates = [];

        foreach ($defaults as $key => $tpl) {
            $over = $customTemplates[$key] ?? [];
            $templates[$key] = [
                'title_ar' => $tpl['title_ar'],
                'description_ar' => $tpl['description_ar'],
                'variables' => $tpl['variables'],
                'enabled' => array_key_exists('enabled', $over) ? (bool) $over['enabled'] : $tpl['enabled'],
                'body' => isset($over['body']) && trim((string) $over['body']) !== '' ? (string) $over['body'] : $tpl['body'],
            ];
        }

        $hasCredentials = $apiUrl !== '' && $appId !== '' && $appKey !== '';
        $enabled = array_key_exists('enabled', $stored) ? (bool) $stored['enabled'] : $hasCredentials;

        return [
            'enabled' => $enabled,
            'api_url' => $apiUrl,
            'app_id' => $appId,
            'app_key' => $appKey,
            'has_app_key' => $appKey !== '',
            'webhook_secret' => $webhookSecret,
            'has_webhook_secret' => $webhookSecret !== '',
            'country_code' => trim((string) ($stored['country_code'] ?? config('services.whatscrm.country_code', '20'))) ?: '20',
            'timeout_seconds' => max(5, min(60, (int) ($stored['timeout_seconds'] ?? 15))),
            'templates' => $templates,
        ];
    }

    /**
     * Save WhatsCRM API keys, toggle, and custom Arabic templates from Super Admin settings.
     *
     * @param  array<string, mixed>  $input
     */
    public function updateSettings(array $input, User $actor): void
    {
        $m05 = SystemFeature::where('code', 'M05')->firstOrFail();
        $fullConfig = is_array($m05->config) ? $m05->config : [];
        $stored = is_array($fullConfig['whatscrm'] ?? null) ? $fullConfig['whatscrm'] : [];

        $next = [
            'enabled' => (bool) ($input['enabled'] ?? false),
            'api_url' => trim((string) ($input['api_url'] ?? '')),
            'app_id' => trim((string) ($input['app_id'] ?? '')),
            'country_code' => preg_replace('/\D+/', '', (string) ($input['country_code'] ?? '20')) ?: '20',
            'timeout_seconds' => max(5, min(60, (int) ($input['timeout_seconds'] ?? 15))),
        ];

        $newKey = trim((string) ($input['app_key'] ?? ''));
        if ($newKey !== '') {
            $next['app_key_encrypted'] = Crypt::encryptString($newKey);
        } elseif (! empty($input['clear_app_key'])) {
            $next['app_key_encrypted'] = null;
        } else {
            $next['app_key_encrypted'] = $stored['app_key_encrypted'] ?? null;
        }

        $newSecret = trim((string) ($input['webhook_secret'] ?? ''));
        if ($newSecret !== '') {
            $next['webhook_secret_encrypted'] = Crypt::encryptString($newSecret);
        } elseif (! empty($input['clear_webhook_secret'])) {
            $next['webhook_secret_encrypted'] = null;
        } else {
            $next['webhook_secret_encrypted'] = $stored['webhook_secret_encrypted'] ?? null;
        }

        $templates = [];
        $submittedTemplates = is_array($input['templates'] ?? null) ? $input['templates'] : [];
        foreach (self::defaultTemplates() as $key => $tpl) {
            $sub = $submittedTemplates[$key] ?? [];
            $existingTpl = $stored['templates'][$key] ?? [];
            $templates[$key] = [
                'enabled' => array_key_exists('enabled', $sub)
                    ? (bool) $sub['enabled']
                    : (array_key_exists('enabled', $existingTpl) ? (bool) $existingTpl['enabled'] : $tpl['enabled']),
                'body' => isset($sub['body']) && trim((string) $sub['body']) !== ''
                    ? trim((string) $sub['body'])
                    : ($existingTpl['body'] ?? $tpl['body']),
            ];
        }
        $next['templates'] = $templates;

        $fullConfig['whatscrm'] = $next;
        $m05->forceFill(['config' => $fullConfig])->save();

        $this->audit->log('whatsapp.settings_updated', $actor, $m05, 'تحديث إعدادات مفاتيح WhatsCRM وقوالب الرسائل', [], [
            'enabled' => $next['enabled'],
            'api_url' => $next['api_url'],
            'app_id' => $next['app_id'],
            'app_key_changed' => $newKey !== '',
            'webhook_secret_changed' => $newSecret !== '',
        ]);
    }

    public function makeClient(): ?SwatlapWhatsCrmClient
    {
        $cfg = $this->getConfig();
        if ($cfg['api_url'] === '' || $cfg['app_id'] === '' || $cfg['app_key'] === '') {
            return null;
        }

        return new SwatlapWhatsCrmClient(
            $cfg['api_url'],
            $cfg['app_id'],
            $cfg['app_key'],
            $cfg['timeout_seconds']
        );
    }

    /**
     * Verify connectivity against GET /api/v1/whatsapp/application and fetch usage stats.
     *
     * @return array{ok: bool, message: string, application: array<string, mixed>, usage: array<string, mixed>}
     */
    public function testConnection(): array
    {
        $client = $this->makeClient();
        if (! $client) {
            return [
                'ok' => false,
                'message' => 'يرجى إدخال وحفظ بيانات الاتصال الثلاثة (WHATSCRM_API_URL و WHATSCRM_APP_ID و WHATSCRM_APP_KEY) أولاً.',
                'application' => [],
                'usage' => [],
            ];
        }

        try {
            $appInfo = $client->verifyConnection();
            $usageInfo = [];
            try {
                $usageInfo = $client->getUsage();
            } catch (Throwable) {
            }

            return [
                'ok' => true,
                'message' => 'تم الاتصال بنجاح بخادم SWATLAP WhatsCRM والتحقق من التطبيق.',
                'application' => $appInfo,
                'usage' => $usageInfo,
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'message' => 'فشل الاتصال بخادم WhatsCRM: '.$e->getMessage(),
                'application' => [],
                'usage' => [],
            ];
        }
    }

    public function normalizePhone(?string $phone, ?string $defaultCountryCode = null): ?string
    {
        if ($phone === null) {
            return null;
        }

        $cleaned = preg_replace('/[\s\-\(\)\.]+/', '', trim($phone));
        if ($cleaned === null || $cleaned === '') {
            return null;
        }

        if (str_starts_with($cleaned, '+')) {
            $cleaned = substr($cleaned, 1);
        } elseif (str_starts_with($cleaned, '00')) {
            $cleaned = substr($cleaned, 2);
        }

        $digits = preg_replace('/\D+/', '', $cleaned);
        if ($digits === null || strlen($digits) < 8) {
            return null;
        }

        $cc = $defaultCountryCode ?? $this->getConfig()['country_code'];
        if (str_starts_with($digits, '0') && ! str_starts_with($digits, $cc)) {
            $digits = $cc.ltrim($digits, '0');
        }

        return $digits;
    }

    /**
     * Render an enabled WhatsApp template with variable placeholders.
     *
     * @param  array<string, scalar|null>  $variables
     * @return array{enabled: bool, body: string}|null
     */
    public function renderTemplate(string $templateKey, array $variables = []): ?array
    {
        $cfg = $this->getConfig();
        $tpl = $cfg['templates'][$templateKey] ?? null;
        if (! $tpl) {
            return null;
        }

        $groupName = ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية';
        $vars = [
            'group_name' => $groupName,
            'login_url' => route('login'),
            ...$variables,
        ];

        $body = $tpl['body'];
        foreach ($vars as $k => $v) {
            $body = str_replace('{'.$k.'}', (string) ($v ?? ''), $body);
        }

        return [
            'enabled' => (bool) $tpl['enabled'],
            'body' => trim($body),
        ];
    }

    /**
     * Dispatch a rendered template message via WhatsCRM and persist tracking log.
     *
     * @param  array<string, scalar|null>  $variables
     */
    public function sendTemplate(
        string $templateKey,
        ?string $phone,
        array $variables = [],
        ?User $recipient = null,
        ?int $portalNotificationId = null,
        bool $ignoreDisabledIntegration = false,
        ?string $idempotencyKey = null,
    ): ?WhatsappDispatch {
        $cfg = $this->getConfig();
        if (! $ignoreDisabledIntegration && ! $cfg['enabled']) {
            return null;
        }

        $rendered = $this->renderTemplate($templateKey, $variables);
        if (! $rendered || ! $rendered['enabled'] || $rendered['body'] === '') {
            return null;
        }

        return $this->dispatchText(
            $phone,
            $rendered['body'],
            $templateKey,
            $recipient,
            $portalNotificationId,
            $idempotencyKey
        );
    }

    public function sendRawTest(string $phone, string $message, User $actor): WhatsappDispatch
    {
        $cfg = $this->getConfig();
        if ($cfg['api_url'] === '' || $cfg['app_id'] === '' || $cfg['app_key'] === '') {
            throw ValidationException::withMessages([
                'whatscrm' => 'يجب إعداد وحفظ WHATSCRM_API_URL و WHATSCRM_APP_ID و WHATSCRM_APP_KEY أولاً.',
            ]);
        }

        $dispatch = $this->dispatchText($phone, $message, 'manual_test', $actor, null, null, true);

        if ($dispatch->status === 'failed') {
            throw ValidationException::withMessages([
                'whatscrm' => 'تعذر الإرسال عبر WhatsCRM: '.($dispatch->error_message ?? 'خطأ غير معروف'),
            ]);
        }

        $this->audit->log('whatsapp.test_sent', $actor, $dispatch, "إرسال رسالة واتساب تجريبية إلى {$dispatch->recipient_phone}");

        return $dispatch;
    }

    /**
     * Issue a 6-digit OTP over WhatsApp for Login or Password Reset.
     */
    public function issueOtpForIdentifier(string $identifier, string $purpose): User
    {
        $cleanIdentifier = trim($identifier);
        $normalizedPhone = $this->normalizePhone($cleanIdentifier);

        $user = User::query()
            ->with('person')
            ->where('email', $cleanIdentifier)
            ->when($normalizedPhone !== null, function ($q) use ($cleanIdentifier, $normalizedPhone): void {
                $q->orWhere('phone', $cleanIdentifier)
                    ->orWhere('phone', $normalizedPhone)
                    ->orWhereHas('person', fn ($pq) => $pq->where('phone', $cleanIdentifier)->orWhere('phone', $normalizedPhone));
            })
            ->first();

        if (! $user) {
            throw ValidationException::withMessages([
                'identifier' => 'لم يتم العثور على حساب مطابق لهذا البريد أو رقم الجوال.',
            ]);
        }

        if ($user->status !== UserStatus::Active) {
            throw ValidationException::withMessages([
                'identifier' => 'الحساب غير نشط حالياً. يرجى مراجعة الإدارة.',
            ]);
        }

        $targetPhone = $this->normalizePhone($user->phone ?: $user->person?->phone);
        if (! $targetPhone) {
            throw ValidationException::withMessages([
                'identifier' => 'لا يوجد رقم واتساب مسجّل لهذا الحساب؛ يرجى تسجيل رقم الهاتف من إدارة الحسابات.',
            ]);
        }

        $cfg = $this->getConfig();
        if (! $cfg['enabled'] || ! $this->makeClient()) {
            throw ValidationException::withMessages([
                'identifier' => 'بوابة إرسال واتساب (WhatsCRM) غير مفعّلة أو بيانات الربط غير مكتملة حالياً.',
            ]);
        }

        // Invalidate previous active OTPs for same user & purpose
        WhatsappOtp::where('user_id', $user->id)
            ->where('purpose', $purpose)
            ->whereNull('used_at')
            ->update(['used_at' => now()]);

        $code = sprintf('%06d', random_int(0, 999999));
        $expiresMinutes = 10;

        $otp = WhatsappOtp::create([
            'user_id' => $user->id,
            'identifier' => $cleanIdentifier,
            'phone' => $targetPhone,
            'purpose' => $purpose,
            'code_hash' => Hash::make($code),
            'attempts' => 0,
            'expires_at' => now()->addMinutes($expiresMinutes),
        ]);

        $templateKey = $purpose === 'password_reset' ? 'password_reset_otp' : 'otp_login';
        $dispatch = $this->sendTemplate(
            $templateKey,
            $targetPhone,
            [
                'name' => $user->name,
                'otp_code' => $code,
                'expires_minutes' => (string) $expiresMinutes,
            ],
            $user,
            null,
            true,
            'otp-'.$otp->id.'-'.Str::random(6)
        );

        if (! $dispatch || $dispatch->status === 'failed') {
            throw ValidationException::withMessages([
                'identifier' => 'تعذر إرسال رمز التحقق عبر WhatsCRM: '.($dispatch?->error_message ?? 'يرجى مراجعة إعدادات الاتصال.'),
            ]);
        }

        $this->audit->log("auth.otp_sent_{$purpose}", $user, $otp, "إرسال رمز OTP إلى واتساب ({$targetPhone})");

        return $user;
    }

    public function verifyOtpForIdentifier(string $identifier, string $code, string $purpose): User
    {
        $cleanIdentifier = trim($identifier);
        $normalizedPhone = $this->normalizePhone($cleanIdentifier);

        $user = User::query()
            ->with('person')
            ->where('email', $cleanIdentifier)
            ->when($normalizedPhone !== null, function ($q) use ($cleanIdentifier, $normalizedPhone): void {
                $q->orWhere('phone', $cleanIdentifier)
                    ->orWhere('phone', $normalizedPhone)
                    ->orWhereHas('person', fn ($pq) => $pq->where('phone', $cleanIdentifier)->orWhere('phone', $normalizedPhone));
            })
            ->first();

        if (! $user) {
            throw ValidationException::withMessages([
                'otp_code' => 'بيانات الحساب أو رمز التحقق غير صحيحة.',
            ]);
        }

        $otp = WhatsappOtp::where('user_id', $user->id)
            ->where('purpose', $purpose)
            ->whereNull('used_at')
            ->latest('id')
            ->first();

        if (! $otp || $otp->isExpired()) {
            throw ValidationException::withMessages([
                'otp_code' => 'انتهت صلاحية رمز التحقق أو لا يوجد رمز نشط؛ اطلب رمزاً جديداً.',
            ]);
        }

        if ($otp->attempts >= 5) {
            throw ValidationException::withMessages([
                'otp_code' => 'تم تجاوز عدد المحاولات المسموح به للرمز؛ يرجى طلب رمز جديد.',
            ]);
        }

        if (! Hash::check(trim($code), $otp->code_hash)) {
            $otp->increment('attempts');

            throw ValidationException::withMessages([
                'otp_code' => 'رمز التحقق غير صحيح.',
            ]);
        }

        $otp->forceFill(['used_at' => now()])->save();

        return $user;
    }

    /**
     * Handle incoming signed WhatsCRM status webhook and update message tracking state.
     *
     * @param  array<string, mixed>  $payload
     */
    public function handleWebhook(string $rawBody, string $signatureHeader, array $payload): bool
    {
        $secret = $this->getConfig()['webhook_secret'];
        if ($secret !== '' && ! SwatlapWhatsCrmClient::verifyWebhookSignature($rawBody, $signatureHeader, $secret)) {
            return false;
        }

        $data = is_array($payload['data'] ?? null) ? $payload['data'] : $payload;
        $uuid = $data['uuid'] ?? $data['message_uuid'] ?? $payload['uuid'] ?? null;
        $extRef = $data['external_reference'] ?? $payload['external_reference'] ?? null;
        $status = strtolower((string) ($data['status'] ?? $payload['status'] ?? ''));

        if (! in_array($status, ['accepted', 'delivered', 'read', 'failed'], true)) {
            return true;
        }

        $dispatch = WhatsappDispatch::query()
            ->when($uuid, fn ($q) => $q->where('message_uuid', (string) $uuid))
            ->when(! $uuid && $extRef, fn ($q) => $q->where('external_reference', (string) $extRef))
            ->latest('id')
            ->first();

        if ($dispatch) {
            $updates = ['status' => $status];
            if ($extRef && ! $dispatch->external_reference) {
                $updates['external_reference'] = (string) $extRef;
            }
            if ($status === 'delivered' && ! $dispatch->delivered_at) {
                $updates['delivered_at'] = now();
            }
            if ($status === 'read') {
                $updates['delivered_at'] = $dispatch->delivered_at ?? now();
                $updates['read_at'] = now();
            }
            if ($status === 'failed') {
                $updates['error_message'] = (string) ($data['error'] ?? $data['reason'] ?? $data['failure_reason'] ?? 'فشل التسليم من المزود');
            }
            $dispatch->forceFill($updates)->save();
        }

        AuditLog::create([
            'actor_user_id' => null,
            'action' => 'whatsapp.webhook_status',
            'auditable_type' => $dispatch ? WhatsappDispatch::class : null,
            'auditable_id' => $dispatch?->id,
            'reason' => "تحديث حالة رسالة واتساب ({$status})",
            'new_values' => ['uuid' => $uuid, 'status' => $status, 'external_reference' => $extRef],
            'occurred_at' => now(),
        ]);

        return true;
    }

    private function dispatchText(
        ?string $rawPhone,
        string $messageBody,
        string $templateKey,
        ?User $recipient = null,
        ?int $portalNotificationId = null,
        ?string $idempotencyKey = null,
        bool $allowDirectCall = false,
    ): ?WhatsappDispatch {
        $normalized = $this->normalizePhone($rawPhone);
        if ($normalized === null) {
            return null;
        }

        $cfg = $this->getConfig();
        if (! $allowDirectCall && ! $cfg['enabled']) {
            return null;
        }

        $client = $this->makeClient();
        $dispatch = WhatsappDispatch::create([
            'user_id' => $recipient?->id,
            'template_key' => $templateKey,
            'recipient_phone' => $normalized,
            'message_type' => 'text',
            'message_body' => $messageBody,
            'status' => 'pending',
        ]);

        if (! $client) {
            $dispatch->forceFill([
                'status' => 'failed',
                'error_message' => 'بيانات ربط WhatsCRM غير مكتملة.',
            ])->save();

            return $dispatch;
        }

        $idem = $idempotencyKey ?? ('ummah-wa-'.$dispatch->id.'-'.Str::random(6));

        try {
            $res = $client->sendText($normalized, $messageBody, $idem);
            $data = is_array($res['data'] ?? null) ? $res['data'] : $res;
            $uuid = $data['uuid'] ?? $data['message_uuid'] ?? $res['uuid'] ?? null;
            $extRef = $data['external_reference'] ?? $res['external_reference'] ?? null;
            $apiStatus = strtolower((string) ($data['status'] ?? $res['status'] ?? 'accepted'));

            $dispatch->forceFill([
                'message_uuid' => $uuid ? (string) $uuid : null,
                'external_reference' => $extRef ? (string) $extRef : null,
                'status' => in_array($apiStatus, ['accepted', 'delivered', 'read', 'failed'], true) ? $apiStatus : 'accepted',
                'meta' => $res,
                'sent_at' => now(),
            ])->save();

            NotificationLog::create([
                'portal_notification_id' => $portalNotificationId,
                'recipient_user_id' => $recipient?->id,
                'channel' => 'whatsapp',
                'reason' => $templateKey,
                'status' => 'sent',
                'scheduled_at' => now(),
                'attempted_at' => now(),
            ]);
        } catch (Throwable $e) {
            $dispatch->forceFill([
                'status' => 'failed',
                'error_message' => Str::limit($e->getMessage(), 500),
            ])->save();

            NotificationLog::create([
                'portal_notification_id' => $portalNotificationId,
                'recipient_user_id' => $recipient?->id,
                'channel' => 'whatsapp',
                'reason' => $templateKey,
                'status' => 'failed',
                'scheduled_at' => now(),
                'attempted_at' => now(),
                'error_message' => Str::limit($e->getMessage(), 500),
            ]);
        }

        return $dispatch->fresh();
    }

    private function decryptSecret(?string $encrypted): string
    {
        if (! is_string($encrypted) || $encrypted === '') {
            return '';
        }

        try {
            return Crypt::decryptString($encrypted);
        } catch (Throwable) {
            return '';
        }
    }
}
