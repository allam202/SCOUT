<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Auto-bootstrap a clean .env on fresh cPanel installations before Laravel boots
$rootDir = dirname(__DIR__);
$envFile = $rootDir.'/.env';
$exampleEnvFile = $rootDir.'/.env.example';
if (! file_exists($envFile) && file_exists($exampleEnvFile) && is_writable($rootDir)) {
    $envContent = (string) file_get_contents($exampleEnvFile);
    $freshKey = 'base64:'.base64_encode(random_bytes(32));
    $envContent = preg_replace('/^APP_KEY=.*$/m', 'APP_KEY='.$freshKey, $envContent) ?? $envContent;
    $envContent = preg_replace('/^SESSION_DRIVER=.*$/m', 'SESSION_DRIVER=file', $envContent) ?? $envContent;
    $envContent = preg_replace('/^CACHE_STORE=.*$/m', 'CACHE_STORE=file', $envContent) ?? $envContent;
    @file_put_contents($envFile, $envContent);
}

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../vendor/autoload.php';

// Bootstrap Laravel and handle the request...
/** @var Application $app */
$app = require_once __DIR__.'/../bootstrap/app.php';

$app->handleRequest(Request::capture());
