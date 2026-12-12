<?php

namespace App\Models;

use App\Enums\SkillMasteryStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MemberSkillProgress extends Model
{
    use HasFactory;

    protected $table = 'member_skill_progress';

    protected $fillable = [
        'person_id',
        'skill_id',
        'current_status',
        'mastery_count',
        'last_evaluated_at',
        'official_evaluation_id',
    ];

    protected function casts(): array
    {
        return [
            'current_status' => SkillMasteryStatus::class,
            'last_evaluated_at' => 'datetime',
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
}
