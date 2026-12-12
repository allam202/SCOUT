<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RollCallRound extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_meeting_id',
        'camp_id',
        'round_name_ar',
        'group_by',
        'started_at',
        'completed_at',
        'leader_person_id',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'started_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    public function entries(): HasMany
    {
        return $this->hasMany(RollCallEntry::class);
    }

    public function meeting(): BelongsTo
    {
        return $this->belongsTo(ScoutMeeting::class, 'scout_meeting_id');
    }
}
