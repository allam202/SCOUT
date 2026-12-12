<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EquipmentMaintenance extends Model
{
    use HasFactory;

    protected $table = 'equipment_maintenance';

    protected $fillable = [
        'inventory_item_id',
        'issue_description',
        'status',
        'repair_cost',
        'responsible_person_id',
        'next_check_at',
    ];

    protected function casts(): array
    {
        return [
            'repair_cost' => 'decimal:2',
            'next_check_at' => 'date',
        ];
    }
}
