<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CampProgramSlot extends Model
{
    use HasFactory;

    protected $fillable = [
        'camp_id',
        'day_date',
        'starts_at',
        'ends_at',
        'slot_type',
        'title_ar',
        'location',
        'leader_person_id',
        'audience',
        'tools_needed',
        'safety_notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'day_date' => 'date',
            'tools_needed' => 'array',
        ];
    }

    public function camp(): BelongsTo
    {
        return $this->belongsTo(Camp::class);
    }
}
