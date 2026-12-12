<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InventoryAudit extends Model
{
    use HasFactory;

    protected $fillable = [
        'warehouse_id',
        'season_id',
        'lines',
        'status',
        'conducted_by',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'lines' => 'array',
        ];
    }
}
