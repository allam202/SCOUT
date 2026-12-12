<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CampMeal extends Model
{
    use HasFactory;

    protected $fillable = [
        'camp_id',
        'day_date',
        'meal_type',
        'expected_count',
        'actual_served',
        'allergy_notes',
        'cost',
    ];

    protected function casts(): array
    {
        return [
            'day_date' => 'date',
            'cost' => 'decimal:2',
        ];
    }

    public function camp(): BelongsTo
    {
        return $this->belongsTo(Camp::class);
    }
}
