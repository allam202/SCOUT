<?php

namespace App\Models;

use App\Enums\AttendanceMethod;
use App\Enums\AttendanceStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AttendanceRecord extends Model
{
    use HasFactory;

    protected $fillable = [
        'attendance_session_id',
        'person_id',
        'expected',
        'status',
        'checked_in_at',
        'checked_out_at',
        'actual_minutes',
        'check_in_method',
        'check_out_method',
        'card_id_used',
        'device_id_used',
        'recorded_by',
        'correction_history',
    ];

    protected function casts(): array
    {
        return [
            'expected' => 'boolean',
            'status' => AttendanceStatus::class,
            'checked_in_at' => 'datetime',
            'checked_out_at' => 'datetime',
            'check_in_method' => AttendanceMethod::class,
            'check_out_method' => AttendanceMethod::class,
            'correction_history' => 'array',
        ];
    }

    public function session(): BelongsTo
    {
        return $this->belongsTo(AttendanceSession::class, 'attendance_session_id');
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function cardUsed(): BelongsTo
    {
        return $this->belongsTo(ScoutCard::class, 'card_id_used');
    }
}
