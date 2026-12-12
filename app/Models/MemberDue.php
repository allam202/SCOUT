<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MemberDue extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'fee_definition_id',
        'season_id',
        'period_key',
        'camp_id',
        'amount_due',
        'amount_paid',
        'amount_exempted',
        'due_date',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'amount_due' => 'decimal:2',
            'amount_paid' => 'decimal:2',
            'amount_exempted' => 'decimal:2',
            'due_date' => 'date',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function feeDefinition(): BelongsTo
    {
        return $this->belongsTo(FeeDefinition::class);
    }

    public function remainingAmount(): float
    {
        return max(0.0, (float) $this->amount_due - (float) $this->amount_paid - (float) $this->amount_exempted);
    }
}
