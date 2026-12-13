<?php

namespace App\Http\Controllers;

use App\Services\FeatureRegistryService;
use App\Services\SetupAndTemplatesService;
use App\Services\SystemInstallerService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class SetupController extends Controller
{
    public function __construct(
        private SetupAndTemplatesService $setup,
        private SystemInstallerService $installer,
    ) {}

    public function show(Request $request): View|RedirectResponse
    {
        if ($this->setup->isSystemInitialized()) {
            return redirect()->route('login');
        }

        $defaultDriver = (string) config('database.default', 'mysql');
        if (! in_array($defaultDriver, ['mysql', 'sqlite'], true)) {
            $defaultDriver = 'mysql';
        }

        return view('setup.wizard', [
            'profiles' => FeatureRegistryService::operatingProfiles(),
            'preflight' => $this->installer->runPreflightChecks(),
            'defaults' => [
                'app_url' => $request->getSchemeAndHttpHost(),
                'db_connection' => $defaultDriver,
                'db_host' => (string) config('database.connections.mysql.host', '127.0.0.1'),
                'db_port' => (string) config('database.connections.mysql.port', '3306'),
                'db_database' => (string) config("database.connections.{$defaultDriver}.database", ''),
                'db_username' => (string) config('database.connections.mysql.username', ''),
            ],
        ]);
    }

    public function testDatabase(Request $request): JsonResponse|RedirectResponse
    {
        if ($this->setup->isSystemInitialized()) {
            return $request->expectsJson()
                ? response()->json(['ok' => false, 'message' => 'النظام مهيّأ مسبقاً.'], 403)
                : redirect()->route('login');
        }

        $validated = $request->validate([
            'db_connection' => ['required', Rule::in(['mysql', 'sqlite'])],
            'db_host' => ['nullable', 'string', 'max:180'],
            'db_port' => ['nullable', 'string', 'max:10'],
            'db_database' => ['nullable', 'string', 'max:255'],
            'db_username' => ['nullable', 'string', 'max:180'],
            'db_password' => ['nullable', 'string', 'max:180'],
        ]);

        $result = $this->installer->testDatabaseConnection($validated);

        if ($request->expectsJson()) {
            return response()->json($result, $result['ok'] ? 200 : 422);
        }

        return back()->withInput()->with($result['ok'] ? 'status' : 'error', $result['message']);
    }

    public function store(Request $request): RedirectResponse
    {
        if ($this->setup->isSystemInitialized()) {
            return redirect()->route('login');
        }

        $validated = $request->validate([
            'configure_database' => ['nullable', 'boolean'],
            'app_url' => ['nullable', 'url', 'max:255'],
            'db_connection' => ['nullable', Rule::in(['mysql', 'sqlite'])],
            'db_host' => ['nullable', 'string', 'max:180'],
            'db_port' => ['nullable', 'string', 'max:10'],
            'db_database' => ['nullable', 'string', 'max:255'],
            'db_username' => ['nullable', 'string', 'max:180'],
            'db_password' => ['nullable', 'string', 'max:180'],
            'group_name_ar' => ['required', 'string', 'max:180'],
            'group_name_alt' => ['nullable', 'string', 'max:180'],
            'contact_email' => ['nullable', 'email', 'max:180'],
            'contact_phone' => ['nullable', 'string', 'max:40'],
            'timezone' => ['required', 'string', 'max:60'],
            'super_admin_name' => ['required', 'string', 'max:150'],
            'super_admin_email' => ['required', 'email', 'max:180'],
            'super_admin_password' => ['required', 'string', 'min:8', 'confirmed'],
            'group_leader_name' => ['nullable', 'string', 'max:150'],
            'group_leader_email' => ['nullable', 'email', 'different:super_admin_email', 'max:180'],
            'group_leader_password' => ['nullable', 'required_with:group_leader_email', 'string', 'min:8'],
            'operating_profile' => ['required', Rule::in(array_keys(FeatureRegistryService::operatingProfiles()))],
            'apply_optional_templates' => ['nullable', 'boolean'],
        ]);

        if ($request->boolean('configure_database', false)) {
            $driver = (string) ($validated['db_connection'] ?? 'mysql');
            if ($driver === 'mysql') {
                $request->validate([
                    'db_host' => ['required', 'string', 'max:180'],
                    'db_database' => ['required', 'string', 'max:255'],
                    'db_username' => ['required', 'string', 'max:180'],
                ]);
            }

            try {
                $this->installer->installDatabaseAndMigrate(
                    [
                        'db_connection' => $driver,
                        'db_host' => $validated['db_host'] ?? '127.0.0.1',
                        'db_port' => $validated['db_port'] ?? '3306',
                        'db_database' => $validated['db_database'] ?? '',
                        'db_username' => $validated['db_username'] ?? '',
                        'db_password' => $validated['db_password'] ?? '',
                    ],
                    $validated['app_url'] ?? $request->getSchemeAndHttpHost()
                );
            } catch (ValidationException $e) {
                return back()->withInput($request->except(['super_admin_password', 'super_admin_password_confirmation', 'group_leader_password', 'db_password']))
                    ->withErrors($e->errors());
            }
        }

        $result = $this->setup->initializeSystem([
            ...$validated,
            'apply_optional_templates' => $request->boolean('apply_optional_templates'),
        ]);

        Auth::login($result['super_admin']);
        $request->session()->regenerate();

        return redirect()->route('super-admin.index')
            ->with('status', 'تم بناء قاعدة البيانات وتهيئة منظومة أُمّة الكشفية وإنشاء حساب المدير الفائق بنجاح.');
    }
}
