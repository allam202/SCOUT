<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('scout_memberships', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->foreignId('age_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('small_team_id')->nullable()->constrained('small_teams')->nullOnDelete();
            $table->string('membership_type', 32)->default('scout');
            $table->string('status', 32)->default('active')->index();
            $table->date('leave_starts_at')->nullable();
            $table->date('leave_ends_at')->nullable();
            $table->date('joined_at')->nullable();
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->boolean('is_current')->default(true)->index();
            $table->text('reason')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['person_id', 'is_current'], 'sm_person_current_idx');
            $table->index(['unit_id', 'is_current', 'status'], 'sm_unit_active_idx');
        });

        Schema::create('join_requests', function (Blueprint $table): void {
            $table->id();
            $table->string('applicant_name');
            $table->date('birth_date')->nullable();
            $table->string('gender', 24)->default('unspecified');
            $table->string('phone', 40)->nullable();
            $table->string('email')->nullable();
            $table->string('preferred_language', 16)->default('ar');
            $table->foreignId('preferred_venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->string('guardian_name')->nullable();
            $table->string('guardian_phone', 40)->nullable();
            $table->string('guardian_relation', 40)->nullable();
            $table->text('previous_experience')->nullable();
            $table->json('documents')->nullable();
            $table->json('consents')->nullable();
            $table->string('status', 32)->default('submitted')->index();
            $table->text('rejection_reason')->nullable();
            $table->foreignId('matched_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('assigned_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('assigned_unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->date('probation_ends_at')->nullable();
            $table->foreignId('submitted_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('guardian_links', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('guardian_person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('child_person_id')->constrained('people')->cascadeOnDelete();
            $table->string('relationship_type', 40)->default('father');
            $table->boolean('has_portal_access')->default(true);
            $table->boolean('can_view_attendance')->default(true);
            $table->boolean('can_approve_activities')->default(true);
            $table->boolean('can_pickup_child')->default(true);
            $table->boolean('can_manage_finance')->default(true);
            $table->boolean('receives_attendance_alerts')->default(true);
            $table->string('verification_status', 32)->default('pending')->index();
            $table->string('proof_document_path')->nullable();
            $table->boolean('protection_restriction')->default(false)->index();
            $table->text('restriction_notes')->nullable();
            $table->date('effective_from')->nullable();
            $table->date('effective_to')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['guardian_person_id', 'child_person_id', 'relationship_type'], 'gl_guardian_child_rel_uq');
        });

        Schema::create('person_health_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->unique()->constrained('people')->cascadeOnDelete();
            $table->text('allergies')->nullable();
            $table->text('dietary_needs')->nullable();
            $table->text('special_needs')->nullable();
            $table->text('medications_precautions')->nullable();
            $table->string('emergency_contact_name')->nullable();
            $table->string('emergency_contact_phone', 40)->nullable();
            $table->string('source', 64)->nullable();
            $table->timestamp('last_reviewed_at')->nullable();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->json('pending_parent_update')->nullable();
            $table->timestamps();
        });

        Schema::create('scout_cards', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('card_number', 48)->unique();
            $table->string('qr_token', 96)->unique();
            $table->string('nfc_uid', 64)->nullable()->unique();
            $table->string('template_style', 32)->default('obsidian');
            $table->string('status', 32)->default('active')->index();
            $table->timestamp('issued_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->unsignedBigInteger('replaced_by_card_id')->nullable();
            $table->foreignId('issued_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('status_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('attendance_devices', function (Blueprint $table): void {
            $table->id();
            $table->string('name_ar');
            $table->foreignId('venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('supported_methods')->nullable();
            $table->string('status', 32)->default('active')->index();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('last_tested_at')->nullable();
            $table->timestamps();
        });

        Schema::create('transfer_proposals', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('transfer_type', 40)->default('stage_age_transition');
            $table->foreignId('from_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('from_unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('from_team_id')->nullable()->constrained('small_teams')->nullOnDelete();
            $table->foreignId('to_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('to_unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('to_team_id')->nullable()->constrained('small_teams')->nullOnDelete();
            $table->text('reason')->nullable();
            $table->string('status', 32)->default('nominated')->index();
            $table->date('eligible_at')->nullable();
            $table->date('effective_at')->nullable();
            $table->date('deferred_until')->nullable();
            $table->json('conflict_checks')->nullable();
            $table->text('transition_program_notes')->nullable();
            $table->timestamp('parent_notified_at')->nullable();
            $table->date('integration_followup_due_at')->nullable();
            $table->foreignId('proposed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('executed_at')->nullable();
            $table->timestamps();

            $table->index(['person_id', 'transfer_type', 'status'], 'tp_person_type_status_idx');
        });

        Schema::create('unit_reorg_drafts', function (Blueprint $table): void {
            $table->id();
            $table->string('action_type', 32);
            $table->json('source_ids');
            $table->json('target_snapshot');
            $table->json('member_assignments')->nullable();
            $table->date('effective_at');
            $table->string('status', 32)->default('draft');
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('unit_reorg_drafts');
        Schema::dropIfExists('transfer_proposals');
        Schema::dropIfExists('attendance_devices');
        Schema::dropIfExists('scout_cards');
        Schema::dropIfExists('person_health_records');
        Schema::dropIfExists('guardian_links');
        Schema::dropIfExists('join_requests');
        Schema::dropIfExists('scout_memberships');
    }
};
