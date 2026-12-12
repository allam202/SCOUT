<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GuardianLink extends Model
{
    use HasFactory;

    protected $fillable = [
        'guardian_person_id',
        'child_person_id',
        'relationship_type',
        'has_portal_access',
        'can_view_attendance',
        'can_approve_activities',
        'can_pickup_child',
        'can_manage_finance',
        'receives_attendance_alerts',
        'verification_status',
        'proof_document_path',
        'protection_restriction',
        'restriction_notes',
        'effective_from',
        'effective_to',
        'verified_by',
    ];

    protected function casts(): array
    {
        return [
            'has_portal_access' => 'boolean',
            'can_view_attendance' => 'boolean',
            'can_approve_activities' => 'boolean',
            'can_pickup_child' => 'boolean',
            'can_manage_finance' => 'boolean',
            'receives_attendance_alerts' => 'boolean',
            'protection_restriction' => 'boolean',
            'effective_from' => 'date',
            'effective_to' => 'date',
        ];
    }

    public function guardian(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'guardian_person_id');
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'child_person_id');
    }

    public function isCurrentlyAuthorized(): bool
    {
        if ($this->verification_status !== 'verified' || $this->protection_restriction) {
            return false;
        }

        $today = now()->toDateString();

        if ($this->effective_from !== null && $this->effective_from->toDateString() > $today) {
            return false;
        }

        if ($this->effective_to !== null && $this->effective_to->toDateString() < $today) {
            return false;
        }

        return true;
    }
}
