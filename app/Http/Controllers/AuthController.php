<?php

namespace App\Http\Controllers;

use App\Enums\UserStatus;
use App\Models\ScoutGroup;
use App\Models\User;
use App\Models\UserInvitation;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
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
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = $invitation->user_id
            ? User::findOrFail($invitation->user_id)
            : User::create([
                'name' => $validated['name'],
                'email' => $invitation->email,
                'password' => Hash::make($validated['password']),
                'status' => UserStatus::Active->value,
                'email_verified_at' => now(),
            ]);

        $user->forceFill([
            'name' => $validated['name'],
            'password' => Hash::make($validated['password']),
            'status' => UserStatus::Active->value,
            'email_verified_at' => now(),
        ])->save();

        $invitation->forceFill([
            'accepted_at' => now(),
        ])->save();

        $this->audit->log('user.invitation_accepted', $user, $invitation, 'تفعيل الحساب عبر رابط الدعوة');

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('portal.home')->with('status', 'تم تفعيل حسابك وتسجيل الدخول بنجاح.');
    }
}
