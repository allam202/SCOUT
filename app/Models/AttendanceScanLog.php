<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AttendanceScanLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'attendance_session_id',
        'person_id',
        'scout_card_id',
        'device_id',
        'method',
        'direction',
        'outcome',
        'scanned_at',
    ];

    protected function casts(): array
    {
        return [
            'scanned_at' => 'datetime',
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

    public function card(): BelongsTo
    {
        return $this->belongsTo(ScoutCard::class, 'scout_card_id');
    }
}
