<?php

namespace App\Services;

use App\Enums\AttendanceMethod;
use App\Enums\AttendanceStatus;
use App\Enums\CardStatus;
use App\Enums\MeetingStatus;
use App\Enums\MembershipStatus;
use App\Enums\RoleKey;
use App\Models\AbsenceFollowup;
use App\Models\AttendanceDevice;
use App\Models\AttendanceExcuse;
use App\Models\AttendanceRecord;
use App\Models\AttendanceScanLog;
use App\Models\AttendanceSession;
use App\Models\ChildHandover;
use App\Models\EquipmentReservation;
use App\Models\GuardianLink;
use App\Models\InspectionItem;
use App\Models\MeetingSegment;
use App\Models\OperationalTask;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\RollCallEntry;
use App\Models\RollCallRound;
use App\Models\SafeguardingReport;
use App\Models\ScoutCard;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\User;
use App\Models\VenueBooking;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class AttendanceAndSafetyService
{
    public function __construct(
        private AuditService $audit,
        private FeatureRegistryService $features,
        private NotificationService $notifications,
    ) {}

    public function openAttendanceSession(ScoutMeeting $meeting, int $lateAfterMinutes = 15): AttendanceSession
    {
        $unitId = $meeting->unit_id;
        if (! $this->features->isEnabled('M07', $unitId)) {
            throw ValidationException::withMessages(['feature' => 'ميزة تسجيل الحضور معطلة لهذه الوحدة.']);
        }

        $session = AttendanceSession::firstOrCreate(
            ['scout_meeting_id' => $meeting->id],
            [
                'opens_at' => $meeting->starts_at->copy()->subMinutes(15),
                'closes_at' => $meeting->ends_at->copy()->addMinutes(30),
                'late_after_minutes' => $lateAfterMinutes,
                'early_leave_before_minutes' => 15,
                'temp_code' => $this->features->isEnabled('M10', $unitId) ? (string) random_int(100000, 999999) : null,
                'temp_code_expires_at' => $this->features->isEnabled('M10', $unitId) ? $meeting->ends_at : null,
                'status' => 'open',
            ]
        );

        // Extract expected attendees from unit active memberships (excluding temporary leave & withdrawn)
        if ($meeting->unit_id) {
            $memberships = ScoutMembership::where('unit_id', $meeting->unit_id)
                ->where('is_current', true)
                ->get();

            foreach ($memberships as $membership) {
                $isLeave = $membership->status === MembershipStatus::TemporaryLeave;
                $isExpected = $membership->status->expectsAttendance();

                if (! $isExpected && ! $isLeave) {
                    continue;
                }

                AttendanceRecord::firstOrCreate(
                    [
                        'attendance_session_id' => $session->id,
                        'person_id' => $membership->person_id,
                    ],
                    [
                        'expected' => $isExpected,
                        'status' => $isLeave ? AttendanceStatus::Exempt : AttendanceStatus::Unresolved,
                    ]
                );
            }
        }

        return $session->fresh();
    }

    /**
     * Multi-method idempotent attendance recording (Manual / QR / NFC / Temp Code / Patrol / Offline).
     *
     * @return array{accepted: bool, outcome: string, message: string, record: ?AttendanceRecord}
     */
    public function recordScanOrEntry(
        AttendanceSession $session,
        AttendanceMethod $method,
        ?User $actor = null,
        ?Person $person = null,
        ?string $cardIdentifier = null,
        string $direction = 'in',
        ?AttendanceDevice $device = null,
        ?string $tempCode = null,
        ?Carbon $occurredAt = null,
    ): array {
        $unitId = $session->meeting?->unit_id;
        $featureCode = $method->featureCode();

        if (! $this->features->isEnabled($featureCode, $unitId)) {
            throw ValidationException::withMessages(['method' => 'وسيلة التسجيل ('.$method->label().') معطلة حاليًا.']);
        }

        if ($session->status !== 'open') {
            throw ValidationException::withMessages(['session' => 'جلسة الحضور مغلقة ولا تقبل تسجيلات جديدة دون تصحيح إداري.']);
        }

        $card = null;
        if (in_array($method, [AttendanceMethod::Qr, AttendanceMethod::Nfc], true)) {
            if (! $this->features->isEnabled('M04', $unitId)) {
                throw ValidationException::withMessages(['card' => 'ميزة البطاقات الكشفية معطلة.']);
            }

            $trimmedId = trim((string) $cardIdentifier);
            $card = $method === AttendanceMethod::Qr
                ? ScoutCard::where(function ($q) use ($trimmedId): void {
                    $q->where('qr_token', $trimmedId)->orWhere('card_number', $trimmedId);
                })->where('qr_token', 'not like', 'NFC-ONLY-%')->first()
                : ScoutCard::where('nfc_uid', strtoupper($trimmedId))->orWhere('nfc_uid', $trimmedId)->first();

            if (! $card) {
                AttendanceScanLog::create([
                    'attendance_session_id' => $session->id,
                    'device_id' => $device?->id,
                    'method' => $method->value,
                    'direction' => $direction,
                    'outcome' => 'rejected_unknown_card',
                    'scanned_at' => now(),
                ]);

                return [
                    'accepted' => false,
                    'outcome' => 'rejected_unknown_card',
                    'alert_level' => 'error',
                    'message' => 'البطاقة غير مسجلة أو غير معروفة.',
                    'record' => null,
                ];
            }

            if (! $card->isUsable()) {
                $isLost = $card->status === CardStatus::Lost;
                $outcome = $isLost ? 'rejected_lost_card' : 'rejected_suspended_card';

                AttendanceScanLog::create([
                    'attendance_session_id' => $session->id,
                    'person_id' => $card->person_id,
                    'scout_card_id' => $card->id,
                    'device_id' => $device?->id,
                    'method' => $method->value,
                    'direction' => $direction,
                    'outcome' => $outcome,
                    'scanned_at' => now(),
                ]);

                if ($isLost) {
                    $this->audit->log('card.lost_scanned_attempt', $actor, $card, "محاولة مسح بطاقة مفقودة: {$card->card_number}", [], [
                        'person_id' => $card->person_id,
                        'method' => $method->value,
                        'session_id' => $session->id,
                    ]);

                    $alertMessage = 'تحذير أمني عاجل: محاولة مسح بطاقة مفقودة تخص ('.$card->person?->full_name_ar.') — رقم '.$card->card_number;
                    User::where('is_super_admin', true)->get()->each(function (User $admin) use ($alertMessage, $card, $session): void {
                        $this->notifications->notify(
                            $admin,
                            'تحذير مسح بطاقة مفقودة',
                            $alertMessage,
                            'scout_card',
                            $card->id,
                            'urgent',
                            true,
                            route('super-admin.accounts'),
                            'lost-card-'.$card->id.'-sess-'.$session->id.'-'.now()->format('YmdHi'),
                            true
                        );
                    });

                    return [
                        'accepted' => false,
                        'outcome' => 'rejected_lost_card',
                        'alert_level' => 'lost_alarm',
                        'card_status' => $card->status->value,
                        'message' => $alertMessage,
                        'record' => null,
                    ];
                }

                return [
                    'accepted' => false,
                    'outcome' => 'rejected_suspended_card',
                    'alert_level' => 'error',
                    'card_status' => $card->status->value,
                    'message' => 'بطاقة '.$card->person->full_name_ar.' موقوفة أو مستبدلة ولا يمكن قبولها.',
                    'record' => null,
                ];
            }

            $person = $card->person;
        }

        if ($method === AttendanceMethod::TempCode) {
            if ($session->temp_code === null || $tempCode !== $session->temp_code || ($session->temp_code_expires_at && $session->temp_code_expires_at->isPast())) {
                return ['accepted' => false, 'outcome' => 'rejected_invalid_code', 'message' => 'رمز الاجتماع غير صحيح أو منتهي الصلاحية.', 'record' => null];
            }
        }

        if (! $person) {
            return ['accepted' => false, 'outcome' => 'missing_person', 'message' => 'لم يتم تحديد العضو.', 'record' => null];
        }

        $record = AttendanceRecord::where('attendance_session_id', $session->id)
            ->where('person_id', $person->id)
            ->first();

        if (! $record) {
            AttendanceScanLog::create([
                'attendance_session_id' => $session->id,
                'person_id' => $person->id,
                'scout_card_id' => $card?->id,
                'device_id' => $device?->id,
                'method' => $method->value,
                'direction' => $direction,
                'outcome' => 'rejected_not_in_list',
                'scanned_at' => now(),
            ]);

            return ['accepted' => false, 'outcome' => 'rejected_not_in_list', 'message' => 'العضو خارج قائمة المتوقعين لهذا النشاط.', 'record' => null];
        }

        $scanTime = $occurredAt ?? now();

        if ($direction === 'in') {
            // Spec §37 & §82: Duplicate scan or NFC then QR never duplicates count and never turns check-in into check-out!
            if ($record->checked_in_at !== null) {
                AttendanceScanLog::create([
                    'attendance_session_id' => $session->id,
                    'person_id' => $person->id,
                    'scout_card_id' => $card?->id,
                    'device_id' => $device?->id,
                    'method' => $method->value,
                    'direction' => 'in',
                    'outcome' => 'duplicate_ignored',
                    'scanned_at' => $scanTime,
                ]);

                return [
                    'accepted' => true,
                    'outcome' => 'duplicate_ignored',
                    'message' => 'تم تسجيل حضور '.$person->full_name_ar.' مسبقًا؛ تم توثيق المحاولة دون مضاعفة.',
                    'record' => $record,
                ];
            }

            $meetingStart = $session->meeting?->starts_at ?? $session->opens_at;
            $isLate = $scanTime->greaterThan($meetingStart->copy()->addMinutes($session->late_after_minutes));

            $record->update([
                'status' => $isLate ? AttendanceStatus::Late : AttendanceStatus::PresentOnTime,
                'checked_in_at' => $scanTime,
                'check_in_method' => $method,
                'card_id_used' => $card?->id,
                'device_id_used' => $device?->id,
                'recorded_by' => $actor?->id,
            ]);

            AttendanceScanLog::create([
                'attendance_session_id' => $session->id,
                'person_id' => $person->id,
                'scout_card_id' => $card?->id,
                'device_id' => $device?->id,
                'method' => $method->value,
                'direction' => 'in',
                'outcome' => 'accepted',
                'scanned_at' => $scanTime,
            ]);

            return [
                'accepted' => true,
                'outcome' => 'accepted',
                'message' => 'تم تسجيل دخول '.$person->full_name_ar.'.',
                'record' => $record->fresh(),
            ];
        }

        // Direction === 'out'
        if ($record->checked_out_at !== null) {
            AttendanceScanLog::create([
                'attendance_session_id' => $session->id,
                'person_id' => $person->id,
                'scout_card_id' => $card?->id,
                'device_id' => $device?->id,
                'method' => $method->value,
                'direction' => 'out',
                'outcome' => 'duplicate_ignored',
                'scanned_at' => $scanTime,
            ]);

            return [
                'accepted' => true,
                'outcome' => 'duplicate_ignored',
                'message' => 'تم تسجيل انصراف '.$person->full_name_ar.' مسبقًا.',
                'record' => $record,
            ];
        }

        $meetingEnd = $session->meeting?->ends_at ?? $session->closes_at;
        $isEarly = $scanTime->lessThan($meetingEnd->copy()->subMinutes($session->early_leave_before_minutes));
        $actualMinutes = $record->checked_in_at ? (int) $record->checked_in_at->diffInMinutes($scanTime) : null;

        $record->update([
            'status' => $isEarly && $record->status === AttendanceStatus::PresentOnTime
                ? AttendanceStatus::LeftEarly
                : $record->status,
            'checked_out_at' => $scanTime,
            'check_out_method' => $method,
            'actual_minutes' => $actualMinutes,
        ]);

        AttendanceScanLog::create([
            'attendance_session_id' => $session->id,
            'person_id' => $person->id,
            'scout_card_id' => $card?->id,
            'device_id' => $device?->id,
            'method' => $method->value,
            'direction' => 'out',
            'outcome' => 'accepted',
            'scanned_at' => $scanTime,
        ]);

        return [
            'accepted' => true,
            'outcome' => 'accepted',
            'message' => 'تم تسجيل انصراف '.$person->full_name_ar.'.',
            'record' => $record->fresh(),
        ];
    }

    public function closeAttendanceSession(AttendanceSession $session, User $actor, bool $markUnresolvedAsAbsent = true): AttendanceSession
    {
        return DB::transaction(function () use ($session, $actor, $markUnresolvedAsAbsent): AttendanceSession {
            if ($markUnresolvedAsAbsent) {
                $unresolved = $session->records()->where('status', AttendanceStatus::Unresolved->value)->get();
                foreach ($unresolved as $rec) {
                    if ($rec->expected) {
                        $rec->update(['status' => AttendanceStatus::AbsentUnexcused]);
                        $this->checkConsecutiveAbsences($rec->person, $session->meeting?->unit_id);
                    } else {
                        $rec->update(['status' => AttendanceStatus::Exempt]);
                    }
                }
            }

            $session->update([
                'status' => 'closed',
                'closed_by' => $actor->id,
                'closed_at' => now(),
            ]);

            $this->audit->log('attendance.session_closed', $actor, $session);

            return $session->fresh();
        });
    }

    public function approveExcuse(AttendanceExcuse $excuse, User $reviewer, ?string $note = null): AttendanceExcuse
    {
        $excuse->update([
            'status' => 'approved',
            'reviewed_by' => $reviewer->id,
            'review_note' => $note,
        ]);

        $record = AttendanceRecord::where('attendance_session_id', $excuse->attendance_session_id)
            ->where('person_id', $excuse->person_id)
            ->first();

        if ($record) {
            $history = $record->correction_history ?? [];
            $history[] = [
                'at' => now()->toIso8601String(),
                'old_status' => $record->status->value,
                'new_status' => AttendanceStatus::AbsentExcused->value,
                'reason' => 'قبول عذر غياب: '.$excuse->reason,
                'by' => $reviewer->id,
            ];

            $record->update([
                'status' => AttendanceStatus::AbsentExcused,
                'correction_history' => $history,
            ]);
        }

        $this->audit->log('attendance.excuse_approved', $reviewer, $excuse, $note);

        return $excuse->fresh();
    }

    public function startRollCallRound(string $roundNameAr, ?ScoutMeeting $meeting = null, ?int $campId = null, ?Person $leader = null, string $groupBy = 'patrol'): RollCallRound
    {
        // Spec §39 & §82: Never copies previous roll-call round results!
        $round = RollCallRound::create([
            'scout_meeting_id' => $meeting?->id,
            'camp_id' => $campId,
            'round_name_ar' => $roundNameAr,
            'group_by' => $groupBy,
            'started_at' => now(),
            'leader_person_id' => $leader?->id,
            'status' => 'open',
        ]);

        if ($meeting?->unit_id) {
            $memberships = ScoutMembership::with(['person', 'smallTeam'])
                ->where('unit_id', $meeting->unit_id)
                ->where('is_current', true)
                ->whereIn('status', [MembershipStatus::Active->value, MembershipStatus::NewApplicant->value])
                ->get();

            foreach ($memberships as $m) {
                RollCallEntry::create([
                    'roll_call_round_id' => $round->id,
                    'person_id' => $m->person_id,
                    'group_label' => $m->smallTeam?->name_ar ?? 'عام',
                    'is_verified' => false,
                ]);
            }
        }

        return $round->fresh('entries');
    }

    public function verifyChildHandover(
        AttendanceSession $session,
        Person $child,
        Person $recipient,
        User $leaderUser,
        string $verificationMethod = 'guardian_registry',
    ): ChildHandover {
        $authorized = GuardianLink::where('child_person_id', $child->id)
            ->where('guardian_person_id', $recipient->id)
            ->where('can_pickup_child', true)
            ->get()
            ->contains(fn (GuardianLink $link): bool => $link->isCurrentlyAuthorized());

        if (! $authorized) {
            $handover = ChildHandover::create([
                'attendance_session_id' => $session->id,
                'child_person_id' => $child->id,
                'authorized_recipient_person_id' => $recipient->id,
                'recipient_name' => $recipient->full_name_ar,
                'verification_method' => $verificationMethod,
                'leader_person_id' => $leaderUser->person?->id,
                'status' => 'blocked_unauthorized',
                'notes' => 'تم إيقاف التسليم: الشخص غير مخول بالاستلام أو توجد قيود حماية.',
            ]);

            $this->audit->log('handover.blocked', $leaderUser, $handover, 'شخص غير مصرح له بالاستلام');

            throw ValidationException::withMessages([
                'recipient' => 'لا يُسمح بتسليم الطفل: الشخص المحدد غير مدرج ضمن المصرح لهم بالاستلام.',
            ]);
        }

        return ChildHandover::create([
            'attendance_session_id' => $session->id,
            'child_person_id' => $child->id,
            'authorized_recipient_person_id' => $recipient->id,
            'recipient_name' => $recipient->full_name_ar,
            'verification_method' => $verificationMethod,
            'handed_over_at' => now(),
            'leader_person_id' => $leaderUser->person?->id,
            'status' => 'completed',
        ]);
    }

    public function recordPartialSegmentExecution(MeetingSegment $segment, int $actualMinutes, string $notes, bool $partial = true): MeetingSegment
    {
        $segment->update([
            'actual_duration_minutes' => $actualMinutes,
            'execution_status' => $partial ? 'partially_executed' : 'executed',
            'execution_notes' => $notes,
            'ended_at' => now(),
        ]);

        if (! $partial && $segment->planItem) {
            $segment->planItem->increment('executed_count');
        }

        return $segment->fresh();
    }

    public function cancelMeeting(ScoutMeeting $meeting, User $actor, string $reason): ScoutMeeting
    {
        return DB::transaction(function () use ($meeting, $actor, $reason): ScoutMeeting {
            $meeting->update(['status' => MeetingStatus::Cancelled]);

            // Release unissued equipment reservations and venue bookings
            EquipmentReservation::where('reservable_type', ScoutMeeting::class)
                ->where('reservable_id', $meeting->id)
                ->whereIn('status', ['requested', 'approved'])
                ->get()
                ->each(function (EquipmentReservation $res): void {
                    $res->update(['status' => 'released']);
                    $res->item()->decrement('qty_reserved', min($res->quantity, $res->item->qty_reserved));
                });

            VenueBooking::where('bookable_type', ScoutMeeting::class)
                ->where('bookable_id', $meeting->id)
                ->whereIn('status', ['pending', 'approved'])
                ->update(['status' => 'cancelled']);

            // Revert unexecuted plan_item scheduled_count
            foreach ($meeting->segments as $seg) {
                if ($seg->plan_item_id && $seg->execution_status === 'pending') {
                    $item = $seg->planItem;
                    if ($item && $item->scheduled_count > 0) {
                        $item->decrement('scheduled_count');
                    }
                }
                $seg->update(['execution_status' => 'cancelled']);
                OperationalTask::where('source_type', 'meeting_segment')
                    ->where('source_id', $seg->id)
                    ->whereNotIn('status', ['approved_completed'])
                    ->update(['status' => 'cancelled']);
            }

            $this->audit->log('meeting.cancelled', $actor, $meeting, $reason);

            return $meeting->fresh();
        });
    }

    public function submitSafeguardingReport(
        User $reporter,
        string $summary,
        string $confidentialDetails,
        ?Person $subjectPerson = null,
        string $severity = 'high',
    ): SafeguardingReport {
        $officers = OrganizationalAssignment::with('person.user')
            ->where('role_key', RoleKey::SafeguardingOfficer->value)
            ->where('status', 'active')
            ->get()
            ->filter(fn (OrganizationalAssignment $oa): bool => $subjectPerson === null || (int) $oa->person_id !== (int) $subjectPerson->id)
            ->values();

        $primaryOfficer = $officers->get(0)?->person;
        $alternateOfficer = $officers->get(1)?->person;

        $report = SafeguardingReport::create([
            'reporter_user_id' => $reporter->id,
            'subject_person_id' => $subjectPerson?->id,
            'assigned_officer_person_id' => $primaryOfficer?->id,
            'alternate_officer_person_id' => $alternateOfficer?->id,
            'severity' => $severity,
            'summary' => $summary,
            'confidential_details' => $confidentialDetails,
            'status' => 'submitted',
            'access_audit' => [['at' => now()->toIso8601String(), 'user_id' => $reporter->id, 'event' => 'created']],
        ]);

        // Notify ONLY assigned/alternate safeguarding officer, NEVER subject person or general feeds
        if ($primaryOfficer?->user) {
            $this->notifications->notify(
                $primaryOfficer->user,
                'بلاغ حماية جديد يتطلب المراجعة السرية',
                'يوجد بلاغ حماية جديد مقيد برقم #'.$report->id,
                'safeguarding',
                $report->id,
                'urgent',
                true,
                null,
                'sg-report-'.$report->id,
                true
            );
        }

        $this->audit->log('safeguarding.submitted', $reporter, $report, 'إنشاء بلاغ حماية مقيد');

        return $report;
    }

    private function checkConsecutiveAbsences(Person $person, ?int $unitId): void
    {
        $recent = AttendanceRecord::where('person_id', $person->id)
            ->latest('id')
            ->limit(3)
            ->pluck('status');

        $unexcusedCount = $recent->filter(fn ($s): bool => $s === AttendanceStatus::AbsentUnexcused)->count();
        if ($unexcusedCount >= 3) {
            AbsenceFollowup::firstOrCreate(
                ['person_id' => $person->id, 'status' => 'open'],
                [
                    'unit_id' => $unitId,
                    'rule_triggered' => 'consecutive_3_absences',
                    'consecutive_absences' => $unexcusedCount,
                ]
            );
        }
    }

    public function closeMeeting(ScoutMeeting $meeting, User $actor): ScoutMeeting
    {
        $openRollCalls = RollCallRound::where('scout_meeting_id', $meeting->id)->where('status', 'open')->count();
        if ($openRollCalls > 0) {
            throw ValidationException::withMessages([
                'roll_call' => 'لا يمكن إغلاق الاجتماع مع وجود جولة تمام ميداني مفتوحة لم تُغلق بعد (§35).',
            ]);
        }

        return DB::transaction(function () use ($meeting, $actor): ScoutMeeting {
            $session = $meeting->attendanceSession;
            if ($session && $session->status === 'open') {
                $this->closeAttendanceSession($session, $actor, true);
            }

            $records = $session ? $session->records()->get() : collect();
            $presentCount = $records->filter(fn (AttendanceRecord $r): bool => in_array($r->status, [
                AttendanceStatus::PresentOnTime,
                AttendanceStatus::Late,
                AttendanceStatus::PartiallyPresent,
                AttendanceStatus::LeftEarly,
            ], true))->count();

            $summary = [
                'expected' => $records->where('expected', true)->count(),
                'present' => $presentCount,
                'segments_total' => $meeting->segments()->count(),
                'segments_executed' => $meeting->segments()->whereIn('execution_status', ['executed', 'partially_executed'])->count(),
                'closed_at' => now()->toIso8601String(),
                'closed_by' => $actor->id,
            ];

            $meeting->update([
                'status' => MeetingStatus::Closed,
                'actual_ended_at' => now(),
                'close_summary' => $summary,
            ]);

            $this->audit->log('meeting.closed', $actor, $meeting, 'إغلاق الاجتماع وتوليد التقرير الميداني المجمع', [], $summary);

            return $meeting->fresh();
        });
    }

    public function correctAttendanceRecord(AttendanceRecord $record, AttendanceStatus $newStatus, User $actor, string $reason): AttendanceRecord
    {
        $history = $record->correction_history ?? [];
        $history[] = [
            'at' => now()->toIso8601String(),
            'old_status' => $record->status->value,
            'new_status' => $newStatus->value,
            'reason' => $reason,
            'by' => $actor->id,
        ];

        $record->update([
            'status' => $newStatus,
            'correction_history' => $history,
        ]);

        $this->audit->log('attendance.corrected', $actor, $record, $reason, ['status' => $history[count($history) - 1]['old_status']], ['status' => $newStatus->value]);

        return $record->fresh();
    }

    /**
     * Batch sync offline scans idempotently (Spec §37 & §82).
     *
     * @return array{processed: int, accepted: int, duplicates: int, rejected: int}
     */
    public function syncOfflineEntries(AttendanceSession $session, array $scans, User $actor): array
    {
        $stats = ['processed' => 0, 'accepted' => 0, 'duplicates' => 0, 'rejected' => 0];

        usort($scans, static fn (array $a, array $b): int => strcmp((string) ($a['occurred_at'] ?? ''), (string) ($b['occurred_at'] ?? '')));

        foreach ($scans as $scan) {
            $stats['processed']++;
            $method = AttendanceMethod::tryFrom((string) ($scan['method'] ?? 'qr')) ?? AttendanceMethod::Qr;
            $occurredAt = ! empty($scan['occurred_at']) ? Carbon::parse((string) $scan['occurred_at']) : now();
            $person = ! empty($scan['person_id']) ? Person::find($scan['person_id']) : null;

            $res = $this->recordScanOrEntry(
                $session,
                $method,
                $actor,
                $person,
                $scan['card_identifier'] ?? null,
                (string) ($scan['direction'] ?? 'in'),
                null,
                $scan['temp_code'] ?? null,
                $occurredAt
            );

            if ($res['outcome'] === 'accepted') {
                $stats['accepted']++;
            } elseif ($res['outcome'] === 'duplicate_ignored') {
                $stats['duplicates']++;
            } else {
                $stats['rejected']++;
            }
        }

        return $stats;
    }

    public function updateAbsenceFollowup(AbsenceFollowup $followup, string $note, bool $close, User $actor): AbsenceFollowup
    {
        $attempts = $followup->contact_attempts ?? [];
        $attempts[] = [
            'at' => now()->toIso8601String(),
            'by' => $actor->name,
            'note' => $note,
        ];

        $followup->update([
            'contact_attempts' => $attempts,
            'status' => $close ? 'closed' : 'contacted',
            'closed_by' => $close ? $actor->id : null,
        ]);

        $this->audit->log('absence_followup.updated', $actor, $followup, $note);

        return $followup->fresh();
    }

    public function convertInspectionItemToTask(InspectionItem $item, User $actor): OperationalTask
    {
        $inspection = $item->inspection;
        $unitId = $inspection->inspectable_type === ScoutMeeting::class
            ? ScoutMeeting::where('id', $inspection->inspectable_id)->value('unit_id')
            : null;

        $task = OperationalTask::create([
            'source_type' => 'inspection_item',
            'source_id' => $item->id,
            'unit_id' => $unitId,
            'title_ar' => 'معالجة بند جاهزية: '.$item->label_ar,
            'description_ar' => $item->notes ?? 'تم رصد نقص/ملاحظة أثناء التفتيش الميداني (M38).',
            'task_kind' => 'general',
            'assignee_person_id' => $item->assigned_person_id ?? $actor->person?->id,
            'due_at' => now()->addDay(),
            'status' => 'awaiting_confirmation',
        ]);

        $item->update(['generated_task_id' => $task->id]);

        return $task;
    }

    public function markRemainingExpectedRecords(
        AttendanceSession $session,
        AttendanceStatus $targetStatus,
        User $actor,
        string $reason,
    ): int {
        return DB::transaction(function () use ($session, $targetStatus, $actor, $reason): int {
            $unresolved = $session->records()
                ->where('expected', true)
                ->where('status', AttendanceStatus::Unresolved->value)
                ->get();

            $count = 0;
            foreach ($unresolved as $rec) {
                $history = $rec->correction_history ?? [];
                $history[] = [
                    'at' => now()->toIso8601String(),
                    'old_status' => $rec->status->value,
                    'new_status' => $targetStatus->value,
                    'reason' => $reason,
                    'by' => $actor->id,
                ];

                $rec->update([
                    'status' => $targetStatus,
                    'checked_in_at' => $targetStatus === AttendanceStatus::PresentOnTime || $targetStatus === AttendanceStatus::Late ? ($rec->checked_in_at ?? now()) : $rec->checked_in_at,
                    'check_in_method' => $targetStatus === AttendanceStatus::PresentOnTime || $targetStatus === AttendanceStatus::Late ? ($rec->check_in_method ?? AttendanceMethod::Manual->value) : $rec->check_in_method,
                    'recorded_by' => $actor->id,
                    'correction_history' => $history,
                ]);

                if ($targetStatus === AttendanceStatus::AbsentUnexcused && $rec->person) {
                    $this->checkConsecutiveAbsences($rec->person, $session->meeting?->unit_id);
                }
                $count++;
            }

            $this->audit->log('attendance.bulk_marked_remaining', $actor, $session, $reason, [], [
                'target_status' => $targetStatus->value,
                'count' => $count,
            ]);

            return $count;
        });
    }
}
