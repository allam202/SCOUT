<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PlanObjective extends Model
{
    use HasFactory;

    protected $fillable = [
        'educational_plan_id',
        'parent_objective_id',
        'educational_aspect_id',
        'title_ar',
        'indicator_ar',
        'target_value',
        'measurement_unit',
        'period_label',
        'owner_person_id',
    ];

    protected function casts(): array
    {
        return [
            'target_value' => 'decimal:2',
        ];
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(EducationalPlan::class, 'educational_plan_id');
    }

    public function aspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'educational_aspect_id');
    }

    public function items(): HasMany
    {
        return $this->hasMany(PlanItem::class);
    }
}
