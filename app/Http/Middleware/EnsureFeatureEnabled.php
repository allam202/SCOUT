<?php

namespace App\Http\Middleware;

use App\Services\FeatureRegistryService;
use Closure;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureFeatureEnabled
{
    public function __construct(private FeatureRegistryService $features) {}

    public function handle(Request $request, Closure $next, string $featureCode, ?string $unitParam = null): Response
    {
        $unitId = $this->resolveUnitId($request, $unitParam);

        if (! $this->features->isEnabled($featureCode, $unitId)) {
            if ($request->expectsJson()) {
                return response()->json([
                    'message' => 'هذه الميزة غير مفعّلة حالياً في إعدادات النظام أو نطاق الوحدة.',
                    'feature_code' => $featureCode,
                ], 403);
            }

            return response()->view('errors.feature-disabled', [
                'featureCode' => $featureCode,
            ], 403);
        }

        return $next($request);
    }

    private function resolveUnitId(Request $request, ?string $unitParam): ?int
    {
        if ($unitParam !== null) {
            $routeVal = $request->route($unitParam);
            if ($routeVal instanceof Model && isset($routeVal->unit_id)) {
                return (int) $routeVal->unit_id;
            }
            if ($routeVal instanceof Model && method_exists($routeVal, 'getKey') && $unitParam === 'unit') {
                return (int) $routeVal->getKey();
            }
            if (is_numeric($routeVal)) {
                return (int) $routeVal;
            }
        }

        $inputUnit = $request->input('unit_id') ?? $request->query('unit_id');

        return is_numeric($inputUnit) ? (int) $inputUnit : null;
    }
}
