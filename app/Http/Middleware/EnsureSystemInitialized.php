<?php

namespace App\Http\Middleware;

use App\Services\SetupAndTemplatesService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureSystemInitialized
{
    public function __construct(private SetupAndTemplatesService $setup) {}

    public function handle(Request $request, Closure $next): Response
    {
        if ($request->is('up', 'setup', 'setup/*', 'assets/*', 'build/*')) {
            return $next($request);
        }

        if (! $this->setup->isSystemInitialized()) {
            if ($request->expectsJson()) {
                return response()->json(['message' => 'النظام يتطلب استكمال معالج التهيئة الأولية أولاً.'], 503);
            }

            return redirect()->route('setup.show');
        }

        return $next($request);
    }
}
