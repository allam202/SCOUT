<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('educational_aspects', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('code', 32)->unique();
            $table->string('name_ar');
            $table->text('description_ar')->nullable();
            $table->json('sub_domains')->nullable();
            $table->decimal('target_percentage', 5, 2)->nullable();
            $table->decimal('target_hours', 6, 2)->nullable();
            $table->unsignedInteger('target_activities')->nullable();
            $table->foreignId('global_leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('evaluation_rules')->nullable();
            $table->string('color', 32)->default('#9b2343');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(1);
            $table->timestamps();
        });

        Schema::create('curricula', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('age_stage_id')->constrained('age_stages')->cascadeOnDelete();
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->string('title_ar');
            $table->string('version', 24)->default('1.0');
            $table->string('status', 32)->default('draft')->index();
            $table->unsignedBigInteger('parent_curriculum_id')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        Schema::create('curriculum_levels', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('curriculum_id')->constrained('curricula')->cascadeOnDelete();
            $table->string('name_ar');
            $table->unsignedInteger('sort_order')->default(1);
            $table->unsignedInteger('min_tenure_days')->default(0);
            $table->unsignedInteger('min_required_optional_count')->default(0);
            $table->boolean('promise_law_required')->default(false);
            $table->unsignedInteger('probation_days')->default(0);
            $table->json('rules')->nullable();
            $table->timestamps();
        });

        Schema::create('skills', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('curriculum_id')->constrained('curricula')->cascadeOnDelete();
            $table->foreignId('curriculum_level_id')->nullable()->constrained('curriculum_levels')->nullOnDelete();
            $table->foreignId('educational_aspect_id')->constrained('educational_aspects')->cascadeOnDelete();
            $table->string('code', 40)->unique();
            $table->string('title_ar');
            $table->text('description_ar')->nullable();
            $table->string('difficulty', 24)->default('basic');
            $table->boolean('is_mandatory')->default(true);
            $table->unsignedBigInteger('prerequisite_skill_id')->nullable();
            $table->json('learning_steps')->nullable();
            $table->json('tools_required')->nullable();
            $table->string('evaluation_method', 64)->nullable();
            $table->unsignedInteger('required_mastery_count')->default(1);
            $table->unsignedInteger('re_evaluation_days')->nullable();
            $table->boolean('transferable_to_next_stage')->default(false);
            $table->timestamps();
        });

        Schema::create('skill_equivalencies', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('from_skill_id')->constrained('skills')->cascadeOnDelete();
            $table->foreignId('to_skill_id')->constrained('skills')->cascadeOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('activity_templates', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->string('content_type', 40)->default('training_segment');
            $table->foreignId('primary_aspect_id')->constrained('educational_aspects')->cascadeOnDelete();
            $table->json('secondary_aspects')->nullable();
            $table->json('target_skill_ids')->nullable();
            $table->json('age_stages')->nullable();
            $table->unsignedInteger('min_participants')->nullable();
            $table->unsignedInteger('max_participants')->nullable();
            $table->unsignedInteger('duration_minutes')->default(30);
            $table->string('venue_type', 64)->nullable();
            $table->json('tools_list')->nullable();
            $table->text('prep_steps')->nullable();
            $table->text('execution_steps')->nullable();
            $table->text('closing_steps')->nullable();
            $table->text('safety_criteria')->nullable();
            $table->text('weather_alternatives')->nullable();
            $table->text('evaluation_method')->nullable();
            $table->string('leader_guide_path')->nullable();
            $table->string('version', 24)->default('1.0');
            $table->string('status', 32)->default('proposed')->index();
            $table->foreignId('proposed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('educational_plans', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('level', 32)->default('unit')->index();
            $table->unsignedBigInteger('parent_plan_id')->nullable();
            $table->foreignId('age_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->string('title_ar');
            $table->unsignedInteger('version')->default(1);
            $table->decimal('available_hours', 7, 2)->default(0);
            $table->unsignedInteger('meeting_count')->default(0);
            $table->unsignedInteger('meeting_duration_minutes')->default(120);
            $table->json('aspect_weights')->nullable();
            $table->string('status', 32)->default('draft')->index();
            $table->text('review_comments')->nullable();
            $table->foreignId('owner_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('plan_objectives', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('educational_plan_id')->constrained('educational_plans')->cascadeOnDelete();
            $table->unsignedBigInteger('parent_objective_id')->nullable();
            $table->foreignId('educational_aspect_id')->constrained('educational_aspects')->cascadeOnDelete();
            $table->string('title_ar');
            $table->string('indicator_ar')->nullable();
            $table->decimal('target_value', 8, 2)->default(0);
            $table->string('measurement_unit', 32)->default('hours');
            $table->string('period_label', 64)->nullable();
            $table->foreignId('owner_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('plan_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('educational_plan_id')->constrained('educational_plans')->cascadeOnDelete();
            $table->foreignId('plan_objective_id')->nullable()->constrained('plan_objectives')->nullOnDelete();
            $table->foreignId('primary_aspect_id')->constrained('educational_aspects')->cascadeOnDelete();
            $table->json('secondary_aspect_weights')->nullable();
            $table->foreignId('activity_template_id')->nullable()->constrained('activity_templates')->nullOnDelete();
            $table->string('title_ar');
            $table->string('target_audience')->nullable();
            $table->unsignedInteger('required_count')->default(1);
            $table->unsignedInteger('scheduled_count')->default(0);
            $table->unsignedInteger('executed_count')->default(0);
            $table->unsignedInteger('duration_minutes')->default(30);
            $table->string('priority', 24)->default('medium');
            $table->string('period_label', 64)->nullable();
            $table->json('resources_needed')->nullable();
            $table->decimal('estimated_budget', 10, 2)->default(0);
            $table->text('success_evidence')->nullable();
            $table->json('skill_ids')->nullable();
            $table->foreignId('owner_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('operational_tasks', function (Blueprint $table): void {
            $table->id();
            $table->string('source_type', 48)->default('manual');
            $table->unsignedBigInteger('source_id')->nullable();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('educational_aspect_id')->nullable()->constrained('educational_aspects')->nullOnDelete();
            $table->string('title_ar');
            $table->text('description_ar')->nullable();
            $table->string('task_kind', 32)->default('general');
            $table->foreignId('assignee_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('assistant_person_ids')->nullable();
            $table->foreignId('reviewer_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('deputy_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('due_at')->nullable()->index();
            $table->timestamp('prep_deadline_at')->nullable();
            $table->string('priority', 24)->default('medium');
            $table->string('status', 32)->default('new')->index();
            $table->text('apology_reason')->nullable();
            $table->text('clarification_note')->nullable();
            $table->text('completion_notes')->nullable();
            $table->json('attachments')->nullable();
            $table->json('change_log')->nullable();
            $table->timestamps();

            $table->index(['source_type', 'source_id', 'task_kind'], 'ot_source_kind_idx');
        });

        Schema::create('badges', function (Blueprint $table): void {
            $table->id();
            $table->string('name_ar');
            $table->string('category', 32)->default('merit');
            $table->foreignId('age_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('curriculum_level_id')->nullable()->constrained('curriculum_levels')->nullOnDelete();
            $table->json('required_skill_ids')->nullable();
            $table->text('evidence_requirements')->nullable();
            $table->unsignedBigInteger('inventory_item_id')->nullable();
            $table->string('image_path')->nullable();
            $table->unsignedInteger('validity_days')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('ceremonies', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->string('title_ar');
            $table->string('ceremony_type', 40)->default('badges');
            $table->timestamp('scheduled_at')->nullable();
            $table->foreignId('venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->text('program_notes')->nullable();
            $table->string('status', 32)->default('planned');
            $table->timestamps();
        });

        Schema::create('promotion_nominations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('nomination_type', 40)->index();
            $table->string('target_type', 64);
            $table->unsignedBigInteger('target_id');
            $table->string('rule_version', 32)->default('1.0');
            $table->json('eligibility_snapshot')->nullable();
            $table->string('status', 32)->default('eligible')->index();
            $table->boolean('is_manual_exception')->default(false);
            $table->text('exception_reason')->nullable();
            $table->date('effective_at')->nullable();
            $table->string('delivery_status', 32)->default('pending');
            $table->foreignId('nominated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->foreignId('ceremony_id')->nullable()->constrained('ceremonies')->nullOnDelete();
            $table->timestamps();

            $table->index(['person_id', 'nomination_type', 'target_type', 'target_id'], 'pn_person_target_idx');
        });

        Schema::create('general_certificates', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('template_name', 64)->default('default');
            $table->string('certificate_type', 40)->default('participation');
            $table->string('title_ar');
            $table->string('event_name')->nullable();
            $table->string('issuer_name')->default('مجموعة أُمّة الكشفية');
            $table->date('issued_date');
            $table->string('reference_code', 48)->unique();
            $table->string('verification_token', 96)->unique();
            $table->string('status', 24)->default('active');
            $table->text('cancellation_reason')->nullable();
            $table->unsignedBigInteger('replaced_by_id')->nullable();
            $table->foreignId('issued_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('support_plans', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('reason_category', 48)->default('integration');
            $table->text('objective_description');
            $table->string('observation_source')->nullable();
            $table->text('goal_ar');
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('support_actions')->nullable();
            $table->date('review_date')->nullable();
            $table->boolean('parent_shared')->default(false);
            $table->text('outcomes')->nullable();
            $table->string('status', 32)->default('active')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('support_plans');
        Schema::dropIfExists('general_certificates');
        Schema::dropIfExists('promotion_nominations');
        Schema::dropIfExists('ceremonies');
        Schema::dropIfExists('badges');
        Schema::dropIfExists('operational_tasks');
        Schema::dropIfExists('plan_items');
        Schema::dropIfExists('plan_objectives');
        Schema::dropIfExists('educational_plans');
        Schema::dropIfExists('activity_templates');
        Schema::dropIfExists('skill_equivalencies');
        Schema::dropIfExists('skills');
        Schema::dropIfExists('curriculum_levels');
        Schema::dropIfExists('curricula');
        Schema::dropIfExists('educational_aspects');
    }
};
