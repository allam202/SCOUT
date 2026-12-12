<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SystemBackup extends Model
{
    use HasFactory;

    protected $fillable = [
        'backup_name',
        'scope',
        'storage_disk',
        'file_path',
        'size_bytes',
        'checksum',
        'status',
        'excluded_notes',
        'verified_at',
        'last_restore_tested_at',
        'restore_test_report',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'verified_at' => 'datetime',
            'last_restore_tested_at' => 'datetime',
            'restore_test_report' => 'array',
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
