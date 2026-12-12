<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->string('phone', 32)->nullable()->after('email')->index();
            $table->string('status', 32)->default('active')->after('password')->index();
            $table->boolean('is_super_admin')->default(false)->after('status');
            $table->boolean('requires_mfa')->default(false)->after('is_super_admin');
            $table->timestamp('mfa_verified_at')->nullable()->after('requires_mfa');
            $table->string('accent_preference', 24)->default('burgundy')->after('mfa_verified_at');
            $table->string('motion_preference', 24)->default('full')->after('accent_preference');
            $table->string('active_portal', 32)->nullable()->after('motion_preference');
            $table->string('active_context_type', 32)->nullable()->after('active_portal');
            $table->unsignedBigInteger('active_context_id')->nullable()->after('active_context_type');
            $table->timestamp('last_login_at')->nullable()->after('active_context_id');
            $table->timestamp('contact_verified_at')->nullable()->after('last_login_at');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropColumn([
                'phone',
                'status',
                'is_super_admin',
                'requires_mfa',
                'mfa_verified_at',
                'accent_preference',
                'motion_preference',
                'active_portal',
                'active_context_type',
                'active_context_id',
                'last_login_at',
                'contact_verified_at',
            ]);
        });
    }
};
