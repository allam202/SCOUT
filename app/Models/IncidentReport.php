<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class IncidentReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'context_type',
        'context_id',
        'incident_type',
        'occurred_at',
        'location',
        'people_involved',
        'immediate_actions',
        'external_notified',
        'followup_notes',
        'reported_by',
    ];

    protected function casts(): array
    {
        return [
            'occurred_at' => 'datetime',
            'people_involved' => 'array',
        ];
    }
}
