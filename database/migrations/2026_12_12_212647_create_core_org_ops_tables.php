<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('scout_groups', function (Blueprint $table): void {
            $table->id();
            $table->string('name_ar');
            $table->string('name_alt')->nullable();
            $table->string('logo_path')->nullable();
            $table->json('colors')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('contact_phone', 40)->nullable();
            $table->string('timezone', 64)->default('Africa/Cairo');
            $table->string('locale', 16)->default('ar');
            $table->string('calendar_display', 32)->default('gregorian_hijri');
            $table->json('default_meeting_days')->nullable();
            $table->json('age_calculation_policy')->nullable();
            $table->json('membership_statuses_config')->nullable();
            $table->json('governance_rules')->nullable();
            $table->json('public_intro')->nullable();
            $table->json('backup_policy')->nullable();
            $table->string('status', 32)->default('active');
            $table->boolean('setup_completed')->default(false);
            $table->timestamps();
        });

        Schema::create('people', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->unique()->constrained()->nullOnDelete();
            $table->string('membership_number', 40)->unique();
            $table->string('full_name_ar');
            $table->string('first_name_ar', 100);
            $table->string('gender', 24)->default('unspecified');
            $table->date('birth_date')->nullable()->index();
            $table->boolean('birth_date_complete')->default(true);
            $table->string('national_id_masked', 32)->nullable();
            $table->string('photo_path')->nullable();
            $table->string('phone', 40)->nullable()->index();
            $table->string('email')->nullable()->index();
            $table->string('address')->nullable();
            $table->string('preferred_language', 16)->default('ar');
            $table->boolean('minor_account_consent')->default(false);
            $table->json('name_history')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('user_invitations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('email')->nullable()->index();
            $table->string('phone', 40)->nullable();
            $table->string('token_hash', 128)->unique();
            $table->string('portal_scope', 40)->default('member');
            $table->timestamp('expires_at');
            $table->timestamp('accepted_at')->nullable();
            $table->foreignId('invited_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('venues', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('name_ar');
            $table->string('code', 40)->unique();
            $table->string('type', 32)->default('hq');
            $table->string('address')->nullable();
            $table->unsignedInteger('capacity')->nullable();
            $table->json('available_hours')->nullable();
            $table->text('equipment_notes')->nullable();
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->boolean('is_active')->default(true);
            $table->timestamp('maintenance_closed_until')->nullable();
            $table->timestamps();
        });

        Schema::create('departments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('name_ar');
            $table->string('code', 40)->unique();
            $table->string('type', 32)->default('permanent');
            $table->text('specialty')->nullable();
            $table->foreignId('head_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->date('starts_at')->nullable();
            $table->date('ends_at')->nullable();
            $table->boolean('auto_expire')->default(false);
            $table->string('status', 32)->default('active');
            $table->timestamps();
        });

        Schema::create('age_stages', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('name_ar');
            $table->json('alt_names')->nullable();
            $table->unsignedInteger('sort_order')->default(1);
            $table->string('color', 32)->default('#9b2343');
            $table->string('icon', 40)->nullable();
            $table->decimal('min_age', 4, 1);
            $table->decimal('max_age', 4, 1);
            $table->string('reference_date_rule', 32)->default('season_start');
            $table->string('transition_policy', 32)->default('season_start');
            $table->unsignedBigInteger('next_stage_id')->nullable();
            $table->json('allowed_unit_types')->nullable();
            $table->json('allowed_team_types')->nullable();
            $table->unsignedInteger('target_members')->nullable();
            $table->unsignedInteger('target_leaders')->nullable();
            $table->unsignedInteger('capacity')->nullable();
            $table->string('supervision_ratio', 32)->nullable();
            $table->json('safety_rules')->nullable();
            $table->string('status', 32)->default('active')->index();
            $table->timestamps();
        });

        Schema::create('units', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->foreignId('age_stage_id')->constrained('age_stages')->restrictOnDelete();
            $table->foreignId('venue_id')->nullable()->constrained('venues')->nullOnDelete();
            $table->string('name_ar');
            $table->string('code', 40)->unique();
            $table->string('unit_type', 40)->default('standard');
            $table->json('meeting_days')->nullable();
            $table->unsignedInteger('capacity')->nullable();
            $table->unsignedInteger('target_members')->nullable();
            $table->unsignedInteger('target_leaders')->nullable();
            $table->string('status', 32)->default('active')->index();
            $table->timestamp('archived_at')->nullable();
            $table->timestamps();
        });

        Schema::create('small_teams', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('unit_id')->constrained('units')->cascadeOnDelete();
            $table->string('name_ar');
            $table->string('team_type', 32)->default('patrol');
            $table->string('slogan')->nullable();
            $table->string('chant')->nullable();
            $table->string('color', 32)->nullable();
            $table->string('emblem')->nullable();
            $table->date('founded_at')->nullable();
            $table->foreignId('adult_supervisor_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('status', 32)->default('active')->index();
            $table->json('history_snapshot')->nullable();
            $table->timestamps();
        });

        Schema::create('seasons', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('name_ar');
            $table->date('starts_at');
            $table->date('ends_at');
            $table->json('terms')->nullable();
            $table->json('holidays')->nullable();
            $table->json('default_meeting_days')->nullable();
            $table->json('evaluation_dates')->nullable();
            $table->json('promotion_dates')->nullable();
            $table->string('status', 32)->default('draft')->index();
            $table->json('closure_checklist')->nullable();
            $table->timestamp('closed_at')->nullable();
            $table->foreignId('closed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('reopen_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('system_features', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 16)->unique();
            $table->string('name_ar');
            $table->text('description_ar');
            $table->string('category', 64);
            $table->boolean('is_core')->default(false);
            $table->boolean('is_unit_splittable')->default(false);
            $table->string('status', 32)->default('disabled')->index();
            $table->json('dependencies')->nullable();
            $table->json('affected_portals')->nullable();
            $table->foreignId('responsible_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->json('setup_checklist')->nullable();
            $table->json('config')->nullable();
            $table->boolean('delegated_to_group_management')->default(false);
            $table->timestamp('effective_at')->nullable();
            $table->foreignId('last_changed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('last_changed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('unit_feature_overrides', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('system_feature_id')->constrained('system_features')->cascadeOnDelete();
            $table->foreignId('unit_id')->constrained('units')->cascadeOnDelete();
            $table->boolean('is_enabled')->default(true);
            $table->timestamp('effective_at')->nullable();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['system_feature_id', 'unit_id'], 'ufo_feature_unit_uq');
        });

        Schema::create('feature_drafts', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('system_feature_id')->constrained('system_features')->cascadeOnDelete();
            $table->string('proposed_status', 32);
            $table->string('proposed_scope', 32)->default('group');
            $table->foreignId('unit_id')->nullable()->constrained('units')->cascadeOnDelete();
            $table->json('impact_report')->nullable();
            $table->timestamp('effective_at')->nullable();
            $table->string('status', 32)->default('draft');
            $table->foreignId('requested_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('setting_drafts', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->string('target_type', 64);
            $table->unsignedBigInteger('target_id')->nullable();
            $table->json('proposed_changes');
            $table->json('impact_summary')->nullable();
            $table->timestamp('effective_at')->nullable();
            $table->string('status', 32)->default('draft');
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('user_roles', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('role_key', 48)->index();
            $table->string('scope_type', 32)->default('group');
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('ends_at')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->foreignId('granted_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['user_id', 'role_key', 'scope_type', 'scope_id'], 'ur_user_role_scope_idx');
        });

        Schema::create('organizational_assignments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->string('title_ar');
            $table->string('role_key', 48)->index();
            $table->string('scope_type', 32)->default('unit');
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->unsignedBigInteger('reports_to_assignment_id')->nullable();
            $table->foreignId('deputy_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->date('starts_at');
            $table->date('ends_at')->nullable();
            $table->string('status', 32)->default('draft')->index();
            $table->text('reason')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->json('handover_tasks')->nullable();
            $table->timestamps();

            $table->index(['scope_type', 'scope_id', 'status'], 'oa_scope_status_idx');
        });

        Schema::create('audit_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('actor_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('action', 80)->index();
            $table->string('auditable_type', 120)->nullable();
            $table->unsignedBigInteger('auditable_id')->nullable();
            $table->string('scope_type', 32)->nullable();
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->text('reason')->nullable();
            $table->json('old_values')->nullable();
            $table->json('new_values')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent')->nullable();
            $table->timestamp('occurred_at')->useCurrent()->index();
            $table->timestamps();

            $table->index(['auditable_type', 'auditable_id'], 'audit_subject_idx');
        });

        Schema::create('system_backups', function (Blueprint $table): void {
            $table->id();
            $table->string('backup_name');
            $table->string('scope', 40)->default('full');
            $table->string('storage_disk', 32)->default('local');
            $table->string('file_path');
            $table->unsignedBigInteger('size_bytes')->default(0);
            $table->string('checksum', 128)->nullable();
            $table->string('status', 32)->default('verified');
            $table->text('excluded_notes')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamp('last_restore_tested_at')->nullable();
            $table->json('restore_test_report')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('system_incidents', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->string('severity', 24)->default('medium');
            $table->string('source', 64)->default('ops');
            $table->string('status', 32)->default('open')->index();
            $table->text('details')->nullable();
            $table->text('resolution_steps')->nullable();
            $table->timestamp('occurred_at')->useCurrent();
            $table->timestamp('resolved_at')->nullable();
            $table->foreignId('resolved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('migration_logs', function (Blueprint $table): void {
            $table->id();
            $table->string('migration_name');
            $table->string('app_version', 32)->default('1.1');
            $table->text('purpose_ar')->nullable();
            $table->string('status', 32)->default('executed');
            $table->boolean('is_reversible')->default(true);
            $table->json('pre_check_report')->nullable();
            $table->json('post_check_report')->nullable();
            $table->text('error_message')->nullable();
            $table->foreignId('requested_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('finished_at')->nullable();
            $table->timestamps();
        });

        Schema::create('role_preview_sessions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('admin_user_id')->constrained('users')->cascadeOnDelete();
            $table->string('preview_role_key', 48);
            $table->string('scope_type', 32)->nullable();
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->text('reason');
            $table->timestamp('started_at')->useCurrent();
            $table->timestamp('ended_at')->nullable();
            $table->timestamps();
        });

        Schema::create('scheduled_job_runs', function (Blueprint $table): void {
            $table->id();
            $table->string('job_key', 64)->index();
            $table->string('job_name_ar');
            $table->string('status', 32)->default('succeeded')->index();
            $table->json('summary')->nullable();
            $table->text('error_message')->nullable();
            $table->string('idempotency_key', 120)->nullable()->unique();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('finished_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('scheduled_job_runs');
        Schema::dropIfExists('role_preview_sessions');
        Schema::dropIfExists('migration_logs');
        Schema::dropIfExists('system_incidents');
        Schema::dropIfExists('system_backups');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('organizational_assignments');
        Schema::dropIfExists('user_roles');
        Schema::dropIfExists('setting_drafts');
        Schema::dropIfExists('feature_drafts');
        Schema::dropIfExists('unit_feature_overrides');
        Schema::dropIfExists('system_features');
        Schema::dropIfExists('seasons');
        Schema::dropIfExists('small_teams');
        Schema::dropIfExists('units');
        Schema::dropIfExists('age_stages');
        Schema::dropIfExists('departments');
        Schema::dropIfExists('venues');
        Schema::dropIfExists('user_invitations');
        Schema::dropIfExists('people');
        Schema::dropIfExists('scout_groups');
    }
};
