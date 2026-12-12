<?php

namespace App\Http\Controllers;

use App\Services\FeatureRegistryService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class SetupController extends Controller
{
    public function __construct(private SetupAndTemplatesService $setup) {}

    public function show(): View|RedirectResponse
    {
        if ($this->setup->isSystemInitialized()) {
            return redirect()->route('login');
        }

        return view('setup.wizard', [
            'profiles' => FeatureRegistryService::operatingProfiles(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        if ($this->setup->isSystemInitialized()) {
            return redirect()->route('login');
        }

        $validated = $request->validate([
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

        $result = $this->setup->initializeSystem([
            ...$validated,
            'apply_optional_templates' => $request->boolean('apply_optional_templates'),
        ]);

        Auth::login($result['super_admin']);
        $request->session()->regenerate();

        return redirect()->route('super-admin.index')
            ->with('status', 'تمت تهيئة نظام مجموعة أُمّة الكشفية بنجاح.');
    }
}
