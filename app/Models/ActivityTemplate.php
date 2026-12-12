<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityTemplate extends Model
{
    use HasFactory;

    protected $fillable = [
        'title_ar',
        'content_type',
        'primary_aspect_id',
        'secondary_aspects',
        'target_skill_ids',
        'age_stages',
        'min_participants',
        'max_participants',
        'duration_minutes',
        'venue_type',
        'tools_list',
        'prep_steps',
        'execution_steps',
        'closing_steps',
        'safety_criteria',
        'weather_alternatives',
        'evaluation_method',
        'leader_guide_path',
        'version',
        'status',
        'proposed_by',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'secondary_aspects' => 'array',
            'target_skill_ids' => 'array',
            'age_stages' => 'array',
            'tools_list' => 'array',
        ];
    }

    public function primaryAspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'primary_aspect_id');
    }
}
