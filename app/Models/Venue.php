<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Venue extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'name_ar',
        'code',
        'type',
        'address',
        'capacity',
        'available_hours',
        'equipment_notes',
        'responsible_person_id',
        'is_active',
        'maintenance_closed_until',
    ];

    protected function casts(): array
    {
        return [
            'available_hours' => 'array',
            'is_active' => 'boolean',
            'maintenance_closed_until' => 'datetime',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function responsiblePerson(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'responsible_person_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(VenueBooking::class);
    }
}
