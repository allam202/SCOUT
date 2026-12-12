<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InventoryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'warehouse_id',
        'code',
        'name_ar',
        'item_type',
        'unit_of_measure',
        'qty_available',
        'qty_reserved',
        'qty_issued',
        'qty_damaged',
        'alert_threshold',
        'is_safe_for_use',
        'image_path',
        'is_archived',
    ];

    protected function casts(): array
    {
        return [
            'is_safe_for_use' => 'boolean',
            'is_archived' => 'boolean',
        ];
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    public function movements(): HasMany
    {
        return $this->hasMany(InventoryMovement::class);
    }

    public function custodyRecords(): HasMany
    {
        return $this->hasMany(CustodyRecord::class);
    }

    public function freeQuantity(): int
    {
        return max(0, $this->qty_available - $this->qty_reserved);
    }
}
