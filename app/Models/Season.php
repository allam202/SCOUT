<?php

namespace App\Models;

use App\Enums\SeasonStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Season extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'name_ar',
        'starts_at',
        'ends_at',
        'terms',
        'holidays',
        'default_meeting_days',
        'evaluation_dates',
        'promotion_dates',
        'status',
        'closure_checklist',
        'closed_at',
        'closed_by',
        'reopen_reason',
    ];

    protected function casts(): array
    {
        return [
            'starts_at' => 'date',
            'ends_at' => 'date',
            'terms' => 'array',
            'holidays' => 'array',
            'default_meeting_days' => 'array',
            'evaluation_dates' => 'array',
            'promotion_dates' => 'array',
            'status' => SeasonStatus::class,
            'closure_checklist' => 'array',
            'closed_at' => 'datetime',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function plans(): HasMany
    {
        return $this->hasMany(EducationalPlan::class);
    }

    public function meetings(): HasMany
    {
        return $this->hasMany(ScoutMeeting::class);
    }

    public function camps(): HasMany
    {
        return $this->hasMany(Camp::class);
    }
}
