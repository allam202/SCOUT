<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Skill extends Model
{
    use HasFactory;

    protected $fillable = [
        'curriculum_id',
        'curriculum_level_id',
        'educational_aspect_id',
        'code',
        'title_ar',
        'description_ar',
        'difficulty',
        'is_mandatory',
        'prerequisite_skill_id',
        'learning_steps',
        'tools_required',
        'evaluation_method',
        'required_mastery_count',
        're_evaluation_days',
        'transferable_to_next_stage',
    ];

    protected function casts(): array
    {
        return [
            'is_mandatory' => 'boolean',
            'learning_steps' => 'array',
            'tools_required' => 'array',
            'transferable_to_next_stage' => 'boolean',
        ];
    }

    public function curriculum(): BelongsTo
    {
        return $this->belongsTo(Curriculum::class);
    }

    public function level(): BelongsTo
    {
        return $this->belongsTo(CurriculumLevel::class, 'curriculum_level_id');
    }

    public function aspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'educational_aspect_id');
    }

    public function prerequisite(): BelongsTo
    {
        return $this->belongsTo(self::class, 'prerequisite_skill_id');
    }

    public function evaluations(): HasMany
    {
        return $this->hasMany(Evaluation::class);
    }
}
