<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Badge extends Model
{
    use HasFactory;

    protected $fillable = [
        'name_ar',
        'category',
        'age_stage_id',
        'curriculum_level_id',
        'required_skill_ids',
        'evidence_requirements',
        'inventory_item_id',
        'image_path',
        'validity_days',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'required_skill_ids' => 'array',
            'is_active' => 'boolean',
        ];
    }

    public function stage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'age_stage_id');
    }

    public function level(): BelongsTo
    {
        return $this->belongsTo(CurriculumLevel::class, 'curriculum_level_id');
    }
}
