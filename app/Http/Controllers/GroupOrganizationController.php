<?php

namespace App\Http\Controllers;

use App\Enums\MembershipStatus;
use App\Enums\RoleKey;
use App\Models\AttendanceRecord;
use App\Models\CampRegistration;
use App\Models\ConsentRecord;
use App\Models\CustodyRecord;
use App\Models\Department;
use App\Models\Evaluation;
use App\Models\JoinRequest;
use App\Models\MemberDue;
use App\Models\OrganizationalAssignment;
use App\Models\Person;
use App\Models\ScoutGroup;
use App\Models\ScoutMembership;
use App\Models\SettingDraft;
use App\Models\SmallTeam;
use App\Models\SupportPlan;
use App\Models\TransferProposal;
use App\Models\Unit;
use App\Models\UnitReorgDraft;
use App\Models\Venue;
use App\Models\VenueBooking;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\FeatureRegistryService;
use App\Services\MembershipAndTransferService;
use App\Services\QrCodeService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class GroupOrganizationController extends Controller
{
    public function __construct(
        private MembershipAndTransferService $membership,
        private AuthorizationScopeService $authz,
        private FeatureRegistryService $features,
        private AuditService $audit,
    ) {}

    public function people(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $unitFilter = $request->query('unit_id');
        $statusFilter = $request->query('status');

        $query = Person::with(['currentMembership.unit.stage', 'currentMembership.smallTeam', 'activeCard'])
            ->when($search !== '', function ($q) use ($search): void {
                $q->where(function ($sub) use ($search): void {
                    $sub->where('full_name_ar', 'like', "%{$search}%")
                        ->orWhere('membership_number', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->when($unitFilter || $statusFilter, function ($q) use ($unitFilter, $statusFilter): void {
                $q->whereHas('currentMembership', function ($mq) use ($unitFilter, $statusFilter): void {
                    if ($unitFilter) {
                        $mq->where('unit_id', $unitFilter);
                    }
                    if ($statusFilter) {
                        $mq->where('status', $statusFilter);
                    }
                });
            })
            ->orderBy('full_name_ar');

        return view('management.people', [
            'people' => $query->limit(100)->get(),
            'units' => Unit::where('status', 'active')->orderBy('name_ar')->get(),
            'teams' => SmallTeam::where('status', 'active')->orderBy('name_ar')->get(),
            'statuses' => MembershipStatus::cases(),
            'search' => $search,
            'unitFilter' => $unitFilter,
            'statusFilter' => $statusFilter,
            'features' => $this->features,
        ]);
    }

    public function storePerson(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'full_name_ar' => ['required', 'string', 'max:180'],
            'gender' => ['required', 'in:male,female,unspecified'],
            'birth_date' => ['nullable', 'date'],
            'phone' => ['nullable', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:180'],
            'unit_id' => ['nullable', 'exists:units,id'],
            'small_team_id' => ['nullable', 'exists:small_teams,id'],
            'membership_type' => ['required', 'in:scout,leader,volunteer'],
            'confirm_not_duplicate' => ['nullable', 'boolean'],
        ]);

        if (! $request->boolean('confirm_not_duplicate')) {
            $dups = $this->membership->findPotentialDuplicates(
                $validated['full_name_ar'],
                ! empty($validated['birth_date']) ? Carbon::parse($validated['birth_date']) : null,
                $validated['phone'] ?? null
            );

            if ($dups->isNotEmpty()) {
                $names = $dups->map(fn (Person $d): string => "{$d->full_name_ar} ({$d->membership_number})")->join('، ');

                return back()->withInput()->withErrors([
                    'duplicate' => "يوجد أفراد مشابهون في السجل: {$names}. إن كان شخصاً مختلفاً فعّل خيار تأكيد عدم التكرار وأعد الحفظ.",
                ]);
            }
        }

        $unit = ! empty($validated['unit_id']) ? Unit::find($validated['unit_id']) : null;
        $team = ! empty($validated['small_team_id']) ? SmallTeam::find($validated['small_team_id']) : null;

        $person = $this->membership->createPersonDirectly(
            $validated,
            $request->user(),
            $unit,
            $team,
            $validated['membership_type']
        );

        return redirect()->route('management.people.show', $person)
            ->with('status', "تم إنشاء الملف الكشفي الموحد بنجاح ({$person->membership_number}).");
    }

    public function showPerson(Request $request, Person $person): View
    {
        $person->load([
            'user',
            'memberships.unit.stage',
            'memberships.smallTeam',
            'memberships.season',
            'scoutCards',
            'guardianLinksAsChild.guardian',
            'healthRecord',
            'assignments',
            'skillProgress.skill',
            'promotionNominations',
            'certificates',
            'supportPlans.responsible',
            'leaderQualifications',
        ]);

        $qr = app(QrCodeService::class);
        $cardQrImages = [];
        foreach ($person->scoutCards as $c) {
            if (! str_starts_with($c->qr_token, 'NFC-ONLY-')) {
                $cardQrImages[$c->id] = $qr->toSvgDataUri($c->qr_token, 4);
            }
        }

        return view('management.person-show', [
            'person' => $person,
            'cardQrImages' => $cardQrImages,
            'attendanceRecords' => AttendanceRecord::with('session.meeting')->where('person_id', $person->id)->latest()->limit(20)->get(),
            'evaluations' => Evaluation::with(['skill', 'evaluator'])->where('person_id', $person->id)->latest()->limit(20)->get(),
            'campRegistrations' => CampRegistration::with('camp')->where('person_id', $person->id)->latest()->get(),
            'memberDues' => MemberDue::with('feeDefinition')->where('person_id', $person->id)->latest()->get(),
            'custodies' => CustodyRecord::with('item')->where('holder_type', 'person')->where('holder_id', $person->id)->latest()->get(),
            'consents' => ConsentRecord::with('guardian')->where('child_person_id', $person->id)->latest()->get(),
            'teams' => SmallTeam::where('status', 'active')->orderBy('name_ar')->get(),
            'allPeople' => Person::where('id', '!=', $person->id)->orderBy('full_name_ar')->limit(150)->get(),
            'statuses' => MembershipStatus::cases(),
            'features' => $this->features,
        ]);
    }

    public function changePersonStatus(Request $request, Person $person): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(array_map(static fn (MembershipStatus $s): string => $s->value, MembershipStatus::cases()))],
            'reason' => ['required', 'string', 'max:500'],
            'effective_from' => ['nullable', 'date'],
            'leave_ends_at' => ['nullable', 'date'],
        ]);

        $newStatus = MembershipStatus::from($validated['status']);
        $openCustodies = CustodyRecord::where('holder_type', 'person')->where('holder_id', $person->id)->whereIn('status', ['issued', 'partially_returned', 'overdue'])->count();
        $openDues = MemberDue::where('person_id', $person->id)->whereIn('status', ['unpaid', 'partial', 'overdue'])->count();

        $this->membership->changeMembershipStatus(
            $person,
            $newStatus,
            $request->user(),
            $validated['reason'],
            ! empty($validated['effective_from']) ? Carbon::parse($validated['effective_from']) : null,
            ! empty($validated['leave_ends_at']) ? Carbon::parse($validated['leave_ends_at']) : null,
        );

        $warning = '';
        if ($newStatus === MembershipStatus::Withdrawn && ($openCustodies > 0 || $openDues > 0)) {
            $warning = " — تنبيه تسوية: يوجد ({$openCustodies}) عهد مفتوحة و({$openDues}) مستحقات مالية معلقة.";
        }

        return back()->with('status', "تم تحديث حالة العضوية إلى ({$newStatus->label()}){$warning}");
    }

    public function assignPersonTeam(Request $request, Person $person): RedirectResponse
    {
        $validated = $request->validate([
            'small_team_id' => ['nullable', 'exists:small_teams,id'],
            'reason' => ['required', 'string', 'max:300'],
        ]);

        $team = ! empty($validated['small_team_id']) ? SmallTeam::find($validated['small_team_id']) : null;

        try {
            $this->membership->assignSmallTeam($person, $team, $request->user(), $validated['reason']);
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('status', 'تم تحديث التشكيل الداخلي للفرد داخل الطليعة/السداسية.');
    }

    public function linkGuardian(Request $request, Person $person): RedirectResponse
    {
        $validated = $request->validate([
            'guardian_person_id' => ['required', 'exists:people,id', 'different:person_id'],
            'relationship_type' => ['required', 'in:father,mother,legal_guardian,authorized_pickup,emergency_contact'],
            'has_portal_access' => ['nullable', 'boolean'],
            'can_view_attendance' => ['nullable', 'boolean'],
            'can_approve_activities' => ['nullable', 'boolean'],
            'can_pickup_child' => ['nullable', 'boolean'],
            'can_manage_finance' => ['nullable', 'boolean'],
            'protection_restriction' => ['nullable', 'boolean'],
            'restriction_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $guardian = Person::findOrFail($validated['guardian_person_id']);

        $link = $this->membership->linkGuardian(
            $guardian,
            $person,
            $validated['relationship_type'],
            [
                'has_portal_access' => $request->boolean('has_portal_access', $validated['relationship_type'] !== 'emergency_contact'),
                'can_view_attendance' => $request->boolean('can_view_attendance', true),
                'can_approve_activities' => $request->boolean('can_approve_activities', $validated['relationship_type'] !== 'emergency_contact'),
                'can_pickup_child' => $request->boolean('can_pickup_child', true),
                'can_manage_finance' => $request->boolean('can_manage_finance', false),
                'receives_attendance_alerts' => true,
            ],
            $request->user()
        );

        if ($request->boolean('protection_restriction')) {
            $link->update([
                'protection_restriction' => true,
                'has_portal_access' => false,
                'can_pickup_child' => false,
                'restriction_notes' => $validated['restriction_notes'] ?? 'قيد حماية مفعل',
            ]);
        }

        return back()->with('status', 'تم توثيق العلاقة الأسرية وحقوق الوصول والاستلام بنجاح.');
    }

    public function storeSupportPlan(Request $request, Person $person): RedirectResponse
    {
        if (! $this->features->isEnabled('M40')) {
            return back()->withErrors(['feature' => 'ميزة المتابعة والرعاية التربوية (M40) معطلة.']);
        }

        $validated = $request->validate([
            'reason_category' => ['required', 'string', 'max:48'],
            'objective_description' => ['required', 'string', 'max:1000'],
            'goal_ar' => ['required', 'string', 'max:1000'],
            'responsible_person_id' => ['nullable', 'exists:people,id'],
            'review_date' => ['nullable', 'date'],
            'parent_shared' => ['nullable', 'boolean'],
        ]);

        $plan = SupportPlan::create([
            'person_id' => $person->id,
            'reason_category' => $validated['reason_category'],
            'objective_description' => $validated['objective_description'],
            'observation_source' => $request->user()->name,
            'goal_ar' => $validated['goal_ar'],
            'responsible_person_id' => $validated['responsible_person_id'] ?? $request->user()->person?->id,
            'review_date' => $validated['review_date'] ?? now()->addDays(14)->toDateString(),
            'parent_shared' => $request->boolean('parent_shared'),
            'status' => 'active',
        ]);

        $this->audit->log('support_plan.created', $request->user(), $plan, "خطة رعاية تربوية لـ {$person->full_name_ar}");

        return back()->with('status', "تم فتح خطة الرعاية التربوية (#{$plan->id}).");
    }

    public function rejectJoinRequest(Request $request, JoinRequest $joinRequest): RedirectResponse
    {
        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:500'],
            'needs_info' => ['nullable', 'boolean'],
        ]);

        $this->membership->rejectJoinRequest(
            $joinRequest,
            $request->user(),
            $validated['rejection_reason'],
            $request->boolean('needs_info')
        );

        return back()->with('status', $request->boolean('needs_info') ? 'تمت إعادة الطلب لاستكمال البيانات.' : 'تم رفض الطلب وتوثيق السبب.');
    }

    public function deferTransfer(Request $request, TransferProposal $proposal): RedirectResponse
    {
        $validated = $request->validate([
            'deferred_until' => ['required', 'date', 'after:today'],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $this->membership->deferTransfer($proposal, $request->user(), Carbon::parse($validated['deferred_until']), $validated['reason']);

        return back()->with('status', 'تم تأجيل النقل العمري وتحديد موعد المراجعة القادمة.');
    }

    public function rejectTransfer(Request $request, TransferProposal $proposal): RedirectResponse
    {
        $validated = $request->validate(['reason' => ['required', 'string', 'max:500']]);
        $this->membership->rejectTransfer($proposal, $request->user(), $validated['reason']);

        return back()->with('status', 'تم رفض ترشيح النقل وتوثيق السبب.');
    }

    public function executeDueTransfers(): RedirectResponse
    {
        $count = $this->membership->executeDueScheduledTransfers();

        return back()->with('status', "تم تنفيذ {$count} قرارات نقل مجدولة حل موعد سريانها.");
    }

    public function settings(): View
    {
        $group = ScoutGroup::firstOrFail();

        return view('management.settings', [
            'group' => $group,
            'drafts' => SettingDraft::where('scout_group_id', $group->id)->latest()->limit(15)->get(),
        ]);
    }

    public function storeSettingDraft(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:180'],
            'name_alt' => ['nullable', 'string', 'max:180'],
            'contact_email' => ['nullable', 'email', 'max:180'],
            'contact_phone' => ['nullable', 'string', 'max:40'],
            'timezone' => ['required', 'string', 'max:60'],
            'calendar_display' => ['required', 'in:gregorian,hijri,gregorian_hijri'],
            'cutoff_month' => ['required', 'integer', 'min:1', 'max:12'],
            'cutoff_day' => ['required', 'integer', 'min:1', 'max:31'],
            'absence_alert_consecutive' => ['required', 'integer', 'min:1', 'max:10'],
            'retention_days' => ['required', 'integer', 'min:90', 'max:3650'],
            'effective_at' => ['nullable', 'date'],
        ]);

        $affectedMembers = ScoutMembership::where('is_current', true)->whereIn('status', ['active', 'new_applicant'])->count();

        $draft = SettingDraft::create([
            'scout_group_id' => $group->id,
            'target_type' => ScoutGroup::class,
            'target_id' => $group->id,
            'proposed_changes' => [
                'name_ar' => $validated['name_ar'],
                'name_alt' => $validated['name_alt'] ?? null,
                'contact_email' => $validated['contact_email'] ?? null,
                'contact_phone' => $validated['contact_phone'] ?? null,
                'timezone' => $validated['timezone'],
                'calendar_display' => $validated['calendar_display'],
                'age_calculation_policy' => [
                    ...($group->age_calculation_policy ?? []),
                    'cutoff_month' => (int) $validated['cutoff_month'],
                    'cutoff_day' => (int) $validated['cutoff_day'],
                ],
                'governance_rules' => [
                    ...($group->governance_rules ?? []),
                    'absence_alert_consecutive' => (int) $validated['absence_alert_consecutive'],
                    'retention_days' => (int) $validated['retention_days'],
                ],
            ],
            'impact_summary' => [
                'active_members_count' => $affectedMembers,
                'age_cutoff_changed' => ((int) ($group->age_calculation_policy['cutoff_month'] ?? 9) !== (int) $validated['cutoff_month']),
            ],
            'effective_at' => ! empty($validated['effective_at']) ? Carbon::parse($validated['effective_at']) : now(),
            'status' => 'draft',
            'created_by' => $request->user()->id,
        ]);

        return back()->with('status', "تم حفظ مسودة تعديلات اللائحة (#{$draft->id}) مع حساب الأثر على {$affectedMembers} عضواً.");
    }

    public function approveSettingDraft(Request $request, SettingDraft $draft): RedirectResponse
    {
        if ($draft->status === 'approved') {
            return back();
        }

        $group = $draft->group;
        $old = $group->only(['name_ar', 'timezone', 'calendar_display', 'age_calculation_policy', 'governance_rules']);
        $group->update($draft->proposed_changes);

        $draft->update([
            'status' => 'approved',
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        $this->audit->log('group.settings_applied', $request->user(), $group, "اعتماد مسودة إعدادات المجموعة #{$draft->id}", $old, $draft->proposed_changes);

        return back()->with('status', 'تم اعتماد وتطبيق إعدادات ولائحة المجموعة بنجاح.');
    }

    public function storeDepartment(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'type' => ['required', 'in:permanent,seasonal,camp_committee'],
            'specialty' => ['nullable', 'string', 'max:300'],
            'head_person_id' => ['nullable', 'exists:people,id'],
            'ends_at' => ['nullable', 'date'],
        ]);

        $dept = Department::create([
            'scout_group_id' => $group->id,
            'code' => 'DPT-'.strtoupper(Str::random(5)),
            ...$validated,
            'starts_at' => now()->toDateString(),
            'auto_expire' => ! empty($validated['ends_at']),
            'status' => 'active',
        ]);

        $this->audit->log('org.department_created', $request->user(), $dept, "إنشاء إدارة/لجنة: {$dept->name_ar}");

        return back()->with('status', "تم إنشاء الإدارة/اللجنة ({$dept->name_ar}).");
    }

    public function storeVenue(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'type' => ['required', 'in:hq,hall,field,campground,temporary'],
            'capacity' => ['nullable', 'integer', 'min:1'],
            'address' => ['nullable', 'string', 'max:250'],
        ]);

        $venue = Venue::create([
            'scout_group_id' => $group->id,
            'code' => 'VEN-'.strtoupper(Str::random(5)),
            'is_active' => true,
            ...$validated,
        ]);

        $this->audit->log('org.venue_created', $request->user(), $venue, "إضافة مقر: {$venue->name_ar}");

        return back()->with('status', "تم تعريف المقر/القاعة ({$venue->name_ar}).");
    }

    public function bookVenue(Request $request): RedirectResponse
    {
        if (! $this->features->isEnabled('M39')) {
            return back()->withErrors(['feature' => 'ميزة حجز المقرات والمساحات (M39) معطلة.']);
        }

        $validated = $request->validate([
            'venue_id' => ['required', 'exists:venues,id'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['required', 'date', 'after:starts_at'],
            'setup_notes' => ['required', 'string', 'max:500'],
        ]);

        $start = Carbon::parse($validated['starts_at']);
        $end = Carbon::parse($validated['ends_at']);
        $venue = Venue::findOrFail($validated['venue_id']);

        if (! $venue->is_active || ($venue->maintenance_closed_until && $venue->maintenance_closed_until->greaterThan($start))) {
            return back()->withErrors(['venue_id' => 'المقر مغلق للصيانة أو غير متاح في هذا التاريخ.']);
        }

        $conflict = VenueBooking::where('venue_id', $venue->id)
            ->where('status', 'approved')
            ->where('starts_at', '<', $end)
            ->where('ends_at', '>', $start)
            ->exists();

        if ($conflict) {
            return back()->withErrors(['starts_at' => 'يوجد تعارض زمني مع حجز آخر معتمد في نفس المقر (§51).']);
        }

        $booking = VenueBooking::create([
            'venue_id' => $venue->id,
            'bookable_type' => ScoutGroup::class,
            'bookable_id' => $venue->scout_group_id,
            'starts_at' => $start,
            'ends_at' => $end,
            'setup_notes' => $validated['setup_notes'],
            'status' => 'approved',
            'booked_by' => $request->user()->id,
            'approved_by' => $request->user()->id,
        ]);

        $this->audit->log('venue.booked', $request->user(), $booking, "حجز {$venue->name_ar}: {$validated['setup_notes']}");

        return back()->with('status', "تم اعتماد حجز ({$venue->name_ar}) بنجاح.");
    }

    public function cancelVenueBooking(Request $request, VenueBooking $booking): RedirectResponse
    {
        $booking->update(['status' => 'cancelled']);
        $this->audit->log('venue.booking_cancelled', $request->user(), $booking, 'إلغاء حجز مقر');

        return back()->with('status', 'تم إلغاء حجز المقر وتحرير الموعد.');
    }

    public function storeAssignment(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'person_id' => ['required', 'exists:people,id'],
            'title_ar' => ['required', 'string', 'max:150'],
            'role_key' => ['required', Rule::in(array_map(static fn (RoleKey $r): string => $r->value, RoleKey::cases()))],
            'scope_type' => ['required', 'in:group,stage,unit,department,team'],
            'scope_id' => ['nullable', 'integer'],
            'deputy_person_id' => ['nullable', 'exists:people,id'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'reason' => ['nullable', 'string', 'max:400'],
        ]);

        $assignment = $this->membership->createAndActivateAssignment($validated, $request->user());

        return back()->with('status', "تم اعتماد التكليف التنظيمي ({$assignment->title_ar}) وتحديث صلاحيات النطاق.");
    }

    public function endAssignment(Request $request, OrganizationalAssignment $assignment): RedirectResponse
    {
        $validated = $request->validate([
            'reason' => ['required', 'string', 'max:400'],
        ]);

        $this->membership->endAssignment($assignment, $request->user(), $validated['reason']);

        return back()->with('status', 'تم إنهاء التكليف وإيقاف صلاحيات المنصب مع حفظ التاريخ التنظيمي.');
    }

    public function storeUnitReorgDraft(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'action_type' => ['required', 'in:merge,split,rebalance'],
            'source_unit_id' => ['required', 'exists:units,id'],
            'target_name' => ['required', 'string', 'max:150'],
            'effective_at' => ['required', 'date'],
        ]);

        $unit = Unit::findOrFail($validated['source_unit_id']);
        $membersCount = ScoutMembership::where('unit_id', $unit->id)->where('is_current', true)->count();

        $draft = UnitReorgDraft::create([
            'action_type' => $validated['action_type'],
            'source_ids' => [$unit->id],
            'target_snapshot' => [
                'source_unit_name' => $unit->name_ar,
                'target_name' => $validated['target_name'],
                'affected_members' => $membersCount,
            ],
            'effective_at' => $validated['effective_at'],
            'status' => 'draft',
            'created_by' => $request->user()->id,
        ]);

        return back()->with('status', "تم إعداد مسودة إعادة تشكيل ({$draft->action_type}) للوحدة وتشمل {$membersCount} فرداً.");
    }

    public function approveUnitReorgDraft(Request $request, UnitReorgDraft $draft): RedirectResponse
    {
        if ($draft->status === 'approved') {
            return back();
        }

        $draft->update([
            'status' => 'approved',
            'approved_by' => $request->user()->id,
        ]);

        $this->audit->log('org.unit_reorg_approved', $request->user(), $draft, 'اعتماد مسودة إعادة التشكيل');

        return back()->with('status', 'تم اعتماد مسودة إعادة التشكيل وتسجيلها في الذاكرة المؤسسية.');
    }
}
