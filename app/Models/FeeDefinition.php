<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FeeDefinition extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'fee_type',
        'age_stage_id',
        'title_ar',
        'amount',
        'currency',
        'recurrence',
        'due_day',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function stage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'age_stage_id');
    }
}
