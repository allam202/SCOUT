<?php

namespace App\Http\Controllers;

use App\Enums\AttendanceMethod;
use App\Enums\SkillMasteryStatus;
use App\Models\AttendanceRecord;
use App\Models\AttendanceSession;
use App\Models\Camp;
use App\Models\GeneralCertificate;
use App\Models\MemberSkillProgress;
use App\Models\PromotionNomination;
use App\Models\ScoutMeeting;
use App\Models\Skill;
use App\Services\AttendanceAndSafetyService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\OperationsFinanceInventoryService;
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
    ) {}

    public function index(Request $request): View
    {
        $user = $request->user();
        $person = $user->person;

        $membership = $person?->currentMembership()->with(['unit.stage', 'smallTeam.memberships.person'])->first();
        $card = $person && $this->features->isEnabled('M04', $membership?->unit_id)
            ? $person->activeCard()->first() ?? $person->scoutCards()->latest()->first()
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
}
