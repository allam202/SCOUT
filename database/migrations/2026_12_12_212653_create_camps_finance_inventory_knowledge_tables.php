<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('camps', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('title_ar');
            $table->string('camp_type', 32)->default('multi_day_camp');
            $table->string('location')->nullable();
            $table->string('host_org')->nullable();
            $table->timestamp('starts_at');
            $table->timestamp('ends_at');
            $table->timestamp('registration_deadline')->nullable();
            $table->unsignedInteger('capacity')->nullable();
            $table->decimal('fee_amount', 10, 2)->default(0);
            $table->foreignId('camp_leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->text('objectives')->nullable();
            $table->text('family_instructions')->nullable();
            $table->json('allowed_stages')->nullable();
            $table->string('status', 32)->default('proposed')->index();
            $table->json('closure_report')->nullable();
            $table->timestamps();
        });

        Schema::create('camp_lodgings', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('camp_id')->constrained('camps')->cascadeOnDelete();
            $table->string('name_ar');
            $table->string('lodging_type', 24)->default('tent');
            $table->unsignedInteger('capacity');
            $table->string('allowed_gender', 24)->default('unspecified');
            $table->json('allowed_stage_ids')->nullable();
            $table->foreignId('supervisor_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('camp_transports', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('camp_id')->constrained('camps')->cascadeOnDelete();
            $table->string('vehicle_label');
            $table->unsignedInteger('capacity');
            $table->string('driver_info')->nullable();
            $table->foreignId('supervisor_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('gathering_point')->nullable();
            $table->timestamp('departure_at')->nullable();
            $table->timestamp('arrival_at')->nullable();
            $table->string('status', 24)->default('scheduled');
            $table->timestamps();
        });

        Schema::create('camp_registrations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('camp_id')->constrained('camps')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('status', 32)->default('registered')->index();
            $table->unsignedInteger('waitlist_position')->nullable();
            $table->timestamp('confirmation_deadline')->nullable();
            $table->boolean('consent_ok')->default(false);
            $table->boolean('emergency_ok')->default(false);
            $table->string('fee_status', 24)->default('unbilled');
            $table->foreignId('lodging_id')->nullable()->constrained('camp_lodgings')->nullOnDelete();
            $table->foreignId('transport_id')->nullable()->constrained('camp_transports')->nullOnDelete();
            $table->string('dietary_flag')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->unique(['camp_id', 'person_id'], 'creg_camp_person_uq');
        });

        Schema::create('camp_program_slots', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('camp_id')->constrained('camps')->cascadeOnDelete();
            $table->date('day_date');
            $table->string('starts_at', 10);
            $table->string('ends_at', 10);
            $table->string('slot_type', 32)->default('activity');
            $table->string('title_ar');
            $table->string('location')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->string('audience')->nullable();
            $table->json('tools_needed')->nullable();
            $table->text('safety_notes')->nullable();
            $table->string('status', 24)->default('planned');
            $table->timestamps();
        });

        Schema::create('camp_meals', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('camp_id')->constrained('camps')->cascadeOnDelete();
            $table->date('day_date');
            $table->string('meal_type', 24);
            $table->unsignedInteger('expected_count')->default(0);
            $table->unsignedInteger('actual_served')->default(0);
            $table->text('allergy_notes')->nullable();
            $table->decimal('cost', 10, 2)->default(0);
            $table->timestamps();
        });

        Schema::create('competitions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->foreignId('scout_meeting_id')->nullable()->constrained('scout_meetings')->nullOnDelete();
            $table->foreignId('camp_id')->nullable()->constrained('camps')->nullOnDelete();
            $table->string('title_ar');
            $table->string('category', 40)->default('teamwork');
            $table->json('criteria')->nullable();
            $table->string('tie_breaker_rule')->nullable();
            $table->string('status', 32)->default('draft');
            $table->timestamps();
        });

        Schema::create('competition_scores', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('competition_id')->constrained('competitions')->cascadeOnDelete();
            $table->foreignId('small_team_id')->constrained('small_teams')->cascadeOnDelete();
            $table->string('event_key', 64);
            $table->decimal('points', 8, 2);
            $table->json('criterion_breakdown')->nullable();
            $table->text('reason')->nullable();
            $table->foreignId('judge_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamp('scored_at')->useCurrent();
            $table->boolean('is_correction')->default(false);
            $table->unsignedBigInteger('correction_of_id')->nullable();
            $table->timestamps();

            $table->unique(['competition_id', 'small_team_id', 'event_key', 'is_correction'], 'cs_comp_team_event_uq');
        });

        Schema::create('competition_objections', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('competition_id')->constrained('competitions')->cascadeOnDelete();
            $table->foreignId('small_team_id')->constrained('small_teams')->cascadeOnDelete();
            $table->text('reason');
            $table->string('status', 24)->default('open');
            $table->text('resolution_notes')->nullable();
            $table->timestamps();
        });

        Schema::create('service_projects', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('title_ar');
            $table->foreignId('educational_aspect_id')->nullable()->constrained('educational_aspects')->nullOnDelete();
            $table->string('sdg_goal')->nullable();
            $table->string('beneficiary_group')->nullable();
            $table->text('need_description')->nullable();
            $table->text('scope')->nullable();
            $table->text('indicators')->nullable();
            $table->text('expected_outputs')->nullable();
            $table->foreignId('leader_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->date('starts_at')->nullable();
            $table->date('ends_at')->nullable();
            $table->decimal('budget_amount', 10, 2)->default(0);
            $table->string('partners')->nullable();
            $table->json('phases')->nullable();
            $table->string('status', 32)->default('proposed');
            $table->text('actual_outputs')->nullable();
            $table->timestamps();
        });

        Schema::create('service_participations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('service_project_id')->constrained('service_projects')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('role_description')->nullable();
            $table->decimal('hours', 6, 2)->default(0);
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('leader_qualifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('title_ar');
            $table->string('track_stage', 40)->default('candidate');
            $table->string('issuing_body')->nullable();
            $table->date('issued_at')->nullable();
            $table->date('expires_at')->nullable();
            $table->string('proof_path')->nullable();
            $table->string('status', 32)->default('submitted')->index();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('training_courses', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->boolean('is_external')->default(false);
            $table->string('provider')->nullable();
            $table->date('starts_at');
            $table->date('ends_at');
            $table->unsignedInteger('capacity')->nullable();
            $table->string('status', 32)->default('planned');
            $table->timestamps();
        });

        Schema::create('course_enrollments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('training_course_id')->constrained('training_courses')->cascadeOnDelete();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->string('status', 32)->default('registered');
            $table->string('certificate_path')->nullable();
            $table->timestamps();
        });

        Schema::create('councils', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('scout_group_id')->constrained('scout_groups')->cascadeOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->string('name_ar');
            $table->string('council_type', 40)->default('group_leadership');
            $table->foreignId('chair_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('secretary_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->json('member_person_ids')->nullable();
            $table->unsignedInteger('quorum_count')->default(1);
            $table->string('voting_mode', 32)->default('consensus');
            $table->date('starts_at')->nullable();
            $table->date('ends_at')->nullable();
            $table->timestamps();
        });

        Schema::create('council_meetings', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('council_id')->constrained('councils')->cascadeOnDelete();
            $table->string('title_ar');
            $table->timestamp('scheduled_at');
            $table->json('agenda')->nullable();
            $table->json('attendees')->nullable();
            $table->text('minutes_body')->nullable();
            $table->string('status', 32)->default('scheduled');
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('council_decisions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('council_meeting_id')->constrained('council_meetings')->cascadeOnDelete();
            $table->string('decision_number', 40)->unique();
            $table->string('title_ar');
            $table->text('decision_text');
            $table->text('reason')->nullable();
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->date('due_at')->nullable();
            $table->string('generated_type', 48)->nullable();
            $table->unsignedBigInteger('generated_id')->nullable();
            $table->string('status', 32)->default('open')->index();
            $table->timestamps();
        });

        Schema::create('treasuries', function (Blueprint $table): void {
            $table->id();
            $table->string('name_ar');
            $table->string('currency', 8)->default('EGP');
            $table->decimal('opening_balance', 12, 2)->default(0);
            $table->decimal('current_balance', 12, 2)->default(0);
            $table->foreignId('custodian_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('budgets', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('scope_type', 32)->default('group');
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->string('title_ar');
            $table->decimal('total_planned', 12, 2)->default(0);
            $table->decimal('total_approved', 12, 2)->default(0);
            $table->string('status', 32)->default('draft');
            $table->timestamps();
        });

        Schema::create('budget_lines', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('budget_id')->constrained('budgets')->cascadeOnDelete();
            $table->string('category_ar');
            $table->decimal('planned_amount', 12, 2)->default(0);
            $table->decimal('approved_amount', 12, 2)->default(0);
            $table->decimal('reserved_amount', 12, 2)->default(0);
            $table->decimal('spent_amount', 12, 2)->default(0);
            $table->timestamps();
        });

        Schema::create('financial_transactions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('treasury_id')->constrained('treasuries')->restrictOnDelete();
            $table->foreignId('to_treasury_id')->nullable()->constrained('treasuries')->nullOnDelete();
            $table->foreignId('budget_line_id')->nullable()->constrained('budget_lines')->nullOnDelete();
            $table->string('tx_type', 24)->index();
            $table->string('category_ar');
            $table->decimal('amount', 12, 2);
            $table->string('currency', 8)->default('EGP');
            $table->date('tx_date');
            $table->string('reference_no', 48)->nullable();
            $table->string('receipt_number', 48)->nullable()->unique();
            $table->string('counterparty')->nullable();
            $table->string('cost_center_type', 40)->nullable();
            $table->unsignedBigInteger('cost_center_id')->nullable();
            $table->string('status', 32)->default('draft')->index();
            $table->unsignedBigInteger('reversal_of_id')->nullable();
            $table->string('attachment_path')->nullable();
            $table->foreignId('submitted_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('settled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('fee_definitions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('fee_type', 32);
            $table->foreignId('age_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->string('title_ar');
            $table->decimal('amount', 10, 2);
            $table->string('currency', 8)->default('EGP');
            $table->string('recurrence', 24)->default('seasonal');
            $table->unsignedTinyInteger('due_day')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('member_dues', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('fee_definition_id')->constrained('fee_definitions')->cascadeOnDelete();
            $table->foreignId('season_id')->constrained('seasons')->cascadeOnDelete();
            $table->string('period_key', 32)->default('default');
            $table->foreignId('camp_id')->nullable()->constrained('camps')->nullOnDelete();
            $table->decimal('amount_due', 10, 2);
            $table->decimal('amount_paid', 10, 2)->default(0);
            $table->decimal('amount_exempted', 10, 2)->default(0);
            $table->date('due_date')->nullable();
            $table->string('status', 24)->default('unpaid')->index();
            $table->timestamps();

            $table->unique(['person_id', 'fee_definition_id', 'period_key'], 'md_person_fee_period_uq');
        });

        Schema::create('fee_exemptions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('member_due_id')->constrained('member_dues')->cascadeOnDelete();
            $table->string('request_type', 24)->default('exemption');
            $table->decimal('amount', 10, 2)->default(0);
            $table->text('reason');
            $table->foreignId('requested_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status', 24)->default('pending');
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('payment_submissions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('guardian_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->decimal('total_amount', 10, 2);
            $table->string('payment_method', 32)->default('bank_transfer');
            $table->string('proof_path')->nullable();
            $table->json('allocations');
            $table->string('receipt_number', 48)->nullable()->unique();
            $table->string('status', 32)->default('pending_verification')->index();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->foreignId('transaction_id')->nullable()->constrained('financial_transactions')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('donations', function (Blueprint $table): void {
            $table->id();
            $table->string('donor_name');
            $table->string('donation_type', 24)->default('cash');
            $table->decimal('amount', 12, 2)->default(0);
            $table->text('description')->nullable();
            $table->string('designated_purpose')->nullable();
            $table->text('conditions')->nullable();
            $table->date('received_at');
            $table->string('receipt_number', 48)->unique();
            $table->foreignId('treasury_id')->nullable()->constrained('treasuries')->nullOnDelete();
            $table->unsignedBigInteger('inventory_movement_id')->nullable();
            $table->timestamps();
        });

        Schema::create('purchase_requests', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('requester_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('budget_line_id')->nullable()->constrained('budget_lines')->nullOnDelete();
            $table->string('title_ar');
            $table->json('items');
            $table->text('reason');
            $table->decimal('estimated_total', 12, 2)->default(0);
            $table->string('status', 32)->default('submitted')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('transaction_id')->nullable()->constrained('financial_transactions')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('cash_advances', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('custodian_person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('treasury_id')->constrained('treasuries')->restrictOnDelete();
            $table->decimal('amount_issued', 12, 2);
            $table->decimal('amount_settled', 12, 2)->default(0);
            $table->string('purpose');
            $table->date('settlement_due_at')->nullable();
            $table->json('expense_lines')->nullable();
            $table->string('status', 32)->default('requested')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('warehouses', function (Blueprint $table): void {
            $table->id();
            $table->string('name_ar');
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->string('location')->nullable();
            $table->foreignId('custodian_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('inventory_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('warehouse_id')->constrained('warehouses')->cascadeOnDelete();
            $table->string('code', 40)->unique();
            $table->string('name_ar');
            $table->string('item_type', 32)->default('returnable');
            $table->string('unit_of_measure', 24)->default('قطعة');
            $table->unsignedInteger('qty_available')->default(0);
            $table->unsignedInteger('qty_reserved')->default(0);
            $table->unsignedInteger('qty_issued')->default(0);
            $table->unsignedInteger('qty_damaged')->default(0);
            $table->unsignedInteger('alert_threshold')->default(2);
            $table->boolean('is_safe_for_use')->default(true);
            $table->string('image_path')->nullable();
            $table->boolean('is_archived')->default(false);
            $table->timestamps();
        });

        Schema::create('inventory_movements', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('inventory_item_id')->constrained('inventory_items')->cascadeOnDelete();
            $table->foreignId('warehouse_id')->constrained('warehouses')->cascadeOnDelete();
            $table->foreignId('to_warehouse_id')->nullable()->constrained('warehouses')->nullOnDelete();
            $table->string('movement_type', 32);
            $table->integer('quantity');
            $table->string('reference_type', 64)->nullable();
            $table->unsignedBigInteger('reference_id')->nullable();
            $table->text('notes')->nullable();
            $table->foreignId('performed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('custody_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('inventory_item_id')->constrained('inventory_items')->cascadeOnDelete();
            $table->string('holder_type', 32)->default('person');
            $table->unsignedBigInteger('holder_id');
            $table->unsignedInteger('quantity');
            $table->unsignedInteger('returned_quantity')->default(0);
            $table->timestamp('issued_at')->useCurrent();
            $table->timestamp('expected_return_at')->nullable();
            $table->timestamp('returned_at')->nullable();
            $table->string('return_condition', 32)->nullable();
            $table->string('status', 32)->default('issued')->index();
            $table->foreignId('issued_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('received_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('equipment_reservations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('inventory_item_id')->constrained('inventory_items')->cascadeOnDelete();
            $table->string('reservable_type', 80);
            $table->unsignedBigInteger('reservable_id');
            $table->unsignedInteger('quantity');
            $table->timestamp('reserved_from');
            $table->timestamp('reserved_until');
            $table->string('status', 24)->default('requested')->index();
            $table->timestamps();
        });

        Schema::create('inventory_audits', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('warehouse_id')->constrained('warehouses')->cascadeOnDelete();
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->json('lines');
            $table->string('status', 24)->default('draft');
            $table->foreignId('conducted_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('equipment_maintenance', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('inventory_item_id')->constrained('inventory_items')->cascadeOnDelete();
            $table->text('issue_description');
            $table->string('status', 24)->default('reported');
            $table->decimal('repair_cost', 10, 2)->default(0);
            $table->foreignId('responsible_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->date('next_check_at')->nullable();
            $table->timestamps();
        });

        Schema::create('uniform_requests', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('person_id')->constrained('people')->cascadeOnDelete();
            $table->foreignId('inventory_item_id')->nullable()->constrained('inventory_items')->nullOnDelete();
            $table->foreignId('badge_id')->nullable()->constrained('badges')->nullOnDelete();
            $table->string('size_code', 24)->nullable();
            $table->unsignedInteger('quantity')->default(1);
            $table->string('reason', 32)->default('initial');
            $table->string('status', 32)->default('requested')->index();
            $table->timestamps();
        });

        Schema::create('library_items', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->text('description_ar')->nullable();
            $table->string('category', 40)->default('guide');
            $table->string('content_type', 40)->default('document');
            $table->string('source')->nullable();
            $table->string('author_org')->nullable();
            $table->string('version', 24)->default('1.0');
            $table->foreignId('age_stage_id')->nullable()->constrained('age_stages')->nullOnDelete();
            $table->foreignId('educational_aspect_id')->nullable()->constrained('educational_aspects')->nullOnDelete();
            $table->json('tags')->nullable();
            $table->string('file_path')->nullable();
            $table->string('external_url')->nullable();
            $table->string('visibility_scope', 32)->default('leaders_only');
            $table->string('status', 24)->default('proposed')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('archive_items', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->string('category', 40)->default('photo');
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('scout_meeting_id')->nullable()->constrained('scout_meetings')->nullOnDelete();
            $table->foreignId('camp_id')->nullable()->constrained('camps')->nullOnDelete();
            $table->string('file_path')->nullable();
            $table->json('tagged_person_ids')->nullable();
            $table->boolean('consent_verified')->default(false);
            $table->string('publish_status', 32)->default('draft');
            $table->foreignId('owner_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('announcements', function (Blueprint $table): void {
            $table->id();
            $table->string('title_ar');
            $table->text('body_ar');
            $table->string('priority', 24)->default('normal');
            $table->string('target_scope_type', 32)->default('group');
            $table->unsignedBigInteger('target_scope_id')->nullable();
            $table->string('target_portal', 32)->nullable();
            $table->boolean('requires_read_receipt')->default(false);
            $table->timestamp('publish_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->foreignId('published_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('announcement_reads', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('announcement_id')->constrained('announcements')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamp('read_at')->useCurrent();
            $table->timestamps();

            $table->unique(['announcement_id', 'user_id'], 'anr_ann_user_uq');
        });

        Schema::create('communication_threads', function (Blueprint $table): void {
            $table->id();
            $table->string('subject');
            $table->string('thread_type', 40)->default('parent_inquiry');
            $table->foreignId('child_person_id')->nullable()->constrained('people')->nullOnDelete();
            $table->foreignId('unit_id')->nullable()->constrained('units')->nullOnDelete();
            $table->foreignId('initiator_user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('assigned_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status', 24)->default('open');
            $table->timestamp('due_reply_at')->nullable();
            $table->timestamps();
        });

        Schema::create('communication_messages', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('communication_thread_id')->constrained('communication_threads')->cascadeOnDelete();
            $table->foreignId('sender_user_id')->constrained('users')->cascadeOnDelete();
            $table->text('body');
            $table->string('attachment_path')->nullable();
            $table->timestamps();
        });

        Schema::create('portal_notifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('title_ar');
            $table->text('body_ar')->nullable();
            $table->string('source_type', 48)->default('system');
            $table->unsignedBigInteger('source_id')->nullable();
            $table->string('priority', 24)->default('normal');
            $table->boolean('requires_action')->default(false);
            $table->string('action_url')->nullable();
            $table->string('dedupe_key', 120)->nullable()->index();
            $table->timestamp('read_at')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('notification_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('portal_notification_id')->nullable()->constrained('portal_notifications')->nullOnDelete();
            $table->foreignId('recipient_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('channel', 24)->default('portal');
            $table->string('reason', 80);
            $table->string('status', 32)->default('sent')->index();
            $table->timestamp('scheduled_at')->nullable();
            $table->timestamp('attempted_at')->nullable();
            $table->timestamp('read_at')->nullable();
            $table->text('error_message')->nullable();
            $table->timestamps();
        });

        Schema::create('automation_rules', function (Blueprint $table): void {
            $table->id();
            $table->string('rule_key', 64)->unique();
            $table->string('name_ar');
            $table->string('event_condition');
            $table->string('action_description');
            $table->string('recipient_role', 48);
            $table->string('stop_condition');
            $table->boolean('is_mandatory')->default(false);
            $table->boolean('is_enabled')->default(true);
            $table->json('config')->nullable();
            $table->timestamps();
        });

        Schema::create('automation_executions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('automation_rule_id')->constrained('automation_rules')->cascadeOnDelete();
            $table->string('trigger_key', 128)->unique();
            $table->json('result_summary')->nullable();
            $table->timestamp('executed_at')->useCurrent();
            $table->timestamps();
        });

        Schema::create('import_batches', function (Blueprint $table): void {
            $table->id();
            $table->string('import_type', 40);
            $table->string('mode', 24)->default('create_only');
            $table->string('file_name');
            $table->unsignedInteger('total_rows')->default(0);
            $table->unsignedInteger('valid_rows')->default(0);
            $table->unsignedInteger('error_rows')->default(0);
            $table->json('row_errors')->nullable();
            $table->json('preview_summary')->nullable();
            $table->string('status', 32)->default('preview')->index();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('import_batches');
        Schema::dropIfExists('automation_executions');
        Schema::dropIfExists('automation_rules');
        Schema::dropIfExists('notification_logs');
        Schema::dropIfExists('portal_notifications');
        Schema::dropIfExists('communication_messages');
        Schema::dropIfExists('communication_threads');
        Schema::dropIfExists('announcement_reads');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('archive_items');
        Schema::dropIfExists('library_items');
        Schema::dropIfExists('uniform_requests');
        Schema::dropIfExists('equipment_maintenance');
        Schema::dropIfExists('inventory_audits');
        Schema::dropIfExists('equipment_reservations');
        Schema::dropIfExists('custody_records');
        Schema::dropIfExists('inventory_movements');
        Schema::dropIfExists('inventory_items');
        Schema::dropIfExists('warehouses');
        Schema::dropIfExists('cash_advances');
        Schema::dropIfExists('purchase_requests');
        Schema::dropIfExists('donations');
        Schema::dropIfExists('payment_submissions');
        Schema::dropIfExists('fee_exemptions');
        Schema::dropIfExists('member_dues');
        Schema::dropIfExists('fee_definitions');
        Schema::dropIfExists('financial_transactions');
        Schema::dropIfExists('budget_lines');
        Schema::dropIfExists('budgets');
        Schema::dropIfExists('treasuries');
        Schema::dropIfExists('council_decisions');
        Schema::dropIfExists('council_meetings');
        Schema::dropIfExists('councils');
        Schema::dropIfExists('course_enrollments');
        Schema::dropIfExists('training_courses');
        Schema::dropIfExists('leader_qualifications');
        Schema::dropIfExists('service_participations');
        Schema::dropIfExists('service_projects');
        Schema::dropIfExists('competition_objections');
        Schema::dropIfExists('competition_scores');
        Schema::dropIfExists('competitions');
        Schema::dropIfExists('camp_meals');
        Schema::dropIfExists('camp_program_slots');
        Schema::dropIfExists('camp_registrations');
        Schema::dropIfExists('camp_transports');
        Schema::dropIfExists('camp_lodgings');
        Schema::dropIfExists('camps');
    }
};
