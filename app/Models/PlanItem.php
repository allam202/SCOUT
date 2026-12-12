<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PlanItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'educational_plan_id',
        'plan_objective_id',
        'primary_aspect_id',
        'secondary_aspect_weights',
        'activity_template_id',
        'title_ar',
        'target_audience',
        'required_count',
        'scheduled_count',
        'executed_count',
        'duration_minutes',
        'priority',
        'period_label',
        'resources_needed',
        'estimated_budget',
        'success_evidence',
        'skill_ids',
        'owner_person_id',
    ];

    protected function casts(): array
    {
        return [
            'secondary_aspect_weights' => 'array',
            'resources_needed' => 'array',
            'estimated_budget' => 'decimal:2',
            'skill_ids' => 'array',
        ];
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(EducationalPlan::class, 'educational_plan_id');
    }

    public function objective(): BelongsTo
    {
        return $this->belongsTo(PlanObjective::class, 'plan_objective_id');
    }

    public function primaryAspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'primary_aspect_id');
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'owner_person_id');
    }

    public function remainingCount(): int
    {
        return max(0, $this->required_count - $this->scheduled_count);
    }
}
