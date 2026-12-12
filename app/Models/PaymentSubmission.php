<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentSubmission extends Model
{
    use HasFactory;

    protected $fillable = [
        'guardian_person_id',
        'total_amount',
        'payment_method',
        'proof_path',
        'allocations',
        'receipt_number',
        'status',
        'verified_by',
        'verified_at',
        'transaction_id',
    ];

    protected function casts(): array
    {
        return [
            'total_amount' => 'decimal:2',
            'allocations' => 'array',
            'verified_at' => 'datetime',
        ];
    }

    public function guardian(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'guardian_person_id');
    }
}
