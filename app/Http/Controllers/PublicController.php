<?php

namespace App\Http\Controllers;

use App\Models\AgeStage;
use App\Models\Announcement;
use App\Models\ArchiveItem;
use App\Models\GeneralCertificate;
use App\Models\JoinRequest;
use App\Models\ScoutGroup;
use App\Models\Unit;
use App\Services\AuditService;
use App\Services\FeatureRegistryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class PublicController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuditService $audit,
    ) {}

    public function home(): View|RedirectResponse
    {
        if (! $this->features->isEnabled('M37')) {
            return auth()->check()
                ? redirect()->route('portal.home')
                : redirect()->route('login');
        }

        $group = ScoutGroup::query()->first();
        $stages = AgeStage::query()->where('status', 'active')->orderBy('sort_order')->get();
        $activeUnitsCount = Unit::query()->where('status', 'active')->count();

        $publicNews = $this->features->isEnabled('M35')
            ? Announcement::where('target_portal', 'public')->latest('publish_at')->limit(4)->get()
            : collect();
        $publicGallery = $this->features->isEnabled('M33')
            ? ArchiveItem::where('publish_status', 'public_published')->where('consent_verified', true)->latest()->limit(4)->get()
            : collect();

        return view('public.home', [
            'group' => $group,
            'stages' => $stages,
            'activeUnitsCount' => $activeUnitsCount,
            'publicNews' => $publicNews,
            'publicGallery' => $publicGallery,
            'features' => $this->features,
        ]);
    }

    public function showJoin(): View
    {
        return view('public.join', [
            'group' => ScoutGroup::query()->first(),
            'stages' => AgeStage::query()->where('status', 'active')->orderBy('sort_order')->get(),
        ]);
    }

    public function submitJoin(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'applicant_name' => ['required', 'string', 'max:180'],
            'birth_date' => ['nullable', 'date'],
            'gender' => ['required', 'in:male,female,unspecified'],
            'phone' => ['required', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:180'],
            'assigned_stage_id' => ['nullable', 'exists:age_stages,id'],
            'guardian_name' => ['nullable', 'string', 'max:180'],
            'guardian_phone' => ['nullable', 'string', 'max:40'],
            'guardian_relation' => ['nullable', 'string', 'max:40'],
            'previous_experience' => ['nullable', 'string', 'max:1200'],
        ]);

        $joinRequest = JoinRequest::create([
            ...$validated,
            'preferred_language' => 'ar',
            'status' => 'submitted',
        ]);

        $this->audit->log('join_request.submitted', null, $joinRequest, 'تقديم طلب انضمام إلكتروني');

        return redirect()->route('public.join')
            ->with('status', "تم استلام طلب الانضمام بنجاح! رقم المتابعة: #{$joinRequest->id}");
    }

    public function verifyCertificate(Request $request): View
    {
        $code = trim((string) $request->query('code', ''));
        $certificate = null;

        if ($code !== '') {
            $certificate = GeneralCertificate::query()
                ->with('person:id,full_name_ar,membership_number')
                ->where('reference_code', $code)
                ->orWhere('verification_token', $code)
                ->first();
        }

        return view('public.verify-certificate', [
            'code' => $code,
            'certificate' => $certificate,
        ]);
    }
}
