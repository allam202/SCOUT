<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FeatureDraft extends Model
{
    use HasFactory;

    protected $fillable = [
        'system_feature_id',
        'proposed_status',
        'proposed_scope',
        'unit_id',
        'impact_report',
        'effective_at',
        'status',
        'requested_by',
        'approved_by',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'impact_report' => 'array',
            'effective_at' => 'datetime',
            'approved_at' => 'datetime',
        ];
    }

    public function feature(): BelongsTo
    {
        return $this->belongsTo(SystemFeature::class, 'system_feature_id');
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }
}
