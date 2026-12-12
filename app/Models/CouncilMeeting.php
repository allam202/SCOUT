<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CouncilMeeting extends Model
{
    use HasFactory;

    protected $fillable = [
        'council_id',
        'title_ar',
        'scheduled_at',
        'agenda',
        'attendees',
        'minutes_body',
        'status',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'agenda' => 'array',
            'attendees' => 'array',
        ];
    }

    public function council(): BelongsTo
    {
        return $this->belongsTo(Council::class);
    }

    public function decisions(): HasMany
    {
        return $this->hasMany(CouncilDecision::class);
    }
}
