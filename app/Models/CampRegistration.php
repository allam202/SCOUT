<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CampRegistration extends Model
{
    use HasFactory;

    protected $fillable = [
        'camp_id',
        'person_id',
        'status',
        'waitlist_position',
        'confirmation_deadline',
        'consent_ok',
        'emergency_ok',
        'fee_status',
        'lodging_id',
        'transport_id',
        'dietary_flag',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'confirmation_deadline' => 'datetime',
            'consent_ok' => 'boolean',
            'emergency_ok' => 'boolean',
        ];
    }

    public function camp(): BelongsTo
    {
        return $this->belongsTo(Camp::class);
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function lodging(): BelongsTo
    {
        return $this->belongsTo(CampLodging::class, 'lodging_id');
    }

    public function transport(): BelongsTo
    {
        return $this->belongsTo(CampTransport::class, 'transport_id');
    }
}
