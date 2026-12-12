<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UnitReorgDraft extends Model
{
    use HasFactory;

    protected $fillable = [
        'action_type',
        'source_ids',
        'target_snapshot',
        'member_assignments',
        'effective_at',
        'status',
        'created_by',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'source_ids' => 'array',
            'target_snapshot' => 'array',
            'member_assignments' => 'array',
            'effective_at' => 'date',
        ];
    }
}
