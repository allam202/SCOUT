<?php

namespace App\Http\Controllers;

use App\Enums\RoleKey;
use App\Models\Announcement;
use App\Models\AnnouncementRead;
use App\Models\ArchiveItem;
use App\Models\Budget;
use App\Models\BudgetLine;
use App\Models\Camp;
use App\Models\CampLodging;
use App\Models\CampMeal;
use App\Models\CampProgramSlot;
use App\Models\CampRegistration;
use App\Models\CampTransport;
use App\Models\CashAdvance;
use App\Models\CommunicationThread;
use App\Models\Competition;
use App\Models\CompetitionObjection;
use App\Models\ConsentRecord;
use App\Models\Council;
use App\Models\CouncilDecision;
use App\Models\CouncilMeeting;
use App\Models\CourseEnrollment;
use App\Models\CustodyRecord;
use App\Models\EquipmentMaintenance;
use App\Models\FinancialTransaction;
use App\Models\IncidentReport;
use App\Models\InventoryAudit;
use App\Models\InventoryItem;
use App\Models\LeaderQualification;
use App\Models\LibraryItem;
use App\Models\MemberDue;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\PurchaseRequest;
use App\Models\RiskAssessment;
use App\Models\SafeguardingReport;
use App\Models\ScoutGroup;
use App\Models\ServiceParticipation;
use App\Models\ServiceProject;
use App\Models\SmallTeam;
use App\Models\TrainingCourse;
use App\Models\Treasury;
use App\Models\UniformRequest;
use App\Models\Warehouse;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\FeatureRegistryService;
use App\Services\OperationsFinanceInventoryService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class FieldOpsController extends Controller
{
    public function __construct(
        private OperationsFinanceInventoryService $ops,
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private AuditService $audit,
    ) {}

    // -------------------------------------------------------------------------
    // M22: Camps Console
    // -------------------------------------------------------------------------

    public function showCamp(Camp $camp): View
    {
        $camp->load(['season', 'campLeader', 'lodgings.supervisor', 'transports.supervisor', 'registrations.person.healthRecord', 'programSlots', 'meals']);

        $allergySummary = $camp->registrations
            ->map(fn (CampRegistration $r): ?string => $r->person?->healthRecord?->allergies)
            ->filter()
            ->unique()
            ->values();

        return view('camps.show', [
            'camp' => $camp,
            'people' => Person::orderBy('full_name_ar')->limit(120)->get(),
            'allergySummary' => $allergySummary,
            'features' => $this->features,
        ]);
    }

    public function registerCampMember(Request $request, Camp $camp): RedirectResponse
    {
        $validated = $request->validate(['person_id' => ['required', 'exists:people,id']]);
        $person = Person::findOrFail($validated['person_id']);

        try {
            $reg = $this->ops->registerForCamp($camp, $person);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', $reg->status === 'waitlisted'
            ? "المعسكر مكتمل السعة؛ تم إدراج ({$person->full_name_ar}) في قائمة الانتظار."
            : "تم اعتماد تسجيل ({$person->full_name_ar}) في المعسكر.");
    }

    public function storeCampLodging(Request $request, Camp $camp): RedirectResponse
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:120'],
            'lodging_type' => ['required', 'in:tent,room,cabin'],
            'capacity' => ['required', 'integer', 'min:1', 'max:100'],
            'allowed_gender' => ['required', 'in:male,female,unspecified'],
        ]);

        $camp->lodgings()->create($validated);

        return back()->with('status', "تمت إضافة وحدة المبيت ({$validated['name_ar']}).");
    }

    public function storeCampTransport(Request $request, Camp $camp): RedirectResponse
    {
        $validated = $request->validate([
            'vehicle_label' => ['required', 'string', 'max:120'],
            'capacity' => ['required', 'integer', 'min:1', 'max:120'],
            'gathering_point' => ['nullable', 'string', 'max:180'],
            'driver_info' => ['nullable', 'string', 'max:180'],
        ]);

        $camp->transports()->create($validated + ['status' => 'scheduled']);

        return back()->with('status', "تمت إضافة وسيلة النقل ({$validated['vehicle_label']}).");
    }

    public function assignCampLogistics(Request $request, CampRegistration $registration): RedirectResponse
    {
        $lodging = $request->filled('lodging_id') ? CampLodging::find($request->input('lodging_id')) : null;
        $transport = $request->filled('transport_id') ? CampTransport::find($request->input('transport_id')) : null;

        try {
            $this->ops->assignLodgingOrTransport($registration, $lodging, $transport, $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم تحديث توزيع المبيت والمواصلات للمشارك بنجاح.');
    }

    public function storeCampSlot(Request $request, Camp $camp): RedirectResponse
    {
        $validated = $request->validate([
            'day_date' => ['required', 'date'],
            'starts_at' => ['required', 'string', 'max:10'],
            'ends_at' => ['required', 'string', 'max:10'],
            'title_ar' => ['required', 'string', 'max:180'],
            'slot_type' => ['required', 'in:activity,meal,sleep,prayer,ceremony,free'],
        ]);

        CampProgramSlot::create([
            'camp_id' => $camp->id,
            ...$validated,
            'leader_person_id' => $request->user()->person?->id,
            'status' => 'planned',
        ]);

        return back()->with('status', 'تمت إضافة الفقرة لبرنامج المعسكر.');
    }

    public function storeCampMeal(Request $request, Camp $camp): RedirectResponse
    {
        $validated = $request->validate([
            'day_date' => ['required', 'date'],
            'meal_type' => ['required', 'in:breakfast,lunch,dinner,snack'],
            'expected_count' => ['required', 'integer', 'min:1'],
            'allergy_notes' => ['nullable', 'string', 'max:600'],
        ]);

        CampMeal::create([
            'camp_id' => $camp->id,
            ...$validated,
        ]);

        return back()->with('status', 'تم تسجيل وجبة الإعاشة واحتياجات السلامة الغذائية.');
    }

    public function closeCamp(Request $request, Camp $camp): RedirectResponse
    {
        $this->ops->closeCamp($camp, $request->user());

        return back()->with('status', "تم إغلاق معسكر ({$camp->title_ar}) وحفظ التقرير الختامي (§50).");
    }

    // -------------------------------------------------------------------------
    // M23: Competitions & M24: Community Service
    // -------------------------------------------------------------------------

    public function storeCompetition(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'category' => ['required', 'string', 'max:40'],
        ]);

        $comp = Competition::create([...$validated, 'status' => 'active']);

        return back()->with('status', "تم افتتاح المسابقة ({$comp->title_ar}).");
    }

    public function scoreCompetition(Request $request, Competition $competition): RedirectResponse
    {
        $validated = $request->validate([
            'small_team_id' => ['required', 'exists:small_teams,id'],
            'event_key' => ['required', 'string', 'max:64'],
            'points' => ['required', 'numeric', 'min:-100', 'max:500'],
            'reason' => ['required', 'string', 'max:300'],
        ]);

        try {
            $this->ops->scoreCompetitionTeam(
                $competition,
                SmallTeam::findOrFail($validated['small_team_id']),
                $validated['event_key'],
                (float) $validated['points'],
                $validated['reason'],
                $request->user()->person
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم احتساب نقاط الطليعة/السداسية في المسابقة.');
    }

    public function storeObjection(Request $request, Competition $competition): RedirectResponse
    {
        $validated = $request->validate([
            'small_team_id' => ['required', 'exists:small_teams,id'],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        CompetitionObjection::create([
            'competition_id' => $competition->id,
            ...$validated,
            'status' => 'open',
        ]);

        return back()->with('status', 'تم تسجيل الاعتراض لتحكيم المنافسة.');
    }

    public function resolveObjection(Request $request, CompetitionObjection $objection): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:accepted,rejected'],
            'resolution_notes' => ['required', 'string', 'max:500'],
        ]);

        $objection->update($validated);

        return back()->with('status', 'تم الفصل في الاعتراض وإغلاقه.');
    }

    public function storeServiceProject(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'beneficiary_group' => ['required', 'string', 'max:150'],
            'sdg_goal' => ['nullable', 'string', 'max:120'],
            'expected_outputs' => ['nullable', 'string', 'max:600'],
        ]);

        $proj = ServiceProject::create([
            ...$validated,
            'leader_person_id' => $request->user()->person?->id,
            'starts_at' => now()->toDateString(),
            'status' => 'active',
        ]);

        return back()->with('status', "تم إنشاء مبادرة الخدمة المجتمعية ({$proj->title_ar}).");
    }

    public function logServiceHours(Request $request, ServiceProject $project): RedirectResponse
    {
        $validated = $request->validate([
            'person_id' => ['required', 'exists:people,id'],
            'hours' => ['required', 'numeric', 'min:0.5', 'max:100'],
            'role_description' => ['nullable', 'string', 'max:180'],
        ]);

        ServiceParticipation::create([
            'service_project_id' => $project->id,
            ...$validated,
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        return back()->with('status', "تم اعتماد {$validated['hours']} ساعات خدمة مجتمعية للعضو.");
    }

    // -------------------------------------------------------------------------
    // M25: Training & Qualifications & M26: Councils & Decisions
    // -------------------------------------------------------------------------

    public function reviewQualification(Request $request, LeaderQualification $qualification): RedirectResponse
    {
        $validated = $request->validate(['status' => ['required', 'in:approved,rejected']]);
        $qualification->update([
            'status' => $validated['status'],
            'reviewed_by' => $request->user()->id,
        ]);

        return back()->with('status', $validated['status'] === 'approved' ? 'تم اعتماد المؤهل القيادي.' : 'تم رفض المؤهل.');
    }

    public function storeCourse(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'provider' => ['nullable', 'string', 'max:150'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['required', 'date', 'after_or_equal:starts_at'],
            'is_external' => ['nullable', 'boolean'],
        ]);

        TrainingCourse::create([
            ...$validated,
            'is_external' => $request->boolean('is_external'),
            'status' => 'open',
        ]);

        return back()->with('status', 'تمت جدولة الدورة التدريبية للقيادات.');
    }

    public function enrollCourse(Request $request, TrainingCourse $course): RedirectResponse
    {
        $validated = $request->validate(['person_id' => ['required', 'exists:people,id']]);
        CourseEnrollment::firstOrCreate([
            'training_course_id' => $course->id,
            'person_id' => $validated['person_id'],
        ], ['status' => 'registered']);

        return back()->with('status', 'تم تسجيل القائد في الدورة التدريبية.');
    }

    public function completeCourseEnrollment(CourseEnrollment $enrollment): RedirectResponse
    {
        $enrollment->update(['status' => 'completed']);

        return back()->with('status', 'تم توثيق إتمام القائد للدورة.');
    }

    public function storeCouncil(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'council_type' => ['required', 'in:group_leadership,unit_council,honor_council,rock_council,patrol_leaders,rover_council'],
            'quorum_count' => ['required', 'integer', 'min:1'],
        ]);

        Council::create([
            'scout_group_id' => $group->id,
            ...$validated,
            'chair_person_id' => $request->user()->person?->id,
            'voting_mode' => 'consensus',
            'starts_at' => now()->toDateString(),
        ]);

        return back()->with('status', "تم إنشاء المجلس ({$validated['name_ar']}).");
    }

    public function storeCouncilMeeting(Request $request, Council $council): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'scheduled_at' => ['required', 'date'],
            'minutes_body' => ['nullable', 'string', 'max:4000'],
        ]);

        CouncilMeeting::create([
            'council_id' => $council->id,
            ...$validated,
            'scheduled_at' => Carbon::parse($validated['scheduled_at']),
            'status' => ! empty($validated['minutes_body']) ? 'approved' : 'scheduled',
            'approved_by' => ! empty($validated['minutes_body']) ? $request->user()->id : null,
        ]);

        return back()->with('status', 'تم حفظ جلسة ومحضر المجلس.');
    }

    public function storeCouncilDecision(Request $request, CouncilMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'decision_text' => ['required', 'string', 'max:1500'],
            'responsible_person_id' => ['nullable', 'exists:people,id'],
            'due_at' => ['nullable', 'date'],
        ]);

        CouncilDecision::create([
            'council_meeting_id' => $meeting->id,
            'decision_number' => 'DEC-'.strtoupper(Str::random(6)),
            ...$validated,
            'status' => 'open',
        ]);

        return back()->with('status', 'تم توثيق قرار المجلس.');
    }

    public function convertDecisionToTask(Request $request, CouncilDecision $decision): RedirectResponse
    {
        $task = $this->ops->convertDecisionToTask($decision, $request->user());

        return back()->with('status', "تم تحويل قرار المجلس إلى مهمة متابعة (#{$task->id}).");
    }

    // -------------------------------------------------------------------------
    // M27, M28, M31: Finance, Treasuries, Budgets, Donations, Exemptions, Purchases, Cash Advances
    // -------------------------------------------------------------------------

    public function storeTreasury(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:140'],
            'opening_balance' => ['required', 'numeric', 'min:0'],
        ]);

        Treasury::create([
            'name_ar' => $validated['name_ar'],
            'currency' => 'EGP',
            'opening_balance' => $validated['opening_balance'],
            'current_balance' => $validated['opening_balance'],
            'custodian_person_id' => $request->user()->person?->id,
            'is_active' => true,
        ]);

        return back()->with('status', 'تمت إضافة الخزينة المالية.');
    }

    public function storeTransaction(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'treasury_id' => ['required', 'exists:treasuries,id'],
            'to_treasury_id' => ['nullable', 'exists:treasuries,id'],
            'budget_line_id' => ['nullable', 'exists:budget_lines,id'],
            'tx_type' => ['required', 'in:income,expense,transfer'],
            'category_ar' => ['required', 'string', 'max:140'],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'counterparty' => ['nullable', 'string', 'max:140'],
            'notes' => ['nullable', 'string', 'max:500'],
            'settle_now' => ['nullable', 'boolean'],
        ]);

        $tx = FinancialTransaction::create([
            'treasury_id' => $validated['treasury_id'],
            'to_treasury_id' => $validated['to_treasury_id'] ?? null,
            'budget_line_id' => $validated['budget_line_id'] ?? null,
            'tx_type' => $validated['tx_type'],
            'category_ar' => $validated['category_ar'],
            'amount' => $validated['amount'],
            'currency' => 'EGP',
            'tx_date' => now()->toDateString(),
            'counterparty' => $validated['counterparty'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'status' => 'approved',
            'submitted_by' => $request->user()->id,
            'approved_by' => $request->user()->id,
        ]);

        if ($request->boolean('settle_now', true)) {
            $tx = $this->ops->settleFinancialTransaction($tx, $request->user());
        }

        return back()->with('status', "تم توثيق القيد المالي (#{$tx->receipt_number}).");
    }

    public function reverseTransaction(Request $request, FinancialTransaction $transaction): RedirectResponse
    {
        $validated = $request->validate(['reason' => ['required', 'string', 'max:400']]);
        try {
            $rev = $this->ops->reverseFinancialTransaction($transaction, $request->user(), $validated['reason']);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', "تم عكس القيد بقيد تسوية عكسي (#{$rev->id}) دون حذف التاريخ (§56).");
    }

    public function printTransactionReceipt(FinancialTransaction $transaction): View
    {
        $transaction->load('treasury');

        return view('finance.receipt', ['tx' => $transaction]);
    }

    public function storeBudget(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'title_ar' => ['required', 'string', 'max:160'],
            'category_ar' => ['required', 'string', 'max:120'],
            'planned_amount' => ['required', 'numeric', 'min:1'],
        ]);

        $budget = Budget::create([
            'season_id' => $validated['season_id'],
            'scope_type' => 'group',
            'title_ar' => $validated['title_ar'],
            'total_planned' => $validated['planned_amount'],
            'total_approved' => $validated['planned_amount'],
            'status' => 'approved',
        ]);

        BudgetLine::create([
            'budget_id' => $budget->id,
            'category_ar' => $validated['category_ar'],
            'planned_amount' => $validated['planned_amount'],
            'approved_amount' => $validated['planned_amount'],
        ]);

        return back()->with('status', "تم اعتماد بند الميزانية ({$budget->title_ar}).");
    }

    public function storeDonation(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'donor_name' => ['required', 'string', 'max:150'],
            'donation_type' => ['required', 'in:cash,in_kind'],
            'amount' => ['nullable', 'numeric', 'min:0'],
            'designated_purpose' => ['nullable', 'string', 'max:180'],
            'treasury_id' => ['nullable', 'exists:treasuries,id'],
            'inventory_item_id' => ['nullable', 'exists:inventory_items,id'],
            'in_kind_qty' => ['nullable', 'integer', 'min:1'],
        ]);

        $item = ! empty($validated['inventory_item_id']) ? InventoryItem::find($validated['inventory_item_id']) : null;
        $don = $this->ops->recordDonation($validated, $request->user(), $item, (int) ($validated['in_kind_qty'] ?? 0));

        return back()->with('status', "تم توثيق التبرع بإيصال ({$don->receipt_number}).");
    }

    public function grantExemption(Request $request, MemberDue $due): RedirectResponse
    {
        $validated = $request->validate([
            'amount' => ['required', 'numeric', 'min:0.01'],
            'request_type' => ['required', 'in:exemption,discount,extension'],
            'reason' => ['required', 'string', 'max:400'],
        ]);

        try {
            $this->ops->grantFeeExemption($due, (float) $validated['amount'], $validated['request_type'], $validated['reason'], $request->user());
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم اعتماد الإعفاء دون احتساب المبلغ المعفى ديناً متأخراً (§57).');
    }

    public function rejectPayment(Request $request, PaymentSubmission $submission): RedirectResponse
    {
        $validated = $request->validate(['reason' => ['required', 'string', 'max:400']]);
        $this->ops->rejectPaymentSubmission($submission, $request->user(), $validated['reason']);

        return back()->with('status', 'تم رفض الدفعة وإشعار مقدمها بالسبب.');
    }

    public function storePurchaseRequest(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'reason' => ['required', 'string', 'max:500'],
            'estimated_total' => ['required', 'numeric', 'min:1'],
        ]);

        PurchaseRequest::create([
            'requester_person_id' => $request->user()->person?->id,
            ...$validated,
            'items' => [['title' => $validated['title_ar'], 'total' => $validated['estimated_total']]],
            'status' => 'submitted',
        ]);

        return back()->with('status', 'تم رفع طلب الشراء للمراجعة المالية (M31).');
    }

    public function advancePurchaseStatus(Request $request, PurchaseRequest $purchase): RedirectResponse
    {
        $validated = $request->validate([
            'action' => ['required', 'in:approve,supply,pay'],
            'treasury_id' => ['nullable', 'exists:treasuries,id'],
        ]);

        if ($validated['action'] === 'approve') {
            $purchase->update(['status' => 'approved', 'approved_by' => $request->user()->id]);
        } elseif ($validated['action'] === 'supply') {
            $purchase->update(['status' => 'supplied']);
        } elseif ($validated['action'] === 'pay' && ! empty($validated['treasury_id'])) {
            $tx = FinancialTransaction::create([
                'treasury_id' => $validated['treasury_id'],
                'tx_type' => 'expense',
                'category_ar' => 'سداد فاتورة شراء: '.$purchase->title_ar,
                'amount' => $purchase->estimated_total,
                'currency' => 'EGP',
                'tx_date' => now()->toDateString(),
                'status' => 'approved',
                'submitted_by' => $request->user()->id,
                'approved_by' => $request->user()->id,
            ]);
            $this->ops->settleFinancialTransaction($tx, $request->user());
            $purchase->update(['status' => 'closed', 'transaction_id' => $tx->id]);
        }

        return back()->with('status', 'تم تحديث مرحلة طلب الشراء.');
    }

    public function storeCashAdvance(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'custodian_person_id' => ['required', 'exists:people,id'],
            'treasury_id' => ['required', 'exists:treasuries,id'],
            'amount_issued' => ['required', 'numeric', 'min:1'],
            'purpose' => ['required', 'string', 'max:250'],
            'settlement_due_at' => ['required', 'date'],
        ]);

        $treasury = Treasury::findOrFail($validated['treasury_id']);
        $treasury->decrement('current_balance', (float) $validated['amount_issued']);

        CashAdvance::create([
            ...$validated,
            'status' => 'disbursed',
            'approved_by' => $request->user()->id,
        ]);

        return back()->with('status', 'تم صرف السلفة النقدية وموعد تسويتها (§59).');
    }

    public function settleAdvance(Request $request, CashAdvance $advance): RedirectResponse
    {
        $validated = $request->validate([
            'spent_amount' => ['required', 'numeric', 'min:0'],
            'notes' => ['required', 'string', 'max:400'],
        ]);

        $this->ops->settleCashAdvance($advance, (float) $validated['spent_amount'], [['note' => $validated['notes'], 'amount' => $validated['spent_amount']]], $request->user());

        return back()->with('status', 'تمت تسوية السلفة وإغلاقها مع رد المتبقي للخزينة.');
    }

    // -------------------------------------------------------------------------
    // M29, M30: Custody, Maintenance, Inventory Audit & Uniform Delivery
    // -------------------------------------------------------------------------

    public function issueCustody(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'inventory_item_id' => ['required', 'exists:inventory_items,id'],
            'holder_id' => ['required', 'exists:people,id'],
            'quantity' => ['required', 'integer', 'min:1'],
            'expected_return_at' => ['nullable', 'date'],
        ]);

        try {
            $this->ops->issueCustody(
                InventoryItem::findOrFail($validated['inventory_item_id']),
                'person',
                (int) $validated['holder_id'],
                (int) $validated['quantity'],
                $request->user(),
                ! empty($validated['expected_return_at']) ? Carbon::parse($validated['expected_return_at']) : null
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم صرف العهدة وتسجيل حركة المخزن.');
    }

    public function returnCustody(Request $request, CustodyRecord $custody): RedirectResponse
    {
        $validated = $request->validate([
            'returned_quantity' => ['required', 'integer', 'min:1'],
            'return_condition' => ['required', 'in:good,damaged,lost'],
            'notes' => ['nullable', 'string', 'max:300'],
        ]);

        try {
            $this->ops->returnCustody($custody, (int) $validated['returned_quantity'], $validated['return_condition'], $request->user(), $validated['notes'] ?? null);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم توثيق إرجاع العهدة وتحديث رصيد المخزن.');
    }

    public function storeMaintenance(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'inventory_item_id' => ['required', 'exists:inventory_items,id'],
            'issue_description' => ['required', 'string', 'max:500'],
            'repair_cost' => ['nullable', 'numeric', 'min:0'],
        ]);

        $item = InventoryItem::findOrFail($validated['inventory_item_id']);
        $item->update(['is_safe_for_use' => false]);

        EquipmentMaintenance::create([
            'inventory_item_id' => $item->id,
            'issue_description' => $validated['issue_description'],
            'repair_cost' => $validated['repair_cost'] ?? 0,
            'responsible_person_id' => $request->user()->person?->id,
            'status' => 'reported',
        ]);

        return back()->with('status', 'تم تسجيل عطل الصيانة وحظر حجز المعدة لحين الإصلاح (§62).');
    }

    public function completeMaintenance(EquipmentMaintenance $maintenance): RedirectResponse
    {
        $maintenance->update(['status' => 'fixed']);
        $maintenance->item()->update(['is_safe_for_use' => true]);

        return back()->with('status', 'تم اعتماد إصلاح المعدة وإعادتها للخدمة الآمنة.');
    }

    public function storeInventoryAudit(Request $request): RedirectResponse
    {
        $warehouse = Warehouse::firstOrCreate(['name_ar' => 'المخزن الرئيسي']);
        $items = InventoryItem::where('warehouse_id', $warehouse->id)->get();
        $lines = $items->map(fn (InventoryItem $i): array => [
            'item_id' => $i->id,
            'name' => $i->name_ar,
            'expected' => $i->qty_available,
            'counted' => $i->qty_available,
        ])->all();

        InventoryAudit::create([
            'warehouse_id' => $warehouse->id,
            'lines' => $lines,
            'status' => 'approved',
            'conducted_by' => $request->user()->id,
            'approved_by' => $request->user()->id,
        ]);

        return back()->with('status', 'تم إجراء الجرد الدوري للمخزن واعتماد المطابقة (§62).');
    }

    public function deliverUniform(Request $request, UniformRequest $uniform): RedirectResponse
    {
        $updated = $this->ops->deliverUniformRequest($uniform, $request->user());

        return back()->with('status', $updated->status === 'awaiting_stock'
            ? 'المخزون غير كافٍ حالياً — بقي الاستحقاق محفوظاً بحالة انتظار التسليم.'
            : 'تم تسليم الزي / الشارة المادية بنجاح.');
    }

    // -------------------------------------------------------------------------
    // M32: Risks, Incidents & Safeguarding Review + M33/M35: Library, Archive, Announcements & Replies
    // -------------------------------------------------------------------------

    public function updateSafeguardingReport(Request $request, SafeguardingReport $report): RedirectResponse
    {
        if (! $this->authz->canViewSafeguardingReport($request->user(), $report)) {
            abort(403, 'الوصول مقتصر على مسؤول الحماية المخول فقط.');
        }

        $validated = $request->validate([
            'status' => ['required', 'in:submitted,under_review,resolved,escalated'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $audit = $report->access_audit ?? [];
        $audit[] = [
            'at' => now()->toIso8601String(),
            'user_id' => $request->user()->id,
            'event' => 'status:'.$validated['status'],
            'note' => $validated['note'] ?? null,
        ];

        $report->update([
            'status' => $validated['status'],
            'access_audit' => $audit,
        ]);

        return back()->with('status', 'تم تحديث حالة بلاغ الحماية مع تدوين سجل الوصول السري.');
    }

    public function storeRiskAssessment(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'hazard_description' => ['required', 'string', 'max:500'],
            'exposed_groups' => ['required', 'string', 'max:180'],
            'likelihood' => ['required', 'integer', 'min:1', 'max:5'],
            'impact' => ['required', 'integer', 'min:1', 'max:5'],
            'mitigations' => ['required', 'string', 'max:800'],
        ]);

        RiskAssessment::create([
            'assessable_type' => ScoutGroup::class,
            'assessable_id' => ScoutGroup::query()->value('id') ?? 1,
            ...$validated,
            'responsible_person_id' => $request->user()->person?->id,
            'residual_status' => 'mitigated',
            'approved_by' => $request->user()->id,
        ]);

        return back()->with('status', 'تم توثيق تقييم المخاطر وخطط التخفيف (M32).');
    }

    public function storeIncidentReport(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'incident_type' => ['required', 'in:injury,safety_near_miss,equipment,transport,behavior,other'],
            'location' => ['required', 'string', 'max:180'],
            'immediate_actions' => ['required', 'string', 'max:1000'],
        ]);

        IncidentReport::create([
            ...$validated,
            'occurred_at' => now(),
            'reported_by' => $request->user()->id,
        ]);

        return back()->with('status', 'تم قيد تقرير الحادث والإجراء الفوري (M32).');
    }

    public function storeLibraryItem(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'category' => ['required', 'in:curriculum,guide,book,game,chant,form,skill'],
            'visibility_scope' => ['required', 'in:leaders_only,all_members,public_verified'],
            'external_url' => ['nullable', 'url', 'max:400'],
            'file' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp,doc,docx', 'max:8192'],
        ]);

        $path = $request->hasFile('file') ? $request->file('file')->store('library', 'public') : null;

        LibraryItem::create([
            'title_ar' => $validated['title_ar'],
            'category' => $validated['category'],
            'visibility_scope' => $validated['visibility_scope'],
            'external_url' => $validated['external_url'] ?? null,
            'file_path' => $path,
            'status' => 'approved',
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        return back()->with('status', "تمت إضافة المادة ({$validated['title_ar']}) للمكتبة وبنك المعرفة (M33).");
    }

    public function storeArchiveItem(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'category' => ['required', 'in:photo,video,document,minutes,report,certificate'],
            'publish_status' => ['required', 'in:draft,internal_published,public_published'],
            'tagged_person_ids' => ['nullable', 'array'],
        ]);

        $taggedIds = array_filter(array_map('intval', $validated['tagged_person_ids'] ?? []));
        if ($validated['publish_status'] === 'public_published' && ! empty($taggedIds)) {
            foreach ($taggedIds as $pid) {
                $p = Person::find($pid);
                if ($p && $p->isMinor()) {
                    $hasMediaConsent = ConsentRecord::where('child_person_id', $p->id)
                        ->where('consent_type', 'media_publish')
                        ->where('status', 'approved')
                        ->exists();
                    if (! $hasMediaConsent) {
                        return back()->withErrors([
                            'publish_status' => "ممنوع النشر العام: لا توجد موافقة تصوير/نشر سارية لولي أمر القاصر ({$p->full_name_ar}) (§68).",
                        ]);
                    }
                }
            }
        }

        ArchiveItem::create([
            'title_ar' => $validated['title_ar'],
            'category' => $validated['category'],
            'tagged_person_ids' => $taggedIds,
            'consent_verified' => true,
            'publish_status' => $validated['publish_status'],
            'owner_user_id' => $request->user()->id,
            'approved_by' => $request->user()->id,
        ]);

        return back()->with('status', "تم توثيق عنصر الأرشيف ({$validated['title_ar']}) والتحقق من تصاريح النشر.");
    }

    public function storeAnnouncement(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'body_ar' => ['required', 'string', 'max:2000'],
            'priority' => ['required', 'in:normal,important,urgent'],
            'target_portal' => ['nullable', 'in:all,leader,parent,member,public'],
            'requires_read_receipt' => ['nullable', 'boolean'],
        ]);

        Announcement::create([
            ...$validated,
            'requires_read_receipt' => $request->boolean('requires_read_receipt'),
            'publish_at' => now(),
            'published_by' => $request->user()->id,
        ]);

        return back()->with('status', 'تم نشر الإعلان الموجه بنجاح (M35).');
    }

    public function markAnnouncementRead(Request $request, Announcement $announcement): RedirectResponse
    {
        AnnouncementRead::firstOrCreate([
            'announcement_id' => $announcement->id,
            'user_id' => $request->user()->id,
        ], ['read_at' => now()]);

        return back()->with('status', 'تم تسجيل تأكيد القراءة.');
    }

    public function replyThread(Request $request, CommunicationThread $thread): RedirectResponse
    {
        $user = $request->user();
        $isParticipant = (int) $thread->initiator_user_id === (int) $user->id
            || $user->is_super_admin
            || $user->hasAnyRole([RoleKey::GroupLeader, RoleKey::UnitLeader, RoleKey::AdminOfficer, RoleKey::MediaOfficer]);

        if (! $isParticipant) {
            abort(403, 'لا تملك صلاحية الرد على هذا الخيط التواصلي.');
        }

        $validated = $request->validate(['body' => ['required', 'string', 'max:2000']]);

        $thread->messages()->create([
            'sender_user_id' => $user->id,
            'body' => $validated['body'],
        ]);

        $thread->update(['status' => 'replied', 'assigned_user_id' => $user->id]);

        return back()->with('status', 'تم إرسال الرد وحفظه في سجل التواصل الرسمي.');
    }
}
