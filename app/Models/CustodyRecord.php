<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CustodyRecord extends Model
{
    use HasFactory;

    protected $fillable = [
        'inventory_item_id',
        'holder_type',
        'holder_id',
        'quantity',
        'returned_quantity',
        'issued_at',
        'expected_return_at',
        'returned_at',
        'return_condition',
        'status',
        'issued_by',
        'received_by',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'issued_at' => 'datetime',
            'expected_return_at' => 'datetime',
            'returned_at' => 'datetime',
        ];
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(InventoryItem::class, 'inventory_item_id');
    }

    public function outstandingQuantity(): int
    {
        return max(0, $this->quantity - $this->returned_quantity);
    }
}
