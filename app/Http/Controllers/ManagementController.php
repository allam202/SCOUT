<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Models\ActivityTemplate;
use App\Models\AgeStage;
use App\Models\Announcement;
use App\Models\ArchiveItem;
use App\Models\Badge;
use App\Models\Budget;
use App\Models\Camp;
use App\Models\CampRegistration;
use App\Models\CashAdvance;
use App\Models\Ceremony;
use App\Models\CommunicationThread;
use App\Models\Competition;
use App\Models\Council;
use App\Models\Curriculum;
use App\Models\CustodyRecord;
use App\Models\Department;
use App\Models\Donation;
use App\Models\EducationalAspect;
use App\Models\EducationalPlan;
use App\Models\EquipmentMaintenance;
use App\Models\FeeDefinition;
use App\Models\FinancialTransaction;
use App\Models\GeneralCertificate;
use App\Models\ImportBatch;
use App\Models\IncidentReport;
use App\Models\InventoryItem;
use App\Models\JoinRequest;
use App\Models\LeaderQualification;
use App\Models\LibraryItem;
use App\Models\MemberDue;
use App\Models\OrganizationalAssignment;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\PromotionNomination;
use App\Models\PurchaseRequest;
use App\Models\RiskAssessment;
use App\Models\SafeguardingReport;
use App\Models\ScoutGroup;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\ServiceProject;
use App\Models\Skill;
use App\Models\SmallTeam;
use App\Models\TrainingCourse;
use App\Models\TransferProposal;
use App\Models\Treasury;
use App\Models\UniformRequest;
use App\Models\Unit;
use App\Models\UnitReorgDraft;
use App\Models\Venue;
use App\Models\VenueBooking;
use App\Models\Warehouse;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\OperationsFinanceInventoryService;
use App\Services\ReportEngineService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ManagementController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private MembershipAndTransferService $membership,
        private EducationAndPlanningService $education,
        private OperationsFinanceInventoryService $ops,
        private ReportEngineService $reports,
        private AuditService $audit,
    ) {}

    public function index(): View
    {
        $activeMembers = ScoutMembership::where('is_current', true)->where('status', 'active')->count();
        $unitsCount = Unit::where('status', 'active')->count();
        $pendingJoins = JoinRequest::whereIn('status', ['submitted', 'under_review'])->count();
        $pendingTransfers = TransferProposal::whereIn('status', ['nominated', 'proposed', 'pending_approval'])->count();
        $pendingNominations = PromotionNomination::whereIn('status', ['eligible', 'nominated', 'under_review'])->count();
        $pendingPlans = EducationalPlan::where('status', 'submitted')->count();
        $pendingPayments = PaymentSubmission::where('status', 'pending_verification')->count();
        $openCustodies = CustodyRecord::where('status', 'issued')->count();

        return view('management.index', [
            'group' => ScoutGroup::first(),
            'activeSeason' => Season::where('status', 'active')->first(),
            'activeMembers' => $activeMembers,
            'unitsCount' => $unitsCount,
            'openApprovals' => $pendingJoins + $pendingTransfers + $pendingNominations + $pendingPlans + $pendingPayments,
            'pendingJoins' => $pendingJoins,
            'pendingTransfers' => $pendingTransfers,
            'pendingPayments' => $pendingPayments,
            'openCustodies' => $openCustodies,
            'treasuriesBalance' => Treasury::sum('current_balance'),
            'features' => $this->features,
            'pendingPlansList' => EducationalPlan::with('unit')->where('status', 'submitted')->latest()->limit(6)->get(),
        ]);
    }

    public function approvals(): View
    {
        return view('management.approvals', [
            'joinRequests' => $this->features->isEnabled('M01')
                ? JoinRequest::with('assignedStage')->latest()->limit(25)->get()
                : collect(),
            'transfers' => $this->features->isEnabled('M21')
                ? TransferProposal::with(['person', 'fromUnit', 'toUnit'])->latest()->limit(25)->get()
                : collect(),
            'nominations' => $this->features->isEnabled('M19')
                ? PromotionNomination::with('person')->latest()->limit(25)->get()
                : collect(),
            'plans' => $this->features->isEnabled('M14')
                ? EducationalPlan::with(['unit', 'season'])->where('status', 'submitted')->latest()->get()
                : collect(),
            'paymentSubmissions' => $this->features->isEnabled('M28')
                ? PaymentSubmission::with('guardian')->latest()->limit(25)->get()
                : collect(),
            'units' => Unit::where('status', 'active')->orderBy('name_ar')->get(),
            'treasuries' => Treasury::where('is_active', true)->get(),
            'features' => $this->features,
        ]);
    }

    public function approveNomination(Request $request, PromotionNomination $nomination): RedirectResponse
    {
        if (! $this->authz->canApproveOwnRequest($request->user(), $nomination->nominated_by)) {
            return back()->withErrors(['nomination' => 'لا يسمح باعتماد ترشيح الترقية من نفس مقدمه.']);
        }

        $this->education->approveNomination($nomination, $request->user());

        return back()->with('status', 'تم اعتماد الترقية/الشارة بنجاح.');
    }

    public function organization(): View
    {
        return view('management.organization', [
            'stages' => AgeStage::orderBy('sort_order')->get(),
            'units' => Unit::with(['stage', 'venue'])->orderBy('name_ar')->get(),
            'teams' => SmallTeam::with('unit')->orderBy('name_ar')->get(),
            'venues' => Venue::orderBy('name_ar')->get(),
            'bookings' => VenueBooking::with('venue')->latest()->limit(20)->get(),
            'departments' => Department::with('head')->orderBy('name_ar')->get(),
            'assignments' => OrganizationalAssignment::with(['person', 'deputy'])->latest()->limit(30)->get(),
            'reorgDrafts' => UnitReorgDraft::latest()->limit(10)->get(),
            'seasons' => Season::orderByDesc('starts_at')->get(),
            'people' => Person::orderBy('full_name_ar')->limit(120)->get(),
            'roles' => RoleKey::cases(),
            'features' => $this->features,
        ]);
    }

    public function storeStage(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:120'],
            'min_age' => ['required', 'numeric', 'min:3', 'max:99'],
            'max_age' => ['required', 'numeric', 'gte:min_age', 'max:99'],
            'color' => ['nullable', 'string', 'max:32'],
        ]);

        $stage = AgeStage::create([
            'scout_group_id' => $group->id,
            'name_ar' => $validated['name_ar'],
            'sort_order' => (int) AgeStage::max('sort_order') + 1,
            'min_age' => $validated['min_age'],
            'max_age' => $validated['max_age'],
            'color' => $validated['color'] ?? '#9b2343',
            'status' => 'active',
        ]);

        $this->audit->log('org.stage_created', $request->user(), $stage, "إنشاء مرحلة سنية: {$stage->name_ar}");

        return back()->with('status', "تمت إضافة المرحلة ({$stage->name_ar}).");
    }

    public function storeUnit(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'age_stage_id' => ['required', 'exists:age_stages,id'],
            'venue_id' => ['nullable', 'exists:venues,id'],
            'capacity' => ['nullable', 'integer', 'min:1'],
        ]);

        $unit = Unit::create([
            'scout_group_id' => $group->id,
            'age_stage_id' => $validated['age_stage_id'],
            'venue_id' => $validated['venue_id'] ?? null,
            'name_ar' => $validated['name_ar'],
            'code' => 'UNT-'.strtoupper(Str::random(5)),
            'capacity' => $validated['capacity'] ?? 36,
            'status' => 'active',
        ]);

        $this->audit->log('org.unit_created', $request->user(), $unit, "إنشاء وحدة: {$unit->name_ar}");

        return back()->with('status', "تم إنشاء الوحدة ({$unit->name_ar}).");
    }

    public function storeTeam(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'unit_id' => ['required', 'exists:units,id'],
            'name_ar' => ['required', 'string', 'max:120'],
            'team_type' => ['required', 'in:patrol,sixer,team'],
        ]);

        $team = SmallTeam::create([
            ...$validated,
            'status' => 'active',
            'founded_at' => today(),
        ]);

        $this->audit->log('org.team_created', $request->user(), $team, "إنشاء طليعة/سداسية: {$team->name_ar}");

        return back()->with('status', "تمت إضافة ({$team->name_ar}).");
    }

    public function closeSeason(Request $request, Season $season): RedirectResponse
    {
        $validated = $request->validate([
            'next_name_ar' => ['required', 'string', 'max:150'],
            'next_starts_at' => ['required', 'date'],
            'next_ends_at' => ['required', 'date', 'after:next_starts_at'],
        ]);

        $next = $this->ops->closeSeasonAndOpenNext(
            $season,
            $validated['next_name_ar'],
            Carbon::parse($validated['next_starts_at']),
            Carbon::parse($validated['next_ends_at']),
            $request->user()
        );

        return back()->with('status', "تم إغلاق الموسم وأرشفة بياناته وافتتاح موسم ({$next->name_ar}).");
    }

    public function approveJoinRequest(Request $request, JoinRequest $joinRequest): RedirectResponse
    {
        $validated = $request->validate([
            'unit_id' => ['required', 'exists:units,id'],
        ]);

        $unit = Unit::findOrFail($validated['unit_id']);
        $person = $this->membership->approveJoinRequest($joinRequest, $request->user(), $unit);

        return back()->with('status', "تم اعتماد طلب الانضمام وإصدار العضوية ({$person->membership_number}).");
    }

    public function scanTransfers(): RedirectResponse
    {
        $proposals = $this->membership->scanAgeTransitions();

        return back()->with('status', 'تم فحص الأعمار؛ عدد ترشيحات النقل الجديدة المولّدة: '.$proposals->count());
    }

    public function approveTransfer(Request $request, TransferProposal $proposal): RedirectResponse
    {
        $validated = $request->validate([
            'to_unit_id' => ['required', 'exists:units,id'],
            'effective_at' => ['required', 'date'],
        ]);

        $toUnit = Unit::findOrFail($validated['to_unit_id']);
        $this->membership->approveTransfer(
            $proposal,
            $request->user(),
            $toUnit,
            Carbon::parse($validated['effective_at'])
        );

        return back()->with('status', 'تم اعتماد النقل العمري وتفعيله/جدولته حسب التاريخ المحدد.');
    }

    public function education(): View
    {
        return view('management.education', [
            'aspects' => EducationalAspect::orderBy('sort_order')->get(),
            'curricula' => Curriculum::with(['stage', 'levels', 'skills'])->latest()->get(),
            'skills' => Skill::with(['aspect', 'curriculum'])->latest()->limit(60)->get(),
            'badges' => Badge::with('stage')->latest()->get(),
            'ceremonies' => Ceremony::with(['season', 'unit'])->latest()->get(),
            'inventoryItems' => InventoryItem::where('item_type', 'badge')->orderBy('name_ar')->get(),
            'plans' => EducationalPlan::with(['season', 'unit', 'objectives', 'items'])->latest()->get(),
            'templates' => ActivityTemplate::with('primaryAspect')->latest()->limit(30)->get(),
            'nominations' => PromotionNomination::with('person')->latest()->get(),
            'certificates' => GeneralCertificate::with('person')->latest()->limit(30)->get(),
            'stages' => AgeStage::where('status', 'active')->orderBy('sort_order')->get(),
            'units' => Unit::where('status', 'active')->orderBy('name_ar')->get(),
            'seasons' => Season::orderByDesc('starts_at')->get(),
            'people' => Person::orderBy('full_name_ar')->limit(100)->get(),
            'features' => $this->features,
        ]);
    }

    public function storePlan(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'level' => ['required', 'in:group,stage,unit'],
            'unit_id' => ['nullable', 'exists:units,id'],
            'age_stage_id' => ['nullable', 'exists:age_stages,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'available_hours' => ['required', 'numeric', 'min:1'],
            'meeting_count' => ['required', 'integer', 'min:1'],
        ]);

        $plan = EducationalPlan::create([
            ...$validated,
            'status' => 'submitted',
            'owner_person_id' => $request->user()->person?->id,
        ]);

        $this->audit->log('plan.created', $request->user(), $plan, "إعداد خطة تربوية: {$plan->title_ar}");

        return back()->with('status', 'تم إنشاء الخطة وإرسالها للاعتماد التربوي.');
    }

    public function approvePlan(Request $request, EducationalPlan $plan): RedirectResponse
    {
        try {
            $this->education->approveAnnualPlan($plan, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم اعتماد الخطة ({$plan->title_ar}) وتجهيزها للإسقاط على التقويم.");
    }

    public function issueCertificate(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'person_id' => ['required', 'exists:people,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'certificate_type' => ['required', 'string', 'max:40'],
            'event_name' => ['nullable', 'string', 'max:180'],
        ]);

        $person = Person::findOrFail($validated['person_id']);
        $cert = $this->education->issueCertificate(
            $person,
            $validated['title_ar'],
            $validated['certificate_type'],
            $request->user(),
            $validated['event_name'] ?? null
        );

        return back()->with('status', "تم إصدار الشهادة بالرمز المرجعي: {$cert->reference_code}");
    }

    public function operations(): View
    {
        return view('management.operations', [
            'treasuries' => Treasury::where('is_active', true)->get(),
            'fees' => FeeDefinition::with(['season', 'stage'])->where('is_active', true)->get(),
            'openDues' => MemberDue::with(['person', 'feeDefinition'])->whereIn('status', ['unpaid', 'partial', 'overdue'])->limit(30)->get(),
            'transactions' => FinancialTransaction::with('treasury')->latest()->limit(30)->get(),
            'budgets' => Budget::with('lines')->latest()->get(),
            'donations' => Donation::latest()->limit(15)->get(),
            'purchases' => PurchaseRequest::latest()->limit(15)->get(),
            'advances' => CashAdvance::with('custodian')->latest()->limit(15)->get(),
            'paymentSubmissions' => PaymentSubmission::with('guardian')->latest()->limit(20)->get(),
            'inventoryItems' => InventoryItem::with('warehouse')->orderBy('name_ar')->get(),
            'warehouses' => Warehouse::orderBy('name_ar')->get(),
            'custodies' => CustodyRecord::with('item')->latest()->limit(20)->get(),
            'maintenances' => EquipmentMaintenance::with('item')->latest()->limit(15)->get(),
            'uniforms' => UniformRequest::with(['person', 'item'])->latest()->limit(20)->get(),
            'camps' => Camp::with('season')->latest()->get(),
            'competitions' => Competition::with(['scores.team', 'objections.team'])->latest()->get(),
            'projects' => ServiceProject::with('participations.person')->latest()->get(),
            'councils' => Council::with('meetings.decisions')->get(),
            'qualifications' => LeaderQualification::with('person')->latest()->limit(20)->get(),
            'courses' => TrainingCourse::with('enrollments.person')->latest()->get(),
            'risks' => RiskAssessment::latest()->limit(15)->get(),
            'incidents' => IncidentReport::latest()->limit(15)->get(),
            'libraryItems' => LibraryItem::latest()->limit(15)->get(),
            'archiveItems' => ArchiveItem::latest()->limit(15)->get(),
            'announcements' => Announcement::latest()->limit(15)->get(),
            'threads' => CommunicationThread::with('messages.sender')->latest()->limit(15)->get(),
            'importBatches' => ImportBatch::latest()->limit(10)->get(),
            'seasons' => Season::orderByDesc('starts_at')->get(),
            'units' => Unit::where('status', 'active')->orderBy('name_ar')->get(),
            'teams' => SmallTeam::orderBy('name_ar')->get(),
            'people' => Person::orderBy('full_name_ar')->limit(120)->get(),
            'features' => $this->features,
        ]);
    }

    public function storeFeeDefinition(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'fee_type' => ['required', 'string', 'max:32'],
            'title_ar' => ['required', 'string', 'max:160'],
            'amount' => ['required', 'numeric', 'min:1'],
        ]);

        $fee = FeeDefinition::create([
            ...$validated,
            'currency' => 'EGP',
            'recurrence' => 'seasonal',
            'is_active' => true,
        ]);

        $count = $this->ops->generateDuesForActiveMembers($fee, now()->format('Y-m'), now()->addDays(15));

        return back()->with('status', "تم إنشاء بند الرسم ({$fee->title_ar}) وتوليد {$count} مطالبة للمستحقين.");
    }

    public function verifyPayment(Request $request, PaymentSubmission $submission): RedirectResponse
    {
        $validated = $request->validate([
            'treasury_id' => ['required', 'exists:treasuries,id'],
        ]);

        $treasury = Treasury::findOrFail($validated['treasury_id']);
        $this->ops->verifyAndSettlePaymentSubmission($submission, $treasury, $request->user());

        return back()->with('status', 'تم التحقق من الدفعة وتوزيع التسوية على اشتراكات الأبناء.');
    }

    public function storeInventoryItem(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'warehouse_id' => ['nullable', 'exists:warehouses,id'],
            'name_ar' => ['required', 'string', 'max:160'],
            'item_type' => ['required', 'string', 'max:32'],
            'qty_available' => ['required', 'integer', 'min:1'],
        ]);

        $warehouseId = $validated['warehouse_id']
            ?? Warehouse::firstOrCreate(['name_ar' => 'المخزن الرئيسي'])->id;

        $item = InventoryItem::create([
            'warehouse_id' => $warehouseId,
            'code' => 'INV-'.strtoupper(Str::random(5)),
            'name_ar' => $validated['name_ar'],
            'item_type' => $validated['item_type'],
            'qty_available' => $validated['qty_available'],
        ]);

        $this->audit->log('inventory.item_created', $request->user(), $item, "إضافة صنف للمخزن: {$item->name_ar}");

        return back()->with('status', "تمت إضافة الصنف ({$item->name_ar}) للمخزن.");
    }

    public function storeCamp(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'camp_type' => ['nullable', 'string', 'max:32'],
            'location' => ['nullable', 'string', 'max:180'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['required', 'date', 'after_or_equal:starts_at'],
            'fee_amount' => ['nullable', 'numeric', 'min:0'],
        ]);

        $camp = Camp::create([
            ...$validated,
            'camp_type' => $validated['camp_type'] ?? 'multi_day_camp',
            'status' => 'open_registration',
            'fee_amount' => $validated['fee_amount'] ?? 0,
        ]);

        $this->audit->log('camp.created', $request->user(), $camp, "إنشاء معسكر: {$camp->title_ar}");

        return back()->with('status', "تم فتح المعسكر ({$camp->title_ar}) للتسجيل.");
    }

    public function processImport(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'import_type' => ['required', 'in:people,fees,inventory'],
            'csv_rows' => ['required', 'string'],
            'commit' => ['nullable', 'boolean'],
        ]);

        $lines = preg_split('/\r\n|\r|\n/', trim($validated['csv_rows'])) ?: [];
        $rows = [];
        foreach ($lines as $line) {
            if (trim($line) === '') {
                continue;
            }
            $cols = array_map('trim', explode(',', $line));
            $rows[] = [
                'full_name_ar' => $cols[0] ?? '',
                'phone' => $cols[1] ?? '',
                'email' => $cols[2] ?? '',
            ];
        }

        $batch = $this->ops->previewAndProcessImport(
            $validated['import_type'],
            'manual-batch-'.now()->format('Ymd-His').'.csv',
            $rows,
            'create_only',
            $request->user(),
            $request->boolean('commit')
        );

        return back()->with('status', "دفعة الاستيراد ({$batch->status}): إجمالي {$batch->total_rows} — صالح {$batch->valid_rows} — أخطاء {$batch->error_rows}.");
    }

    public function reports(Request $request): View
    {
        $catalog = $this->reports->availableReports($request->user());

        return view('management.reports', [
            'catalog' => $catalog,
            'stats' => [
                'active_members' => ScoutMembership::where('is_current', true)->where('status', 'active')->count(),
                'units' => Unit::where('status', 'active')->count(),
                'treasury_balance' => Treasury::sum('current_balance'),
                'open_dues' => MemberDue::whereIn('status', ['unpaid', 'partial'])->get()->sum(fn (MemberDue $d): float => $d->remainingAmount()),
                'camps_registrations' => CampRegistration::count(),
                'inventory_total' => InventoryItem::sum('qty_available') + InventoryItem::sum('qty_issued'),
                'open_safeguarding' => $request->user()->hasAnyRole([RoleKey::SafeguardingOfficer])
                    ? SafeguardingReport::where('status', 'open')->count()
                    : null,
            ],
        ]);
    }

    public function exportReportCsv(Request $request, string $reportCode): StreamedResponse
    {
        $catalog = collect($this->reports->availableReports($request->user()))->keyBy('key');
        $report = $catalog->get($reportCode);

        if (! $report || empty($report['enabled'])) {
            abort(403, 'هذا التقرير غير متاح ضمن صلاحياتك أو الميزات المفعّلة.');
        }

        $filename = "ummah-report-{$reportCode}-".now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($report): void {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, ['تقرير أُمّة', $report['title_ar'], 'الميزة', $report['feature_code'], 'التوقيت', now()->toDateTimeString()]);
            fputcsv($out, ['المؤشر', 'القيمة']);
            foreach (($report['metrics'] ?? []) as $metricKey => $metricVal) {
                fputcsv($out, [(string) $metricKey, is_scalar($metricVal) ? (string) $metricVal : json_encode($metricVal, JSON_UNESCAPED_UNICODE)]);
            }
            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
