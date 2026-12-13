<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Models\ActivityTemplate;
use App\Models\Announcement;
use App\Models\ArchiveItem;
use App\Models\AttendanceDevice;
use App\Models\AttendanceSession;
use App\Models\Camp;
use App\Models\CommunicationThread;
use App\Models\Competition;
use App\Models\Council;
use App\Models\CourseEnrollment;
use App\Models\CustodyRecord;
use App\Models\EducationalPlan;
use App\Models\EquipmentMaintenance;
use App\Models\FinancialTransaction;
use App\Models\IncidentReport;
use App\Models\InventoryAudit;
use App\Models\InventoryItem;
use App\Models\JoinRequest;
use App\Models\LeaderQualification;
use App\Models\LibraryItem;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\PromotionNomination;
use App\Models\RiskAssessment;
use App\Models\SafeguardingReport;
use App\Models\Season;
use App\Models\ServiceProject;
use App\Models\SmallTeam;
use App\Models\TrainingCourse;
use App\Models\Treasury;
use App\Models\UniformRequest;
use App\Services\AttendanceAndSafetyService;
use App\Services\AuthorizationScopeService;
use App\Services\FeatureRegistryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class WorkspaceController extends Controller
{
    public function __construct(
        private AuthorizationScopeService $authz,
        private FeatureRegistryService $features,
        private AttendanceAndSafetyService $safety,
    ) {}

    public function show(Request $request, string $workspace): View
    {
        $user = $request->user();

        $allowedRoles = match ($workspace) {
            'educational' => [RoleKey::GroupLeader, RoleKey::EducationalOfficer],
            'administrative' => [RoleKey::GroupLeader, RoleKey::AdminOfficer],
            'financial' => [RoleKey::GroupLeader, RoleKey::FinancialOfficer],
            'quartermaster' => [RoleKey::GroupLeader, RoleKey::Quartermaster],
            'safeguarding' => [RoleKey::SafeguardingOfficer],
            'training' => [RoleKey::GroupLeader, RoleKey::TrainingOfficer, RoleKey::Trainer],
            'media' => [RoleKey::GroupLeader, RoleKey::MediaOfficer],
            'camp_leader' => [RoleKey::GroupLeader, RoleKey::CampLeader],
            'attendance' => [RoleKey::GroupLeader, RoleKey::AttendanceOfficer, RoleKey::UnitLeader],
            'council' => [RoleKey::GroupLeader, RoleKey::CouncilOfficer],
            default => abort(404),
        };

        $isAuthorized = $user->is_super_admin || ($workspace === 'safeguarding'
            ? $user->hasRole(RoleKey::SafeguardingOfficer)
            : $user->hasAnyRole($allowedRoles));

        if (! $isAuthorized) {
            abort(403, 'ليست لديك صلاحية الدخول إلى مساحة العمل التخصصية هذه.');
        }

        $data = match ($workspace) {
            'educational' => [
                'plans' => EducationalPlan::with('unit')->latest()->limit(20)->get(),
                'templates' => ActivityTemplate::latest()->limit(15)->get(),
                'nominations' => PromotionNomination::with('person')->latest()->limit(15)->get(),
            ],
            'administrative' => [
                'joinRequests' => JoinRequest::latest()->limit(20)->get(),
                'councils' => Council::with('meetings')->get(),
            ],
            'financial' => [
                'treasuries' => Treasury::where('is_active', true)->get(),
                'transactions' => FinancialTransaction::with('treasury')->latest()->limit(25)->get(),
                'submissions' => PaymentSubmission::with('guardian')->latest()->limit(20)->get(),
            ],
            'quartermaster' => [
                'items' => InventoryItem::orderBy('name_ar')->get(),
                'custodies' => CustodyRecord::with('item')->latest()->limit(25)->get(),
                'maintenances' => EquipmentMaintenance::with('item')->latest()->limit(15)->get(),
                'audits' => InventoryAudit::latest()->limit(10)->get(),
                'uniforms' => UniformRequest::with(['person', 'item'])->latest()->limit(15)->get(),
            ],
            'safeguarding' => [
                'reports' => SafeguardingReport::all()->filter(fn (SafeguardingReport $r): bool => $this->authz->canViewSafeguardingReport($user, $r)),
                'risks' => RiskAssessment::latest()->limit(15)->get(),
                'incidents' => IncidentReport::latest()->limit(15)->get(),
            ],
            'training' => [
                'courses' => TrainingCourse::latest()->get(),
                'enrollments' => CourseEnrollment::with(['person', 'course'])->latest()->limit(25)->get(),
                'qualifications' => LeaderQualification::with('person')->latest()->limit(25)->get(),
            ],
            'media' => [
                'libraryItems' => LibraryItem::latest()->limit(20)->get(),
                'archiveItems' => ArchiveItem::latest()->limit(20)->get(),
                'announcements' => Announcement::latest()->limit(15)->get(),
                'threads' => CommunicationThread::with('messages.sender')->latest()->limit(15)->get(),
            ],
            'camp_leader' => [
                'camps' => Camp::with('registrations.person')->latest()->get(),
                'seasons' => Season::orderByDesc('starts_at')->get(),
            ],
            'attendance' => [
                'sessions' => AttendanceSession::with(['meeting.unit', 'records.person'])->latest()->limit(20)->get(),
                'devices' => AttendanceDevice::with('venue')->get(),
            ],
            'council' => [
                'councils' => Council::with(['meetings.decisions'])->get(),
                'competitions' => Competition::with('scores.team')->latest()->limit(10)->get(),
                'projects' => ServiceProject::latest()->limit(10)->get(),
                'seasons' => Season::orderByDesc('starts_at')->get(),
                'teams' => SmallTeam::orderBy('name_ar')->get(),
            ],
        };

        return view('workspaces.show', [
            'workspace' => $workspace,
            'data' => $data,
            'people' => Person::orderBy('full_name_ar')->limit(80)->get(),
            'features' => $this->features,
        ]);
    }

    public function storeSafeguardingReport(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'summary' => ['required', 'string', 'max:250'],
            'confidential_details' => ['required', 'string', 'max:5000'],
            'subject_person_id' => ['nullable', 'exists:people,id'],
            'severity' => ['required', 'in:low,medium,high,critical'],
        ]);

        $subject = ! empty($validated['subject_person_id'])
            ? Person::find($validated['subject_person_id'])
            : null;

        $report = $this->safety->submitSafeguardingReport(
            $request->user(),
            $validated['summary'],
            $validated['confidential_details'],
            $subject,
            $validated['severity']
        );

        return back()->with('status', "تم إيداع بلاغ الحماية بسرية تامة برقم مرجعي (#{$report->id}).");
    }
}
