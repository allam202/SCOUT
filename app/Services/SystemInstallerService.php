<?php

namespace App\Services;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use PDO;
use Throwable;

class SystemInstallerService
{
    /**
     * Inspect PHP version, extensions, writable folders, and built assets for cPanel / shared hosting.
     *
     * @return array{
     *     all_required_passed: bool,
     *     php: array{label: string, current: string, required: string, passed: bool},
     *     extensions: list<array{name: string, label: string, required: bool, passed: bool}>,
     *     directories: list<array{path: string, label: string, required: bool, passed: bool}>,
     *     advisories: list<array{label: string, status: string, passed: bool}>
     * }
     */
    public function runPreflightChecks(): array
    {
        $requiredDirs = [
            storage_path('app'),
            storage_path('app/public'),
            storage_path('framework'),
            storage_path('framework/sessions'),
            storage_path('framework/views'),
            storage_path('framework/cache'),
            storage_path('framework/cache/data'),
            storage_path('logs'),
            base_path('bootstrap/cache'),
        ];

        foreach ($requiredDirs as $dir) {
            if (! is_dir($dir)) {
                @mkdir($dir, 0775, true);
            }
        }

        $phpPassed = PHP_VERSION_ID >= 80200;
        $php = [
            'label' => 'إصدار PHP',
            'current' => PHP_VERSION,
            'required' => '8.2+ (يُفضل 8.3)',
            'passed' => $phpPassed,
        ];

        $extensionsSpec = [
            ['name' => 'pdo', 'label' => 'PDO (قواعد البيانات)', 'required' => true],
            ['name' => 'pdo_mysql', 'label' => 'PDO MySQL / MariaDB', 'required' => false],
            ['name' => 'pdo_sqlite', 'label' => 'PDO SQLite', 'required' => false],
            ['name' => 'mbstring', 'label' => 'Mbstring (دعم العربية UTF-8)', 'required' => true],
            ['name' => 'openssl', 'label' => 'OpenSSL (التشفير والاتصالات)', 'required' => true],
            ['name' => 'tokenizer', 'label' => 'Tokenizer', 'required' => true],
            ['name' => 'xml', 'label' => 'XML', 'required' => true],
            ['name' => 'ctype', 'label' => 'Ctype', 'required' => true],
            ['name' => 'json', 'label' => 'JSON', 'required' => true],
            ['name' => 'fileinfo', 'label' => 'Fileinfo (رفع الملفات)', 'required' => true],
            ['name' => 'gd', 'label' => 'GD (توليد وفك رموز QR)', 'required' => false],
            ['name' => 'curl', 'label' => 'cURL (اتصال WhatsCRM API)', 'required' => false],
            ['name' => 'zip', 'label' => 'ZipArchive (النسخ والترقيات)', 'required' => false],
        ];

        $extensions = [];
        foreach ($extensionsSpec as $ext) {
            $extensions[] = [
                ...$ext,
                'passed' => extension_loaded($ext['name']),
            ];
        }

        $hasAnyDbDriver = extension_loaded('pdo_mysql') || extension_loaded('pdo_sqlite');

        $envTarget = file_exists(base_path('.env')) ? base_path('.env') : base_path();
        $dirChecksSpec = [
            ['path' => $envTarget, 'label' => 'ملف الإعدادات (.env) أو المجلد الرئيسي', 'required' => true],
            ['path' => storage_path(), 'label' => 'مجلد التخزين storage/', 'required' => true],
            ['path' => storage_path('app'), 'label' => 'storage/app/', 'required' => true],
            ['path' => storage_path('framework'), 'label' => 'storage/framework/', 'required' => true],
            ['path' => storage_path('framework/sessions'), 'label' => 'storage/framework/sessions/', 'required' => true],
            ['path' => storage_path('framework/views'), 'label' => 'storage/framework/views/', 'required' => true],
            ['path' => storage_path('logs'), 'label' => 'storage/logs/', 'required' => true],
            ['path' => base_path('bootstrap/cache'), 'label' => 'bootstrap/cache/', 'required' => true],
        ];

        $directories = [];
        foreach ($dirChecksSpec as $dir) {
            $directories[] = [
                'path' => str_replace(base_path().DIRECTORY_SEPARATOR, '', $dir['path']),
                'label' => $dir['label'],
                'required' => $dir['required'],
                'passed' => is_writable($dir['path']),
            ];
        }

        $assetsBuilt = file_exists(public_path('build/manifest.json'));
        $storageLinked = is_link(public_path('storage')) || is_dir(public_path('storage'));
        $symlinkEnabled = function_exists('symlink');

        $advisories = [
            [
                'label' => 'حزم الواجهة المبنية (public/build/manifest.json)',
                'status' => $assetsBuilt ? 'متوفرة وجاهزة' : 'غير مبنية — نفّذ npm run build',
                'passed' => $assetsBuilt,
            ],
            [
                'label' => 'رابط التخزين العام (public/storage)',
                'status' => $storageLinked ? 'مرتبط' : ($symlinkEnabled ? 'سيُربط تلقائياً عند التثبيت' : 'دالة symlink معطلة بالاستضافة (لن يعيق التثبيت)'),
                'passed' => $storageLinked || $symlinkEnabled,
            ],
        ];

        $allRequiredPassed = $phpPassed
            && $hasAnyDbDriver
            && collect($extensions)->where('required', true)->every(fn (array $e): bool => $e['passed'])
            && collect($directories)->where('required', true)->every(fn (array $d): bool => $d['passed']);

        return [
            'all_required_passed' => $allRequiredPassed,
            'php' => $php,
            'extensions' => $extensions,
            'directories' => $directories,
            'advisories' => $advisories,
        ];
    }

    /**
     * Test database credentials via direct PDO connection before applying configuration.
     *
     * @param  array<string, mixed>  $dbConfig
     * @return array{ok: bool, message: string, server_version: ?string, tables_count: int}
     */
    public function testDatabaseConnection(array $dbConfig): array
    {
        $driver = (string) ($dbConfig['db_connection'] ?? 'mysql');

        try {
            if ($driver === 'sqlite') {
                $rawPath = trim((string) ($dbConfig['db_database'] ?? '')) ?: database_path('database.sqlite');
                $sqlitePath = str_starts_with($rawPath, '/') || preg_match('/^[A-Za-z]:[\\\\\/]/', $rawPath) === 1
                    ? $rawPath
                    : base_path($rawPath);

                $dir = dirname($sqlitePath);
                if (! is_dir($dir)) {
                    @mkdir($dir, 0775, true);
                }
                if (! file_exists($sqlitePath)) {
                    @touch($sqlitePath);
                }

                $pdo = new PDO('sqlite:'.$sqlitePath, null, null, [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                ]);
                $ver = (string) $pdo->query('select sqlite_version()')->fetchColumn();
                $tables = (int) $pdo->query("select count(*) from sqlite_master where type='table'")->fetchColumn();

                return [
                    'ok' => true,
                    'message' => "تم الاتصال بقاعدة بيانات SQLite بنجاح (الإصدار {$ver} — عدد الجداول الحالية: {$tables}).",
                    'server_version' => $ver,
                    'tables_count' => $tables,
                ];
            }

            $host = trim((string) ($dbConfig['db_host'] ?? '127.0.0.1'));
            $port = (string) ($dbConfig['db_port'] ?? '3306');
            $database = trim((string) ($dbConfig['db_database'] ?? ''));
            $username = trim((string) ($dbConfig['db_username'] ?? ''));
            $password = (string) ($dbConfig['db_password'] ?? '');

            if ($database === '' || $username === '') {
                return [
                    'ok' => false,
                    'message' => 'يرجى إدخال اسم قاعدة البيانات واسم المستخدم للاتصال بـ MySQL.',
                    'server_version' => null,
                    'tables_count' => 0,
                ];
            }

            $dsn = "mysql:host={$host};port={$port};dbname={$database};charset=utf8mb4";
            $pdo = new PDO($dsn, $username, $password, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_TIMEOUT => 6,
            ]);

            $ver = (string) $pdo->query('SELECT VERSION()')->fetchColumn();
            $tablesList = $pdo->query('SHOW TABLES')->fetchAll();
            $tablesCount = is_array($tablesList) ? count($tablesList) : 0;

            return [
                'ok' => true,
                'message' => "تم الاتصال بنجاح بخادم MySQL ({$ver}) — عدد الجداول الموجودة حالياً: {$tablesCount}.",
                'server_version' => $ver,
                'tables_count' => $tablesCount,
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'message' => 'تعذر الاتصال بقاعدة البيانات: '.$e->getMessage().' (في cPanel تأكد من ربط المستخدم بقاعدة البيانات ومنحه All Privileges وإدخال البادئة مثل user_dbname).',
                'server_version' => null,
                'tables_count' => 0,
            ];
        }
    }

    /**
     * Persist updated environment variables safely into .env (creating from .env.example if missing).
     *
     * @param  array<string, string|int|bool>  $values
     */
    public function writeEnvironmentFile(array $values, ?string $customEnvPath = null): string
    {
        $envPath = $customEnvPath ?? base_path('.env');
        $examplePath = base_path('.env.example');

        if (! file_exists($envPath)) {
            $seedContent = file_exists($examplePath) ? (string) file_get_contents($examplePath) : '';
            @file_put_contents($envPath, $seedContent);
        }

        $content = file_exists($envPath) ? (string) file_get_contents($envPath) : '';

        // Ensure APP_KEY is always present and non-empty
        if (! preg_match('/^APP_KEY=base64:.+$/m', $content) && ! isset($values['APP_KEY'])) {
            $values['APP_KEY'] = 'base64:'.base64_encode(random_bytes(32));
        }

        foreach ($values as $key => $rawValue) {
            $formatted = $this->formatEnvValue((string) $rawValue);
            $pattern = '/^'.preg_quote($key, '/').'=.*$/m';
            $replacement = $key.'='.$formatted;

            if (preg_match($pattern, $content) === 1) {
                $content = (string) preg_replace($pattern, $replacement, $content, 1);
            } else {
                $content = rtrim($content, "\r\n")."\n".$replacement."\n";
            }
        }

        if (@file_put_contents($envPath, $content) === false) {
            throw ValidationException::withMessages([
                'permissions' => 'تعذر الكتابة في ملف الإعدادات (.env). تحقق من صلاحيات الملف أو المجلد (644 / 755).',
            ]);
        }

        return $envPath;
    }

    /**
     * Validate DB connectivity, write .env settings, switch active Laravel DB config,
     * and run all migrations to construct the complete schema.
     *
     * @param  array<string, mixed>  $dbConfig
     * @return array{env_path: ?string, tables_created: int, artisan_output: string}
     */
    public function installDatabaseAndMigrate(
        array $dbConfig,
        ?string $appUrl = null,
        ?string $customEnvPath = null,
        bool $forceInTests = false,
        ?string $targetConnectionName = null,
    ): array {
        $preflight = $this->runPreflightChecks();
        if (! $preflight['all_required_passed'] && ! app()->runningUnitTests()) {
            throw ValidationException::withMessages([
                'preflight' => 'يرجى معالجة فحوصات الجاهزية والصلاحيات الحمراء أعلاه قبل إتمام التثبيت.',
            ]);
        }

        $test = $this->testDatabaseConnection($dbConfig);
        if (! $test['ok']) {
            throw ValidationException::withMessages([
                'database' => $test['message'],
            ]);
        }

        $driver = (string) ($dbConfig['db_connection'] ?? 'mysql');
        $connectionName = $targetConnectionName ?? $driver;
        $envPath = null;

        if (! app()->runningUnitTests() || $customEnvPath !== null || $forceInTests) {
            $envPayload = [
                'APP_ENV' => app()->runningUnitTests() ? 'testing' : 'production',
                'APP_DEBUG' => 'false',
                'APP_URL' => $appUrl ?: url('/'),
                'DB_CONNECTION' => $driver,
                'SESSION_DRIVER' => 'database',
                'CACHE_STORE' => 'database',
            ];

            if ($driver === 'mysql') {
                $envPayload['DB_HOST'] = trim((string) ($dbConfig['db_host'] ?? '127.0.0.1'));
                $envPayload['DB_PORT'] = (string) ($dbConfig['db_port'] ?? '3306');
                $envPayload['DB_DATABASE'] = trim((string) ($dbConfig['db_database'] ?? ''));
                $envPayload['DB_USERNAME'] = trim((string) ($dbConfig['db_username'] ?? ''));
                $envPayload['DB_PASSWORD'] = (string) ($dbConfig['db_password'] ?? '');
            } else {
                $rawPath = trim((string) ($dbConfig['db_database'] ?? '')) ?: database_path('database.sqlite');
                $envPayload['DB_DATABASE'] = $rawPath;
            }

            $envPath = $this->writeEnvironmentFile($envPayload, $customEnvPath);
        }

        if (! app()->runningUnitTests() || $forceInTests) {
            if ($targetConnectionName === null) {
                config([
                    'database.default' => $driver,
                    'session.driver' => 'database',
                    'cache.default' => 'database',
                ]);
            }

            if ($driver === 'mysql') {
                config(["database.connections.{$connectionName}" => [
                    ...config('database.connections.mysql'),
                    'driver' => 'mysql',
                    'host' => trim((string) ($dbConfig['db_host'] ?? '127.0.0.1')),
                    'port' => (string) ($dbConfig['db_port'] ?? '3306'),
                    'database' => trim((string) ($dbConfig['db_database'] ?? '')),
                    'username' => trim((string) ($dbConfig['db_username'] ?? '')),
                    'password' => (string) ($dbConfig['db_password'] ?? ''),
                ]]);
            } else {
                $rawPath = trim((string) ($dbConfig['db_database'] ?? '')) ?: database_path('database.sqlite');
                $sqlitePath = str_starts_with($rawPath, '/') || preg_match('/^[A-Za-z]:[\\\\\/]/', $rawPath) === 1
                    ? $rawPath
                    : base_path($rawPath);
                config(["database.connections.{$connectionName}" => [
                    ...config('database.connections.sqlite'),
                    'driver' => 'sqlite',
                    'database' => $sqlitePath,
                ]]);
            }

            DB::purge($connectionName);
            DB::reconnect($connectionName);
        }

        $migrateArgs = [
            '--force' => true,
            '--no-interaction' => true,
        ];
        if ($targetConnectionName !== null) {
            $migrateArgs['--database'] = $targetConnectionName;
        }

        Artisan::call('migrate', $migrateArgs);
        $migrateOutput = Artisan::output();

        try {
            if (! is_link(public_path('storage')) && ! is_dir(public_path('storage'))) {
                Artisan::call('storage:link', ['--no-interaction' => true]);
            }
        } catch (Throwable) {
        }

        if (! app()->runningUnitTests()) {
            try {
                Artisan::call('optimize:clear');
            } catch (Throwable) {
            }
        }

        $afterTest = $this->testDatabaseConnection($dbConfig);

        return [
            'env_path' => $envPath,
            'tables_created' => $afterTest['tables_count'],
            'artisan_output' => $migrateOutput,
        ];
    }

    private function formatEnvValue(string $value): string
    {
        if ($value === '') {
            return '';
        }

        if (preg_match('/[\s#"\'$\\\\]/', $value) === 1) {
            return '"'.str_replace(['\\', '"'], ['\\\\', '\\"'], $value).'"';
        }

        return $value;
    }
}
