<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SessionPreparation extends Model
{
    use HasFactory;

    protected $fillable = [
        'meeting_segment_id',
        'operational_task_id',
        'objective_ar',
        'intro_notes',
        'grouping_method',
        'execution_steps',
        'tools_checklist',
        'safety_precautions',
        'alternatives',
        'evaluation_method',
        'items_to_bring',
        'readiness_blocked_reason',
        'status',
        'reviewed_by',
        'reviewed_at',
    ];

    protected function casts(): array
    {
        return [
            'tools_checklist' => 'array',
            'reviewed_at' => 'datetime',
        ];
    }

    public function segment(): BelongsTo
    {
        return $this->belongsTo(MeetingSegment::class, 'meeting_segment_id');
    }

    public function task(): BelongsTo
    {
        return $this->belongsTo(OperationalTask::class, 'operational_task_id');
    }
}
