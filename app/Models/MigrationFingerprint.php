<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MigrationFingerprint extends Model
{
    use HasFactory;

    protected $fillable = [
        'migration_name',
        'file_hash',
        'file_size',
        'last_batch',
        'migrated_at',
        'last_verified_at',
        'verified_by',
    ];

    protected function casts(): array
    {
        return [
            'migrated_at' => 'datetime',
            'last_verified_at' => 'datetime',
        ];
    }

    public function verifier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }
}
