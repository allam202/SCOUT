<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CashAdvance extends Model
{
    use HasFactory;

    protected $fillable = [
        'custodian_person_id',
        'treasury_id',
        'amount_issued',
        'amount_settled',
        'purpose',
        'settlement_due_at',
        'expense_lines',
        'status',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'amount_issued' => 'decimal:2',
            'amount_settled' => 'decimal:2',
            'settlement_due_at' => 'date',
            'expense_lines' => 'array',
        ];
    }

    public function custodian(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'custodian_person_id');
    }
}
