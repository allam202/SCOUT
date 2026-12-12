<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AutomationRule extends Model
{
    use HasFactory;

    protected $fillable = [
        'rule_key',
        'name_ar',
        'event_condition',
        'action_description',
        'recipient_role',
        'stop_condition',
        'is_mandatory',
        'is_enabled',
        'config',
    ];

    protected function casts(): array
    {
        return [
            'is_mandatory' => 'boolean',
            'is_enabled' => 'boolean',
            'config' => 'array',
        ];
    }

    public function executions(): HasMany
    {
        return $this->hasMany(AutomationExecution::class);
    }
}
