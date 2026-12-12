<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PurchaseRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'requester_person_id',
        'budget_line_id',
        'title_ar',
        'items',
        'reason',
        'estimated_total',
        'status',
        'approved_by',
        'transaction_id',
    ];

    protected function casts(): array
    {
        return [
            'items' => 'array',
            'estimated_total' => 'decimal:2',
        ];
    }
}
