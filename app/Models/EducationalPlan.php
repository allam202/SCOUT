<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EducationalPlan extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'level',
        'parent_plan_id',
        'age_stage_id',
        'unit_id',
        'title_ar',
        'version',
        'available_hours',
        'meeting_count',
        'meeting_duration_minutes',
        'aspect_weights',
        'status',
        'review_comments',
        'owner_person_id',
        'approved_by',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'available_hours' => 'decimal:2',
            'aspect_weights' => 'array',
            'approved_at' => 'datetime',
        ];
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }

    public function stage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'age_stage_id');
    }

    public function parentPlan(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_plan_id');
    }

    public function objectives(): HasMany
    {
        return $this->hasMany(PlanObjective::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(PlanItem::class);
    }
}
