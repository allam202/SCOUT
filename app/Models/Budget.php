<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Budget extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'scope_type',
        'scope_id',
        'title_ar',
        'total_planned',
        'total_approved',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'total_planned' => 'decimal:2',
            'total_approved' => 'decimal:2',
        ];
    }

    public function lines(): HasMany
    {
        return $this->hasMany(BudgetLine::class);
    }
}
