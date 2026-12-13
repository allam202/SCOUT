<?php

namespace App\Http\Controllers;

use App\Enums\AttendanceMethod;
use App\Enums\CardStatus;
use App\Enums\SkillMasteryStatus;
use App\Enums\TaskStatus;
use App\Models\AttendanceRecord;
use App\Models\AttendanceSession;
use App\Models\Camp;
use App\Models\GeneralCertificate;
use App\Models\MemberSkillProgress;
use App\Models\OperationalTask;
use App\Models\PromotionNomination;
use App\Models\ScoutCard;
use App\Models\ScoutMeeting;
use App\Models\Skill;
use App\Services\AttendanceAndSafetyService;
use App\Services\AuditService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\OperationsFinanceInventoryService;
use App\Services\QrCodeService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class MemberPortalController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AttendanceAndSafetyService $attendance,
        private EducationAndPlanningService $education,
        private OperationsFinanceInventoryService $ops,
        private MembershipAndTransferService $membership,
        private AuditService $audit,
    ) {}

    public function index(Request $request): View
    {
        $user = $request->user();
        $person = $user->person;

        $membership = $person?->currentMembership()->with(['unit.stage', 'smallTeam.memberships.person'])->first();
        $card = $person && $this->features->isEnabled('M04', $membership?->unit_id)
            ? $person->activeCard()->first() ?? $person->scoutCards()->latest()->first()
            : null;
        $cardQrDataUri = $card && ! str_starts_with($card->qr_token, 'NFC-ONLY-')
            ? app(QrCodeService::class)->toSvgDataUri($card->qr_token, 5)
            : null;

        $upcomingMeetings = $membership?->unit_id
            ? ScoutMeeting::with('attendanceSession')->where('unit_id', $membership->unit_id)->orderBy('starts_at')->limit(10)->get()
            : collect();

        $progress = $person && $this->features->isEnabled('M18', $membership?->unit_id)
            ? MemberSkillProgress::with('skill')->where('person_id', $person->id)->get()
            : collect();

        $nominations = $person && $this->features->isEnabled('M19', $membership?->unit_id)
            ? PromotionNomination::where('person_id', $person->id)->latest()->get()
            : collect();

        $certificates = $person && $this->features->isEnabled('M34')
            ? GeneralCertificate::where('person_id', $person->id)->latest()->get()
            : collect();

        $openCamps = $this->features->isEnabled('M22', $membership?->unit_id)
            ? Camp::where('status', 'open_registration')->latest()->get()
            : collect();

        return view('member.index', [
            'user' => $user,
            'person' => $person,
            'membership' => $membership,
            'card' => $card,
            'cardQrDataUri' => $cardQrDataUri,
            'upcomingMeetings' => $upcomingMeetings,
            'progress' => $progress,
            'skills' => Skill::orderBy('title_ar')->limit(40)->get(),
            'nominations' => $nominations,
            'certificates' => $certificates,
            'openCamps' => $openCamps,
            'attendanceHistory' => $person
                ? AttendanceRecord::with('session.meeting')->where('person_id', $person->id)->latest()->limit(10)->get()
                : collect(),
            'features' => $this->features,
        ]);
    }

    public function selfCheckIn(Request $request): RedirectResponse
    {
        $person = $request->user()->person;
        if (! $person) {
            return back()->withErrors(['person' => 'لا يوجد ملف كشفي مرتبط بالحساب.']);
        }

        $validated = $request->validate([
            'attendance_session_id' => ['required', 'exists:attendance_sessions,id'],
            'temp_code' => ['required', 'string', 'max:24'],
        ]);

        $session = AttendanceSession::with('meeting')->findOrFail($validated['attendance_session_id']);

        try {
            $result = $this->attendance->recordScanOrEntry(
                $session,
                AttendanceMethod::TempCode,
                $request->user(),
                $person,
                null,
                'in',
                null,
                $validated['temp_code']
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with($result['accepted'] ? 'status' : 'error', $result['message']);
    }

    public function selfAssess(Request $request): RedirectResponse
    {
        $person = $request->user()->person;
        if (! $person) {
            return back()->withErrors(['person' => 'لا يوجد ملف كشفي مرتبط بالحساب.']);
        }

        $validated = $request->validate([
            'skill_id' => ['required', 'exists:skills,id'],
            'evidence_notes' => ['required', 'string', 'max:800'],
        ]);

        $this->education->recordEvaluation(
            $person,
            Skill::findOrFail($validated['skill_id']),
            SkillMasteryStatus::InTraining,
            $person,
            'self_assessment',
            false,
            null,
            $validated['evidence_notes']
        );

        return back()->with('status', 'تم إرسال تقييمك الذاتي للمراجعة من قائدك.');
    }

    public function registerCamp(Request $request, Camp $camp): RedirectResponse
    {
        $person = $request->user()->person;
        if (! $person) {
            return back()->withErrors(['person' => 'لا يوجد ملف كشفي مرتبط بالحساب.']);
        }

        $this->ops->registerForCamp($camp, $person);

        return back()->with('status', "تم تسجيلك في ({$camp->title_ar}).");
    }

    public function requestCorrection(Request $request): RedirectResponse
    {
        $person = $request->user()->person;
        if (! $person) {
            return back()->withErrors(['person' => 'لا يوجد ملف كشفي مرتبط بالحساب.']);
        }

        $validated = $request->validate(['details' => ['required', 'string', 'max:600']]);
        $membership = $person->currentMembership;

        OperationalTask::create([
            'source_type' => 'member_correction_request',
            'source_id' => $person->id,
            'unit_id' => $membership?->unit_id,
            'title_ar' => 'طلب تصحيح بيانات كشفية: '.$person->full_name_ar,
            'description_ar' => $validated['details'],
            'task_kind' => 'general',
            'status' => TaskStatus::New,
        ]);

        $this->audit->log('member.correction_requested', $request->user(), $person, $validated['details']);

        return back()->with('status', 'تم إرسال طلب تصحيح البيانات لقائد الوحدة لمراجعته (§15.1).');
    }

    public function reportLostCard(Request $request, ScoutCard $card): RedirectResponse
    {
        $person = $request->user()->person;
        if (! $request->user()->is_super_admin && (! $person || (int) $card->person_id !== (int) $person->id)) {
            abort(403, 'لا تملك صلاحية تعديل هذه البطاقة.');
        }

        $this->membership->reportCardLostOrSuspended($card, CardStatus::Lost, $request->user(), 'بلاغ فقدان ذاتي من الفرد (§15.1)');

        return back()->with('status', 'تم الإبلاغ عن فقدان البطاقة وإيقافها فوراً حفاظاً على الأمان.');
    }

    public function proposePatrolTask(Request $request): RedirectResponse
    {
        $user = $request->user();
        if (! $user->hasAnyRole(['patrol_leader', 'patrol_deputy'])) {
            abort(403, 'هذه الصلاحية لعريف الطليعة أو رئيس السداسية فقط (§15.4).');
        }

        $person = $user->person;
        $membership = $person?->currentMembership;
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'description_ar' => ['nullable', 'string', 'max:500'],
        ]);

        OperationalTask::create([
            'source_type' => 'patrol_proposal',
            'source_id' => $membership?->small_team_id,
            'unit_id' => $membership?->unit_id,
            'title_ar' => 'مقترح عريف الطليعة: '.$validated['title_ar'],
            'description_ar' => $validated['description_ar'] ?? null,
            'task_kind' => 'general',
            'assignee_person_id' => $person?->id,
            'reviewer_person_id' => $membership?->smallTeam?->adult_supervisor_person_id,
            'status' => TaskStatus::AwaitingConfirmation,
        ]);

        return back()->with('status', 'تم تسجيل مقترح الطليعة تحت إشراف القائد البالغ.');
    }
}
