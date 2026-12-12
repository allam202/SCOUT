<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    use HasFactory;

    protected $fillable = [
        'donor_name',
        'donation_type',
        'amount',
        'description',
        'designated_purpose',
        'conditions',
        'received_at',
        'receipt_number',
        'treasury_id',
        'inventory_movement_id',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'received_at' => 'date',
        ];
    }
}
