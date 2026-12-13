<?php

namespace App\Http\Controllers;

use App\Enums\AttendanceMethod;
use App\Enums\AttendanceStatus;
use App\Enums\CardStatus;
use App\Enums\SkillMasteryStatus;
use App\Enums\TaskStatus;
use App\Models\AbsenceFollowup;
use App\Models\AttendanceExcuse;
use App\Models\AttendanceRecord;
use App\Models\AttendanceSession;
use App\Models\EducationalAspect;
use App\Models\Evaluation;
use App\Models\FieldInspection;
use App\Models\InspectionItem;
use App\Models\LeaderQualification;
use App\Models\MeetingExternalParticipant;
use App\Models\MeetingSegment;
use App\Models\OperationalTask;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\PersonHealthRecord;
use App\Models\RollCallEntry;
use App\Models\ScoutCard;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\ServiceParticipation;
use App\Models\Skill;
use App\Models\Unit;
use App\Models\Venue;
use App\Services\AttendanceAndSafetyService;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\QrCodeService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class LeaderController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private AttendanceAndSafetyService $attendance,
        private EducationAndPlanningService $education,
        private MembershipAndTransferService $membership,
        private AuditService $audit,
    ) {}

    public function index(Request $request): View
    {
        $user = $request->user();
        $unitIds = $this->authz->authorizedUnitIds($user);
        $personId = $user->person?->id;

        $units = Unit::with(['stage', 'smallTeams'])->whereIn('id', $unitIds)->get();
        $meetings = ScoutMeeting::with(['unit', 'attendanceSession'])
            ->whereIn('unit_id', $unitIds)
            ->orderByDesc('starts_at')
            ->limit(15)
            ->get();

        $tasks = OperationalTask::with(['assignee', 'unit'])
            ->where(function ($q) use ($personId, $unitIds): void {
                if ($personId) {
                    $q->where('assignee_person_id', $personId);
                }
                $q->orWhereIn('unit_id', $unitIds);
            })
            ->latest()
            ->limit(25)
            ->get();

        $pendingExcuses = AttendanceExcuse::with(['person', 'session.meeting'])
            ->where('status', 'pending')
            ->whereHas('session.meeting', fn ($q) => $q->whereIn('unit_id', $unitIds))
            ->get();

        $openFollowups = AbsenceFollowup::with(['person', 'unit'])
            ->whereIn('unit_id', $unitIds)
            ->whereIn('status', ['open', 'contacted'])
            ->get();

        return view('leader.index', [
            'units' => $units,
            'meetings' => $meetings,
            'tasks' => $tasks,
            'pendingExcuses' => $pendingExcuses,
            'openFollowups' => $openFollowups,
            'features' => $this->features,
            'seasons' => Season::where('status', 'active')->get(),
            'venues' => Venue::where('is_active', true)->get(),
        ]);
    }

    public function storeMeeting(Request $request): RedirectResponse
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'unit_id' => ['required', 'exists:units,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['required', 'date', 'after:starts_at'],
            'venue_id' => ['nullable', 'exists:venues,id'],
            'segment_title_ar' => ['nullable', 'string', 'max:180'],
            'segment_minutes' => ['nullable', 'integer', 'min:5'],
            'weeks_count' => ['nullable', 'integer', 'min:1', 'max:12'],
        ]);

        if (! $request->user()->is_super_admin && ! $unitIds->contains((int) $validated['unit_id'])) {
            abort(403, 'لا تقع هذه الوحدة ضمن نطاق قيادتك.');
        }

        $weeksCount = max(1, (int) ($validated['weeks_count'] ?? 1));
        $seriesId = $weeksCount > 1 ? 'SER-'.strtoupper(Str::random(6)) : null;
        $firstMeeting = null;

        for ($w = 0; $w < $weeksCount; $w++) {
            $start = Carbon::parse($validated['starts_at'])->addWeeks($w);
            $end = Carbon::parse($validated['ends_at'])->addWeeks($w);

            $meeting = ScoutMeeting::create([
                'season_id' => $validated['season_id'],
                'unit_id' => $validated['unit_id'],
                'venue_id' => $validated['venue_id'] ?? null,
                'series_id' => $seriesId,
                'title_ar' => $weeksCount > 1 ? $validated['title_ar'].' (#'.($w + 1).')' : $validated['title_ar'],
                'starts_at' => $start,
                'ends_at' => $end,
                'leader_person_id' => $request->user()->person?->id,
                'status' => 'scheduled',
            ]);

            if ($w === 0) {
                $firstMeeting = $meeting;
            }

            if (! empty($validated['segment_title_ar'])) {
                $segment = MeetingSegment::create([
                    'scout_meeting_id' => $meeting->id,
                    'sort_order' => 1,
                    'title_ar' => $validated['segment_title_ar'],
                    'planned_duration_minutes' => $validated['segment_minutes'] ?? 30,
                    'leader_person_id' => $request->user()->person?->id,
                ]);

                if ($this->features->isEnabled('M17', $meeting->unit_id)) {
                    $this->education->syncTasksForSegment($segment, $request->user());
                }
            }
        }

        $this->audit->log('meeting.created', $request->user(), $firstMeeting, "جدولة اجتماع كشفي ({$weeksCount} أسابيع): {$firstMeeting->title_ar}");

        return redirect()->route('leader.meetings.live', $firstMeeting)->with('status', $weeksCount > 1 ? "تم إنشاء سلسلة {$weeksCount} اجتماعات دورية." : 'تمت جدولة الاجتماع وفتح لوحة التنفيذ.');
    }

    public function liveMeeting(Request $request, ScoutMeeting $meeting): View
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());
        if (! $request->user()->is_super_admin && $meeting->unit_id && ! $unitIds->contains((int) $meeting->unit_id)) {
            abort(403, 'لا تقع هذه الوحدة ضمن نطاق صلاحياتك.');
        }

        $meeting->load(['unit.smallTeams', 'segments.aspect', 'attendanceSession.records.person', 'rollCallRounds.entries.person', 'externalParticipants']);

        $rosterMembers = ScoutMembership::with('person')
            ->where('unit_id', $meeting->unit_id)
            ->where('is_current', true)
            ->where('status', 'active')
            ->get()
            ->pluck('person')
            ->filter();

        $inspections = FieldInspection::with('items')
            ->where('inspectable_type', ScoutMeeting::class)
            ->where('inspectable_id', $meeting->id)
            ->get();

        return view('leader.meeting-live', [
            'meeting' => $meeting,
            'session' => $meeting->attendanceSession,
            'rosterMembers' => $rosterMembers,
            'skills' => Skill::orderBy('title_ar')->limit(80)->get(),
            'aspects' => EducationalAspect::orderBy('sort_order')->get(),
            'inspections' => $inspections,
            'features' => $this->features,
            'handoverRecipients' => Person::orderBy('full_name_ar')->limit(100)->get(),
        ]);
    }

    public function openAttendance(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        try {
            $this->attendance->openAttendanceSession($meeting);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم فتح جلسة الحضور الميداني وتوليد قائمة المتوقع حضورهم.');
    }

    public function recordAttendance(Request $request, AttendanceSession $session): RedirectResponse|JsonResponse
    {
        $validated = $request->validate([
            'method' => ['required', 'in:manual,qr,nfc,temp_code,patrol_bulk,patrol_leader'],
            'person_id' => ['nullable', 'exists:people,id'],
            'card_identifier' => ['nullable', 'string', 'max:120'],
            'temp_code' => ['nullable', 'string', 'max:24'],
            'direction' => ['nullable', 'in:in,out'],
        ]);

        $methodValue = $validated['method'] === 'patrol_leader' ? 'patrol_bulk' : $validated['method'];
        $person = ! empty($validated['person_id']) ? Person::find($validated['person_id']) : null;

        try {
            $result = $this->attendance->recordScanOrEntry(
                $session,
                AttendanceMethod::from($methodValue),
                $request->user(),
                $person,
                $validated['card_identifier'] ?? null,
                $validated['direction'] ?? 'in',
                null,
                $validated['temp_code'] ?? null
            );
        } catch (ValidationException $e) {
            if ($request->expectsJson()) {
                return response()->json([
                    'accepted' => false,
                    'alert_level' => 'error',
                    'message' => collect($e->errors())->flatten()->first() ?? 'تعذر تسجيل الحضور.',
                ], 422);
            }

            return back()->withErrors($e->errors());
        }

        if ($request->expectsJson()) {
            $rec = $result['record'];

            return response()->json([
                'accepted' => $result['accepted'],
                'outcome' => $result['outcome'],
                'alert_level' => $result['alert_level'] ?? ($result['outcome'] === 'duplicate_ignored' ? 'warn' : ($result['accepted'] ? 'ok' : 'error')),
                'message' => $result['message'],
                'person_id' => $rec?->person_id,
                'person_name' => $rec?->person?->full_name_ar,
                'status' => $rec?->status?->value,
                'status_label' => $rec?->status?->label(),
                'checked_in_at' => $rec?->checked_in_at?->format('H:i'),
            ], $result['accepted'] || ($result['alert_level'] ?? '') === 'lost_alarm' ? 200 : 422);
        }

        if (($result['alert_level'] ?? '') === 'lost_alarm') {
            return back()->with('error', $result['message'])->with('lost_card_alarm', $result['message']);
        }

        return back()->with($result['accepted'] ? 'status' : 'error', $result['message']);
    }

    public function markRemainingAttendance(Request $request, AttendanceSession $session): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:present_on_time,late,absent_excused,absent_unexcused,exempt'],
            'reason' => ['nullable', 'string', 'max:400'],
        ]);

        $target = AttendanceStatus::from($validated['status']);
        $reason = trim((string) ($validated['reason'] ?? '')) ?: 'تحديد جماعي للمتبقين: '.$target->label();

        $count = $this->attendance->markRemainingExpectedRecords($session, $target, $request->user(), $reason);

        return back()->with('status', "تم تحديث حالة {$count} من الأفراد المتبقين إلى ({$target->label()}).");
    }

    public function closeAttendance(Request $request, AttendanceSession $session): RedirectResponse
    {
        $this->attendance->closeAttendanceSession($session, $request->user(), $request->boolean('mark_absent', true));

        return back()->with('status', 'تم إغلاق جلسة الحضور وتثبيت الحالات.');
    }

    public function startRollCall(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate([
            'round_name_ar' => ['required', 'string', 'max:120'],
        ]);

        $this->attendance->startRollCallRound(
            $validated['round_name_ar'],
            $meeting,
            null,
            $request->user()->person
        );

        return back()->with('status', 'تم إطلاق جولة الفرز العددي بالتمام.');
    }

    public function verifyRollCallEntry(Request $request, RollCallEntry $entry): RedirectResponse
    {
        $entry->forceFill([
            'is_verified' => true,
            'verified_at' => now(),
            'verified_by' => $request->user()->id,
        ])->save();

        return back()->with('status', 'تم تأكيد وجود الفرد في التمام.');
    }

    public function verifyHandover(Request $request, AttendanceSession $session): RedirectResponse
    {
        $validated = $request->validate([
            'child_person_id' => ['required', 'exists:people,id'],
            'recipient_person_id' => ['required', 'exists:people,id'],
            'verification_method' => ['required', 'string', 'max:40'],
        ]);

        $child = Person::findOrFail($validated['child_person_id']);
        $recipient = Person::findOrFail($validated['recipient_person_id']);

        try {
            $this->attendance->verifyChildHandover(
                $session,
                $child,
                $recipient,
                $request->user(),
                $validated['verification_method']
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم توثيق تسليم {$child->full_name_ar} إلى {$recipient->full_name_ar} بأمان.");
    }

    public function updateSegment(Request $request, MeetingSegment $segment): RedirectResponse
    {
        $validated = $request->validate([
            'actual_minutes' => ['required', 'integer', 'min:1'],
            'notes' => ['required', 'string', 'max:1000'],
            'partial' => ['nullable', 'boolean'],
        ]);

        $this->attendance->recordPartialSegmentExecution(
            $segment,
            (int) $validated['actual_minutes'],
            $validated['notes'],
            $request->boolean('partial', true)
        );

        return back()->with('status', 'تم حفظ توثيق تنفيذ الفقرة الميداني.');
    }

    public function cancelMeeting(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate(['reason' => ['required', 'string', 'max:500']]);
        $this->attendance->cancelMeeting($meeting, $request->user(), $validated['reason']);

        return back()->with('status', 'تم إلغاء الاجتماع وإخطار المعنيين وإلغاء حجوزاته.');
    }

    public function evaluateSkill(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'person_id' => ['required', 'exists:people,id'],
            'skill_id' => ['required', 'exists:skills,id'],
            'result_status' => ['required', 'in:'.implode(',', array_map(static fn (SkillMasteryStatus $s): string => $s->value, SkillMasteryStatus::cases()))],
            'evidence_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $this->education->recordEvaluation(
            Person::findOrFail($validated['person_id']),
            Skill::findOrFail($validated['skill_id']),
            SkillMasteryStatus::from($validated['result_status']),
            $request->user()->person,
            'mastery',
            true,
            $request->user(),
            $validated['evidence_notes'] ?? null
        );

        return back()->with('status', 'تم تسجيل وتوثيق تقييم المهارة وتحديث تقدم الفرد.');
    }

    public function approveExcuse(Request $request, AttendanceExcuse $excuse): RedirectResponse
    {
        $this->attendance->approveExcuse($excuse, $request->user(), $request->input('review_note'));

        return back()->with('status', 'تم قبول العذر وتحديث سجل الحضور المرتبط تلقائياً.');
    }

    public function storeInspection(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate([
            'label_ar' => ['required', 'string', 'max:180'],
            'status' => ['required', 'in:passed,failed,needs_fix'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $inspection = FieldInspection::firstOrCreate(
            [
                'inspectable_type' => ScoutMeeting::class,
                'inspectable_id' => $meeting->id,
            ],
            [
                'template_name' => 'readiness_check',
                'inspector_person_id' => $request->user()->person?->id,
                'inspected_at' => now(),
                'status' => 'completed',
            ]
        );

        $inspection->items()->create([
            'category' => 'safety_venue',
            'label_ar' => $validated['label_ar'],
            'status' => $validated['status'],
            'notes' => $validated['notes'] ?? null,
        ]);

        return back()->with('status', 'تمت إضافة بند التفتيش الميداني (M38).');
    }

    public function tasks(Request $request): View
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());
        $personId = $request->user()->person?->id;

        $tasks = OperationalTask::with(['assignee', 'unit', 'preparation'])
            ->where(function ($q) use ($personId, $unitIds, $request): void {
                if ($personId) {
                    $q->where('assignee_person_id', $personId);
                }
                if ($request->user()->is_super_admin) {
                    $q->orWhereNull('unit_id')->orWhereIn('unit_id', $unitIds);
                } else {
                    $q->orWhereIn('unit_id', $unitIds);
                }
            })
            ->latest()
            ->get();

        return view('leader.tasks', [
            'tasks' => $tasks,
            'units' => Unit::whereIn('id', $unitIds)->get(),
            'people' => Person::orderBy('full_name_ar')->limit(100)->get(),
        ]);
    }

    public function updateTask(Request $request, OperationalTask $task): RedirectResponse
    {
        $action = $request->input('action');

        if ($action === 'apologize') {
            $request->validate(['reason' => ['required', 'string', 'max:500']]);
            $this->education->apologizeForTask($task, $request->user(), $request->input('reason'));

            return back()->with('status', 'تم تسجيل الاعتذار وإشعار المراجع لإسناد بديل.');
        }

        if ($action === 'reassign') {
            $request->validate([
                'new_assignee_id' => ['required', 'exists:people,id'],
                'reason' => ['required', 'string', 'max:500'],
            ]);
            $this->education->reassignTask($task, Person::findOrFail($request->input('new_assignee_id')), $request->user(), $request->input('reason'));

            return back()->with('status', 'تم تحويل المهمة لقائد بديل مع الاحتفاظ بسجل التغييرات.');
        }

        if ($action === 'confirm') {
            $task->update(['status' => TaskStatus::InProgress]);

            return back()->with('status', 'تم تأكيد استلام المهمة والبدء بها.');
        }

        if ($action === 'complete') {
            $task->update([
                'status' => TaskStatus::ApprovedCompleted,
                'completion_notes' => $request->input('completion_notes'),
            ]);

            return back()->with('status', 'تم إتمام المهمة وتوثيق مخرجاتها.');
        }

        return back();
    }

    public function roster(Request $request): View
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());
        $memberships = ScoutMembership::with(['person.scoutCards', 'person.healthRecord', 'unit', 'smallTeam'])
            ->whereIn('unit_id', $unitIds)
            ->where('is_current', true)
            ->get();

        $qr = app(QrCodeService::class);
        $cardQrImages = [];
        foreach ($memberships as $ms) {
            foreach ($ms->person?->scoutCards ?? [] as $card) {
                if (! str_starts_with($card->qr_token, 'NFC-ONLY-')) {
                    $cardQrImages[$card->id] = $qr->toSvgDataUri($card->qr_token, 4);
                }
            }
        }

        $personIds = $memberships->pluck('person_id')->filter();
        $draftSelfAssessments = Evaluation::with(['person', 'skill'])
            ->whereIn('person_id', $personIds)
            ->where('approval_status', 'draft')
            ->latest()
            ->get();

        $approvedEvaluations = Evaluation::with(['person', 'skill'])
            ->whereIn('person_id', $personIds)
            ->where('approval_status', 'approved')
            ->latest()
            ->limit(25)
            ->get();

        $skillGaps = $unitIds->isNotEmpty() ? $this->education->unitSkillGaps((int) $unitIds->first()) : collect();

        return view('leader.roster', [
            'memberships' => $memberships,
            'units' => Unit::whereIn('id', $unitIds)->get(),
            'cardQrImages' => $cardQrImages,
            'skills' => Skill::orderBy('title_ar')->limit(80)->get(),
            'draftSelfAssessments' => $draftSelfAssessments,
            'approvedEvaluations' => $approvedEvaluations,
            'skillGaps' => $skillGaps,
            'upcomingMeetings' => ScoutMeeting::whereIn('unit_id', $unitIds)->whereNotIn('status', ['cancelled', 'closed'])->orderBy('starts_at')->get(),
            'features' => $this->features,
        ]);
    }

    public function issueCard(Request $request, Person $person): RedirectResponse
    {
        $style = $request->input('template_style', 'obsidian');
        $nfc = $request->input('nfc_uid') ?: null;

        try {
            $card = $this->membership->issueCard($person, $request->user(), $style, $nfc);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم إصدار البطاقة الكشفية الرقمية ({$card->card_number}).");
    }

    public function suspendCard(Request $request, ScoutCard $card): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:suspended,lost'],
            'reason' => ['required', 'string', 'max:300'],
        ]);

        $this->membership->reportCardLostOrSuspended(
            $card,
            CardStatus::from($validated['status']),
            $request->user(),
            $validated['reason']
        );

        return back()->with('status', 'تم إيقاف البطاقة وتوثيق السبب فوراً.');
    }

    public function reviewHealthUpdate(Request $request, PersonHealthRecord $health): RedirectResponse
    {
        $pending = $health->pending_parent_update;
        if (is_array($pending)) {
            $health->forceFill([
                'allergies' => $pending['allergies'] ?? $health->allergies,
                'medications_precautions' => $pending['medications_precautions'] ?? $health->medications_precautions,
                'emergency_contact_phone' => $pending['emergency_contact_phone'] ?? $health->emergency_contact_phone,
                'pending_parent_update' => null,
                'last_reviewed_at' => now(),
                'reviewed_by' => $request->user()->id,
            ])->save();

            $this->audit->log('health.parent_update_approved', $request->user(), $health, 'اعتماد تحديث صحي مقترح من ولي الأمر');
        }

        return back()->with('status', 'تم اعتماد التحديث الصحي.');
    }

    public function addSegment(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'educational_aspect_id' => ['nullable', 'exists:educational_aspects,id'],
            'planned_duration_minutes' => ['required', 'integer', 'min:5', 'max:240'],
        ]);

        $segment = MeetingSegment::create([
            'scout_meeting_id' => $meeting->id,
            'sort_order' => ((int) $meeting->segments()->max('sort_order')) + 1,
            'title_ar' => $validated['title_ar'],
            'educational_aspect_id' => $validated['educational_aspect_id'] ?? null,
            'planned_duration_minutes' => $validated['planned_duration_minutes'],
            'leader_person_id' => $request->user()->person?->id,
            'execution_status' => 'pending',
        ]);

        if ($this->features->isEnabled('M17', $meeting->unit_id)) {
            $this->education->syncTasksForSegment($segment, $request->user());
        }

        return back()->with('status', "تمت إضافة فقرة ({$segment->title_ar}) للبرنامج الزمني.");
    }

    public function addExternalParticipant(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'role_label' => ['required', 'in:guest,external_trainer,volunteer,parent_visitor'],
            'phone' => ['nullable', 'string', 'max:40'],
            'organization' => ['nullable', 'string', 'max:150'],
        ]);

        MeetingExternalParticipant::create([
            'scout_meeting_id' => $meeting->id,
            ...$validated,
        ]);

        return back()->with('status', "تم تسجيل المشارك الخارجي ({$validated['name_ar']}) دون إنشاء عضوية دائمة (§33).");
    }

    public function closeMeeting(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        try {
            $closed = $this->attendance->closeMeeting($meeting, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم إغلاق الاجتماع وحفظ التقرير الختامي: حضور '.$closed->close_summary['present'].' من '.$closed->close_summary['expected'].'.');
    }

    public function correctAttendance(Request $request, AttendanceRecord $record): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:'.implode(',', array_map(static fn (AttendanceStatus $s): string => $s->value, AttendanceStatus::cases()))],
            'reason' => ['required', 'string', 'max:400'],
        ]);

        $this->attendance->correctAttendanceRecord(
            $record,
            AttendanceStatus::from($validated['status']),
            $request->user(),
            $validated['reason']
        );

        return back()->with('status', 'تم تصحيح حالة الحضور مع حفظ التوقيت والسبب في سجل المراجعة.');
    }

    public function syncOfflineAttendance(Request $request, AttendanceSession $session): RedirectResponse
    {
        $validated = $request->validate(['scans_json' => ['required', 'string']]);
        $scans = json_decode($validated['scans_json'], true);
        if (! is_array($scans)) {
            return back()->withErrors(['scans_json' => 'تنسيق حزمة المزامنة غير صالح.']);
        }

        $stats = $this->attendance->syncOfflineEntries($session, $scans, $request->user());

        return back()->with('status', "مزامنة الحضور دون اتصال: معالجة {$stats['processed']} — مقبول {$stats['accepted']} — مكرر {$stats['duplicates']} — مرفوض {$stats['rejected']}.");
    }

    public function updateAbsenceFollowup(Request $request, AbsenceFollowup $followup): RedirectResponse
    {
        $validated = $request->validate([
            'note' => ['required', 'string', 'max:500'],
            'close' => ['nullable', 'boolean'],
        ]);

        $this->attendance->updateAbsenceFollowup($followup, $validated['note'], $request->boolean('close'), $request->user());

        return back()->with('status', $request->boolean('close') ? 'تم إغلاق متابعة الغياب بعد التوثيق.' : 'تم تسجيل محاولة التواصل والمتابعة.');
    }

    public function convertInspectionItem(Request $request, InspectionItem $item): RedirectResponse
    {
        $task = $this->attendance->convertInspectionItemToTask($item, $request->user());

        return back()->with('status', "تم تحويل ملاحظة الجاهزية إلى مهمة معالجة (#{$task->id}).");
    }

    public function profile(Request $request): View
    {
        $person = $request->user()->person;

        return view('leader.profile', [
            'user' => $request->user(),
            'person' => $person,
            'assignments' => $person ? OrganizationalAssignment::with('season')->where('person_id', $person->id)->latest('starts_at')->get() : collect(),
            'qualifications' => $person ? LeaderQualification::where('person_id', $person->id)->latest()->get() : collect(),
            'serviceHours' => $person ? ServiceParticipation::where('person_id', $person->id)->sum('hours') : 0,
            'executedSegmentsCount' => $person ? MeetingSegment::where('leader_person_id', $person->id)->where('execution_status', 'executed')->count() : 0,
            'features' => $this->features,
        ]);
    }

    public function submitQualification(Request $request): RedirectResponse
    {
        if (! $this->features->isEnabled('M25')) {
            return back()->withErrors(['feature' => 'ميزة تأهيل القادة والدراسات (M25) معطلة.']);
        }

        $person = $request->user()->person;
        if (! $person) {
            return back()->withErrors(['person' => 'يجب ربط حسابك بملف شخصي لتقديم المؤهل.']);
        }

        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'track_stage' => ['required', 'in:candidate,assistant_in_training,studies,supervised_practice,qualified_assistant,unit_leader,wood_badge'],
            'issuing_body' => ['nullable', 'string', 'max:150'],
            'issued_at' => ['nullable', 'date'],
            'expires_at' => ['nullable', 'date'],
            'proof_file' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $proofPath = $request->hasFile('proof_file')
            ? $request->file('proof_file')->store('qualification-proofs', 'public')
            : null;

        LeaderQualification::create([
            'person_id' => $person->id,
            'title_ar' => $validated['title_ar'],
            'track_stage' => $validated['track_stage'],
            'issuing_body' => $validated['issuing_body'] ?? null,
            'issued_at' => $validated['issued_at'] ?? null,
            'expires_at' => $validated['expires_at'] ?? null,
            'proof_path' => $proofPath,
            'status' => 'submitted',
        ]);

        return back()->with('status', 'تم رفع المؤهل/الدراسة لإشعار مسؤول التأهيل قبل الاعتماد الرسمي (§13.5).');
    }
}
