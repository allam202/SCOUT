<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SettingDraft extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'target_type',
        'target_id',
        'proposed_changes',
        'impact_summary',
        'effective_at',
        'status',
        'created_by',
        'approved_by',
        'approved_at',
        'rejection_reason',
    ];

    protected function casts(): array
    {
        return [
            'proposed_changes' => 'array',
            'impact_summary' => 'array',
            'effective_at' => 'datetime',
            'approved_at' => 'datetime',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }
}
