<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChildHandover extends Model
{
    use HasFactory;

    protected $fillable = [
        'attendance_session_id',
        'child_person_id',
        'authorized_recipient_person_id',
        'recipient_name',
        'verification_method',
        'handed_over_at',
        'leader_person_id',
        'status',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'handed_over_at' => 'datetime',
        ];
    }

    public function session(): BelongsTo
    {
        return $this->belongsTo(AttendanceSession::class, 'attendance_session_id');
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'child_person_id');
    }
}
