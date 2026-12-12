<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JoinRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'applicant_name',
        'birth_date',
        'gender',
        'phone',
        'email',
        'preferred_language',
        'preferred_venue_id',
        'guardian_name',
        'guardian_phone',
        'guardian_relation',
        'previous_experience',
        'documents',
        'consents',
        'status',
        'rejection_reason',
        'matched_person_id',
        'assigned_stage_id',
        'assigned_unit_id',
        'probation_ends_at',
        'submitted_by_user_id',
        'reviewed_by',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'documents' => 'array',
            'consents' => 'array',
            'probation_ends_at' => 'date',
        ];
    }

    public function preferredVenue(): BelongsTo
    {
        return $this->belongsTo(Venue::class, 'preferred_venue_id');
    }

    public function matchedPerson(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'matched_person_id');
    }

    public function assignedStage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'assigned_stage_id');
    }

    public function assignedUnit(): BelongsTo
    {
        return $this->belongsTo(Unit::class, 'assigned_unit_id');
    }
}
