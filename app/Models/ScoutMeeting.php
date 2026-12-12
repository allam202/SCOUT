<?php

namespace App\Models;

use App\Enums\MeetingStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class ScoutMeeting extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'unit_id',
        'small_team_id',
        'meeting_type',
        'series_id',
        'title_ar',
        'venue_id',
        'location_text',
        'starts_at',
        'ends_at',
        'actual_started_at',
        'actual_ended_at',
        'leader_person_id',
        'deputy_person_id',
        'plan_item_id',
        'participants_instructions',
        'attendance_rules',
        'estimated_budget',
        'status',
        'close_summary',
        'reopen_reason',
    ];

    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'actual_started_at' => 'datetime',
            'actual_ended_at' => 'datetime',
            'attendance_rules' => 'array',
            'estimated_budget' => 'decimal:2',
            'status' => MeetingStatus::class,
            'close_summary' => 'array',
        ];
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }

    public function smallTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class);
    }

    public function venue(): BelongsTo
    {
        return $this->belongsTo(Venue::class);
    }

    public function leader(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'leader_person_id');
    }

    public function segments(): HasMany
    {
        return $this->hasMany(MeetingSegment::class)->orderBy('sort_order');
    }

    public function attendanceSession(): HasOne
    {
        return $this->hasOne(AttendanceSession::class)->latestOfMany('id');
    }

    public function rollCallRounds(): HasMany
    {
        return $this->hasMany(RollCallRound::class);
    }

    public function externalParticipants(): HasMany
    {
        return $this->hasMany(MeetingExternalParticipant::class);
    }
}
