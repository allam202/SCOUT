<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EducationalAspect extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'code',
        'name_ar',
        'description_ar',
        'sub_domains',
        'target_percentage',
        'target_hours',
        'target_activities',
        'global_leader_person_id',
        'evaluation_rules',
        'color',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'sub_domains' => 'array',
            'target_percentage' => 'decimal:2',
            'target_hours' => 'decimal:2',
            'evaluation_rules' => 'array',
            'is_active' => 'boolean',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function globalLeader(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'global_leader_person_id');
    }

    public function skills(): HasMany
    {
        return $this->hasMany(Skill::class);
    }
}
