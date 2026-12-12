<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class MeetingSegment extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_meeting_id',
        'sort_order',
        'title_ar',
        'segment_type',
        'activity_template_id',
        'plan_item_id',
        'educational_aspect_id',
        'skill_ids',
        'planned_duration_minutes',
        'actual_duration_minutes',
        'leader_person_id',
        'assistant_person_ids',
        'venue_id',
        'tools_needed',
        'execution_status',
        'execution_notes',
        'started_at',
        'ended_at',
    ];

    protected function casts(): array
    {
        return [
            'skill_ids' => 'array',
            'assistant_person_ids' => 'array',
            'tools_needed' => 'array',
            'started_at' => 'datetime',
            'ended_at' => 'datetime',
        ];
    }

    public function meeting(): BelongsTo
    {
        return $this->belongsTo(ScoutMeeting::class, 'scout_meeting_id');
    }

    public function aspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'educational_aspect_id');
    }

    public function leader(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'leader_person_id');
    }

    public function planItem(): BelongsTo
    {
        return $this->belongsTo(PlanItem::class);
    }

    public function preparation(): HasOne
    {
        return $this->hasOne(SessionPreparation::class);
    }
}
