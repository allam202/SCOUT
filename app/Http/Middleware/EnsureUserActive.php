<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('login');
        }

        if (! $user->isAccountActive()) {
            Auth::logout();
            if ($request->hasSession()) {
                $request->session()->invalidate();
                $request->session()->regenerateToken();
            }

            if ($request->expectsJson()) {
                return response()->json(['message' => 'هذا الحساب معلق أو غير نشط حالياً.'], 403);
            }

            return redirect()->route('login')->withErrors([
                'email' => 'هذا الحساب معلق أو غير نشط حالياً. يرجى التواصل مع الإدارة.',
            ]);
        }

        return $next($request);
    }
}
