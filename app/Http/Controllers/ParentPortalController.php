<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\AttendanceExcuse;
use App\Models\AttendanceRecord;
use App\Models\AttendanceSession;
use App\Models\CommunicationThread;
use App\Models\ConsentRecord;
use App\Models\MemberDue;
use App\Models\MemberSkillProgress;
use App\Models\PaymentSubmission;
use App\Models\Person;
use App\Models\PersonHealthRecord;
use App\Models\ScoutMeeting;
use App\Models\Unit;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\FeatureRegistryService;
use App\Services\OperationsFinanceInventoryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class ParentPortalController extends Controller
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private OperationsFinanceInventoryService $ops,
        private AuditService $audit,
    ) {}

    public function index(Request $request): View
    {
        $user = $request->user();
        $guardian = $user->person;

        $childrenLinks = $guardian
            ? $guardian->verifiedGuardianLinks()->with(['child.currentMembership.unit.stage', 'child.currentMembership.smallTeam', 'child.healthRecord'])->get()
            : collect();

        $children = $childrenLinks->pluck('child')->filter()->values();

        if ($user->is_super_admin && $children->isEmpty()) {
            $children = Person::whereHas('currentMembership')
                ->with(['currentMembership.unit.stage', 'currentMembership.smallTeam', 'healthRecord'])
                ->orderBy('full_name_ar')
                ->limit(30)
                ->get();
        }

        $selectedChildId = $request->query('child');
        $selectedChild = $selectedChildId
            ? Person::findOrFail((int) $selectedChildId)
            : $children->first();

        if ($selectedChild && ! $this->authz->canViewChildAsGuardian($user, $selectedChild)) {
            abort(403, 'لا يرتبط هذا القاصر بحسابك كولي أمر موثّق.');
        }

        $unitIds = $children->map(fn (Person $c): ?int => $c->currentMembership?->unit_id)->filter()->unique()->values();

        $upcomingMeetings = ScoutMeeting::with('unit')
            ->whereIn('unit_id', $unitIds)
            ->orderBy('starts_at')
            ->limit(15)
            ->get();

        $childAttendance = $selectedChild
            ? AttendanceRecord::with('session.meeting')->where('person_id', $selectedChild->id)->latest()->limit(15)->get()
            : collect();

        $childProgress = $selectedChild && $this->features->isEnabled('M18')
            ? MemberSkillProgress::with('skill')->where('person_id', $selectedChild->id)->latest()->limit(15)->get()
            : collect();

        $openDues = $this->features->isEnabled('M28')
            ? MemberDue::with(['person', 'feeDefinition'])
                ->whereIn('person_id', $children->pluck('id'))
                ->whereIn('status', ['unpaid', 'partial', 'overdue'])
                ->get()
            : collect();

        $consents = $selectedChild
            ? ConsentRecord::where('child_person_id', $selectedChild->id)->latest()->get()
            : collect();

        $threads = CommunicationThread::with('messages.sender')
            ->where('initiator_user_id', $user->id)
            ->latest()
            ->get();

        $announcements = $this->features->isEnabled('M35')
            ? Announcement::whereIn('target_portal', ['all', 'parent'])->latest('publish_at')->limit(5)->get()
            : collect();

        return view('parent.index', [
            'guardian' => $guardian,
            'children' => $children,
            'selectedChild' => $selectedChild,
            'upcomingMeetings' => $upcomingMeetings,
            'childAttendance' => $childAttendance,
            'childProgress' => $childProgress,
            'openDues' => $openDues,
            'consents' => $consents,
            'threads' => $threads,
            'announcements' => $announcements,
            'units' => Unit::whereIn('id', $unitIds)->get(),
            'openSessions' => AttendanceSession::with('meeting')->where('status', 'open')->latest()->limit(10)->get(),
            'features' => $this->features,
        ]);
    }

    public function submitExcuse(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'person_id' => ['required', 'exists:people,id'],
            'attendance_session_id' => ['required', 'exists:attendance_sessions,id'],
            'reason' => ['required', 'string', 'max:600'],
        ]);

        $child = Person::findOrFail($validated['person_id']);
        if (! $this->authz->canViewChildAsGuardian($request->user(), $child)) {
            abort(403, 'لا تملك صلاحية تقديم عذر لهذا الفرد.');
        }

        $excuse = AttendanceExcuse::create([
            'attendance_session_id' => $validated['attendance_session_id'],
            'person_id' => $child->id,
            'submitted_by_user_id' => $request->user()->id,
            'reason' => $validated['reason'],
            'status' => 'pending',
        ]);

        $this->audit->log('excuse.submitted_by_parent', $request->user(), $excuse, "تقديم عذر من ولي الأمر للطفل {$child->full_name_ar}");

        return back()->with('status', 'تم إرسال العذر لمراجعة قائد الوحدة.');
    }

    public function respondConsent(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'child_person_id' => ['required', 'exists:people,id'],
            'consent_type' => ['required', 'string', 'max:32'],
            'status' => ['required', 'in:approved,rejected'],
            'conditions' => ['nullable', 'string', 'max:500'],
        ]);

        $child = Person::findOrFail($validated['child_person_id']);
        if (! $this->authz->canViewChildAsGuardian($request->user(), $child)) {
            abort(403);
        }

        ConsentRecord::create([
            'child_person_id' => $child->id,
            'guardian_person_id' => $request->user()->person?->id,
            'consent_type' => $validated['consent_type'],
            'status' => $validated['status'],
            'conditions' => $validated['conditions'] ?? null,
            'responded_at' => now(),
        ]);

        return back()->with('status', 'تم توثيق رد الموافقة الخاصة بالابن بنجاح.');
    }

    public function proposeHealthUpdate(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'child_person_id' => ['required', 'exists:people,id'],
            'allergies' => ['nullable', 'string', 'max:500'],
            'medications_precautions' => ['nullable', 'string', 'max:500'],
            'emergency_contact_phone' => ['nullable', 'string', 'max:40'],
        ]);

        $child = Person::findOrFail($validated['child_person_id']);
        if (! $this->authz->canViewChildAsGuardian($request->user(), $child)) {
            abort(403);
        }

        $health = PersonHealthRecord::firstOrCreate(['person_id' => $child->id]);
        $health->forceFill([
            'pending_parent_update' => [
                'allergies' => $validated['allergies'],
                'medications_precautions' => $validated['medications_precautions'],
                'emergency_contact_phone' => $validated['emergency_contact_phone'],
                'submitted_by' => $request->user()->id,
                'submitted_at' => now()->toIso8601String(),
            ],
        ])->save();

        return back()->with('status', 'تم إرسال التحديث الصحي المقترح لمراجعة القائد قبل الاعتماد.');
    }

    public function checkout(Request $request): View
    {
        $guardian = $request->user()->person;
        $childIds = $guardian
            ? $guardian->verifiedGuardianLinks()->pluck('child_person_id')
            : collect();

        $duesQuery = MemberDue::with(['person', 'feeDefinition'])
            ->whereIn('status', ['unpaid', 'partial', 'overdue']);

        if (! ($request->user()->is_super_admin && $childIds->isEmpty())) {
            $duesQuery->whereIn('person_id', $childIds);
        }

        $dues = $duesQuery->limit(50)->get();

        $submissions = $request->user()->is_super_admin && ! $guardian
            ? PaymentSubmission::latest()->limit(15)->get()
            : PaymentSubmission::where('guardian_person_id', $guardian?->id)->latest()->limit(15)->get();

        return view('parent.checkout', [
            'guardian' => $guardian ?? new Person(['full_name_ar' => $request->user()->name, 'membership_number' => 'GUARDIAN']),
            'dues' => $dues,
            'submissions' => $submissions,
        ]);
    }

    public function submitPayment(Request $request): RedirectResponse
    {
        $guardian = $request->user()->person;
        if (! $guardian) {
            return back()->withErrors(['guardian' => 'لا يوجد ملف شخصي مرتبط بحساب ولي الأمر.']);
        }

        $validated = $request->validate([
            'allocations' => ['required', 'array'],
            'allocations.*' => ['nullable', 'numeric', 'min:0'],
            'method' => ['required', 'string', 'max:32'],
            'proof_file' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $allowedChildIds = $guardian->verifiedGuardianLinks()->pluck('child_person_id');
        $validDues = MemberDue::whereIn('id', array_keys($validated['allocations']))
            ->whereIn('person_id', $allowedChildIds)
            ->pluck('id')
            ->all();

        $allocations = [];
        foreach ($validated['allocations'] as $dueId => $amt) {
            $amount = (float) $amt;
            if ($amount > 0 && in_array((int) $dueId, $validDues, true)) {
                $allocations[] = [
                    'due_id' => (int) $dueId,
                    'amount' => $amount,
                ];
            }
        }

        if (empty($allocations)) {
            return back()->withErrors(['allocations' => 'يرجى تحديد مبلغ واحد على الأقل لبند يخص أحد أبنائك.']);
        }

        $proofPath = $request->hasFile('proof_file')
            ? $request->file('proof_file')->store('payment-proofs', 'public')
            : null;

        try {
            $submission = $this->ops->submitParentDistributedPayment(
                $guardian,
                $allocations,
                $validated['method'],
                $proofPath
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return redirect()->route('parent.checkout')
            ->with('status', "تم إرسال الدفعة (#{$submission->id}) للمطابقة المالية بنجاح.");
    }

    public function storeThreadMessage(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'child_person_id' => ['required', 'exists:people,id'],
            'subject' => ['required', 'string', 'max:180'],
            'body' => ['required', 'string', 'max:2000'],
        ]);

        $child = Person::findOrFail($validated['child_person_id']);
        if (! $this->authz->canViewChildAsGuardian($request->user(), $child)) {
            abort(403);
        }

        $thread = CommunicationThread::create([
            'subject' => $validated['subject'],
            'thread_type' => 'parent_inquiry',
            'child_person_id' => $child->id,
            'unit_id' => $child->currentMembership?->unit_id,
            'initiator_user_id' => $request->user()->id,
            'status' => 'open',
            'due_reply_at' => now()->addDays(2),
        ]);

        $thread->messages()->create([
            'sender_user_id' => $request->user()->id,
            'body' => $validated['body'],
        ]);

        return back()->with('status', 'تم إرسال رسالتك إلى قيادة الوحدة.');
    }
}
