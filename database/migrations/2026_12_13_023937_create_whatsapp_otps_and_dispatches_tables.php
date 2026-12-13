<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('whatsapp_otps', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->cascadeOnDelete();
            $table->string('identifier', 180)->index();
            $table->string('phone', 40)->index();
            $table->string('purpose', 32)->index();
            $table->string('code_hash');
            $table->unsignedSmallInteger('attempts')->default(0);
            $table->timestamp('expires_at');
            $table->timestamp('used_at')->nullable();
            $table->timestamps();
        });

        Schema::create('whatsapp_dispatches', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('template_key', 64)->nullable()->index();
            $table->string('recipient_phone', 40)->index();
            $table->string('message_type', 24)->default('text');
            $table->text('message_body');
            $table->string('message_uuid', 96)->nullable()->index();
            $table->string('external_reference', 160)->nullable()->index();
            $table->string('status', 32)->default('pending')->index();
            $table->text('error_message')->nullable();
            $table->json('meta')->nullable();
            $table->timestamp('sent_at')->nullable();
            $table->timestamp('delivered_at')->nullable();
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('whatsapp_dispatches');
        Schema::dropIfExists('whatsapp_otps');
    }
};
