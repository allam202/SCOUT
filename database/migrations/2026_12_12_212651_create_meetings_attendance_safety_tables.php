<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('scout_meetings', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('small_team_id')->nullable()->constrained('small_teams')->nullOnDelete();
            $table->string('meeting_type', 40)->default('unit_weekly');
            $table->string('series_id', 64)->nullable()->index();
            $table->string('title_ar');
            $table->foreignId('venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->string('location_text')->nullable();
            $table->timestamp('starts_at')->index();
            $table->timestamp('ends_at');
            $table->timestamp('actual_started_at')->nullable();
            $table->timestamp('actual_ended_at')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('deputy_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('plan_item_id')->nullable()->constrained('plan_items')->nullOnDelete();
            $table->text('participants_instructions')->nullable();
            $table->json('attendance_rules')->nullable();
            $table->decimal('estimated_budget', 10, 2)->default(0);
            $table->string('status', 32)->default('draft')->index();
            $table->json('close_summary')->nullable();
            $table->text('reopen_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('meeting_segments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_meeting_id')->constrained('scout_meetings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(1);
            $table->string('title_ar');
            $table->string('segment_type', 40)->default('training');
            $table->foreignId('activity_template_id')->nullable()->constrained('activity_templates')->nullOnDelete();
            $table->foreignId('plan_item_id')->nullable()->constrained('plan_items')->nullOnDelete();
            $table->foreignId('educational_aspect_id')->nullable()->constrained('educational_aspects')->nullOnDelete();
            $table->json('skill_ids')->nullable();
            $table->unsignedInteger('planned_duration_minutes')->default(30);
            $table->unsignedInteger('actual_duration_minutes')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('assistant_person_ids')->nullable();
            $table->foreignId('venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->json('tools_needed')->nullable();
            $table->string('execution_status', 32)->default('pending');
            $table->text('execution_notes')->nullable();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('ended_at')->nullable();
            $table->timestamps();
        });

        Schema::create('meeting_external_participants', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_meeting_id')->nullable()->constrained('scout_meetings')->cascadeOnDelete();
            $table->unsignedBigInteger('camp_id')->nullable();
            $table->string('name_ar');
            $table->string('role_label', 48)->default('guest');
            $table->string('phone', 40)->nullable();
            $table->string('organization')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('session_preparations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('meeting_segment_id')->constrained('meeting_segments')->cascadeOnDelete();
            $table->foreignId('operational_task_id')->nullable()->constrained('operational_tasks')->nullOnDelete();
            $table->text('objective_ar')->nullable();
            $table->text('intro_notes')->nullable();
            $table->string('grouping_method')->nullable();
            $table->text('execution_steps')->nullable();
            $table->json('tools_checklist')->nullable();
            $table->text('safety_precautions')->nullable();
            $table->text('alternatives')->nullable();
            $table->text('evaluation_method')->nullable();
            $table->text('items_to_bring')->nullable();
            $table->text('readiness_blocked_reason')->nullable();
            $table->string('status', 32)->default('draft');
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('evaluations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('small_team_id')->nullable()->constrained('small_teams')->nullOnDelete();
            $table->foreignId('skill_id')->constrained('skills')->cascadeOnDelete();
            $table->foreignId('curriculum_id')->nullable()->constrained('curricula')->nullOnDelete();
            $table->foreignId('meeting_segment_id')->nullable()->constrained('meeting_segments')->nullOnDelete();
            $table->foreignId('evaluator_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('evaluation_type', 32)->default('mastery');
            $table->string('result_status', 32)->default('in_training')->index();
            $table->decimal('score', 5, 2)->nullable();
            $table->text('evidence_notes')->nullable();
            $table->string('evidence_path')->nullable();
            $table->boolean('is_official')->default(true);
            $table->string('approval_status', 32)->default('draft')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->unsignedBigInteger('previous_evaluation_id')->nullable();
            $table->text('correction_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('member_skill_progress', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('skill_id')->constrained('skills')->cascadeOnDelete();
            $table->string('current_status', 32)->default('not_started');
            $table->unsignedInteger('mastery_count')->default(0);
            $table->timestamp('last_evaluated_at')->nullable();
            $table->foreignId('official_evaluation_id')->nullable()->constrained('evaluations')->nullOnDelete();
            $table->timestamps();

            $table->unique(['person_id', 'skill_id'], 'msp_person_skill_uq');
        });

        Schema::create('venue_bookings', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('venue_id')->constrained('venues')->cascadeOnDelete();
            $table->string('bookable_type', 80);
            $table->unsignedBigInteger('bookable_id');
            $table->timestamp('starts_at');
            $table->timestamp('ends_at');
            $table->text('setup_notes')->nullable();
            $table->string('status', 32)->default('approved')->index();
            $table->foreignId('booked_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['venue_id', 'starts_at', 'ends_at'], 'vb_venue_window_idx');
        });

        Schema::create('field_inspections', function (Blueprint $table): void {
            $table->id();
            $table->string('inspectable_type', 80);
            $table->unsignedBigInteger('inspectable_id');
            $table->string('template_name', 80)->default('default');
            $table->foreignId('inspector_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamp('inspected_at')->nullable();
            $table->string('status', 32)->default('pending');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['inspectable_type', 'inspectable_id'], 'fi_subject_idx');
        });

        Schema::create('inspection_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('field_inspection_id')->constrained('field_inspections')->cascadeOnDelete();
            $table->string('category', 40)->default('venue');
            $table->string('label_ar');
            $table->string('status', 32)->default('unchecked');
            $table->text('notes')->nullable();
            $table->foreignId('assigned_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamp('due_at')->nullable();
            $table->foreignId('generated_task_id')->nullable()->constrained('operational_tasks')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('attendance_sessions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_meeting_id')->nullable()->constrained('scout_meetings')->cascadeOnDelete();
            $table->unsignedBigInteger('camp_id')->nullable();
            $table->foreignId('meeting_segment_id')->nullable()->constrained('meeting_segments')->nullOnDelete();
            $table->timestamp('opens_at');
            $table->timestamp('closes_at');
            $table->unsignedInteger('late_after_minutes')->default(15);
            $table->unsignedInteger('early_leave_before_minutes')->default(15);
            $table->string('temp_code', 16)->nullable();
            $table->timestamp('temp_code_expires_at')->nullable();
            $table->string('status', 24)->default('open')->index();
            $table->foreignId('closed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('closed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('attendance_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('attendance_session_id')->constrained('attendance_sessions')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->boolean('expected')->default(true);
            $table->string('status', 32)->default('unresolved')->index();
            $table->timestamp('checked_in_at')->nullable();
            $table->timestamp('checked_out_at')->nullable();
            $table->unsignedInteger('actual_minutes')->nullable();
            $table->string('check_in_method', 32)->nullable();
            $table->string('check_out_method', 32)->nullable();
            $table->foreignId('card_id_used')->nullable()->constrained('scout_cards')->nullOnDelete();
            $table->foreignId('device_id_used')->nullable()->constrained('attendance_devices')->nullOnDelete();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->json('correction_history')->nullable();
            $table->timestamps();

            $table->unique(['attendance_session_id', 'person_id'], 'ar_session_person_uq');
        });

        Schema::create('attendance_scan_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('attendance_session_id')->constrained('attendance_sessions')->cascadeOnDelete();
            $table->foreignId('person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('scout_card_id')->nullable()->constrained('scout_cards')->nullOnDelete();
            $table->foreignId('device_id')->nullable()->constrained('attendance_devices')->nullOnDelete();
            $table->string('method', 24);
            $table->string('direction', 24)->default('in');
            $table->string('outcome', 48);
            $table->timestamp('scanned_at')->useCurrent();
            $table->timestamps();
        });

        Schema::create('attendance_excuses', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('attendance_session_id')->constrained('attendance_sessions')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('submitted_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('reason');
            $table->string('attachment_path')->nullable();
            $table->string('status', 32)->default('pending')->index();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('review_note')->nullable();
            $table->timestamps();
        });

        Schema::create('absence_followups', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->string('rule_triggered', 64);
            $table->unsignedInteger('consecutive_absences')->default(1);
            $table->string('status', 32)->default('open')->index();
            $table->json('contact_attempts')->nullable();
            $table->foreignId('assigned_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('operational_task_id')->nullable()->constrained('operational_tasks')->nullOnDelete();
            $table->foreignId('closed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('roll_call_rounds', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_meeting_id')->nullable()->constrained('scout_meetings')->cascadeOnDelete();
            $table->unsignedBigInteger('camp_id')->nullable();
            $table->string('round_name_ar');
            $table->string('group_by', 32)->default('patrol');
            $table->timestamp('started_at')->useCurrent();
            $table->timestamp('completed_at')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('status', 24)->default('open');
            $table->timestamps();
        });

        Schema::create('roll_call_entries', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('roll_call_round_id')->constrained('roll_call_rounds')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('group_label')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->timestamp('verified_at')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->unique(['roll_call_round_id', 'person_id'], 'rce_round_person_uq');
        });

        Schema::create('child_handovers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('attendance_session_id')->constrained('attendance_sessions')->cascadeOnDelete();
            $table->foreignId('child_person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('authorized_recipient_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('recipient_name');
            $table->string('verification_method', 40)->default('guardian_registry');
            $table->timestamp('handed_over_at')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('status', 32)->default('completed');
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('consent_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('child_person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('guardian_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('consent_type', 32)->index();
            $table->string('context_type', 80)->nullable();
            $table->unsignedBigInteger('context_id')->nullable();
            $table->string('status', 32)->default('pending')->index();
            $table->text('conditions')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('responded_at')->nullable();
            $table->string('proof_path')->nullable();
            $table->timestamps();

            $table->index(['child_person_id', 'consent_type', 'context_type', 'context_id'], 'cr_child_context_idx');
        });

        Schema::create('risk_assessments', function (Blueprint $table): void {
            $table->id();
            $table->string('assessable_type', 80);
            $table->unsignedBigInteger('assessable_id');
            $table->text('hazard_description');
            $table->string('exposed_groups')->nullable();
            $table->unsignedTinyInteger('likelihood')->default(2);
            $table->unsignedTinyInteger('impact')->default(2);
            $table->text('mitigations')->nullable();
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('residual_status', 32)->default('mitigated');
            $table->date('review_at')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('incident_reports', function (Blueprint $table): void {
            $table->id();
            $table->string('context_type', 80)->nullable();
            $table->unsignedBigInteger('context_id')->nullable();
            $table->string('incident_type', 48);
            $table->timestamp('occurred_at');
            $table->string('location')->nullable();
            $table->json('people_involved')->nullable();
            $table->text('immediate_actions');
            $table->string('external_notified')->nullable();
            $table->text('followup_notes')->nullable();
            $table->foreignId('reported_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('safeguarding_reports', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('reporter_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('subject_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('assigned_officer_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('alternate_officer_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('severity', 24)->default('high');
            $table->string('summary');
            $table->text('confidential_details');
            $table->string('status', 32)->default('submitted')->index();
            $table->json('access_audit')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('safeguarding_reports');
        Schema::dropIfExists('incident_reports');
        Schema::dropIfExists('risk_assessments');
        Schema::dropIfExists('consent_records');
        Schema::dropIfExists('child_handovers');
        Schema::dropIfExists('roll_call_entries');
        Schema::dropIfExists('roll_call_rounds');
        Schema::dropIfExists('absence_followups');
        Schema::dropIfExists('attendance_excuses');
        Schema::dropIfExists('attendance_scan_logs');
        Schema::dropIfExists('attendance_records');
        Schema::dropIfExists('attendance_sessions');
        Schema::dropIfExists('inspection_items');
        Schema::dropIfExists('field_inspections');
        Schema::dropIfExists('venue_bookings');
        Schema::dropIfExists('member_skill_progress');
        Schema::dropIfExists('evaluations');
        Schema::dropIfExists('session_preparations');
        Schema::dropIfExists('meeting_external_participants');
        Schema::dropIfExists('meeting_segments');
        Schema::dropIfExists('scout_meetings');
    }
};
