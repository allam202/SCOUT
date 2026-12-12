<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AgeStage extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'name_ar',
        'alt_names',
        'sort_order',
        'color',
        'icon',
        'min_age',
        'max_age',
        'reference_date_rule',
        'transition_policy',
        'next_stage_id',
        'allowed_unit_types',
        'allowed_team_types',
        'target_members',
        'target_leaders',
        'capacity',
        'supervision_ratio',
        'safety_rules',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'alt_names' => 'array',
            'min_age' => 'decimal:1',
            'max_age' => 'decimal:1',
            'allowed_unit_types' => 'array',
            'allowed_team_types' => 'array',
            'safety_rules' => 'array',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function nextStage(): BelongsTo
    {
        return $this->belongsTo(self::class, 'next_stage_id');
    }

    public function units(): HasMany
    {
        return $this->hasMany(Unit::class);
    }

    public function curricula(): HasMany
    {
        return $this->hasMany(Curriculum::class);
    }
}
