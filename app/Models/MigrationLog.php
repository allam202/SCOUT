<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MigrationLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'migration_name',
        'app_version',
        'purpose_ar',
        'status',
        'is_reversible',
        'pre_check_report',
        'post_check_report',
        'error_message',
        'requested_by',
        'started_at',
        'finished_at',
    ];

    protected function casts(): array
    {
        return [
            'is_reversible' => 'boolean',
            'pre_check_report' => 'array',
            'post_check_report' => 'array',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }
}
