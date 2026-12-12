<?php

namespace App\Models;

use App\Enums\SkillMasteryStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Evaluation extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'small_team_id',
        'skill_id',
        'curriculum_id',
        'meeting_segment_id',
        'evaluator_person_id',
        'evaluation_type',
        'result_status',
        'score',
        'evidence_notes',
        'evidence_path',
        'is_official',
        'approval_status',
        'approved_by',
        'approved_at',
        'previous_evaluation_id',
        'correction_reason',
    ];

    protected function casts(): array
    {
        return [
            'result_status' => SkillMasteryStatus::class,
            'score' => 'decimal:2',
            'is_official' => 'boolean',
            'approved_at' => 'datetime',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function skill(): BelongsTo
    {
        return $this->belongsTo(Skill::class);
    }

    public function evaluator(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'evaluator_person_id');
    }
}
