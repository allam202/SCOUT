<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BudgetLine extends Model
{
    use HasFactory;

    protected $fillable = [
        'budget_id',
        'category_ar',
        'planned_amount',
        'approved_amount',
        'reserved_amount',
        'spent_amount',
    ];

    protected function casts(): array
    {
        return [
            'planned_amount' => 'decimal:2',
            'approved_amount' => 'decimal:2',
            'reserved_amount' => 'decimal:2',
            'spent_amount' => 'decimal:2',
        ];
    }

    public function budget(): BelongsTo
    {
        return $this->belongsTo(Budget::class);
    }

    public function remainingAmount(): float
    {
        return (float) $this->approved_amount - (float) $this->reserved_amount - (float) $this->spent_amount;
    }
}
