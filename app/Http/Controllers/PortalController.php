<?php

namespace App\Http\Controllers;

use App\Enums\PortalType;
use App\Models\PortalNotification;
use App\Services\FeatureRegistryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class PortalController extends Controller
{
    public function __construct(private FeatureRegistryService $features) {}

    public function home(Request $request): View
    {
        $user = $request->user();
        $portals = $user->availablePortals();
        $notifications = $user->portalNotifications()
            ->latest()
            ->limit(25)
            ->get();

        return view('portal.index', [
            'user' => $user,
            'portals' => $portals,
            'notifications' => $notifications,
            'features' => $this->features,
        ]);
    }

    public function markNotificationRead(Request $request, PortalNotification $notification): RedirectResponse
    {
        if (! $request->user()->is_super_admin && (int) $notification->user_id !== (int) $request->user()->id) {
            abort(403);
        }

        $notification->forceFill([
            'read_at' => now(),
        ])->save();

        return back()->with('status', 'تم تعليم الإشعار كمقروء.');
    }

    public function updatePreferences(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'accent_preference' => ['required', Rule::in(['burgundy', 'coral', 'teal', 'ocean', 'amber', 'violet'])],
            'motion_preference' => ['required', Rule::in(['full', 'reduced'])],
            'active_portal' => ['nullable', Rule::in(array_map(static fn (PortalType $p): string => $p->value, PortalType::cases()))],
        ]);

        $request->user()->forceFill([
            'accent_preference' => $validated['accent_preference'],
            'motion_preference' => $validated['motion_preference'],
        ])->save();

        return back()->with('status', 'تم حفظ تفضيلات الواجهة والألوان.');
    }
}
