<?php

namespace App\Services;

use App\Enums\SeasonStatus;
use App\Enums\TaskStatus;
use App\Models\Camp;
use App\Models\CampLodging;
use App\Models\CampRegistration;
use App\Models\CampTransport;
use App\Models\CashAdvance;
use App\Models\Competition;
use App\Models\CompetitionScore;
use App\Models\ConsentRecord;
use App\Models\CouncilDecision;
use App\Models\CustodyRecord;
use App\Models\Donation;
use App\Models\EquipmentReservation;
use App\Models\FeeDefinition;
use App\Models\FeeExemption;
use App\Models\FinancialTransaction;
use App\Models\ImportBatch;
use App\Models\InventoryItem;
use App\Models\InventoryMovement;
use App\Models\MemberDue;
use App\Models\OperationalTask;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\ScoutGroup;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\SmallTeam;
use App\Models\Treasury;
use App\Models\UniformRequest;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OperationsFinanceInventoryService
{
    public function __construct(
        private AuditService $audit,
        private FeatureRegistryService $features,
    ) {}

    public function registerForCamp(Camp $camp, Person $person): CampRegistration
    {
        if (! $this->features->isEnabled('M22')) {
            throw ValidationException::withMessages(['feature' => 'ميزة المعسكرات والرحلات غير مفعلة.']);
        }

        $hasConsent = ConsentRecord::where('child_person_id', $person->id)
            ->where('context_type', Camp::class)
            ->where('context_id', $camp->id)
            ->where('status', 'approved')
            ->exists();

        $hasEmergency = $person->healthRecord && ! empty($person->healthRecord->emergency_contact_phone);

        if ($person->isMinor() && ! $hasConsent) {
            throw ValidationException::withMessages([
                'consent' => 'لا يمكن اعتماد تسجيل القاصر في المعسكر قبل موافقة ولي الأمر وتصريح السلامة.',
            ]);
        }

        $acceptedCount = $camp->registrations()->where('status', 'accepted')->count();
        $isFull = $camp->capacity !== null && $acceptedCount >= $camp->capacity;

        return CampRegistration::updateOrCreate(
            ['camp_id' => $camp->id, 'person_id' => $person->id],
            [
                'status' => $isFull ? 'waitlisted' : 'accepted',
                'waitlist_position' => $isFull ? $camp->registrations()->where('status', 'waitlisted')->count() + 1 : null,
                'consent_ok' => ! $person->isMinor() || $hasConsent,
                'emergency_ok' => (bool) $hasEmergency,
                'fee_status' => (float) $camp->fee_amount > 0 ? 'pending' : 'unbilled',
            ]
        );
    }

    public function assignLodgingOrTransport(CampRegistration $reg, ?CampLodging $lodging, ?CampTransport $transport, User $actor): CampRegistration
    {
        if ($lodging) {
            if ($lodging->occupiedCount() >= $lodging->capacity && $reg->lodging_id !== $lodging->id) {
                throw ValidationException::withMessages(['lodging' => 'تم بلوغ السعة القصوى للخيمة أو الغرفة المحددة.']);
            }
            if ($lodging->allowed_gender !== 'unspecified' && $reg->person->gender !== $lodging->allowed_gender) {
                throw ValidationException::withMessages(['lodging' => 'توزيع المبيت لا يطابق ضوابط الحماية المعتمدة.']);
            }
        }

        if ($transport) {
            $busCount = $transport->registrations()->where('id', '!=', $reg->id)->count();
            if ($busCount >= $transport->capacity) {
                throw ValidationException::withMessages(['transport' => 'المركبة ممتلئة بالكامل.']);
            }
        }

        $reg->update([
            'lodging_id' => $lodging?->id ?? $reg->lodging_id,
            'transport_id' => $transport?->id ?? $reg->transport_id,
        ]);

        $this->audit->log('camp.logistics_updated', $actor, $reg);

        return $reg->fresh();
    }

    public function scoreCompetitionTeam(
        Competition $competition,
        SmallTeam $team,
        string $eventKey,
        float $points,
        string $reason,
        ?Person $judge = null,
    ): CompetitionScore {
        if (! $this->features->isEnabled('M23', $team->unit_id)) {
            throw ValidationException::withMessages(['feature' => 'ميزة المسابقات والنقاط معطلة.']);
        }

        $exists = CompetitionScore::where('competition_id', $competition->id)
            ->where('small_team_id', $team->id)
            ->where('event_key', $eventKey)
            ->where('is_correction', false)
            ->exists();

        if ($exists) {
            throw ValidationException::withMessages([
                'event_key' => 'تم تسجيل نقاط هذا الحدث مسبقًا لهذا الفريق؛ استخدم إجراء التصحيح الموثق إن لزم.',
            ]);
        }

        return CompetitionScore::create([
            'competition_id' => $competition->id,
            'small_team_id' => $team->id,
            'event_key' => $eventKey,
            'points' => $points,
            'reason' => $reason,
            'judge_person_id' => $judge?->id,
            'scored_at' => now(),
            'is_correction' => false,
        ]);
    }

    public function convertDecisionToTask(CouncilDecision $decision, User $actor): OperationalTask
    {
        $task = OperationalTask::create([
            'source_type' => 'council_decision',
            'source_id' => $decision->id,
            'title_ar' => 'تنفيذ قرار مجلس رقم '.$decision->decision_number.': '.$decision->title_ar,
            'description_ar' => $decision->decision_text,
            'task_kind' => 'general',
            'assignee_person_id' => $decision->responsible_person_id,
            'due_at' => $decision->due_at ?? now()->addDays(14),
            'status' => TaskStatus::AwaitingConfirmation,
        ]);

        $decision->update([
            'generated_type' => OperationalTask::class,
            'generated_id' => $task->id,
            'status' => 'in_progress',
        ]);

        $this->audit->log('council.decision_to_task', $actor, $decision, null, [], ['task_id' => $task->id]);

        return $task;
    }

    public function generateDuesForActiveMembers(FeeDefinition $fee, string $periodKey, ?Carbon $dueDate = null): int
    {
        if (! $this->features->isEnabled('M28')) {
            throw ValidationException::withMessages(['feature' => 'ميزة الاشتراكات معطلة.']);
        }

        $members = ScoutMembership::where('season_id', $fee->season_id)
            ->where('is_current', true)
            ->whereIn('status', ['active', 'new_applicant'])
            ->when($fee->age_stage_id, fn ($q) => $q->where('age_stage_id', $fee->age_stage_id))
            ->get();

        $created = 0;
        foreach ($members as $m) {
            $exists = MemberDue::where('person_id', $m->person_id)
                ->where('fee_definition_id', $fee->id)
                ->where('period_key', $periodKey)
                ->exists();

            if ($exists) {
                continue;
            }

            MemberDue::create([
                'person_id' => $m->person_id,
                'fee_definition_id' => $fee->id,
                'season_id' => $fee->season_id,
                'period_key' => $periodKey,
                'amount_due' => $fee->amount,
                'due_date' => $dueDate?->toDateString() ?? now()->addDays(14)->toDateString(),
                'status' => 'unpaid',
            ]);
            $created++;
        }

        return $created;
    }

    /**
     * Multi-child distributed parent payment (Spec §14.4, §57 & §82).
     * Never updates treasury balance until verified/settled!
     */
    public function submitParentDistributedPayment(
        Person $guardian,
        array $allocations,
        string $method = 'bank_transfer',
        ?string $proofPath = null,
    ): PaymentSubmission {
        if (! $this->features->allowsSettlement('M28')) {
            throw ValidationException::withMessages(['feature' => 'ميزة الاشتراكات معطلة.']);
        }

        $total = 0.0;
        foreach ($allocations as $alloc) {
            $due = MemberDue::findOrFail($alloc['due_id']);
            $amount = (float) $alloc['amount'];
            if ($amount <= 0 || $amount > $due->remainingAmount()) {
                throw ValidationException::withMessages(['allocations' => 'مبلغ التوزيع غير صالح لأحد المستحقات.']);
            }
            $total += $amount;
        }

        return PaymentSubmission::create([
            'guardian_person_id' => $guardian->id,
            'total_amount' => $total,
            'payment_method' => $method,
            'proof_path' => $proofPath,
            'allocations' => $allocations,
            'status' => 'pending_verification',
        ]);
    }

    public function verifyAndSettlePaymentSubmission(PaymentSubmission $submission, Treasury $treasury, User $verifier): PaymentSubmission
    {
        if ($submission->status === 'verified') {
            return $submission;
        }

        return DB::transaction(function () use ($submission, $treasury, $verifier): PaymentSubmission {
            $receipt = 'RCPT-'.strtoupper(Str::random(8));

            $tx = FinancialTransaction::create([
                'treasury_id' => $treasury->id,
                'tx_type' => 'income',
                'category_ar' => 'تحصيل اشتراكات',
                'amount' => $submission->total_amount,
                'currency' => $treasury->currency,
                'tx_date' => now()->toDateString(),
                'receipt_number' => $receipt,
                'counterparty' => $submission->guardian?->full_name_ar,
                'status' => 'settled',
                'submitted_by' => $submission->guardian?->user_id,
                'approved_by' => $verifier->id,
                'settled_by' => $verifier->id,
            ]);

            $treasury->increment('current_balance', (float) $submission->total_amount);

            foreach ($submission->allocations as $alloc) {
                $due = MemberDue::lockForUpdate()->findOrFail($alloc['due_id']);
                $newPaid = (float) $due->amount_paid + (float) $alloc['amount'];
                $remaining = (float) $due->amount_due - $newPaid - (float) $due->amount_exempted;

                $due->update([
                    'amount_paid' => $newPaid,
                    'status' => $remaining <= 0.001 ? 'paid' : 'partial',
                ]);
            }

            $submission->update([
                'status' => 'verified',
                'receipt_number' => $receipt,
                'verified_by' => $verifier->id,
                'verified_at' => now(),
                'transaction_id' => $tx->id,
            ]);

            $this->audit->log('finance.payment_verified', $verifier, $submission, null, [], [
                'receipt_number' => $receipt,
                'total_amount' => $submission->total_amount,
            ]);

            return $submission->fresh();
        });
    }

    public function settleFinancialTransaction(FinancialTransaction $tx, User $actor): FinancialTransaction
    {
        if ($tx->status === 'settled') {
            return $tx;
        }

        return DB::transaction(function () use ($tx, $actor): FinancialTransaction {
            $treasury = Treasury::lockForUpdate()->findOrFail($tx->treasury_id);
            $amount = (float) $tx->amount;

            if ($tx->tx_type === 'income') {
                $treasury->increment('current_balance', $amount);
            } elseif ($tx->tx_type === 'expense') {
                $treasury->decrement('current_balance', $amount);
                if ($tx->budgetLine) {
                    $tx->budgetLine->increment('spent_amount', $amount);
                }
            } elseif ($tx->tx_type === 'transfer' && $tx->to_treasury_id) {
                $dest = Treasury::lockForUpdate()->findOrFail($tx->to_treasury_id);
                $treasury->decrement('current_balance', $amount);
                $dest->increment('current_balance', $amount);
            }

            $tx->update([
                'status' => 'settled',
                'settled_by' => $actor->id,
                'receipt_number' => $tx->receipt_number ?? 'TX-'.strtoupper(Str::random(8)),
            ]);

            $this->audit->log('finance.tx_settled', $actor, $tx);

            return $tx->fresh();
        });
    }

    public function reverseFinancialTransaction(FinancialTransaction $original, User $actor, string $reason): FinancialTransaction
    {
        if ($original->status !== 'settled') {
            throw ValidationException::withMessages(['status' => 'يمكن عكس القيود المحصلة/المصروفة فقط.']);
        }

        return DB::transaction(function () use ($original, $actor, $reason): FinancialTransaction {
            $treasury = Treasury::lockForUpdate()->findOrFail($original->treasury_id);
            $amount = (float) $original->amount;

            if ($original->tx_type === 'income') {
                $treasury->decrement('current_balance', $amount);
            } elseif ($original->tx_type === 'expense') {
                $treasury->increment('current_balance', $amount);
            }

            $original->update(['status' => 'reversed']);

            $reversal = FinancialTransaction::create([
                'treasury_id' => $original->treasury_id,
                'tx_type' => 'reversal',
                'category_ar' => 'عكس قيد: '.$original->category_ar,
                'amount' => $amount,
                'currency' => $original->currency,
                'tx_date' => now()->toDateString(),
                'status' => 'settled',
                'reversal_of_id' => $original->id,
                'approved_by' => $actor->id,
                'settled_by' => $actor->id,
                'notes' => $reason,
            ]);

            $this->audit->log('finance.tx_reversed', $actor, $reversal, $reason);

            return $reversal;
        });
    }

    public function issueCustody(InventoryItem $item, string $holderType, int $holderId, int $quantity, User $actor, ?Carbon $expectedReturnAt = null): CustodyRecord
    {
        if (! $this->features->isEnabled('M29')) {
            throw ValidationException::withMessages(['feature' => 'ميزة المخازن والعهدة غير مفعلة.']);
        }

        return DB::transaction(function () use ($item, $holderType, $holderId, $quantity, $actor, $expectedReturnAt): CustodyRecord {
            $locked = InventoryItem::lockForUpdate()->findOrFail($item->id);
            if (! $locked->is_safe_for_use || $locked->freeQuantity() < $quantity) {
                throw ValidationException::withMessages(['quantity' => 'الكمية المتاحة غير كافية أو الصنف غير صالح للاستخدام.']);
            }

            $locked->decrement('qty_available', $quantity);
            $locked->increment('qty_issued', $quantity);

            $custody = CustodyRecord::create([
                'inventory_item_id' => $locked->id,
                'holder_type' => $holderType,
                'holder_id' => $holderId,
                'quantity' => $quantity,
                'returned_quantity' => 0,
                'issued_at' => now(),
                'expected_return_at' => $expectedReturnAt,
                'status' => 'issued',
                'issued_by' => $actor->id,
            ]);

            InventoryMovement::create([
                'inventory_item_id' => $locked->id,
                'warehouse_id' => $locked->warehouse_id,
                'movement_type' => 'temp_issue',
                'quantity' => $quantity,
                'reference_type' => CustodyRecord::class,
                'reference_id' => $custody->id,
                'performed_by' => $actor->id,
            ]);

            return $custody;
        });
    }

    public function returnCustody(CustodyRecord $custody, int $returnedQty, string $condition, User $actor, ?string $notes = null): CustodyRecord
    {
        return DB::transaction(function () use ($custody, $returnedQty, $condition, $actor, $notes): CustodyRecord {
            $outstanding = $custody->outstandingQuantity();
            if ($returnedQty <= 0 || $returnedQty > $outstanding) {
                throw ValidationException::withMessages(['returned_quantity' => 'الكمية المرتجعة تتجاوز العهدة المفتوحة.']);
            }

            $item = InventoryItem::lockForUpdate()->findOrFail($custody->inventory_item_id);
            $newReturnedTotal = $custody->returned_quantity + $returnedQty;

            $item->decrement('qty_issued', min($returnedQty, $item->qty_issued));
            if ($condition === 'damaged') {
                $item->increment('qty_damaged', $returnedQty);
            } elseif ($condition !== 'lost') {
                $item->increment('qty_available', $returnedQty);
            }

            $custody->update([
                'returned_quantity' => $newReturnedTotal,
                'returned_at' => now(),
                'return_condition' => $condition,
                'status' => $newReturnedTotal >= $custody->quantity ? 'returned' : 'partially_returned',
                'received_by' => $actor->id,
                'notes' => $notes,
            ]);

            InventoryMovement::create([
                'inventory_item_id' => $item->id,
                'warehouse_id' => $item->warehouse_id,
                'movement_type' => 'return',
                'quantity' => $returnedQty,
                'reference_type' => CustodyRecord::class,
                'reference_id' => $custody->id,
                'notes' => $notes,
                'performed_by' => $actor->id,
            ]);

            return $custody->fresh();
        });
    }

    public function reserveEquipment(InventoryItem $item, string $reservableType, int $reservableId, int $quantity, Carbon $from, Carbon $until): EquipmentReservation
    {
        if ($item->freeQuantity() < $quantity || ! $item->is_safe_for_use) {
            throw ValidationException::withMessages(['quantity' => 'المخزون المتاح لا يكفي للحجز المطلوب.']);
        }

        $item->increment('qty_reserved', $quantity);

        return EquipmentReservation::create([
            'inventory_item_id' => $item->id,
            'reservable_type' => $reservableType,
            'reservable_id' => $reservableId,
            'quantity' => $quantity,
            'reserved_from' => $from,
            'reserved_until' => $until,
            'status' => 'approved',
        ]);
    }

    /**
     * Season closing & opening next season without copying past attendance/payments (Spec §7 & §82).
     */
    public function closeSeasonAndOpenNext(Season $closingSeason, string $nextSeasonName, Carbon $nextStart, Carbon $nextEnd, User $actor): Season
    {
        return DB::transaction(function () use ($closingSeason, $nextSeasonName, $nextStart, $nextEnd, $actor): Season {
            $closingSeason->update([
                'status' => SeasonStatus::Closed,
                'closed_at' => now(),
                'closed_by' => $actor->id,
                'closure_checklist' => [
                    'open_tasks' => OperationalTask::whereNotIn('status', ['approved_completed', 'cancelled'])->count(),
                    'open_custodies' => CustodyRecord::whereIn('status', ['issued', 'partially_returned', 'overdue'])->count(),
                    'unpaid_dues' => MemberDue::where('season_id', $closingSeason->id)->whereIn('status', ['unpaid', 'partial'])->count(),
                ],
            ]);

            $nextSeason = Season::create([
                'scout_group_id' => $closingSeason->scout_group_id,
                'name_ar' => $nextSeasonName,
                'starts_at' => $nextStart->toDateString(),
                'ends_at' => $nextEnd->toDateString(),
                'default_meeting_days' => $closingSeason->default_meeting_days,
                'status' => SeasonStatus::Active,
            ]);

            // Carry forward ONLY active structural memberships (not attendance/evaluations/dues)
            ScoutMembership::where('season_id', $closingSeason->id)
                ->where('is_current', true)
                ->whereIn('status', ['active', 'new_applicant'])
                ->update(['season_id' => $nextSeason->id]);

            $this->audit->log('season.closed_and_opened', $actor, $closingSeason, null, [], [
                'closed_season_id' => $closingSeason->id,
                'next_season_id' => $nextSeason->id,
            ]);

            return $nextSeason;
        });
    }

    /**
     * Bulk CSV/array import with preview, row error reporting, duplicate checks (Spec §75 & M41).
     */
    public function previewAndProcessImport(string $importType, string $fileName, array $rows, string $mode, User $actor, bool $commit = false): ImportBatch
    {
        if (! $this->features->isEnabled('M41')) {
            throw ValidationException::withMessages(['feature' => 'ميزة الاستيراد الجماعي غير مفعلة.']);
        }

        $errors = [];
        $validRows = [];

        foreach ($rows as $index => $row) {
            $rowNum = $index + 1;
            $name = trim((string) ($row['full_name_ar'] ?? ''));

            if ($name === '') {
                $errors[] = ['row' => $rowNum, 'error' => 'الاسم الكامل مطلوب.'];

                continue;
            }

            if (! empty($row['birth_date']) && strtotime((string) $row['birth_date']) === false) {
                $errors[] = ['row' => $rowNum, 'error' => 'تاريخ الميلاد غير صالح.'];

                continue;
            }

            $duplicate = Person::where('full_name_ar', $name)
                ->when(! empty($row['phone']), fn ($q) => $q->orWhere('phone', $row['phone']))
                ->first();

            if ($duplicate && $mode === 'create_only') {
                $errors[] = ['row' => $rowNum, 'error' => 'عضو مطابق موجود مسبقًا ('.$duplicate->membership_number.').'];

                continue;
            }

            $validRows[] = ['data' => $row, 'matched' => $duplicate];
        }

        $status = $commit && empty($errors) ? 'executed' : ($commit && ! empty($errors) ? 'rejected_errors' : 'preview');

        if ($commit && empty($errors)) {
            $group = ScoutGroup::first();
            $season = $group?->activeSeason();
            $seq = Person::count();

            foreach ($validRows as $entry) {
                $r = $entry['data'];
                $matched = $entry['matched'];

                if ($matched) {
                    $matched->update([
                        'phone' => $r['phone'] ?? $matched->phone,
                        'email' => $r['email'] ?? $matched->email,
                    ]);
                } else {
                    $seq++;
                    $person = Person::create([
                        'membership_number' => sprintf('UMH-%s-%04d', now()->format('Y'), $seq),
                        'full_name_ar' => trim((string) $r['full_name_ar']),
                        'first_name_ar' => explode(' ', trim((string) $r['full_name_ar']))[0],
                        'gender' => $r['gender'] ?? 'unspecified',
                        'birth_date' => $r['birth_date'] ?? null,
                        'birth_date_complete' => ! empty($r['birth_date']),
                        'phone' => $r['phone'] ?? null,
                        'email' => $r['email'] ?? null,
                    ]);

                    ScoutMembership::create([
                        'person_id' => $person->id,
                        'season_id' => $season?->id,
                        'membership_type' => $r['membership_type'] ?? 'scout',
                        'status' => 'active',
                        'joined_at' => now()->toDateString(),
                        'effective_from' => now()->toDateString(),
                        'is_current' => true,
                    ]);
                }
            }
        }

        return ImportBatch::create([
            'import_type' => $importType,
            'mode' => $mode,
            'file_name' => $fileName,
            'total_rows' => count($rows),
            'valid_rows' => count($validRows),
            'error_rows' => count($errors),
            'row_errors' => $errors,
            'preview_summary' => ['valid_count' => count($validRows), 'error_count' => count($errors)],
            'status' => $status,
            'created_by' => $actor->id,
            'approved_by' => $status === 'executed' ? $actor->id : null,
        ]);
    }

    public function grantFeeExemption(MemberDue $due, float $amount, string $type, string $reason, User $actor): FeeExemption
    {
        return DB::transaction(function () use ($due, $amount, $type, $reason, $actor): FeeExemption {
            $maxExemptable = $due->remainingAmount();
            $grant = min($amount, $maxExemptable);
            if ($grant <= 0) {
                throw ValidationException::withMessages(['amount' => 'المستحق مسدد أو معفى بالكامل مسبقاً.']);
            }

            $exemption = FeeExemption::create([
                'member_due_id' => $due->id,
                'request_type' => $type,
                'amount' => $grant,
                'reason' => $reason,
                'requested_by_user_id' => $actor->id,
                'status' => 'approved',
                'approved_by' => $actor->id,
            ]);

            $newExempted = (float) $due->amount_exempted + $grant;
            $remaining = (float) $due->amount_due - (float) $due->amount_paid - $newExempted;

            $due->update([
                'amount_exempted' => $newExempted,
                'status' => $remaining <= 0.001 ? 'exempt' : $due->status,
            ]);

            $this->audit->log('finance.exemption_granted', $actor, $exemption, $reason);

            return $exemption;
        });
    }

    public function rejectPaymentSubmission(PaymentSubmission $submission, User $actor, string $reason): PaymentSubmission
    {
        $submission->update([
            'status' => 'rejected',
            'verified_by' => $actor->id,
            'verified_at' => now(),
        ]);

        $this->audit->log('finance.payment_rejected', $actor, $submission, $reason);

        return $submission->fresh();
    }

    public function recordDonation(array $data, User $actor, ?InventoryItem $inKindItem = null, int $inKindQty = 0): Donation
    {
        return DB::transaction(function () use ($data, $actor, $inKindItem, $inKindQty): Donation {
            $receipt = 'DON-'.strtoupper(Str::random(7));
            $movementId = null;

            if ($data['donation_type'] === 'cash' && ! empty($data['treasury_id']) && (float) $data['amount'] > 0) {
                $tx = FinancialTransaction::create([
                    'treasury_id' => $data['treasury_id'],
                    'tx_type' => 'income',
                    'category_ar' => 'تبرع / رعاية: '.($data['designated_purpose'] ?? 'عام'),
                    'amount' => $data['amount'],
                    'currency' => 'EGP',
                    'tx_date' => now()->toDateString(),
                    'counterparty' => $data['donor_name'],
                    'status' => 'approved',
                    'submitted_by' => $actor->id,
                    'approved_by' => $actor->id,
                ]);
                $this->settleFinancialTransaction($tx, $actor);
            } elseif ($data['donation_type'] === 'in_kind' && $inKindItem && $inKindQty > 0 && $this->features->isEnabled('M29')) {
                $inKindItem->increment('qty_available', $inKindQty);
                $mov = InventoryMovement::create([
                    'inventory_item_id' => $inKindItem->id,
                    'warehouse_id' => $inKindItem->warehouse_id,
                    'movement_type' => 'donation',
                    'quantity' => $inKindQty,
                    'notes' => 'تبرع عيني من: '.$data['donor_name'],
                    'performed_by' => $actor->id,
                ]);
                $movementId = $mov->id;
            }

            return Donation::create([
                'donor_name' => $data['donor_name'],
                'donation_type' => $data['donation_type'],
                'amount' => $data['donation_type'] === 'cash' ? (float) ($data['amount'] ?? 0) : 0,
                'description' => $data['description'] ?? null,
                'designated_purpose' => $data['designated_purpose'] ?? null,
                'received_at' => now()->toDateString(),
                'receipt_number' => $receipt,
                'treasury_id' => $data['treasury_id'] ?? null,
                'inventory_movement_id' => $movementId,
            ]);
        });
    }

    public function settleCashAdvance(CashAdvance $advance, float $spentAmount, array $lines, User $actor): CashAdvance
    {
        return DB::transaction(function () use ($advance, $spentAmount, $lines, $actor): CashAdvance {
            $treasury = Treasury::lockForUpdate()->findOrFail($advance->treasury_id);
            $diff = (float) $advance->amount_issued - $spentAmount;

            if ($diff > 0) {
                $treasury->increment('current_balance', $diff);
            }

            $advance->update([
                'amount_settled' => $spentAmount,
                'expense_lines' => $lines,
                'status' => 'closed',
                'approved_by' => $actor->id,
            ]);

            $this->audit->log('finance.advance_settled', $actor, $advance, "تسوية سلفة: منصرف {$spentAmount} ومتبقي مسترد {$diff}");

            return $advance->fresh();
        });
    }

    public function deliverUniformRequest(UniformRequest $req, User $actor): UniformRequest
    {
        if ($req->inventory_item_id && $this->features->isEnabled('M29')) {
            $item = InventoryItem::lockForUpdate()->find($req->inventory_item_id);
            if (! $item || $item->freeQuantity() < $req->quantity) {
                $req->update(['status' => 'awaiting_stock']);

                return $req->fresh();
            }

            $item->decrement('qty_available', $req->quantity);
            InventoryMovement::create([
                'inventory_item_id' => $item->id,
                'warehouse_id' => $item->warehouse_id,
                'movement_type' => 'consume',
                'quantity' => $req->quantity,
                'reference_type' => UniformRequest::class,
                'reference_id' => $req->id,
                'notes' => 'تسليم زي / شارة مادية (M30)',
                'performed_by' => $actor->id,
            ]);
        }

        $req->update(['status' => 'delivered']);
        $this->audit->log('uniform.delivered', $actor, $req, 'تسليم زي/شارة مادية');

        return $req->fresh();
    }

    public function closeCamp(Camp $camp, User $actor): Camp
    {
        $report = [
            'accepted_count' => $camp->registrations()->where('status', 'accepted')->count(),
            'waitlisted_count' => $camp->registrations()->where('status', 'waitlisted')->count(),
            'slots_count' => $camp->programSlots()->count(),
            'meals_count' => $camp->meals()->count(),
            'closed_at' => now()->toIso8601String(),
            'closed_by' => $actor->id,
        ];

        $camp->update([
            'status' => 'closed',
            'closure_report' => $report,
        ]);

        $this->audit->log('camp.closed', $actor, $camp, 'إغلاق المعسكر واعتماد التقرير الختامي', [], $report);

        return $camp->fresh();
    }
}
