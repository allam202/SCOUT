<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CampTransport extends Model
{
    use HasFactory;

    protected $fillable = [
        'camp_id',
        'vehicle_label',
        'capacity',
        'driver_info',
        'supervisor_person_id',
        'gathering_point',
        'departure_at',
        'arrival_at',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'departure_at' => 'datetime',
            'arrival_at' => 'datetime',
        ];
    }

    public function camp(): BelongsTo
    {
        return $this->belongsTo(Camp::class);
    }

    public function registrations(): HasMany
    {
        return $this->hasMany(CampRegistration::class, 'transport_id');
    }
}
