<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Unit extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'age_stage_id',
        'venue_id',
        'name_ar',
        'code',
        'unit_type',
        'meeting_days',
        'capacity',
        'target_members',
        'target_leaders',
        'status',
        'archived_at',
    ];

    protected function casts(): array
    {
        return [
            'meeting_days' => 'array',
            'archived_at' => 'datetime',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function stage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'age_stage_id');
    }

    public function venue(): BelongsTo
    {
        return $this->belongsTo(Venue::class);
    }

    public function smallTeams(): HasMany
    {
        return $this->hasMany(SmallTeam::class);
    }

    public function memberships(): HasMany
    {
        return $this->hasMany(ScoutMembership::class);
    }

    public function currentMemberships(): HasMany
    {
        return $this->memberships()->where('is_current', true);
    }

    public function meetings(): HasMany
    {
        return $this->hasMany(ScoutMeeting::class);
    }

    public function educationalPlans(): HasMany
    {
        return $this->hasMany(EducationalPlan::class);
    }

    public function availableSeats(): ?int
    {
        if ($this->capacity === null) {
            return null;
        }

        $occupied = $this->currentMemberships()
            ->whereIn('status', ['active', 'new_applicant'])
            ->count();

        return max(0, $this->capacity - $occupied);
    }
}
