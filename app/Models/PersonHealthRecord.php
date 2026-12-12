<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PersonHealthRecord extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'allergies',
        'dietary_needs',
        'special_needs',
        'medications_precautions',
        'emergency_contact_name',
        'emergency_contact_phone',
        'source',
        'last_reviewed_at',
        'reviewed_by',
        'pending_parent_update',
    ];

    protected function casts(): array
    {
        return [
            'last_reviewed_at' => 'datetime',
            'pending_parent_update' => 'array',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }
}
