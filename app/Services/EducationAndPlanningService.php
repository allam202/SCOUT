<?php

namespace App\Services;

use App\Enums\NominationStatus;
use App\Enums\SkillMasteryStatus;
use App\Enums\TaskStatus;
use App\Models\Badge;
use App\Models\Ceremony;
use App\Models\CurriculumLevel;
use App\Models\EducationalPlan;
use App\Models\Evaluation;
use App\Models\GeneralCertificate;
use App\Models\InventoryItem;
use App\Models\MeetingSegment;
use App\Models\MemberSkillProgress;
use App\Models\OperationalTask;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\PlanItem;
use App\Models\PromotionNomination;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\SessionPreparation;
use App\Models\Skill;
use App\Models\UniformRequest;
use App\Models\User;
use App\Models\VenueBooking;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class EducationAndPlanningService
{
    public function __construct(
        private AuditService $audit,
        private FeatureRegistryService $features,
        private NotificationService $notifications,
    ) {}

    public function validateSecondaryAspectWeights(array $weights): void
    {
        $total = array_sum(array_map(static fn ($v): float => (float) $v, $weights));
        if ($total > 100.0) {
            throw ValidationException::withMessages([
                'secondary_aspect_weights' => 'مجموع أوزان الجوانب لا يجوز أن يتجاوز 100% منعًا لمضاعفة الوقت.',
            ]);
        }
    }

    public function approveAnnualPlan(EducationalPlan $annualPlan, User $approver): EducationalPlan
    {
        return DB::transaction(function () use ($annualPlan, $approver): EducationalPlan {
            $annualPlan->update([
                'status' => 'approved',
                'approved_by' => $approver->id,
                'approved_at' => now(),
            ]);

            if ($this->features->isEnabled('M16') && $annualPlan->level === 'group_annual') {
                $units = $annualPlan->season->group->units()->where('status', 'active')->get();
                foreach ($units as $unit) {
                    $leaderAssignment = OrganizationalAssignment::where('scope_type', 'unit')
                        ->where('scope_id', $unit->id)
                        ->where('role_key', 'unit_leader')
                        ->where('status', 'active')
                        ->first();

                    OperationalTask::firstOrCreate(
                        [
                            'source_type' => 'plan_item',
                            'source_id' => $annualPlan->id,
                            'unit_id' => $unit->id,
                            'task_kind' => 'general',
                        ],
                        [
                            'title_ar' => 'إعداد خطة وحدة '.$unit->name_ar.' للموسم',
                            'description_ar' => 'تم اعتماد الخطة العامة للموسم؛ يرجى إعداد ورفع خطة الوحدة.',
                            'assignee_person_id' => $leaderAssignment?->person_id,
                            'due_at' => now()->addDays(14),
                            'status' => TaskStatus::AwaitingConfirmation,
                        ]
                    );
                }
            }

            $this->audit->log('plan.approved', $approver, $annualPlan, 'اعتماد الخطة التربوية');

            return $annualPlan->fresh();
        });
    }

    /**
     * Semi-auto Plan-to-Calendar projection draft (Spec §29 & M15).
     *
     * @return array{scheduled: list<array<string, mixed>>, blocked: list<array<string, mixed>>}
     */
    public function previewPlanProjection(EducationalPlan $unitPlan, Carbon $fromDate, Carbon $toDate): array
    {
        if (! $this->features->isEnabled('M15', $unitPlan->unit_id)) {
            throw ValidationException::withMessages(['feature' => 'ميزة إسقاط الخطة على التقويم غير مفعلة لهذه الوحدة.']);
        }

        $meetings = ScoutMeeting::where('season_id', $unitPlan->season_id)
            ->when($unitPlan->unit_id, fn ($q) => $q->where('unit_id', $unitPlan->unit_id))
            ->whereBetween('starts_at', [$fromDate->startOfDay(), $toDate->endOfDay()])
            ->whereNotIn('status', ['cancelled', 'postponed'])
            ->orderBy('starts_at')
            ->get();

        $scheduled = [];
        $blocked = [];
        $items = $unitPlan->items()->orderByRaw("CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END")->get();

        if ($meetings->isEmpty()) {
            foreach ($items as $item) {
                if ($item->remainingCount() > 0) {
                    $blocked[] = ['item' => $item, 'reason' => 'لا توجد اجتماعات مجدولة ضمن هذه الفترة لإسقاط البند عليها.'];
                }
            }

            return ['scheduled' => $scheduled, 'blocked' => $blocked];
        }

        $meetingIdx = 0;
        foreach ($items as $item) {
            $remaining = $item->remainingCount();
            for ($i = 0; $i < $remaining; $i++) {
                $targetMeeting = $meetings[$meetingIdx % $meetings->count()];
                $meetingIdx++;

                if ($targetMeeting->venue_id && $this->features->isEnabled('M39')) {
                    $venueClosed = VenueBooking::where('venue_id', $targetMeeting->venue_id)
                        ->where('bookable_type', '!=', ScoutMeeting::class)
                        ->where('status', 'approved')
                        ->where('starts_at', '<', $targetMeeting->ends_at)
                        ->where('ends_at', '>', $targetMeeting->starts_at)
                        ->exists();

                    if ($venueClosed) {
                        $blocked[] = ['item' => $item, 'reason' => 'تعارض حجز المقر في موعد '.$targetMeeting->starts_at->toDateString()];

                        continue;
                    }
                }

                $scheduled[] = [
                    'plan_item_id' => $item->id,
                    'title_ar' => $item->title_ar,
                    'meeting_id' => $targetMeeting->id,
                    'meeting_title' => $targetMeeting->title_ar,
                    'starts_at' => $targetMeeting->starts_at->toDateTimeString(),
                    'duration_minutes' => $item->duration_minutes,
                ];
            }
        }

        return ['scheduled' => $scheduled, 'blocked' => $blocked];
    }

    public function commitPlanProjection(EducationalPlan $unitPlan, array $allocations, User $actor): int
    {
        return DB::transaction(function () use ($unitPlan, $allocations, $actor): int {
            $count = 0;

            foreach ($allocations as $alloc) {
                $item = PlanItem::findOrFail($alloc['plan_item_id']);
                $meeting = ScoutMeeting::findOrFail($alloc['meeting_id']);
                $nextOrder = ((int) $meeting->segments()->max('sort_order')) + 1;

                $segment = MeetingSegment::create([
                    'scout_meeting_id' => $meeting->id,
                    'sort_order' => $nextOrder,
                    'title_ar' => $item->title_ar,
                    'segment_type' => 'training',
                    'activity_template_id' => $item->activity_template_id,
                    'plan_item_id' => $item->id,
                    'educational_aspect_id' => $item->primary_aspect_id,
                    'skill_ids' => $item->skill_ids,
                    'planned_duration_minutes' => $item->duration_minutes,
                    'leader_person_id' => $item->owner_person_id,
                    'tools_needed' => $item->resources_needed,
                    'execution_status' => 'pending',
                ]);

                $item->increment('scheduled_count');
                $this->syncTasksForSegment($segment, $actor);
                $count++;
            }

            $this->audit->log('plan.projected_to_calendar', $actor, $unitPlan, null, [], ['segments_created' => $count]);

            return $count;
        });
    }

    /**
     * Auto-assignment & preparation tasks (Spec §30 & M17) without creating duplicates on edits.
     */
    public function syncTasksForSegment(MeetingSegment $segment, ?User $actor = null): void
    {
        $meeting = $segment->meeting;

        if (! $this->features->isEnabled('M17', $meeting->unit_id)) {
            return;
        }

        $assigneeId = $this->resolveAssigneeForSegment($segment);
        $prepDeadline = $meeting->starts_at->copy()->subDays(2);

        $kinds = [
            'prep' => ['prefix' => 'تحضير فقرة: ', 'due' => $prepDeadline],
            'execution' => ['prefix' => 'تنفيذ فقرة: ', 'due' => $meeting->starts_at],
            'evaluation' => ['prefix' => 'تقييم فقرة: ', 'due' => $meeting->ends_at->copy()->addDay()],
        ];

        foreach ($kinds as $kind => $meta) {
            $task = OperationalTask::where('source_type', 'meeting_segment')
                ->where('source_id', $segment->id)
                ->where('task_kind', $kind)
                ->first();

            if ($task && $task->status === TaskStatus::ApprovedCompleted) {
                continue;
            }

            if ($task) {
                $changelog = $task->change_log ?? [];
                $changelog[] = ['at' => now()->toIso8601String(), 'note' => 'تحديث التكليف دون ازدواجية بسبب تعديل الفقرة'];

                $task->update([
                    'title_ar' => $meta['prefix'].$segment->title_ar,
                    'assignee_person_id' => $assigneeId,
                    'due_at' => $meta['due'],
                    'prep_deadline_at' => $prepDeadline,
                    'change_log' => $changelog,
                ]);
            } else {
                $task = OperationalTask::create([
                    'source_type' => 'meeting_segment',
                    'source_id' => $segment->id,
                    'unit_id' => $meeting->unit_id,
                    'educational_aspect_id' => $segment->educational_aspect_id,
                    'title_ar' => $meta['prefix'].$segment->title_ar,
                    'task_kind' => $kind,
                    'assignee_person_id' => $assigneeId,
                    'reviewer_person_id' => $meeting->leader_person_id,
                    'starts_at' => $kind === 'prep' ? now() : $meeting->starts_at,
                    'due_at' => $meta['due'],
                    'prep_deadline_at' => $prepDeadline,
                    'status' => TaskStatus::AwaitingConfirmation,
                ]);
            }

            if ($kind === 'prep') {
                SessionPreparation::firstOrCreate(
                    ['meeting_segment_id' => $segment->id],
                    [
                        'operational_task_id' => $task->id,
                        'tools_checklist' => $segment->tools_needed ?? [],
                        'status' => 'draft',
                    ]
                );
            }
        }
    }

    public function apologizeForTask(OperationalTask $task, User $actor, string $reason): OperationalTask
    {
        $changelog = $task->change_log ?? [];
        $changelog[] = [
            'at' => now()->toIso8601String(),
            'actor_id' => $actor->id,
            'event' => 'apologized',
            'previous_assignee_id' => $task->assignee_person_id,
            'reason' => $reason,
        ];

        $task->update([
            'status' => TaskStatus::NeedsInfo,
            'apology_reason' => $reason,
            'change_log' => $changelog,
        ]);

        if ($task->reviewer_person_id && $task->reviewer?->user) {
            $this->notifications->notify(
                $task->reviewer->user,
                'اعتذار قائد عن مهمة: '.$task->title_ar,
                'يرجى إسناد المهمة لقائد بديل. السبب: '.$reason,
                'task_apology',
                $task->id,
                'high',
                true,
                null,
                'apology-task-'.$task->id.'-'.count($changelog)
            );
        }

        $this->audit->log('task.apologized', $actor, $task, $reason);

        return $task->fresh();
    }

    public function reassignTask(OperationalTask $task, Person $newAssignee, User $actor, string $reason): OperationalTask
    {
        $changelog = $task->change_log ?? [];
        $changelog[] = [
            'at' => now()->toIso8601String(),
            'actor_id' => $actor->id,
            'event' => 'reassigned',
            'from_person_id' => $task->assignee_person_id,
            'to_person_id' => $newAssignee->id,
            'reason' => $reason,
        ];

        $task->update([
            'assignee_person_id' => $newAssignee->id,
            'status' => TaskStatus::AwaitingConfirmation,
            'apology_reason' => null,
            'change_log' => $changelog,
        ]);

        if ($newAssignee->user) {
            $this->notifications->notify(
                $newAssignee->user,
                'تكليف بديل: '.$task->title_ar,
                $reason,
                'task_reassigned',
                $task->id,
                'normal',
                true,
                null,
                'reassign-task-'.$task->id.'-'.$newAssignee->id
            );
        }

        $this->audit->log('task.reassigned', $actor, $task, $reason);

        return $task->fresh();
    }

    public function recordEvaluation(
        Person $member,
        Skill $skill,
        SkillMasteryStatus $resultStatus,
        ?Person $evaluator,
        string $evaluationType = 'mastery',
        bool $approveImmediately = true,
        ?User $approver = null,
        ?string $evidenceNotes = null,
        ?int $meetingSegmentId = null,
    ): Evaluation {
        $isOfficial = $evaluationType !== 'self_assessment';

        $evaluation = Evaluation::create([
            'person_id' => $member->id,
            'skill_id' => $skill->id,
            'curriculum_id' => $skill->curriculum_id,
            'meeting_segment_id' => $meetingSegmentId,
            'evaluator_person_id' => $evaluator?->id,
            'evaluation_type' => $evaluationType,
            'result_status' => $resultStatus,
            'evidence_notes' => $evidenceNotes,
            'is_official' => $isOfficial,
            'approval_status' => ($isOfficial && $approveImmediately) ? 'approved' : 'draft',
            'approved_by' => ($isOfficial && $approveImmediately) ? ($approver?->id ?? $evaluator?->user_id) : null,
            'approved_at' => ($isOfficial && $approveImmediately) ? now() : null,
        ]);

        if ($isOfficial && $approveImmediately) {
            $this->syncSkillProgressAndCheckEligibility($member, $skill, $evaluation);
        }

        return $evaluation;
    }

    public function syncSkillProgressAndCheckEligibility(Person $member, Skill $skill, Evaluation $evaluation): MemberSkillProgress
    {
        $masteredCount = Evaluation::where('person_id', $member->id)
            ->where('skill_id', $skill->id)
            ->where('is_official', true)
            ->where('approval_status', 'approved')
            ->where('result_status', SkillMasteryStatus::Mastered->value)
            ->count();

        $effectiveStatus = $masteredCount >= $skill->required_mastery_count
            ? SkillMasteryStatus::Mastered
            : $evaluation->result_status;

        $progress = MemberSkillProgress::updateOrCreate(
            ['person_id' => $member->id, 'skill_id' => $skill->id],
            [
                'current_status' => $effectiveStatus,
                'mastery_count' => $masteredCount,
                'last_evaluated_at' => now(),
                'official_evaluation_id' => $evaluation->id,
            ]
        );

        if ($this->features->isEnabled('M19', $member->currentMembership?->unit_id)) {
            $this->evaluateLevelEligibility($member);
        }

        if ($this->features->isEnabled('M20', $member->currentMembership?->unit_id)) {
            $this->evaluateBadgeEligibility($member);
        }

        return $progress;
    }

    public function evaluateLevelEligibility(Person $member): Collection
    {
        $created = collect();
        $stageId = $member->currentMembership?->age_stage_id;
        if (! $stageId) {
            return $created;
        }

        $levels = CurriculumLevel::whereHas('curriculum', fn ($q) => $q->where('age_stage_id', $stageId))
            ->with('skills')
            ->get();

        $masteredSkillIds = MemberSkillProgress::where('person_id', $member->id)
            ->where('current_status', SkillMasteryStatus::Mastered->value)
            ->pluck('skill_id')
            ->all();

        foreach ($levels as $level) {
            $mandatoryIds = $level->skills->where('is_mandatory', true)->pluck('id')->all();
            $optionalIds = $level->skills->where('is_mandatory', false)->pluck('id')->all();

            $missingMandatory = array_diff($mandatoryIds, $masteredSkillIds);
            $completedOptional = count(array_intersect($optionalIds, $masteredSkillIds));

            // Spec §41 & §82: high percentage NEVER compensates for an incomplete mandatory requirement
            if (! empty($missingMandatory) || $completedOptional < $level->min_required_optional_count) {
                continue;
            }

            $existing = PromotionNomination::where('person_id', $member->id)
                ->where('nomination_type', 'stage_level')
                ->where('target_type', CurriculumLevel::class)
                ->where('target_id', $level->id)
                ->whereNotIn('status', [NominationStatus::Rejected->value, NominationStatus::Cancelled->value])
                ->exists();

            if ($existing) {
                continue;
            }

            $nomination = PromotionNomination::create([
                'person_id' => $member->id,
                'nomination_type' => 'stage_level',
                'target_type' => CurriculumLevel::class,
                'target_id' => $level->id,
                'status' => NominationStatus::Nominated,
                'eligibility_snapshot' => [
                    'mandatory_total' => count($mandatoryIds),
                    'optional_completed' => $completedOptional,
                    'optional_required' => $level->min_required_optional_count,
                ],
            ]);

            $created->push($nomination);
        }

        return $created;
    }

    public function evaluateBadgeEligibility(Person $member): Collection
    {
        $created = collect();
        $stageId = $member->currentMembership?->age_stage_id;

        $badges = Badge::where('is_active', true)
            ->when($stageId, fn ($q) => $q->where(fn ($sq) => $sq->where('age_stage_id', $stageId)->orWhereNull('age_stage_id')))
            ->get();

        $masteredSkillIds = MemberSkillProgress::where('person_id', $member->id)
            ->where('current_status', SkillMasteryStatus::Mastered->value)
            ->pluck('skill_id')
            ->all();

        foreach ($badges as $badge) {
            $required = $badge->required_skill_ids ?? [];
            if (empty($required) || ! empty(array_diff($required, $masteredSkillIds))) {
                continue;
            }

            $existing = PromotionNomination::where('person_id', $member->id)
                ->where('nomination_type', 'badge')
                ->where('target_type', Badge::class)
                ->where('target_id', $badge->id)
                ->whereNotIn('status', [NominationStatus::Rejected->value, NominationStatus::Cancelled->value])
                ->exists();

            if ($existing) {
                continue;
            }

            $created->push(PromotionNomination::create([
                'person_id' => $member->id,
                'nomination_type' => 'badge',
                'target_type' => Badge::class,
                'target_id' => $badge->id,
                'status' => NominationStatus::Nominated,
                'eligibility_snapshot' => ['required_skills' => $required],
            ]));
        }

        return $created;
    }

    public function approveNomination(PromotionNomination $nomination, User $approver, ?Carbon $effectiveAt = null): PromotionNomination
    {
        return DB::transaction(function () use ($nomination, $approver, $effectiveAt): PromotionNomination {
            $deliveryStatus = 'pending';

            if ($nomination->nomination_type === 'badge') {
                $badge = Badge::find($nomination->target_id);
                if ($badge?->inventory_item_id && $this->features->isEnabled('M29')) {
                    $item = InventoryItem::find($badge->inventory_item_id);
                    $hasStock = $item && $item->freeQuantity() > 0;
                    $deliveryStatus = $hasStock ? 'pending' : 'awaiting_stock';

                    if ($this->features->isEnabled('M30')) {
                        UniformRequest::create([
                            'person_id' => $nomination->person_id,
                            'inventory_item_id' => $badge->inventory_item_id,
                            'badge_id' => $badge->id,
                            'quantity' => 1,
                            'reason' => 'badge_award',
                            'status' => $hasStock ? 'requested' : 'awaiting_stock',
                        ]);
                    }
                }
            }

            $nomination->update([
                'status' => NominationStatus::Approved,
                'effective_at' => ($effectiveAt ?? now())->toDateString(),
                'delivery_status' => $deliveryStatus,
                'approved_by' => $approver->id,
                'approved_at' => now(),
            ]);

            $this->audit->log('nomination.approved', $approver, $nomination, null, [], [
                'nomination_type' => $nomination->nomination_type,
                'delivery_status' => $deliveryStatus,
            ]);

            return $nomination->fresh();
        });
    }

    public function issueCertificate(
        Person $person,
        string $titleAr,
        string $type,
        User $issuer,
        ?string $eventName = null,
    ): GeneralCertificate {
        return GeneralCertificate::create([
            'person_id' => $person->id,
            'certificate_type' => $type,
            'title_ar' => $titleAr,
            'event_name' => $eventName,
            'issued_date' => now()->toDateString(),
            'reference_code' => 'CERT-'.strtoupper(Str::random(8)),
            'verification_token' => hash('sha256', $person->id.'|'.Str::uuid()),
            'status' => 'active',
            'issued_by' => $issuer->id,
        ]);
    }

    private function resolveAssigneeForSegment(MeetingSegment $segment): ?int
    {
        if ($segment->leader_person_id) {
            return $segment->leader_person_id;
        }

        $meeting = $segment->meeting;
        if ($meeting->unit_id && $segment->educational_aspect_id) {
            $aspectLeader = OrganizationalAssignment::where('scope_type', 'unit')
                ->where('scope_id', $meeting->unit_id)
                ->where('role_key', 'aspect_leader')
                ->where('status', 'active')
                ->first();

            if ($aspectLeader) {
                return $aspectLeader->person_id;
            }
        }

        return $meeting->deputy_person_id ?? $meeting->leader_person_id;
    }

    public function approveDraftEvaluation(Evaluation $draft, User $approver, SkillMasteryStatus $officialStatus, ?string $notes = null): Evaluation
    {
        $draft->update([
            'is_official' => true,
            'result_status' => $officialStatus,
            'approval_status' => 'approved',
            'approved_by' => $approver->id,
            'approved_at' => now(),
            'evidence_notes' => $notes ? trim(($draft->evidence_notes ?? '').' | اعتماد القائد: '.$notes) : $draft->evidence_notes,
        ]);

        $this->syncSkillProgressAndCheckEligibility($draft->person, $draft->skill, $draft);
        $this->audit->log('evaluation.approved_from_draft', $approver, $draft, 'اعتماد وتوثيق تقييم/تقييم ذاتي');

        return $draft->fresh();
    }

    public function correctApprovedEvaluation(Evaluation $original, User $actor, SkillMasteryStatus $newStatus, string $reason): Evaluation
    {
        return DB::transaction(function () use ($original, $actor, $newStatus, $reason): Evaluation {
            $correction = Evaluation::create([
                'person_id' => $original->person_id,
                'small_team_id' => $original->small_team_id,
                'skill_id' => $original->skill_id,
                'curriculum_id' => $original->curriculum_id,
                'meeting_segment_id' => $original->meeting_segment_id,
                'evaluator_person_id' => $actor->person?->id,
                'evaluation_type' => 'correction',
                'result_status' => $newStatus,
                'evidence_notes' => $reason,
                'is_official' => true,
                'approval_status' => 'approved',
                'approved_by' => $actor->id,
                'approved_at' => now(),
                'previous_evaluation_id' => $original->id,
                'correction_reason' => $reason,
            ]);

            $this->syncSkillProgressAndCheckEligibility($original->person, $original->skill, $correction);
            $this->audit->log('evaluation.corrected', $actor, $correction, $reason, ['old_eval_id' => $original->id, 'old_status' => $original->result_status->value], ['new_status' => $newStatus->value]);

            return $correction;
        });
    }

    public function batchEvaluateSkill(array $personIds, Skill $skill, SkillMasteryStatus $status, User $evaluator, ?string $notes = null, ?int $segmentId = null): int
    {
        $count = 0;
        foreach ($personIds as $pid) {
            $member = Person::find($pid);
            if (! $member) {
                continue;
            }
            $this->recordEvaluation($member, $skill, $status, $evaluator->person, 'collective_matrix', true, $evaluator, $notes, $segmentId);
            $count++;
        }

        return $count;
    }

    public function unitSkillGaps(int $unitId): Collection
    {
        $memberIds = ScoutMembership::where('unit_id', $unitId)
            ->where('is_current', true)
            ->whereIn('status', ['active', 'new_applicant'])
            ->pluck('person_id');

        if ($memberIds->isEmpty()) {
            return collect();
        }

        $skills = Skill::with('aspect')->limit(40)->get();

        return $skills->map(function (Skill $skill) use ($memberIds): array {
            $masteredIds = MemberSkillProgress::whereIn('person_id', $memberIds)
                ->where('skill_id', $skill->id)
                ->where('current_status', SkillMasteryStatus::Mastered->value)
                ->pluck('person_id')
                ->all();

            $missingCount = $memberIds->diff($masteredIds)->count();

            return [
                'skill' => $skill,
                'missing_count' => $missingCount,
                'total_members' => $memberIds->count(),
            ];
        })->filter(fn (array $row): bool => $row['missing_count'] > 0)
            ->sortByDesc('missing_count')
            ->values();
    }

    public function createTherapeuticSegment(ScoutMeeting $meeting, Skill $skill, User $actor): MeetingSegment
    {
        $nextOrder = ((int) $meeting->segments()->max('sort_order')) + 1;
        $segment = MeetingSegment::create([
            'scout_meeting_id' => $meeting->id,
            'sort_order' => $nextOrder,
            'title_ar' => 'فقرة علاجية لمهارة: '.$skill->title_ar,
            'segment_type' => 'therapeutic',
            'educational_aspect_id' => $skill->educational_aspect_id,
            'skill_ids' => [$skill->id],
            'planned_duration_minutes' => 30,
            'leader_person_id' => $actor->person?->id,
            'tools_needed' => $skill->tools_required ?? [],
            'execution_status' => 'pending',
        ]);

        $this->syncTasksForSegment($segment, $actor);
        $this->audit->log('segment.therapeutic_created', $actor, $segment, "إنشاء فقرة علاجية لمهارة {$skill->title_ar}");

        return $segment;
    }

    public function rejectOrDeferNomination(PromotionNomination $nomination, User $actor, string $decision, string $reason): PromotionNomination
    {
        $status = $decision === 'defer' ? NominationStatus::Deferred : NominationStatus::Rejected;
        $nomination->update([
            'status' => $status,
            'exception_reason' => $reason,
            'reviewed_by' => $actor->id,
        ]);

        $this->audit->log("nomination.{$status->value}", $actor, $nomination, $reason);

        return $nomination->fresh();
    }

    public function deliverCeremonyNomination(PromotionNomination $nomination, Ceremony $ceremony, User $actor): PromotionNomination
    {
        $nomination->update([
            'ceremony_id' => $ceremony->id,
            'delivery_status' => 'delivered',
        ]);

        $this->audit->log('ceremony.nomination_delivered', $actor, $nomination, "تسليم خلال مراسم: {$ceremony->title_ar}");

        return $nomination->fresh();
    }

    public function replaceCertificate(GeneralCertificate $original, User $actor, string $reason, string $newTitle): GeneralCertificate
    {
        return DB::transaction(function () use ($original, $actor, $reason, $newTitle): GeneralCertificate {
            $replacement = $this->issueCertificate($original->person, $newTitle, $original->certificate_type, $actor, $original->event_name);
            $original->update([
                'status' => 'cancelled',
                'cancellation_reason' => $reason,
                'replaced_by_id' => $replacement->id,
            ]);

            $this->audit->log('certificate.replaced', $actor, $original, $reason, [], ['replacement_id' => $replacement->id]);

            return $replacement;
        });
    }
}
