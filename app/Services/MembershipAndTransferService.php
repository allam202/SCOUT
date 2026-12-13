<?php

namespace App\Services;

use App\Enums\AssignmentStatus;
use App\Enums\CardStatus;
use App\Enums\MembershipStatus;
use App\Models\GuardianLink;
use App\Models\JoinRequest;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\ScoutCard;
use App\Models\ScoutGroup;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\SmallTeam;
use App\Models\TransferProposal;
use App\Models\UniformRequest;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class MembershipAndTransferService
{
    public function __construct(
        private AuditService $audit,
        private FeatureRegistryService $features,
        private NotificationService $notifications,
    ) {}

    public function generateMembershipNumber(): string
    {
        $year = now()->format('Y');
        $seq = Person::count() + 1;

        return sprintf('UMH-%s-%04d', $year, $seq);
    }

    public function findPotentialDuplicates(string $fullNameAr, ?Carbon $birthDate = null, ?string $phone = null): Collection
    {
        return Person::query()
            ->where(function ($q) use ($fullNameAr, $birthDate, $phone): void {
                $q->where('full_name_ar', 'like', '%'.trim($fullNameAr).'%');
                if ($birthDate !== null) {
                    $q->orWhere(function ($sq) use ($birthDate, $fullNameAr): void {
                        $sq->whereDate('birth_date', $birthDate->toDateString())
                            ->where('first_name_ar', explode(' ', trim($fullNameAr))[0]);
                    });
                }
                if ($phone !== null && $phone !== '') {
                    $q->orWhere('phone', $phone);
                }
            })
            ->limit(10)
            ->get();
    }

    public function approveJoinRequest(
        JoinRequest $request,
        User $approver,
        Unit $targetUnit,
        ?Person $existingPerson = null,
        ?Carbon $probationEndsAt = null,
    ): Person {
        return DB::transaction(function () use ($request, $approver, $targetUnit, $existingPerson, $probationEndsAt): Person {
            $person = $existingPerson ?? Person::create([
                'membership_number' => $this->generateMembershipNumber(),
                'full_name_ar' => $request->applicant_name,
                'first_name_ar' => explode(' ', trim($request->applicant_name))[0],
                'gender' => $request->gender,
                'birth_date' => $request->birth_date,
                'birth_date_complete' => $request->birth_date !== null,
                'phone' => $request->phone,
                'email' => $request->email,
                'preferred_language' => $request->preferred_language ?? 'ar',
            ]);

            $season = Season::where('scout_group_id', $targetUnit->scout_group_id)->where('status', 'active')->first();

            ScoutMembership::where('person_id', $person->id)
                ->where('is_current', true)
                ->update(['is_current' => false, 'effective_to' => now()->toDateString()]);

            ScoutMembership::create([
                'person_id' => $person->id,
                'season_id' => $season?->id,
                'age_stage_id' => $targetUnit->age_stage_id,
                'unit_id' => $targetUnit->id,
                'membership_type' => 'scout',
                'status' => MembershipStatus::NewApplicant,
                'joined_at' => now()->toDateString(),
                'effective_from' => now()->toDateString(),
                'is_current' => true,
                'reason' => 'اعتماد طلب انضمام #'.$request->id,
                'approved_by' => $approver->id,
            ]);

            if ($this->features->isEnabled('M04', $targetUnit->id)) {
                $this->issueCard($person, $approver);
            }

            $request->update([
                'status' => 'approved',
                'matched_person_id' => $person->id,
                'assigned_stage_id' => $targetUnit->age_stage_id,
                'assigned_unit_id' => $targetUnit->id,
                'probation_ends_at' => $probationEndsAt?->toDateString() ?? now()->addDays(30)->toDateString(),
                'approved_by' => $approver->id,
            ]);

            $this->audit->log('join_request.approved', $approver, $request, 'قبول وتوزيع العضو', [], [
                'person_id' => $person->id,
                'unit_id' => $targetUnit->id,
            ], 'unit', $targetUnit->id);

            if ($person->phone) {
                try {
                    app(WhatsAppService::class)->sendTemplate('welcome_account', $person->phone, [
                        'name' => $person->full_name_ar,
                        'membership_number' => $person->membership_number,
                        'email' => $person->email ?? '—',
                    ], $person->user);
                } catch (\Throwable) {
                }
            }

            return $person;
        });
    }

    public function changeMembershipStatus(
        Person $person,
        MembershipStatus $newStatus,
        User $actor,
        string $reason,
        ?Carbon $effectiveFrom = null,
        ?Carbon $leaveEndsAt = null,
    ): ScoutMembership {
        return DB::transaction(function () use ($person, $newStatus, $actor, $reason, $effectiveFrom, $leaveEndsAt): ScoutMembership {
            $current = $person->currentMembership;
            $effective = ($effectiveFrom ?? now())->toDateString();

            if ($current) {
                $current->update([
                    'is_current' => false,
                    'effective_to' => $effective,
                ]);
            }

            $next = ScoutMembership::create([
                'person_id' => $person->id,
                'season_id' => $current?->season_id,
                'age_stage_id' => $current?->age_stage_id,
                'unit_id' => $current?->unit_id,
                'small_team_id' => $current?->small_team_id,
                'membership_type' => $current?->membership_type ?? 'scout',
                'status' => $newStatus,
                'leave_starts_at' => $newStatus === MembershipStatus::TemporaryLeave ? $effective : null,
                'leave_ends_at' => $newStatus === MembershipStatus::TemporaryLeave ? $leaveEndsAt?->toDateString() : null,
                'joined_at' => $current?->joined_at ?? $effective,
                'effective_from' => $effective,
                'is_current' => true,
                'reason' => $reason,
                'approved_by' => $actor->id,
            ]);

            if ($newStatus === MembershipStatus::Withdrawn) {
                OrganizationalAssignment::where('person_id', $person->id)
                    ->whereIn('status', ['active', 'approved_future'])
                    ->update(['status' => 'ended', 'ends_at' => $effective]);
            }

            $this->audit->log('membership.status_changed', $actor, $next, $reason, [
                'old_status' => $current?->status?->value,
            ], ['new_status' => $newStatus->value]);

            return $next;
        });
    }

    public function issueCard(
        Person $person,
        User $issuer,
        string $templateStyle = 'obsidian',
        ?string $nfcUid = null,
        ?string $customQrToken = null,
        string $mode = 'both',
        bool $replacePrevious = true,
    ): ScoutCard {
        $normalizedNfc = $nfcUid !== null && trim($nfcUid) !== '' ? strtoupper(trim($nfcUid)) : null;
        $normalizedQr = $customQrToken !== null && trim($customQrToken) !== '' ? trim($customQrToken) : null;

        if ($mode === 'nfc' && $normalizedQr === null) {
            $normalizedQr = 'NFC-ONLY-'.strtoupper(Str::random(16));
        }

        $qrToken = $normalizedQr ?? hash('sha256', $person->membership_number.'|'.Str::uuid());

        if (ScoutCard::where('qr_token', $qrToken)->exists()) {
            throw ValidationException::withMessages(['qr_token' => 'رمز الـ QR هذا مسجل مسبقاً على بطاقة أخرى.']);
        }

        if ($normalizedNfc !== null && ScoutCard::where('nfc_uid', $normalizedNfc)->exists()) {
            throw ValidationException::withMessages(['nfc_uid' => 'معرّف شريحة NFC هذا مسجل مسبقاً على بطاقة أخرى.']);
        }

        $existingActive = $replacePrevious ? $person->activeCard : null;

        $card = ScoutCard::create([
            'person_id' => $person->id,
            'card_number' => 'CRD-'.strtoupper(Str::random(8)),
            'qr_token' => $qrToken,
            'nfc_uid' => $mode === 'qr' ? null : $normalizedNfc,
            'template_style' => $templateStyle,
            'status' => CardStatus::Active,
            'issued_at' => now(),
            'expires_at' => now()->addYear(),
            'issued_by' => $issuer->id,
        ]);

        if ($existingActive) {
            $existingActive->update([
                'status' => CardStatus::Replaced,
                'replaced_by_card_id' => $card->id,
                'status_reason' => 'إصدار بطاقة بديلة',
            ]);
        }

        $this->audit->log('card.issued', $issuer, $card, "إصدار بطاقة ({$mode})", [], [
            'person_id' => $person->id,
            'card_number' => $card->card_number,
            'has_nfc' => $card->nfc_uid !== null,
        ]);

        return $card;
    }

    public function reactivateCard(ScoutCard $card, User $actor, ?string $reason = null): ScoutCard
    {
        $old = ['status' => $card->status->value];
        $card->update([
            'status' => CardStatus::Active,
            'status_reason' => $reason ?? 'إعادة تنشيط البطاقة',
            'replaced_by_card_id' => null,
        ]);

        $this->audit->log('card.reactivated', $actor, $card, $card->status_reason, $old, ['status' => CardStatus::Active->value]);

        return $card->fresh();
    }

    public function updateCardIdentifiers(ScoutCard $card, User $actor, ?string $qrToken = null, ?string $nfcUid = null): ScoutCard
    {
        $updates = [];

        if ($qrToken !== null && trim($qrToken) !== '' && trim($qrToken) !== $card->qr_token) {
            $trimmedQr = trim($qrToken);
            if (ScoutCard::where('qr_token', $trimmedQr)->where('id', '!=', $card->id)->exists()) {
                throw ValidationException::withMessages(['qr_token' => 'رمز QR مستخدم في بطاقة أخرى.']);
            }
            $updates['qr_token'] = $trimmedQr;
        }

        if ($nfcUid !== null) {
            $trimmedNfc = trim($nfcUid) !== '' ? strtoupper(trim($nfcUid)) : null;
            if ($trimmedNfc !== null && ScoutCard::where('nfc_uid', $trimmedNfc)->where('id', '!=', $card->id)->exists()) {
                throw ValidationException::withMessages(['nfc_uid' => 'شريحة NFC مسجلة لبطاقة أخرى.']);
            }
            $updates['nfc_uid'] = $trimmedNfc;
        }

        if (! empty($updates)) {
            $old = $card->only(['qr_token', 'nfc_uid']);
            $card->update($updates);
            $this->audit->log('card.identifiers_updated', $actor, $card, 'تحديث معرفات QR/NFC للبطاقة', $old, $updates);
        }

        return $card->fresh();
    }

    public function deleteCard(ScoutCard $card, User $actor): void
    {
        $snapshot = [
            'person_id' => $card->person_id,
            'card_number' => $card->card_number,
            'status' => $card->status->value,
        ];

        $card->delete();

        $this->audit->log('card.deleted', $actor, null, "حذف نهائي للبطاقة ({$snapshot['card_number']})", $snapshot, []);
    }

    public function reportCardLostOrSuspended(ScoutCard $card, CardStatus $status, User $actor, string $reason): ScoutCard
    {
        if (! in_array($status, [CardStatus::Lost, CardStatus::Damaged, CardStatus::Suspended], true)) {
            throw ValidationException::withMessages(['status' => 'حالة تعطيل البطاقة غير صالحة.']);
        }

        $old = ['status' => $card->status->value];
        $card->update(['status' => $status, 'status_reason' => $reason]);

        $this->audit->log('card.status_changed', $actor, $card, $reason, $old, ['status' => $status->value]);

        return $card->fresh();
    }

    public function linkGuardian(
        Person $guardian,
        Person $child,
        string $relationshipType,
        array $rights,
        User $verifier,
        ?string $proofPath = null,
    ): GuardianLink {
        $link = GuardianLink::updateOrCreate(
            [
                'guardian_person_id' => $guardian->id,
                'child_person_id' => $child->id,
                'relationship_type' => $relationshipType,
            ],
            [
                'has_portal_access' => $rights['has_portal_access'] ?? ($relationshipType !== 'emergency_contact'),
                'can_view_attendance' => $rights['can_view_attendance'] ?? true,
                'can_approve_activities' => $rights['can_approve_activities'] ?? ($relationshipType !== 'emergency_contact'),
                'can_pickup_child' => $rights['can_pickup_child'] ?? true,
                'can_manage_finance' => $rights['can_manage_finance'] ?? false,
                'receives_attendance_alerts' => $rights['receives_attendance_alerts'] ?? true,
                'verification_status' => 'verified',
                'proof_document_path' => $proofPath,
                'protection_restriction' => false,
                'effective_from' => now()->toDateString(),
                'verified_by' => $verifier->id,
            ]
        );

        if ($link->has_portal_access && $guardian->user) {
            UserRole::firstOrCreate([
                'user_id' => $guardian->user->id,
                'role_key' => 'parent',
                'scope_type' => 'person',
                'scope_id' => $child->id,
            ], ['is_active' => true, 'granted_by' => $verifier->id]);
        }

        $this->audit->log('guardian.linked', $verifier, $link, 'توثيق صلة ولي الأمر', [], [
            'guardian_id' => $guardian->id,
            'child_id' => $child->id,
            'relationship' => $relationshipType,
        ]);

        return $link;
    }

    /**
     * Daily age-based transition scanner (Spec §43 & M21).
     * Never moves a member automatically — creates at most ONE non-duplicate nomination and notifies leaders.
     */
    public function scanAgeTransitions(?Carbon $asOf = null): Collection
    {
        if (! $this->features->isEnabled('M21')) {
            return collect();
        }

        $date = $asOf ?? now();
        $created = collect();

        $memberships = ScoutMembership::with(['person', 'stage', 'unit'])
            ->where('is_current', true)
            ->where('membership_type', 'scout')
            ->whereIn('status', [MembershipStatus::Active->value, MembershipStatus::NewApplicant->value])
            ->get();

        foreach ($memberships as $membership) {
            $person = $membership->person;
            $stage = $membership->stage;

            if (! $person || ! $stage || ! $person->birth_date || ! $person->birth_date_complete) {
                continue;
            }

            $age = $person->ageAt($date);
            if ($age === null || $age <= (float) $stage->max_age) {
                // Check approaching threshold (within 90 days of exceeding max_age)
                $approxTurnDate = $person->birth_date->copy()->addYears((int) ceil((float) $stage->max_age));
                $daysToEligible = $date->diffInDays($approxTurnDate, false);
                if ($daysToEligible < 0 || $daysToEligible > 90) {
                    continue;
                }
            }

            $existing = TransferProposal::where('person_id', $person->id)
                ->where('transfer_type', 'stage_age_transition')
                ->where('from_stage_id', $stage->id)
                ->whereNotIn('status', ['rejected', 'executed'])
                ->exists();

            if ($existing) {
                continue;
            }

            $nextStage = $stage->nextStage;
            $targetUnit = $nextStage
                ? Unit::where('age_stage_id', $nextStage->id)->where('status', 'active')->first()
                : null;

            $proposal = TransferProposal::create([
                'person_id' => $person->id,
                'transfer_type' => 'stage_age_transition',
                'from_stage_id' => $stage->id,
                'from_unit_id' => $membership->unit_id,
                'from_team_id' => $membership->small_team_id,
                'to_stage_id' => $nextStage?->id,
                'to_unit_id' => $targetUnit?->id,
                'status' => $nextStage && $targetUnit ? 'nominated' : 'needs_decision',
                'eligible_at' => $date->toDateString(),
                'reason' => $nextStage
                    ? 'ترشيح انتقال عمري من '.$stage->name_ar.' إلى '.$nextStage->name_ar
                    : 'بلغ السن الأعلى للمرحلة ولا توجد مرحلة تالية أو وحدة مستقبلة متاحة — يتطلب قرارًا بشريًا',
                'conflict_checks' => [
                    'current_age' => $age,
                    'has_next_stage' => $nextStage !== null,
                    'has_target_unit' => $targetUnit !== null,
                ],
            ]);

            $created->push($proposal);
        }

        return $created;
    }

    public function approveTransfer(
        TransferProposal $proposal,
        User $approver,
        Unit $toUnit,
        Carbon $effectiveAt,
        ?int $toTeamId = null,
        ?string $transitionNotes = null,
    ): TransferProposal {
        $seats = $toUnit->availableSeats();
        if ($seats !== null && $seats <= 0) {
            throw ValidationException::withMessages([
                'to_unit_id' => 'الوحدة المستقبلة مكتملة السعة الاستيعابية ولا توجد أماكن متاحة حاليًا.',
            ]);
        }

        $proposal->update([
            'to_stage_id' => $toUnit->age_stage_id,
            'to_unit_id' => $toUnit->id,
            'to_team_id' => $toTeamId,
            'effective_at' => $effectiveAt->toDateString(),
            'transition_program_notes' => $transitionNotes,
            'status' => $effectiveAt->isFuture() ? 'scheduled' : 'approved',
            'approved_by' => $approver->id,
        ]);

        if (! $effectiveAt->isFuture()) {
            return $this->executeTransfer($proposal->fresh(), $approver);
        }

        $this->audit->log('transfer.scheduled', $approver, $proposal, $proposal->reason, [], [
            'effective_at' => $effectiveAt->toDateString(),
            'to_unit_id' => $toUnit->id,
        ], 'unit', $toUnit->id);

        return $proposal->fresh();
    }

    public function executeTransfer(TransferProposal $proposal, ?User $actor = null): TransferProposal
    {
        return DB::transaction(function () use ($proposal, $actor): TransferProposal {
            $person = $proposal->person;
            $current = $person->currentMembership;
            $effective = ($proposal->effective_at ?? now())->toDateString();

            if ($current) {
                $current->update([
                    'is_current' => false,
                    'effective_to' => $effective,
                ]);
            }

            ScoutMembership::create([
                'person_id' => $person->id,
                'season_id' => $current?->season_id ?? ScoutGroup::first()?->activeSeason()?->id,
                'age_stage_id' => $proposal->to_stage_id,
                'unit_id' => $proposal->to_unit_id,
                'small_team_id' => $proposal->to_team_id,
                'membership_type' => $current?->membership_type ?? 'scout',
                'status' => $current?->status ?? MembershipStatus::Active,
                'joined_at' => $current?->joined_at ?? $effective,
                'effective_from' => $effective,
                'is_current' => true,
                'reason' => $proposal->reason ?? 'تنفيذ نقل تنظيمي/عمري',
                'approved_by' => $proposal->approved_by ?? $actor?->id,
            ]);

            $proposal->update([
                'status' => 'executed',
                'executed_at' => now(),
                'integration_followup_due_at' => now()->addDays(30)->toDateString(),
            ]);

            if ($this->features->isEnabled('M30')) {
                UniformRequest::create([
                    'person_id' => $person->id,
                    'reason' => 'age_transition',
                    'status' => 'requested',
                ]);
            }

            $this->audit->log('transfer.executed', $actor, $proposal, 'تنفيذ النقل وتحديث التشكيل مع حفظ التاريخ', [], [
                'from_unit_id' => $proposal->from_unit_id,
                'to_unit_id' => $proposal->to_unit_id,
            ], 'unit', $proposal->to_unit_id);

            return $proposal->fresh();
        });
    }

    public function executeDueScheduledTransfers(?Carbon $asOf = null): int
    {
        $today = ($asOf ?? now())->toDateString();
        $due = TransferProposal::where('status', 'scheduled')
            ->whereDate('effective_at', '<=', $today)
            ->get();

        foreach ($due as $proposal) {
            $this->executeTransfer($proposal);
        }

        return $due->count();
    }

    public function createPersonDirectly(array $data, User $actor, ?Unit $unit = null, ?SmallTeam $team = null, string $membershipType = 'scout'): Person
    {
        return DB::transaction(function () use ($data, $actor, $unit, $team, $membershipType): Person {
            $birthDate = ! empty($data['birth_date']) ? Carbon::parse($data['birth_date']) : null;
            $person = Person::create([
                'membership_number' => $this->generateMembershipNumber(),
                'full_name_ar' => trim((string) $data['full_name_ar']),
                'first_name_ar' => explode(' ', trim((string) $data['full_name_ar']))[0],
                'gender' => $data['gender'] ?? 'unspecified',
                'birth_date' => $birthDate?->toDateString(),
                'birth_date_complete' => $birthDate !== null,
                'phone' => $data['phone'] ?? null,
                'email' => $data['email'] ?? null,
                'address' => $data['address'] ?? null,
                'preferred_language' => 'ar',
            ]);

            $season = ScoutGroup::first()?->activeSeason();

            ScoutMembership::create([
                'person_id' => $person->id,
                'season_id' => $season?->id,
                'age_stage_id' => $unit?->age_stage_id,
                'unit_id' => $unit?->id,
                'small_team_id' => $team?->id,
                'membership_type' => $membershipType,
                'status' => MembershipStatus::Active,
                'joined_at' => now()->toDateString(),
                'effective_from' => now()->toDateString(),
                'is_current' => true,
                'reason' => 'تسجيل إداري مباشر (§18)',
                'approved_by' => $actor->id,
            ]);

            if ($unit && $this->features->isEnabled('M04', $unit->id)) {
                $this->issueCard($person, $actor);
            }

            $this->audit->log('person.created_directly', $actor, $person, "إدخال إداري مباشر للعضو ({$person->membership_number})");

            return $person;
        });
    }

    public function rejectJoinRequest(JoinRequest $request, User $actor, string $reason, bool $needsInfo = false): JoinRequest
    {
        $request->update([
            'status' => $needsInfo ? 'needs_info' : 'rejected',
            'rejection_reason' => $reason,
            'reviewed_by' => $actor->id,
        ]);

        $this->audit->log($needsInfo ? 'join_request.needs_info' : 'join_request.rejected', $actor, $request, $reason);

        return $request->fresh();
    }

    public function deferTransfer(TransferProposal $proposal, User $actor, Carbon $deferredUntil, string $reason): TransferProposal
    {
        $proposal->update([
            'status' => 'deferred',
            'deferred_until' => $deferredUntil->toDateString(),
            'reason' => $reason,
            'approved_by' => $actor->id,
        ]);

        $this->audit->log('transfer.deferred', $actor, $proposal, $reason, [], ['deferred_until' => $deferredUntil->toDateString()]);

        return $proposal->fresh();
    }

    public function rejectTransfer(TransferProposal $proposal, User $actor, string $reason): TransferProposal
    {
        $proposal->update([
            'status' => 'rejected',
            'reason' => $reason,
            'approved_by' => $actor->id,
        ]);

        $this->audit->log('transfer.rejected', $actor, $proposal, $reason);

        return $proposal->fresh();
    }

    public function assignSmallTeam(Person $person, ?SmallTeam $team, User $actor, string $reason): ScoutMembership
    {
        $current = $person->currentMembership;
        if (! $current) {
            throw ValidationException::withMessages(['membership' => 'لا توجد عضوية حالية فعّالة لهذا الفرد لتوزيعه على فريق صغير.']);
        }

        $oldTeamId = $current->small_team_id;
        $current->update([
            'small_team_id' => $team?->id,
            'unit_id' => $team?->unit_id ?? $current->unit_id,
            'reason' => $reason,
        ]);

        $this->audit->log('membership.team_assigned', $actor, $current, $reason, ['small_team_id' => $oldTeamId], ['small_team_id' => $team?->id]);

        return $current->fresh();
    }

    public function createAndActivateAssignment(array $data, User $actor): OrganizationalAssignment
    {
        return DB::transaction(function () use ($data, $actor): OrganizationalAssignment {
            $startsAt = Carbon::parse($data['starts_at']);
            $status = $startsAt->isFuture() ? AssignmentStatus::ApprovedFuture : AssignmentStatus::Active;

            $assignment = OrganizationalAssignment::create([
                'person_id' => $data['person_id'],
                'season_id' => $data['season_id'] ?? null,
                'title_ar' => $data['title_ar'],
                'role_key' => $data['role_key'],
                'scope_type' => $data['scope_type'] ?? 'unit',
                'scope_id' => $data['scope_id'] ?? null,
                'deputy_person_id' => $data['deputy_person_id'] ?? null,
                'starts_at' => $startsAt->toDateString(),
                'ends_at' => ! empty($data['ends_at']) ? Carbon::parse($data['ends_at'])->toDateString() : null,
                'status' => $status,
                'reason' => $data['reason'] ?? 'تكليف تنظيمي معتمد',
                'approved_by' => $actor->id,
                'approved_at' => now(),
                'handover_tasks' => $data['handover_tasks'] ?? [],
            ]);

            $person = Person::find($data['person_id']);
            if ($person?->user_id && $status === AssignmentStatus::Active) {
                UserRole::firstOrCreate([
                    'user_id' => $person->user_id,
                    'role_key' => $data['role_key'],
                    'scope_type' => $data['scope_type'] ?? 'unit',
                    'scope_id' => $data['scope_id'] ?? null,
                ], [
                    'starts_at' => $startsAt,
                    'ends_at' => ! empty($data['ends_at']) ? Carbon::parse($data['ends_at']) : null,
                    'is_active' => true,
                    'granted_by' => $actor->id,
                ]);
            }

            $this->audit->log('assignment.activated', $actor, $assignment, $assignment->reason);

            return $assignment;
        });
    }

    public function endAssignment(OrganizationalAssignment $assignment, User $actor, string $reason): OrganizationalAssignment
    {
        return DB::transaction(function () use ($assignment, $actor, $reason): OrganizationalAssignment {
            $assignment->update([
                'status' => AssignmentStatus::Ended,
                'ends_at' => now()->toDateString(),
                'reason' => $reason,
            ]);

            if ($assignment->person?->user_id) {
                UserRole::where('user_id', $assignment->person->user_id)
                    ->where('role_key', $assignment->role_key->value)
                    ->where('scope_type', $assignment->scope_type->value)
                    ->when($assignment->scope_id !== null, fn ($q) => $q->where('scope_id', $assignment->scope_id))
                    ->update(['is_active' => false, 'ends_at' => now()]);
            }

            $this->audit->log('assignment.ended', $actor, $assignment, $reason);

            return $assignment->fresh();
        });
    }
}
