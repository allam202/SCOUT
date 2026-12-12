<?php

namespace App\Http\Middleware;

use App\Models\RolePreviewSession;
use App\Models\SystemFeature;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class EnsureOperationalAccess
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! Schema::hasTable('system_features')) {
            return $next($request);
        }

        $user = $request->user();
        $ops = SystemFeature::where('code', 'OPS')->first();
        $cfg = is_array($ops?->config) ? $ops->config : [];
        $maintenanceActive = (bool) ($cfg['maintenance_mode'] ?? false);

        if ($maintenanceActive && ! ($user?->is_super_admin) && ! $request->is('up', 'login', 'logout', 'setup', 'setup/*', 'super-admin', 'super-admin/*', 'assets/*', 'build/*')) {
            if ($request->expectsJson()) {
                return response()->json([
                    'message' => $cfg['maintenance_message'] ?? 'النظام في وضع الصيانة المجدولة.',
                ], 503);
            }

            return response()->view('errors.maintenance', [
                'maintenanceMessage' => $cfg['maintenance_message'] ?? 'النظام في وضع الصيانة المجدولة لتحسين الخدمة وسنعود للعمل قريباً.',
            ], 503);
        }

        $previewSession = null;
        if ($user && $request->session()->has('ummah_role_preview_id')) {
            $previewSession = RolePreviewSession::where('id', $request->session()->get('ummah_role_preview_id'))
                ->where('admin_user_id', $user->id)
                ->whereNull('ended_at')
                ->first();

            if (! $previewSession) {
                $request->session()->forget('ummah_role_preview_id');
            }
        }

        View::share('activeRolePreview', $previewSession);
        View::share('maintenanceModeActive', $maintenanceActive);

        if ($previewSession && ! in_array($request->method(), ['GET', 'HEAD', 'OPTIONS'], true)) {
            if (! $request->routeIs('super-admin.role-preview.stop', 'logout')) {
                if ($request->expectsJson()) {
                    return response()->json([
                        'message' => 'وضع معاينة الدور للقراءة فقط؛ لا يُسمح بتعديل البيانات أثناء المعاينة (§11.6).',
                    ], 403);
                }

                return back()->withErrors([
                    'preview' => 'أنت في وضع معاينة الدور (للقراءة فقط)؛ أوقف المعاينة أولاً لإجراء أي تعديل (§11.6).',
                ]);
            }
        }

        return $next($request);
    }
}
