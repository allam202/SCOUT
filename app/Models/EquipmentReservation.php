<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EquipmentReservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'inventory_item_id',
        'reservable_type',
        'reservable_id',
        'quantity',
        'reserved_from',
        'reserved_until',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'reserved_from' => 'datetime',
            'reserved_until' => 'datetime',
        ];
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(InventoryItem::class, 'inventory_item_id');
    }
}
