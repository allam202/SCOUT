<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ScheduledJobRun extends Model
{
    use HasFactory;

    protected $fillable = [
        'job_key',
        'job_name_ar',
        'status',
        'summary',
        'error_message',
        'idempotency_key',
        'started_at',
        'finished_at',
    ];

    protected function casts(): array
    {
        return [
            'summary' => 'array',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }
}
