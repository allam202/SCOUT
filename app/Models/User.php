<?php

namespace App\Models;

use App\Enums\PortalType;
use App\Enums\RoleKey;
use App\Enums\UserStatus;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'password',
        'status',
        'is_super_admin',
        'requires_mfa',
        'mfa_verified_at',
        'accent_preference',
        'motion_preference',
        'active_portal',
        'active_context_type',
        'active_context_id',
        'last_login_at',
        'contact_verified_at',
    ];

    /**
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'status' => UserStatus::class,
            'is_super_admin' => 'boolean',
            'requires_mfa' => 'boolean',
            'mfa_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'contact_verified_at' => 'datetime',
        ];
    }

    public function person(): HasOne
    {
        return $this->hasOne(Person::class);
    }

    public function roles(): HasMany
    {
        return $this->hasMany(UserRole::class);
    }

    public function activeRoles(): HasMany
    {
        $now = now();

        return $this->roles()
            ->where('is_active', true)
            ->where(function ($q) use ($now): void {
                $q->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
            })
            ->where(function ($q) use ($now): void {
                $q->whereNull('ends_at')->orWhere('ends_at', '>=', $now);
            });
    }

    public function portalNotifications(): HasMany
    {
        return $this->hasMany(PortalNotification::class);
    }

    public function isAccountActive(): bool
    {
        return $this->status === UserStatus::Active;
    }

    public function hasRole(RoleKey|string $roleKey, ?string $scopeType = null, ?int $scopeId = null): bool
    {
        $key = $roleKey instanceof RoleKey ? $roleKey->value : $roleKey;

        if ($this->is_super_admin && $key === RoleKey::SuperAdmin->value) {
            return true;
        }

        $query = $this->activeRoles()->where('role_key', $key);

        if ($scopeType !== null) {
            $query->where('scope_type', $scopeType);
        }

        if ($scopeId !== null) {
            $query->where('scope_id', $scopeId);
        }

        return $query->exists();
    }

    public function hasAnyRole(array $roleKeys): bool
    {
        $keys = array_map(
            static fn (RoleKey|string $r): string => $r instanceof RoleKey ? $r->value : $r,
            $roleKeys
        );

        if ($this->is_super_admin && in_array(RoleKey::SuperAdmin->value, $keys, true)) {
            return true;
        }

        return $this->activeRoles()->whereIn('role_key', $keys)->exists();
    }

    /**
     * @return list<PortalType>
     */
    public function availablePortals(): array
    {
        $portals = [];
        $activeRoles = $this->activeRoles()->pluck('role_key')->all();

        if ($this->is_super_admin || in_array(RoleKey::SuperAdmin->value, $activeRoles, true)) {
            $portals[] = PortalType::SuperAdmin;
        }

        if (array_intersect($activeRoles, [
            RoleKey::GroupLeader->value,
            RoleKey::Deputy->value,
            RoleKey::EducationalOfficer->value,
            RoleKey::AdminOfficer->value,
            RoleKey::FinancialOfficer->value,
            RoleKey::Quartermaster->value,
            RoleKey::SafeguardingOfficer->value,
            RoleKey::TrainingOfficer->value,
            RoleKey::MediaOfficer->value,
        ])) {
            $portals[] = PortalType::Management;
        }

        if (array_intersect($activeRoles, [
            RoleKey::GroupLeader->value,
            RoleKey::Deputy->value,
            RoleKey::EducationalOfficer->value,
            RoleKey::AdminOfficer->value,
            RoleKey::FinancialOfficer->value,
            RoleKey::Quartermaster->value,
            RoleKey::SafeguardingOfficer->value,
            RoleKey::TrainingOfficer->value,
            RoleKey::MediaOfficer->value,
            RoleKey::UnitLeader->value,
            RoleKey::AssistantLeader->value,
            RoleKey::AspectLeader->value,
            RoleKey::Trainer->value,
            RoleKey::CampLeader->value,
            RoleKey::AttendanceOfficer->value,
            RoleKey::CouncilOfficer->value,
            RoleKey::CommitteeMember->value,
        ])) {
            $portals[] = PortalType::Leader;
        }

        if (in_array(RoleKey::Parent->value, $activeRoles, true) || ($this->person && $this->person->verifiedGuardianLinks()->exists())) {
            $portals[] = PortalType::Parent;
        }

        if (array_intersect($activeRoles, [
            RoleKey::Member->value,
            RoleKey::PatrolLeader->value,
            RoleKey::PatrolDeputy->value,
        ]) || ($this->person && $this->person->currentMembership()->exists())) {
            $portals[] = PortalType::Member;
        }

        return array_values(array_unique($portals, SORT_REGULAR));
    }
}
