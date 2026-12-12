<?php

namespace App\Models;

use App\Enums\TaskStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class OperationalTask extends Model
{
    use HasFactory;

    protected $fillable = [
        'source_type',
        'source_id',
        'unit_id',
        'educational_aspect_id',
        'title_ar',
        'description_ar',
        'task_kind',
        'assignee_person_id',
        'assistant_person_ids',
        'reviewer_person_id',
        'deputy_person_id',
        'starts_at',
        'due_at',
        'prep_deadline_at',
        'priority',
        'status',
        'apology_reason',
        'clarification_note',
        'completion_notes',
        'attachments',
        'change_log',
    ];

    protected function casts(): array
    {
        return [
            'assistant_person_ids' => 'array',
            'starts_at' => 'datetime',
            'due_at' => 'datetime',
            'prep_deadline_at' => 'datetime',
            'status' => TaskStatus::class,
            'attachments' => 'array',
            'change_log' => 'array',
        ];
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }

    public function aspect(): BelongsTo
    {
        return $this->belongsTo(EducationalAspect::class, 'educational_aspect_id');
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'assignee_person_id');
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'reviewer_person_id');
    }

    public function preparation(): HasOne
    {
        return $this->hasOne(SessionPreparation::class);
    }

    public function isOverdue(): bool
    {
        if ($this->due_at === null) {
            return false;
        }

        return $this->due_at->isPast() && ! in_array($this->status, [
            TaskStatus::ApprovedCompleted,
            TaskStatus::Cancelled,
        ], true);
    }
}
