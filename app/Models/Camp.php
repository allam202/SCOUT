<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Camp extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'title_ar',
        'camp_type',
        'location',
        'host_org',
        'starts_at',
        'ends_at',
        'registration_deadline',
        'capacity',
        'fee_amount',
        'camp_leader_person_id',
        'objectives',
        'family_instructions',
        'allowed_stages',
        'status',
        'closure_report',
    ];

    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'registration_deadline' => 'datetime',
            'fee_amount' => 'decimal:2',
            'allowed_stages' => 'array',
            'closure_report' => 'array',
        ];
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function campLeader(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'camp_leader_person_id');
    }

    public function lodgings(): HasMany
    {
        return $this->hasMany(CampLodging::class);
    }

    public function transports(): HasMany
    {
        return $this->hasMany(CampTransport::class);
    }

    public function registrations(): HasMany
    {
        return $this->hasMany(CampRegistration::class);
    }

    public function programSlots(): HasMany
    {
        return $this->hasMany(CampProgramSlot::class)->orderBy('day_date')->orderBy('starts_at');
    }

    public function meals(): HasMany
    {
        return $this->hasMany(CampMeal::class)->orderBy('day_date');
    }
}
