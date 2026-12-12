<?php

namespace App\Http\Controllers;

use App\Enums\SkillMasteryStatus;
use App\Enums\TaskStatus;
use App\Models\ActivityTemplate;
use App\Models\AgeStage;
use App\Models\Badge;
use App\Models\Ceremony;
use App\Models\Curriculum;
use App\Models\CurriculumLevel;
use App\Models\EducationalAspect;
use App\Models\EducationalPlan;
use App\Models\Evaluation;
use App\Models\GeneralCertificate;
use App\Models\MeetingSegment;
use App\Models\OperationalTask;
use App\Models\PlanItem;
use App\Models\PlanObjective;
use App\Models\PromotionNomination;
use App\Models\ScoutCard;
use App\Models\ScoutGroup;
use App\Models\ScoutMeeting;
use App\Models\SessionPreparation;
use App\Models\Skill;
use App\Services\AuditService;
use App\Services\AuthorizationScopeService;
use App\Services\EducationAndPlanningService;
use App\Services\FeatureRegistryService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class EducationHubController extends Controller
{
    public function __construct(
        private EducationAndPlanningService $education,
        private FeatureRegistryService $features,
        private AuthorizationScopeService $authz,
        private AuditService $audit,
    ) {}

    public function storeAspect(Request $request): RedirectResponse
    {
        $group = ScoutGroup::firstOrFail();
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:16', 'unique:educational_aspects,code'],
            'name_ar' => ['required', 'string', 'max:120'],
            'target_percentage' => ['required', 'numeric', 'min:0', 'max:100'],
            'color' => ['nullable', 'string', 'max:32'],
        ]);

        $aspect = EducationalAspect::create([
            'scout_group_id' => $group->id,
            'code' => strtoupper($validated['code']),
            'name_ar' => $validated['name_ar'],
            'target_percentage' => $validated['target_percentage'],
            'color' => $validated['color'] ?? '#9b2343',
            'sort_order' => (int) EducationalAspect::max('sort_order') + 1,
            'is_active' => true,
        ]);

        $this->audit->log('education.aspect_created', $request->user(), $aspect, "تعريف جانب تربوي: {$aspect->name_ar}");

        return back()->with('status', "تمت إضافة الجانب التربوي ({$aspect->name_ar}).");
    }

    public function storeCurriculum(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'age_stage_id' => ['required', 'exists:age_stages,id'],
            'season_id' => ['nullable', 'exists:seasons,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'version' => ['required', 'string', 'max:24'],
        ]);

        $curriculum = Curriculum::create([
            ...$validated,
            'status' => 'draft',
        ]);

        return back()->with('status', "تم إنشاء مسودة المنهج ({$curriculum->title_ar}).");
    }

    public function publishCurriculum(Request $request, Curriculum $curriculum): RedirectResponse
    {
        $curriculum->update([
            'status' => 'published',
            'approved_by' => $request->user()->id,
            'published_at' => now(),
        ]);

        $this->audit->log('curriculum.published', $request->user(), $curriculum, "نشر المنهج ({$curriculum->title_ar})");

        return back()->with('status', "تم اعتماد ونشر المنهج ({$curriculum->title_ar}).");
    }

    public function storeLevel(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'curriculum_id' => ['required', 'exists:curricula,id'],
            'name_ar' => ['required', 'string', 'max:150'],
            'min_tenure_days' => ['required', 'integer', 'min:0'],
            'min_required_optional_count' => ['required', 'integer', 'min:0'],
            'promise_law_required' => ['nullable', 'boolean'],
        ]);

        $level = CurriculumLevel::create([
            ...$validated,
            'sort_order' => (int) CurriculumLevel::where('curriculum_id', $validated['curriculum_id'])->max('sort_order') + 1,
            'promise_law_required' => $request->boolean('promise_law_required'),
        ]);

        return back()->with('status', "تمت إضافة مستوى التدرج ({$level->name_ar}).");
    }

    public function storeSkill(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'curriculum_id' => ['required', 'exists:curricula,id'],
            'curriculum_level_id' => ['nullable', 'exists:curriculum_levels,id'],
            'educational_aspect_id' => ['required', 'exists:educational_aspects,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'difficulty' => ['required', 'in:basic,intermediate,advanced'],
            'is_mandatory' => ['nullable', 'boolean'],
            'required_mastery_count' => ['required', 'integer', 'min:1', 'max:5'],
        ]);

        $skill = Skill::create([
            ...$validated,
            'code' => 'SKL-'.strtoupper(Str::random(6)),
            'is_mandatory' => $request->boolean('is_mandatory', true),
        ]);

        return back()->with('status', "تمت إضافة المهارة ({$skill->title_ar}).");
    }

    public function storeBadge(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:150'],
            'category' => ['required', 'in:hobby,merit,progression,participation,honor,leadership'],
            'age_stage_id' => ['nullable', 'exists:age_stages,id'],
            'required_skill_ids' => ['required', 'array', 'min:1'],
            'inventory_item_id' => ['nullable', 'exists:inventory_items,id'],
        ]);

        $badge = Badge::create([
            'name_ar' => $validated['name_ar'],
            'category' => $validated['category'],
            'age_stage_id' => $validated['age_stage_id'] ?? null,
            'required_skill_ids' => array_map('intval', $validated['required_skill_ids']),
            'inventory_item_id' => $validated['inventory_item_id'] ?? null,
            'is_active' => true,
        ]);

        return back()->with('status', "تم تعريف شارة الكفاية ({$badge->name_ar}).");
    }

    public function storeCeremony(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'season_id' => ['required', 'exists:seasons,id'],
            'unit_id' => ['nullable', 'exists:units,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'ceremony_type' => ['required', 'in:promise,badges,transition,honor,patrol_leaders'],
            'scheduled_at' => ['required', 'date'],
        ]);

        $ceremony = Ceremony::create([
            ...$validated,
            'scheduled_at' => Carbon::parse($validated['scheduled_at']),
            'status' => 'planned',
        ]);

        return back()->with('status', "تمت جدولة المراسم ({$ceremony->title_ar}).");
    }

    public function deliverInCeremony(Request $request, PromotionNomination $nomination): RedirectResponse
    {
        $validated = $request->validate(['ceremony_id' => ['required', 'exists:ceremonies,id']]);
        $ceremony = Ceremony::findOrFail($validated['ceremony_id']);
        $this->education->deliverCeremonyNomination($nomination, $ceremony, $request->user());

        return back()->with('status', "تم توثيق تسليم الاستحقاق في مراسم ({$ceremony->title_ar}).");
    }

    public function showPlan(Request $request, EducationalPlan $plan): View
    {
        $plan->load(['season', 'unit', 'stage', 'objectives.aspect', 'items.primaryAspect', 'items.objective']);

        $totalPlannedHours = round($plan->items->sum(fn (PlanItem $i): float => ($i->required_count * $i->duration_minutes) / 60), 2);
        $totalScheduledHours = round($plan->items->sum(fn (PlanItem $i): float => ($i->scheduled_count * $i->duration_minutes) / 60), 2);
        $totalExecutedHours = round($plan->items->sum(fn (PlanItem $i): float => ($i->executed_count * $i->duration_minutes) / 60), 2);

        return view('management.plan-show', [
            'plan' => $plan,
            'aspects' => EducationalAspect::where('is_active', true)->orderBy('sort_order')->get(),
            'skills' => Skill::orderBy('title_ar')->limit(100)->get(),
            'templates' => ActivityTemplate::where('status', 'approved')->orderBy('title_ar')->get(),
            'projectionPreview' => session('projection_preview'),
            'variance' => [
                'planned_hours' => $totalPlannedHours,
                'scheduled_hours' => $totalScheduledHours,
                'executed_hours' => $totalExecutedHours,
            ],
            'features' => $this->features,
        ]);
    }

    public function storePlanObjective(Request $request, EducationalPlan $plan): RedirectResponse
    {
        $validated = $request->validate([
            'educational_aspect_id' => ['required', 'exists:educational_aspects,id'],
            'title_ar' => ['required', 'string', 'max:200'],
            'indicator_ar' => ['nullable', 'string', 'max:180'],
            'target_value' => ['required', 'numeric', 'min:0'],
            'measurement_unit' => ['required', 'in:hours,sessions,rate_pct,count'],
        ]);

        PlanObjective::create([
            'educational_plan_id' => $plan->id,
            ...$validated,
            'owner_person_id' => $request->user()->person?->id,
        ]);

        return back()->with('status', 'تمت إضافة الهدف التربوي إلى الخطة.');
    }

    public function storePlanItem(Request $request, EducationalPlan $plan): RedirectResponse
    {
        $validated = $request->validate([
            'plan_objective_id' => ['nullable', 'exists:plan_objectives,id'],
            'primary_aspect_id' => ['required', 'exists:educational_aspects,id'],
            'activity_template_id' => ['nullable', 'exists:activity_templates,id'],
            'title_ar' => ['required', 'string', 'max:180'],
            'required_count' => ['required', 'integer', 'min:1', 'max:50'],
            'duration_minutes' => ['required', 'integer', 'min:10', 'max:360'],
            'priority' => ['required', 'in:high,medium,low'],
            'secondary_weight' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'skill_ids' => ['nullable', 'array'],
        ]);

        $weights = [];
        if (! empty($validated['secondary_weight'])) {
            $weights = ['secondary' => (float) $validated['secondary_weight']];
            try {
                $this->education->validateSecondaryAspectWeights($weights);
            } catch (ValidationException $e) {
                return back()->withErrors($e->errors());
            }
        }

        PlanItem::create([
            'educational_plan_id' => $plan->id,
            'plan_objective_id' => $validated['plan_objective_id'] ?? null,
            'primary_aspect_id' => $validated['primary_aspect_id'],
            'secondary_aspect_weights' => $weights ?: null,
            'activity_template_id' => $validated['activity_template_id'] ?? null,
            'title_ar' => $validated['title_ar'],
            'required_count' => $validated['required_count'],
            'duration_minutes' => $validated['duration_minutes'],
            'priority' => $validated['priority'],
            'skill_ids' => $validated['skill_ids'] ?? null,
            'owner_person_id' => $request->user()->person?->id,
        ]);

        return back()->with('status', 'تمت إضافة البند إلى الخطة التربوية.');
    }

    public function returnPlanForRevision(Request $request, EducationalPlan $plan): RedirectResponse
    {
        $validated = $request->validate(['review_comments' => ['required', 'string', 'max:1000']]);
        $plan->update([
            'status' => 'needs_revision',
            'review_comments' => $validated['review_comments'],
        ]);

        $this->audit->log('plan.returned_for_revision', $request->user(), $plan, $validated['review_comments']);

        return back()->with('status', 'تمت إعادة الخطة لقائد الوحدة مع ملاحظات التعديل.');
    }

    public function previewProjection(Request $request, EducationalPlan $plan): RedirectResponse
    {
        $validated = $request->validate([
            'from_date' => ['required', 'date'],
            'to_date' => ['required', 'date', 'after_or_equal:from_date'],
        ]);

        try {
            $preview = $this->education->previewPlanProjection(
                $plan,
                Carbon::parse($validated['from_date']),
                Carbon::parse($validated['to_date'])
            );
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        return back()->with('projection_preview', $preview)
            ->with('status', 'تمت معاينة مسودة الإسقاط على التقويم: '.count($preview['scheduled']).' فقرات جاهزة و'.count($preview['blocked']).' بنود متعذرة.');
    }

    public function commitProjection(Request $request, EducationalPlan $plan): RedirectResponse
    {
        $allocationsJson = $request->input('allocations_json', '[]');
        $allocations = json_decode((string) $allocationsJson, true);
        if (! is_array($allocations) || empty($allocations)) {
            return back()->withErrors(['allocations' => 'لا توجد فقرات صالحة لاعتماد الإسقاط.']);
        }

        $created = $this->education->commitPlanProjection($plan, $allocations, $request->user());

        return back()->with('status', "تم اعتماد إسقاط {$created} فقرات على اجتماعات الوحدة وتوليد تكليفات M17 تلقائياً.");
    }

    public function templates(Request $request): View
    {
        $unitIds = $this->authz->authorizedUnitIds($request->user());

        return view('education.templates', [
            'templates' => ActivityTemplate::with('primaryAspect')->latest()->get(),
            'aspects' => EducationalAspect::where('is_active', true)->orderBy('sort_order')->get(),
            'meetings' => ScoutMeeting::whereIn('unit_id', $unitIds)->whereNotIn('status', ['cancelled', 'closed'])->orderBy('starts_at')->get(),
            'stages' => AgeStage::where('status', 'active')->orderBy('sort_order')->get(),
        ]);
    }

    public function storeTemplate(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'content_type' => ['required', 'string', 'max:40'],
            'primary_aspect_id' => ['required', 'exists:educational_aspects,id'],
            'duration_minutes' => ['required', 'integer', 'min:5', 'max:240'],
            'prep_steps' => ['nullable', 'string', 'max:1500'],
            'execution_steps' => ['nullable', 'string', 'max:1500'],
            'safety_criteria' => ['nullable', 'string', 'max:800'],
            'tools_text' => ['nullable', 'string', 'max:500'],
        ]);

        $tools = ! empty($validated['tools_text'])
            ? array_values(array_filter(array_map('trim', explode(',', $validated['tools_text']))))
            : [];

        $template = ActivityTemplate::create([
            'title_ar' => $validated['title_ar'],
            'content_type' => $validated['content_type'],
            'primary_aspect_id' => $validated['primary_aspect_id'],
            'duration_minutes' => $validated['duration_minutes'],
            'prep_steps' => $validated['prep_steps'] ?? null,
            'execution_steps' => $validated['execution_steps'] ?? null,
            'safety_criteria' => $validated['safety_criteria'] ?? null,
            'tools_list' => $tools,
            'status' => $request->user()->hasAnyRole(['group_leader', 'educational_officer', 'super_admin']) ? 'approved' : 'proposed',
            'proposed_by' => $request->user()->id,
            'approved_by' => $request->user()->hasAnyRole(['group_leader', 'educational_officer', 'super_admin']) ? $request->user()->id : null,
        ]);

        return back()->with('status', "تمت إضافة القالب ({$template->title_ar}) إلى بنك الأنشطة ({$template->status}).");
    }

    public function approveTemplate(Request $request, ActivityTemplate $template): RedirectResponse
    {
        $template->update([
            'status' => 'approved',
            'approved_by' => $request->user()->id,
        ]);

        return back()->with('status', "تم اعتماد القالب ({$template->title_ar}) ونشره في البنك العام.");
    }

    public function instantiateTemplate(Request $request, ActivityTemplate $template): RedirectResponse
    {
        $validated = $request->validate(['scout_meeting_id' => ['required', 'exists:scout_meetings,id']]);
        $meeting = ScoutMeeting::findOrFail($validated['scout_meeting_id']);
        $nextOrder = ((int) $meeting->segments()->max('sort_order')) + 1;

        $segment = MeetingSegment::create([
            'scout_meeting_id' => $meeting->id,
            'sort_order' => $nextOrder,
            'title_ar' => $template->title_ar,
            'segment_type' => $template->content_type,
            'activity_template_id' => $template->id,
            'educational_aspect_id' => $template->primary_aspect_id,
            'planned_duration_minutes' => $template->duration_minutes,
            'leader_person_id' => $request->user()->person?->id,
            'tools_needed' => $template->tools_list ?? [],
            'execution_status' => 'pending',
        ]);

        $this->education->syncTasksForSegment($segment, $request->user());

        return redirect()->route('leader.meetings.live', $meeting)
            ->with('status', "تم نسخ القالب ({$template->title_ar}) كفقرة مستقلة في الاجتماع (#{$meeting->id}).");
    }

    public function storePreparation(Request $request, OperationalTask $task): RedirectResponse
    {
        $validated = $request->validate([
            'objective_ar' => ['required', 'string', 'max:500'],
            'execution_steps' => ['required', 'string', 'max:2000'],
            'safety_precautions' => ['nullable', 'string', 'max:800'],
            'alternatives' => ['nullable', 'string', 'max:800'],
            'items_to_bring' => ['nullable', 'string', 'max:500'],
        ]);

        $segmentId = $task->source_type === 'meeting_segment' ? $task->source_id : null;
        if (! $segmentId) {
            return back()->withErrors(['task' => 'نموذج التحضير يرتبط بفقرة اجتماع مجدولة.']);
        }

        SessionPreparation::updateOrCreate(
            ['meeting_segment_id' => $segmentId],
            [
                'operational_task_id' => $task->id,
                ...$validated,
                'status' => 'submitted',
            ]
        );

        $task->update(['status' => TaskStatus::AwaitingReview]);

        return back()->with('status', 'تم حفظ نموذج التحضير وإرساله لاعتماد قائد الوحدة.');
    }

    public function reviewPreparation(Request $request, SessionPreparation $preparation): RedirectResponse
    {
        $validated = $request->validate([
            'decision' => ['required', 'in:ready,needs_revision'],
            'readiness_blocked_reason' => ['nullable', 'string', 'max:400'],
        ]);

        $preparation->update([
            'status' => $validated['decision'],
            'readiness_blocked_reason' => $validated['readiness_blocked_reason'] ?? null,
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ]);

        if ($preparation->task) {
            $preparation->task->update([
                'status' => $validated['decision'] === 'ready' ? TaskStatus::ApprovedCompleted : TaskStatus::ReturnedForEdit,
            ]);
        }

        return back()->with('status', $validated['decision'] === 'ready' ? 'تم اعتماد التحضير والفقرة جاهزة للتنفيذ.' : 'تمت إعادة التحضير للتعديل.');
    }

    public function storeManualTask(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title_ar' => ['required', 'string', 'max:180'],
            'unit_id' => ['nullable', 'exists:units,id'],
            'assignee_person_id' => ['required', 'exists:people,id'],
            'due_at' => ['required', 'date'],
            'priority' => ['required', 'in:high,medium,low'],
        ]);

        OperationalTask::create([
            'source_type' => 'manual',
            'unit_id' => $validated['unit_id'] ?? null,
            'title_ar' => $validated['title_ar'],
            'task_kind' => 'general',
            'assignee_person_id' => $validated['assignee_person_id'],
            'reviewer_person_id' => $request->user()->person?->id,
            'due_at' => Carbon::parse($validated['due_at']),
            'priority' => $validated['priority'],
            'status' => TaskStatus::AwaitingConfirmation,
        ]);

        return back()->with('status', 'تم إنشاء التكليف اليدوي وإسناده للقائد.');
    }

    public function approveDraftEvaluation(Request $request, Evaluation $evaluation): RedirectResponse
    {
        $validated = $request->validate([
            'official_status' => ['required', Rule::in(array_map(static fn (SkillMasteryStatus $s): string => $s->value, SkillMasteryStatus::cases()))],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $this->education->approveDraftEvaluation(
            $evaluation,
            $request->user(),
            SkillMasteryStatus::from($validated['official_status']),
            $validated['notes'] ?? null
        );

        return back()->with('status', 'تم اعتماد التقييم الذاتي وتحديث سجل الإتقان والمؤهل للترقية.');
    }

    public function batchEvaluate(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'person_ids' => ['required', 'array', 'min:1'],
            'person_ids.*' => ['exists:people,id'],
            'skill_id' => ['required', 'exists:skills,id'],
            'result_status' => ['required', Rule::in(array_map(static fn (SkillMasteryStatus $s): string => $s->value, SkillMasteryStatus::cases()))],
            'evidence_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $count = $this->education->batchEvaluateSkill(
            $validated['person_ids'],
            Skill::findOrFail($validated['skill_id']),
            SkillMasteryStatus::from($validated['result_status']),
            $request->user(),
            $validated['evidence_notes'] ?? null
        );

        return back()->with('status', "تم اعتماد التقييم الجماعي لـ {$count} أفراد بنجاح.");
    }

    public function correctEvaluation(Request $request, Evaluation $evaluation): RedirectResponse
    {
        $validated = $request->validate([
            'new_status' => ['required', Rule::in(array_map(static fn (SkillMasteryStatus $s): string => $s->value, SkillMasteryStatus::cases()))],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $this->education->correctApprovedEvaluation(
            $evaluation,
            $request->user(),
            SkillMasteryStatus::from($validated['new_status']),
            $validated['reason']
        );

        return back()->with('status', 'تم حفظ تصحيح التقييم مع إبقاء المرجع التاريخي.');
    }

    public function createTherapeutic(Request $request, ScoutMeeting $meeting): RedirectResponse
    {
        $validated = $request->validate(['skill_id' => ['required', 'exists:skills,id']]);
        $skill = Skill::findOrFail($validated['skill_id']);
        $this->education->createTherapeuticSegment($meeting, $skill, $request->user());

        return back()->with('status', "تم إنشاء فقرة علاجية لمهارة ({$skill->title_ar}) وتكليف قائدها تلقائياً.");
    }

    public function rejectNomination(Request $request, PromotionNomination $nomination): RedirectResponse
    {
        $validated = $request->validate([
            'decision' => ['required', 'in:reject,defer'],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $this->education->rejectOrDeferNomination($nomination, $request->user(), $validated['decision'], $validated['reason']);

        return back()->with('status', 'تم تحديث قرار مراجعة الترقية/الشارة مع حفظ التقييمات الأصلية.');
    }

    public function replaceCertificate(Request $request, GeneralCertificate $certificate): RedirectResponse
    {
        $validated = $request->validate([
            'reason' => ['required', 'string', 'max:400'],
            'new_title_ar' => ['required', 'string', 'max:180'],
        ]);

        $newCert = $this->education->replaceCertificate($certificate, $request->user(), $validated['reason'], $validated['new_title_ar']);

        return back()->with('status', "تم إلغاء الشهادة السابقة وإصدار بديلة برقم ({$newCert->reference_code}).");
    }

    public function printCard(Request $request, ScoutCard $card): View
    {
        if (! $this->features->isEnabled('M04')) {
            abort(403, 'ميزة البطاقات الكشفية معطلة.');
        }

        $card->load('person.currentMembership.unit.stage');
        $person = $card->person;

        // Deterministic 21x21 visual QR-style matrix built cleanly from card->qr_token hash (no private health/family data)
        $seed = hash('sha256', $card->qr_token, true);
        $matrix = [];
        for ($r = 0; $r < 11; $r++) {
            for ($c = 0; $c < 11; $c++) {
                $byte = ord($seed[($r * 11 + $c) % 32]);
                $matrix[$r][$c] = ($byte >> (($r + $c) % 8)) & 1;
            }
        }

        return view('cards.print', [
            'card' => $card,
            'person' => $person,
            'membership' => $person->currentMembership,
            'matrix' => $matrix,
        ]);
    }
}
