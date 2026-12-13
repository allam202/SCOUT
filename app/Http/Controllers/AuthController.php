<?php

namespace App\Http\Controllers;

use App\Enums\UserStatus;
use App\Models\ScoutGroup;
use App\Models\User;
use App\Models\UserInvitation;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class AuthController extends Controller
{
    public function __construct(
        private AuditService $audit,
        private FeatureRegistryService $features,
    ) {}

    public function showLogin(): View|RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('portal.home');
        }

        return view('auth.login', [
            'groupName' => ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية',
            'features' => $this->features,
        ]);
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withInput($request->only('email'))
                ->withErrors(['email' => 'بيانات الدخول غير صحيحة.']);
        }

        /** @var User $user */
        $user = Auth::user();

        if (! $user->isAccountActive()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()->withErrors([
                'email' => 'الحساب معلّق أو مجمّد حالياً. يرجى مراجعة الإدارة.',
            ]);
        }

        $request->session()->regenerate();
        $user->forceFill(['last_login_at' => now()])->save();

        $this->audit->log('auth.login', $user, $user, 'تسجيل دخول ناجح إلى البوابة');

        return redirect()->intended(route('portal.home'));
    }

    public function logout(Request $request): RedirectResponse
    {
        $user = $request->user();
        if ($user) {
            $this->audit->log('auth.logout', $user, $user, 'تسجيل خروج');
        }

        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return $this->features->isEnabled('M37')
            ? redirect()->route('public.home')
            : redirect()->route('login');
    }

    public function showInvite(string $token): View
    {
        $tokenHash = hash('sha256', $token);
        $invitation = UserInvitation::where('token_hash', $tokenHash)->firstOrFail();

        return view('auth.invite', [
            'invitation' => $invitation,
            'token' => $token,
            'expired' => $invitation->accepted_at !== null || ($invitation->expires_at && $invitation->expires_at->isPast()),
        ]);
    }

    public function acceptInvite(Request $request, string $token): RedirectResponse
    {
        $tokenHash = hash('sha256', $token);
        $invitation = UserInvitation::where('token_hash', $tokenHash)->firstOrFail();

        if ($invitation->accepted_at !== null || ($invitation->expires_at && $invitation->expires_at->isPast())) {
            return back()->withErrors(['token' => 'رابط الدعوة منتهي الصلاحية أو مستخدم من قبل.']);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'phone' => ['nullable', 'string', 'max:40'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $resolvedPhone = $validated['phone'] ?? $invitation->phone;

        $user = $invitation->user_id
            ? User::findOrFail($invitation->user_id)
            : User::create([
                'name' => $validated['name'],
                'email' => $invitation->email,
                'phone' => $resolvedPhone,
                'password' => Hash::make($validated['password']),
                'status' => UserStatus::Active->value,
                'email_verified_at' => now(),
            ]);

        $user->forceFill([
            'name' => $validated['name'],
            'phone' => $resolvedPhone ?: $user->phone,
            'password' => Hash::make($validated['password']),
            'status' => UserStatus::Active->value,
            'email_verified_at' => now(),
        ])->save();

        $invitation->forceFill([
            'accepted_at' => now(),
        ])->save();

        $this->audit->log('user.invitation_accepted', $user, $invitation, 'تفعيل الحساب عبر رابط الدعوة');

        if ($user->phone) {
            try {
                app(WhatsAppService::class)->sendTemplate('welcome_account', $user->phone, [
                    'name' => $user->name,
                    'membership_number' => $user->person?->membership_number ?? 'نشط',
                    'email' => $user->email,
                ], $user);
            } catch (\Throwable) {
            }
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('portal.home')->with('status', 'تم تفعيل حسابك وتسجيل الدخول بنجاح.');
    }

    public function showForgotPassword(): View
    {
        return view('auth.forgot-password', [
            'groupName' => ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية',
        ]);
    }

    public function sendForgotPasswordOtp(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string', 'max:180'],
        ]);

        try {
            $user = $whatsapp->issueOtpForIdentifier($validated['identifier'], 'password_reset');
        } catch (ValidationException $e) {
            return back()->withInput()->withErrors($e->errors());
        }

        return back()
            ->with('otp_sent', true)
            ->with('otp_identifier', $validated['identifier'])
            ->with('status', 'تم إرسال رمز استعادة كلمة المرور إلى رقم الواتساب المسجل لحساب ('.$user->name.').');
    }

    public function resetPasswordWithOtp(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string', 'max:180'],
            'otp_code' => ['required', 'string', 'min:4', 'max:12'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        try {
            $user = $whatsapp->verifyOtpForIdentifier($validated['identifier'], $validated['otp_code'], 'password_reset');
        } catch (ValidationException $e) {
            return back()->withInput($request->only('identifier'))
                ->with('otp_sent', true)
                ->with('otp_identifier', $validated['identifier'])
                ->withErrors($e->errors());
        }

        $user->forceFill([
            'password' => Hash::make($validated['password']),
        ])->save();

        $this->audit->log('auth.password_reset_whatsapp', $user, $user, 'إعادة تعيين كلمة المرور عبر رمز OTP واتساب');

        return redirect()->route('login')->with('status', 'تم تحديث كلمة المرور بنجاح — يمكنك تسجيل الدخول الآن.');
    }

    public function showOtpLogin(): View
    {
        return view('auth.otp-login', [
            'groupName' => ScoutGroup::query()->value('name_ar') ?? 'مجموعة أُمّة الكشفية',
        ]);
    }

    public function sendLoginOtp(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string', 'max:180'],
        ]);

        try {
            $user = $whatsapp->issueOtpForIdentifier($validated['identifier'], 'login_otp');
        } catch (ValidationException $e) {
            return back()->withInput()->withErrors($e->errors());
        }

        return back()
            ->with('otp_sent', true)
            ->with('otp_identifier', $validated['identifier'])
            ->with('status', 'تم إرسال رمز الدخول المؤقت عبر واتساب لحساب ('.$user->name.').');
    }

    public function verifyLoginOtp(Request $request, WhatsAppService $whatsapp): RedirectResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string', 'max:180'],
            'otp_code' => ['required', 'string', 'min:4', 'max:12'],
        ]);

        try {
            $user = $whatsapp->verifyOtpForIdentifier($validated['identifier'], $validated['otp_code'], 'login_otp');
        } catch (ValidationException $e) {
            return back()->withInput($request->only('identifier'))
                ->with('otp_sent', true)
                ->with('otp_identifier', $validated['identifier'])
                ->withErrors($e->errors());
        }

        Auth::login($user);
        $request->session()->regenerate();
        $user->forceFill(['last_login_at' => now()])->save();

        $this->audit->log('auth.login_whatsapp_otp', $user, $user, 'تسجيل دخول عبر رمز OTP واتساب');

        return redirect()->intended(route('portal.home'))->with('status', 'تم تسجيل الدخول عبر واتساب بنجاح.');
    }

    public function whatscrmWebhook(Request $request, WhatsAppService $whatsapp): JsonResponse
    {
        $rawBody = $request->getContent();
        $signature = (string) $request->header('X-WhatsCRM-Signature', '');
        $payload = json_decode($rawBody, true);
        if (! is_array($payload)) {
            $payload = $request->all();
        }

        $verified = $whatsapp->handleWebhook($rawBody, $signature, $payload);

        if (! $verified) {
            return response()->json(['ok' => false, 'message' => 'Invalid X-WhatsCRM-Signature'], 401);
        }

        return response()->json(['ok' => true]);
    }
}
