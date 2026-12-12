<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CurriculumLevel extends Model
{
    use HasFactory;

    protected $fillable = [
        'curriculum_id',
        'name_ar',
        'sort_order',
        'min_tenure_days',
        'min_required_optional_count',
        'promise_law_required',
        'probation_days',
        'rules',
    ];

    protected function casts(): array
    {
        return [
            'promise_law_required' => 'boolean',
            'rules' => 'array',
        ];
    }

    public function curriculum(): BelongsTo
    {
        return $this->belongsTo(Curriculum::class);
    }

    public function skills(): HasMany
    {
        return $this->hasMany(Skill::class);
    }
}
