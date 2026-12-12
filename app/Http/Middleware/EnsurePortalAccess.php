<?php

namespace App\Http\Middleware;

use App\Enums\PortalType;
use App\Services\AuthorizationScopeService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePortalAccess
{
    public function __construct(private AuthorizationScopeService $authz) {}

    public function handle(Request $request, Closure $next, string $portalValue): Response
    {
        $user = $request->user();
        if (! $user) {
            return redirect()->route('login');
        }

        $portal = PortalType::from($portalValue);

        if (! $this->authz->canAccessPortal($user, $portal)) {
            if ($request->expectsJson()) {
                return response()->json([
                    'message' => 'ليست لديك صلاحية الوصول إلى هذه البوابة.',
                    'portal' => $portal->value,
                ], 403);
            }

            return response()->view('errors.portal-forbidden', [
                'portal' => $portal,
            ], 403);
        }

        if ($user->active_portal !== $portal->value) {
            $user->forceFill(['active_portal' => $portal->value])->save();
        }

        return $next($request);
    }
}
