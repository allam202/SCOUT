<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('migration_fingerprints', function (Blueprint $table): void {
            $table->id();
            $table->string('migration_name')->unique();
            $table->string('file_hash', 64);
            $table->unsignedBigInteger('file_size')->default(0);
            $table->unsignedInteger('last_batch')->nullable();
            $table->timestamp('migrated_at')->nullable();
            $table->timestamp('last_verified_at')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('migration_fingerprints');
    }
};
