<?php

use App\Models\AuditLog;
use App\Models\NotificationLog;
use App\Models\SystemFeature;
use App\Models\User;
use App\Models\WhatsappDispatch;
use App\Models\WhatsappOtp;
use App\Services\NotificationService;
use App\Services\SetupAndTemplatesService;
use App\Services\WhatsAppService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;

uses(RefreshDatabase::class);

function bootWhatsCrmTestContext(): array
{
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'group_name_ar' => 'مجموعة أُمّة الكشفية',
        'super_admin_name' => 'المشرف العام',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'group_leader_name' => 'قائد المجموعة',
        'group_leader_email' => 'leader@ummah.test',
        'group_leader_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);

    return $init;
}

test('super admin configures encrypted WhatsCRM keys and custom templates, verifies connection, sends test message, and syncs signed webhooks', function (): void {
    $ctx = bootWhatsCrmTestContext();
    $admin = $ctx['super_admin'];
    $leader = $ctx['group_leader'];

    // Non-super-admin cannot access WhatsCRM settings
    $this->actingAs($leader)->get(route('super-admin.whatsapp'))->assertForbidden();

    // Super admin opens WhatsCRM settings & templates console
    $this->actingAs($admin)
        ->get(route('super-admin.whatsapp'))
        ->assertOk()
        ->assertSee('WHATSCRM_API_URL')
        ->assertSee('WHATSCRM_APP_ID')
        ->assertSee('WHATSCRM_APP_KEY')
        ->assertSee('رسالة الترحيب وتفعيل الحساب')
        ->assertSee('نسيت كلمة المرور / استعادة الحساب (OTP)');

    // Save WhatsCRM API settings + custom template
    $this->actingAs($admin)
        ->post(route('super-admin.whatsapp.update'), [
            'enabled' => '1',
            'api_url' => 'https://crm.swatlap.test/api/v1/whatsapp',
            'app_id' => 'wapp_scout_001',
            'app_key' => 'wapp_key_secret_999',
            'webhook_secret' => 'whsec_test_secret_123',
            'country_code' => '20',
            'timeout_seconds' => 15,
            'templates' => [
                'welcome_account' => [
                    'enabled' => '1',
                    'body' => 'أهلاً بك يا {name} في {group_name} — رقمك: {membership_number}',
                ],
            ],
        ])
        ->assertRedirect();

    $m05 = SystemFeature::where('code', 'M05')->firstOrFail();
    expect($m05->config['whatscrm']['app_id'])->toBe('wapp_scout_001');
    expect($m05->config['whatscrm']['app_key_encrypted'])->not->toBe('wapp_key_secret_999');

    // Re-saving without entering app_key preserves existing encrypted key cleanly
    $this->actingAs($admin)
        ->post(route('super-admin.whatsapp.update'), [
            'enabled' => '1',
            'api_url' => 'https://crm.swatlap.test/api/v1/whatsapp',
            'app_id' => 'wapp_scout_001',
            'app_key' => '',
            'country_code' => '20',
        ])
        ->assertRedirect();

    expect(app(WhatsAppService::class)->getConfig()['app_key'])->toBe('wapp_key_secret_999');

    // Fake WhatsCRM v1 HTTP endpoints
    Http::fake([
        'https://crm.swatlap.test/api/v1/whatsapp/application' => Http::response([
            'ok' => true,
            'data' => ['app_id' => 'wapp_scout_001', 'phone' => '201000000001', 'status' => 'connected'],
        ], 200),
        'https://crm.swatlap.test/api/v1/whatsapp/usage' => Http::response([
            'ok' => true,
            'data' => ['daily_used' => 3, 'daily_limit' => 500],
        ], 200),
        'https://crm.swatlap.test/api/v1/whatsapp/messages' => Http::response([
            'ok' => true,
            'data' => ['uuid' => 'msg-uuid-777', 'status' => 'accepted', 'external_reference' => 'evo-ref-123'],
        ], 200),
    ]);

    // Test connection sends proper X-App-Id & Bearer Token headers
    $this->actingAs($admin)
        ->post(route('super-admin.whatsapp.test-connection'))
        ->assertRedirect()
        ->assertSessionHas('whatsapp_connection_result.ok', true);

    Http::assertSent(fn (Request $req): bool => $req->url() === 'https://crm.swatlap.test/api/v1/whatsapp/application'
        && $req->hasHeader('X-App-Id', 'wapp_scout_001')
        && $req->hasHeader('Authorization', 'Bearer wapp_key_secret_999'));

    // Direct test message normalizes Egyptian phone 010... -> 2010...
    $this->actingAs($admin)
        ->post(route('super-admin.whatsapp.test-send'), [
            'phone' => '01012345678',
            'message' => 'رسالة اختبار فورية',
        ])
        ->assertRedirect();

    $dispatch = WhatsappDispatch::where('message_uuid', 'msg-uuid-777')->firstOrFail();
    expect($dispatch->recipient_phone)->toBe('201012345678');
    expect($dispatch->status)->toBe('accepted');
    expect(NotificationLog::where('channel', 'whatsapp')->where('reason', 'manual_test')->exists())->toBeTrue();

    // Signed Webhook rejects invalid HMAC and processes valid HMAC
    $webhookPayload = json_encode(['uuid' => 'msg-uuid-777', 'status' => 'read', 'external_reference' => 'evo-ref-123'], JSON_THROW_ON_ERROR);
    $this->call('POST', route('webhooks.whatscrm'), [], [], [], [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_X-WhatsCRM-Signature' => 'sha256=badsignature',
    ], $webhookPayload)->assertStatus(401);

    $validSig = 'sha256='.hash_hmac('sha256', $webhookPayload, 'whsec_test_secret_123');
    $this->call('POST', route('webhooks.whatscrm'), [], [], [], [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_X-WhatsCRM-Signature' => $validSig,
    ], $webhookPayload)->assertOk()->assertJson(['ok' => true]);

    expect($dispatch->fresh()->status)->toBe('read');
    expect($dispatch->fresh()->read_at)->not->toBeNull();
    expect(AuditLog::where('action', 'whatsapp.webhook_status')->exists())->toBeTrue();
});

test('WhatsCRM dispatches invite links, welcome messages, task reminders, OTP login, and forgot-password reset end-to-end', function (): void {
    $ctx = bootWhatsCrmTestContext();
    $admin = $ctx['super_admin'];

    app(WhatsAppService::class)->updateSettings([
        'enabled' => true,
        'api_url' => 'https://crm.swatlap.test/api/v1/whatsapp',
        'app_id' => 'wapp_scout_live',
        'app_key' => 'wapp_key_live',
        'country_code' => '20',
    ], $admin);

    $sentBodies = [];
    Http::fake([
        'https://crm.swatlap.test/api/v1/whatsapp/messages' => function (Request $req) use (&$sentBodies) {
            $sentBodies[] = $req->data();

            return Http::response([
                'ok' => true,
                'data' => ['uuid' => 'uuid-'.count($sentBodies), 'status' => 'accepted'],
            ], 200);
        },
    ]);

    // 1. Inviting a user with a phone automatically sends invite_link via WhatsCRM
    $this->actingAs($admin)
        ->post(route('super-admin.accounts.invite'), [
            'email' => 'newscout@ummah.test',
            'portal_scope' => 'unit_leader',
            'phone' => '01122334455',
        ])
        ->assertRedirect();

    expect(WhatsappDispatch::where('template_key', 'invite_link')->where('recipient_phone', '201122334455')->exists())->toBeTrue();

    // Extract invite link token from latest sent body and accept invite -> triggers welcome_account
    $inviteMsg = collect($sentBodies)->first(fn (array $b): bool => str_contains($b['message'] ?? '', '/invite/'));
    expect($inviteMsg)->not->toBeNull();
    preg_match('#/invite/([A-Za-z0-9]+)#', $inviteMsg['message'], $matches);
    $token = $matches[1];

    auth()->logout();
    $this->post(route('invite.accept', $token), [
        'name' => 'أحمد القائد الجديد',
        'phone' => '01122334455',
        'password' => 'InitialPass123!',
        'password_confirmation' => 'InitialPass123!',
    ])->assertRedirect(route('portal.home'));

    $newUser = User::where('email', 'newscout@ummah.test')->firstOrFail();
    expect(WhatsappDispatch::where('template_key', 'welcome_account')->where('user_id', $newUser->id)->exists())->toBeTrue();

    // 2. NotificationService automatically dispatches task_reminder & urgent_safety_alert to WhatsApp
    app(NotificationService::class)->notify(
        $newUser,
        'مراجعة خطة المعسكر الكشفي',
        'يرجى تأكيد التكليف قبل الخميس.',
        'task_reminder',
        99,
        'normal',
        true
    );
    expect(WhatsappDispatch::where('template_key', 'task_reminder')->where('user_id', $newUser->id)->exists())->toBeTrue();

    // 3. Login via WhatsApp OTP (wrong code blocked, valid code authenticates user)
    auth()->logout();
    $this->get(route('login'))->assertOk()->assertSee('نسيت كلمة المرور؟')->assertSee('الدخول برمز واتساب (OTP)');

    $this->post(route('login.otp.send'), ['identifier' => '01122334455'])
        ->assertRedirect();

    $otpMsg = collect($sentBodies)->last()['message'] ?? '';
    preg_match('/\*(\d{6})\*/', $otpMsg, $otpMatch);
    $loginOtp = $otpMatch[1] ?? '';
    expect(strlen($loginOtp))->toBe(6);

    // Wrong OTP attempt increments attempts and fails cleanly
    $this->post(route('login.otp.verify'), [
        'identifier' => '01122334455',
        'otp_code' => '000000',
    ])->assertSessionHasErrors('otp_code');

    expect(WhatsappOtp::where('user_id', $newUser->id)->where('purpose', 'login_otp')->latest('id')->firstOrFail()->attempts)->toBe(1);

    // Valid OTP logs the user in cleanly
    $this->post(route('login.otp.verify'), [
        'identifier' => 'newscout@ummah.test',
        'otp_code' => $loginOtp,
    ])->assertRedirect(route('portal.home'));
    $this->assertAuthenticatedAs($newUser);

    // 4. Forgot password via WhatsApp OTP resets password cleanly
    auth()->logout();
    $this->post(route('password.otp.send'), ['identifier' => 'newscout@ummah.test'])->assertRedirect();

    $resetMsg = collect($sentBodies)->last()['message'] ?? '';
    preg_match('/\*(\d{6})\*/', $resetMsg, $resetMatch);
    $resetOtp = $resetMatch[1] ?? '';
    expect(strlen($resetOtp))->toBe(6);

    $this->post(route('password.otp.reset'), [
        'identifier' => 'newscout@ummah.test',
        'otp_code' => $resetOtp,
        'password' => 'ResetStrongPass999!',
        'password_confirmation' => 'ResetStrongPass999!',
    ])->assertRedirect(route('login'));

    expect(Hash::check('ResetStrongPass999!', $newUser->fresh()->password))->toBeTrue();
    expect(AuditLog::where('action', 'auth.password_reset_whatsapp')->exists())->toBeTrue();

    // User logs in with the new password cleanly
    $this->post(route('login.attempt'), [
        'email' => 'newscout@ummah.test',
        'password' => 'ResetStrongPass999!',
    ])->assertRedirect(route('portal.home'));
});
