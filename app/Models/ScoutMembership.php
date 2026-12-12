<?php

namespace App\Models;

use App\Enums\MembershipStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ScoutMembership extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'season_id',
        'age_stage_id',
        'unit_id',
        'small_team_id',
        'membership_type',
        'status',
        'leave_starts_at',
        'leave_ends_at',
        'joined_at',
        'effective_from',
        'effective_to',
        'is_current',
        'reason',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'status' => MembershipStatus::class,
            'leave_starts_at' => 'date',
            'leave_ends_at' => 'date',
            'joined_at' => 'date',
            'effective_from' => 'date',
            'effective_to' => 'date',
            'is_current' => 'boolean',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function stage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'age_stage_id');
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }

    public function smallTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class);
    }
}
