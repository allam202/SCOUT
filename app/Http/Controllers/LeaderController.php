<?php

namespace App\Http\Controllers;

use App\Enums\AttendanceMethod;
use App\Enums\CardStatus;
use App\Enums\SkillMasteryStatus;
use App\Enums\TaskStatus;
use App\Models\AttendanceExcuse;
use App\Models\AttendanceSession;
use App\Models\EducationalAspect;
use App\Models\FieldInspection;
use App\Models\MeetingSegment;
use App\Models\OperationalTask;
use App\Models\Person;
use App\Models\PersonHealthRecord;
use App\Models\RollCallEntry;
use App\Models\ScoutCard;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\Skill;
use App\Models\Unit;
use App\Models\Venue;
use App\Services\AttendanceAndSafetyService;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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

        return view('leader.index', [
            'units' => $units,
            'meetings' => $meetings,
            'tasks' => $tasks,
            'pendingExcuses' => $pendingExcuses,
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
        ]);

        if (! $request->user()->is_super_admin && ! $unitIds->contains((int) $validated['unit_id'])) {
            abort(403, 'لا تقع هذه الوحدة ضمن نطاق قيادتك.');
        }

        $meeting = ScoutMeeting::create([
            'season_id' => $validated['season_id'],
            'unit_id' => $validated['unit_id'],
            'venue_id' => $validated['venue_id'] ?? null,
            'title_ar' => $validated['title_ar'],
            'starts_at' => Carbon::parse($validated['starts_at']),
            'ends_at' => Carbon::parse($validated['ends_at']),
            'leader_person_id' => $request->user()->person?->id,
            'status' => 'scheduled',
        ]);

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

        $this->audit->log('meeting.created', $request->user(), $meeting, "جدولة اجتماع كشفي: {$meeting->title_ar}");

        return redirect()->route('leader.meetings.live', $meeting)->with('status', 'تمت جدولة الاجتماع وفتح لوحة التنفيذ.');
    }

    public function liveMeeting(Request $request, ScoutMeeting $meeting): View
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());
        if (! $request->user()->is_super_admin && $meeting->unit_id && ! $unitIds->contains((int) $meeting->unit_id)) {
            abort(403, 'لا تقع هذه الوحدة ضمن نطاق صلاحياتك.');
        }

        $meeting->load(['unit.smallTeams', 'segments.aspect', 'attendanceSession.records.person', 'rollCallRounds.entries.person']);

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

    public function recordAttendance(Request $request, AttendanceSession $session): RedirectResponse
    {
        $validated = $request->validate([
            'method' => ['required', 'in:manual,qr,nfc,temp_code,patrol_leader'],
            'person_id' => ['nullable', 'exists:people,id'],
            'card_identifier' => ['nullable', 'string', 'max:120'],
            'temp_code' => ['nullable', 'string', 'max:24'],
            'direction' => ['nullable', 'in:in,out'],
        ]);

        $person = ! empty($validated['person_id']) ? Person::find($validated['person_id']) : null;

        try {
            $result = $this->attendance->recordScanOrEntry(
                $session,
                AttendanceMethod::from($validated['method']),
                $request->user(),
                $person,
                $validated['card_identifier'] ?? null,
                $validated['direction'] ?? 'in',
                null,
                $validated['temp_code'] ?? null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with($result['accepted'] ? 'status' : 'error', $result['message']);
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

        $tasks = OperationalTask::with(['assignee', 'unit'])
            ->where(function ($q) use ($personId, $unitIds): void {
                if ($personId) {
                    $q->where('assignee_person_id', $personId);
                }
                $q->orWhereIn('unit_id', $unitIds);
            })
            ->latest()
            ->get();

        return view('leader.tasks', [
            'tasks' => $tasks,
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

        return view('leader.roster', [
            'memberships' => $memberships,
            'units' => Unit::whereIn('id', $unitIds)->get(),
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
}
