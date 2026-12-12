<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CampLodging extends Model
{
    use HasFactory;

    protected $fillable = [
        'camp_id',
        'name_ar',
        'lodging_type',
        'capacity',
        'allowed_gender',
        'allowed_stage_ids',
        'supervisor_person_id',
    ];

    protected function casts(): array
    {
        return [
            'allowed_stage_ids' => 'array',
        ];
    }

    public function camp(): BelongsTo
    {
        return $this->belongsTo(Camp::class);
    }

    public function registrations(): HasMany
    {
        return $this->hasMany(CampRegistration::class, 'lodging_id');
    }

    public function occupiedCount(): int
    {
        return $this->registrations()->whereIn('status', ['accepted', 'registered'])->count();
    }
}
