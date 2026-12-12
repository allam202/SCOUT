<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AttendanceSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_meeting_id',
        'camp_id',
        'meeting_segment_id',
        'opens_at',
        'closes_at',
        'late_after_minutes',
        'early_leave_before_minutes',
        'temp_code',
        'temp_code_expires_at',
        'status',
        'closed_by',
        'closed_at',
    ];

    protected function casts(): array
    {
        return [
            'opens_at' => 'datetime',
            'closes_at' => 'datetime',
            'temp_code_expires_at' => 'datetime',
            'closed_at' => 'datetime',
        ];
    }

    public function meeting(): BelongsTo
    {
        return $this->belongsTo(ScoutMeeting::class, 'scout_meeting_id');
    }

    public function records(): HasMany
    {
        return $this->hasMany(AttendanceRecord::class);
    }

    public function scanLogs(): HasMany
    {
        return $this->hasMany(AttendanceScanLog::class);
    }

    public function excuses(): HasMany
    {
        return $this->hasMany(AttendanceExcuse::class);
    }

    public function handovers(): HasMany
    {
        return $this->hasMany(ChildHandover::class);
    }
}
