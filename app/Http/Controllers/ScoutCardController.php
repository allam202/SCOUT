<?php

namespace App\Http\Controllers;

use App\Enums\CardStatus;
use App\Enums\RoleKey;
use App\Models\Person;
use App\Models\ScoutCard;
use App\Services\AuthorizationScopeService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\QrCodeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ScoutCardController extends Controller
{
    public function __construct(
        private MembershipAndTransferService $membership,
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private QrCodeService $qr,
    ) {}

    public function decodeQrImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'string'],
        ]);

        $raw = (string) $request->input('image');
        if (str_contains($raw, ',')) {
            $raw = substr($raw, strpos($raw, ',') + 1);
        }

        $binary = base64_decode($raw, true);
        $decoded = $binary !== false ? $this->qr->decodeFromImageBlob($binary) : null;

        return response()->json([
            'found' => $decoded !== null,
            'code' => $decoded,
        ]);
    }

    public function issueForPerson(Request $request, Person $person): RedirectResponse
    {
        $this->authorizeCardManager($request, $person);

        $validated = $request->validate([
            'mode' => ['required', 'in:qr,nfc,both'],
            'template_style' => ['required', 'in:obsidian,holo,cyber,titanium'],
            'qr_token' => ['nullable', 'string', 'max:96'],
            'nfc_uid' => ['nullable', 'string', 'max:64'],
            'replace_existing' => ['nullable', 'boolean'],
        ]);

        if ($validated['mode'] === 'nfc' && empty($validated['nfc_uid'])) {
            return back()->withErrors(['nfc_uid' => 'يرجى مسح بطاقة NFC أو إدخال معرّفها عند اختيار وضع NFC.']);
        }

        try {
            $card = $this->membership->issueCard(
                $person,
                $request->user(),
                $validated['template_style'],
                $validated['nfc_uid'] ?? null,
                $validated['qr_token'] ?? null,
                $validated['mode'],
                $request->boolean('replace_existing', false)
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم تسجيل البطاقة ({$card->card_number}) للمستخدم ({$person->full_name_ar}) بنجاح.");
    }

    public function updateIdentifiers(Request $request, ScoutCard $card): RedirectResponse
    {
        $this->authorizeCardManager($request, $card->person);

        $validated = $request->validate([
            'qr_token' => ['nullable', 'string', 'max:96'],
            'nfc_uid' => ['nullable', 'string', 'max:64'],
        ]);

        try {
            $this->membership->updateCardIdentifiers(
                $card,
                $request->user(),
                $validated['qr_token'] ?? null,
                $validated['nfc_uid'] ?? null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم تحديث معرفات QR / NFC للبطاقة ({$card->card_number}).");
    }

    public function suspend(Request $request, ScoutCard $card): RedirectResponse
    {
        $this->authorizeCardManager($request, $card->person);

        $validated = $request->validate([
            'status' => ['required', 'in:suspended,lost,damaged'],
            'reason' => ['required', 'string', 'max:300'],
        ]);

        $this->membership->reportCardLostOrSuspended(
            $card,
            CardStatus::from($validated['status']),
            $request->user(),
            $validated['reason']
        );

        $msg = $validated['status'] === 'lost'
            ? "تم تسجيل البطاقة ({$card->card_number}) كمفقودة وسيتم إصدار تحذير أمني عند مسحها."
            : "تم تعطيل البطاقة ({$card->card_number}) مؤقتاً.";

        return back()->with('status', $msg);
    }

    public function reactivate(Request $request, ScoutCard $card): RedirectResponse
    {
        $this->authorizeCardManager($request, $card->person);

        $reason = (string) ($request->input('reason') ?: 'إعادة تنشيط البطاقة');
        $this->membership->reactivateCard($card, $request->user(), $reason);

        return back()->with('status', "تمت إعادة تنشيط البطاقة ({$card->card_number}) بنجاح.");
    }

    public function destroy(Request $request, ScoutCard $card): RedirectResponse
    {
        $this->authorizeCardManager($request, $card->person);

        $number = $card->card_number;
        $this->membership->deleteCard($card, $request->user());

        return back()->with('status', "تم حذف البطاقة ({$number}) نهائياً.");
    }

    private function authorizeCardManager(Request $request, ?Person $person): void
    {
        $user = $request->user();
        if (! $this->features->isEnabled('M04')) {
            abort(403, 'ميزة البطاقات الكشفية (M04) معطلة.');
        }

        if ($user->is_super_admin || $user->hasAnyRole([RoleKey::GroupLeader, RoleKey::Deputy, RoleKey::AdminOfficer, RoleKey::AttendanceOfficer])) {
            return;
        }

        if ($person && $person->currentMembership?->unit_id && $this->authz->authorizedUnitIds($user)->contains((int) $person->currentMembership->unit_id)) {
            return;
        }

        abort(403, 'ليست لديك صلاحية إدارة بطاقات هذا العضو.');
    }
}
