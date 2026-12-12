<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AutomationExecution extends Model
{
    use HasFactory;

    protected $fillable = [
        'automation_rule_id',
        'trigger_key',
        'result_summary',
        'executed_at',
    ];

    protected function casts(): array
    {
        return [
            'result_summary' => 'array',
            'executed_at' => 'datetime',
        ];
    }
}
