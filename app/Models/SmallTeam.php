<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SmallTeam extends Model
{
    use HasFactory;

    protected $fillable = [
        'unit_id',
        'name_ar',
        'team_type',
        'slogan',
        'chant',
        'color',
        'emblem',
        'founded_at',
        'adult_supervisor_person_id',
        'status',
        'history_snapshot',
    ];

    protected function casts(): array
    {
        return [
            'founded_at' => 'date',
            'history_snapshot' => 'array',
        ];
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }

    public function adultSupervisor(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'adult_supervisor_person_id');
    }

    public function currentMemberships(): HasMany
    {
        return $this->hasMany(ScoutMembership::class)->where('is_current', true);
    }

    public function competitionScores(): HasMany
    {
        return $this->hasMany(CompetitionScore::class);
    }
}
