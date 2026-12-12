<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompetitionScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'competition_id',
        'small_team_id',
        'event_key',
        'points',
        'criterion_breakdown',
        'reason',
        'judge_person_id',
        'scored_at',
        'is_correction',
        'correction_of_id',
    ];

    protected function casts(): array
    {
        return [
            'points' => 'decimal:2',
            'criterion_breakdown' => 'array',
            'scored_at' => 'datetime',
            'is_correction' => 'boolean',
        ];
    }

    public function competition(): BelongsTo
    {
        return $this->belongsTo(Competition::class);
    }

    public function smallTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class);
    }
}
