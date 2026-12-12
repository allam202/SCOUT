<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Person extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'membership_number',
        'full_name_ar',
        'first_name_ar',
        'gender',
        'birth_date',
        'birth_date_complete',
        'national_id_masked',
        'photo_path',
        'phone',
        'email',
        'address',
        'preferred_language',
        'minor_account_consent',
        'name_history',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'birth_date_complete' => 'boolean',
            'minor_account_consent' => 'boolean',
            'name_history' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function memberships(): HasMany
    {
        return $this->hasMany(ScoutMembership::class)->orderByDesc('effective_from');
    }

    public function currentMembership(): HasOne
    {
        return $this->hasOne(ScoutMembership::class)->where('is_current', true)->latestOfMany('id');
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(OrganizationalAssignment::class)->orderByDesc('starts_at');
    }

    public function activeAssignments(): HasMany
    {
        return $this->assignments()->where('status', 'active');
    }

    public function healthRecord(): HasOne
    {
        return $this->hasOne(PersonHealthRecord::class);
    }

    public function scoutCards(): HasMany
    {
        return $this->hasMany(ScoutCard::class)->orderByDesc('issued_at');
    }

    public function activeCard(): HasOne
    {
        return $this->hasOne(ScoutCard::class)->where('status', 'active')->latestOfMany('id');
    }

    public function guardianLinksAsGuardian(): HasMany
    {
        return $this->hasMany(GuardianLink::class, 'guardian_person_id');
    }

    public function verifiedGuardianLinks(): HasMany
    {
        $today = now()->toDateString();

        return $this->guardianLinksAsGuardian()
            ->where('verification_status', 'verified')
            ->where('protection_restriction', false)
            ->where('has_portal_access', true)
            ->where(function ($q) use ($today): void {
                $q->whereNull('effective_from')->orWhereDate('effective_from', '<=', $today);
            })
            ->where(function ($q) use ($today): void {
                $q->whereNull('effective_to')->orWhereDate('effective_to', '>=', $today);
            });
    }

    public function guardianLinksAsChild(): HasMany
    {
        return $this->hasMany(GuardianLink::class, 'child_person_id');
    }

    public function evaluations(): HasMany
    {
        return $this->hasMany(Evaluation::class);
    }

    public function skillProgress(): HasMany
    {
        return $this->hasMany(MemberSkillProgress::class);
    }

    public function promotionNominations(): HasMany
    {
        return $this->hasMany(PromotionNomination::class);
    }

    public function transferProposals(): HasMany
    {
        return $this->hasMany(TransferProposal::class);
    }

    public function memberDues(): HasMany
    {
        return $this->hasMany(MemberDue::class);
    }

    public function certificates(): HasMany
    {
        return $this->hasMany(GeneralCertificate::class);
    }

    public function supportPlans(): HasMany
    {
        return $this->hasMany(SupportPlan::class);
    }

    public function leaderQualifications(): HasMany
    {
        return $this->hasMany(LeaderQualification::class);
    }

    public function ageAt(?Carbon $referenceDate = null): ?float
    {
        if (! $this->birth_date || ! $this->birth_date_complete) {
            return null;
        }

        $ref = $referenceDate ?? now();

        return round($this->birth_date->diffInDays($ref) / 365.25, 2);
    }

    public function isMinor(?Carbon $referenceDate = null): bool
    {
        $age = $this->ageAt($referenceDate);

        if ($age === null) {
            return true;
        }

        return $age < 18.0;
    }
}
