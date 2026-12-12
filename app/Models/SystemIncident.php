<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SystemIncident extends Model
{
    use HasFactory;

    protected $fillable = [
        'title_ar',
        'severity',
        'source',
        'status',
        'details',
        'resolution_steps',
        'occurred_at',
        'resolved_at',
        'resolved_by',
    ];

    protected function casts(): array
    {
        return [
            'occurred_at' => 'datetime',
            'resolved_at' => 'datetime',
        ];
    }
}
