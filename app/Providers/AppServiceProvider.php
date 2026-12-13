<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;
use Throwable;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if ($this->app->runningUnitTests()) {
            return;
        }

        if (empty(config('app.key'))) {
            config(['app.key' => 'base64:'.base64_encode(random_bytes(32))]);
        }

        // Prevent fatal DB errors on fresh cPanel deployments before /setup creates database tables
        if (config('session.driver') === 'database' || config('cache.default') === 'database') {
            $hasSessions = false;
            $hasCache = false;
            try {
                DB::connection()->getPdo();
                $hasSessions = Schema::hasTable('sessions');
                $hasCache = Schema::hasTable('cache');
            } catch (Throwable) {
            }

            if (config('session.driver') === 'database' && ! $hasSessions) {
                config(['session.driver' => 'file']);
            }
            if (config('cache.default') === 'database' && ! $hasCache) {
                config(['cache.default' => 'file']);
            }
        }
    }
}
