<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FinancialTransaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'treasury_id',
        'to_treasury_id',
        'budget_line_id',
        'tx_type',
        'category_ar',
        'amount',
        'currency',
        'tx_date',
        'reference_no',
        'receipt_number',
        'counterparty',
        'cost_center_type',
        'cost_center_id',
        'status',
        'reversal_of_id',
        'attachment_path',
        'submitted_by',
        'reviewed_by',
        'approved_by',
        'settled_by',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'tx_date' => 'date',
        ];
    }

    public function treasury(): BelongsTo
    {
        return $this->belongsTo(Treasury::class);
    }

    public function toTreasury(): BelongsTo
    {
        return $this->belongsTo(Treasury::class, 'to_treasury_id');
    }

    public function budgetLine(): BelongsTo
    {
        return $this->belongsTo(BudgetLine::class);
    }
}
