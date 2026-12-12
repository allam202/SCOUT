<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AbsenceFollowup extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'unit_id',
        'rule_triggered',
        'consecutive_absences',
        'status',
        'contact_attempts',
        'assigned_person_id',
        'operational_task_id',
        'closed_by',
    ];

    protected function casts(): array
    {
        return [
            'contact_attempts' => 'array',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }
}
