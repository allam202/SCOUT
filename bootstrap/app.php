<?php

use App\Http\Middleware\EnsureFeatureEnabled;
use App\Http\Middleware\EnsureOperationalAccess;
use App\Http\Middleware\EnsurePortalAccess;
use App\Http\Middleware\EnsureSystemInitialized;
use App\Http\Middleware\EnsureUserActive;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            EnsureSystemInitialized::class,
            EnsureOperationalAccess::class,
        ]);

        $middleware->validateCsrfTokens(except: [
            'webhooks/whatscrm',
        ]);

        $middleware->alias([
            'active.user' => EnsureUserActive::class,
            'feature' => EnsureFeatureEnabled::class,
            'portal' => EnsurePortalAccess::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
