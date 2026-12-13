<?php

namespace App\Services;

use App\Enums\PortalType;
use App\Enums\RoleKey;
use App\Models\Person;
use App\Models\RolePreviewSession;
use App\Models\SafeguardingReport;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use Illuminate\Support\Collection;

class AuthorizationScopeService
{
    public function __construct(private FeatureRegistryService $features) {}

    /**
     * Three-condition gate (Specification Section 17):
     * 1) Feature enabled (globally & for unit if provided)
     * 2) Account has role/permission
     * 3) Record within user's scope
     */
    public function canPerform(
        User $user,
        string $featureCode,
        array $allowedRoles,
        ?string $scopeType = null,
        ?int $scopeId = null,
        ?int $unitId = null,
    ): bool {
        if (! $user->isAccountActive()) {
            return false;
        }

        if (! $this->features->isEnabled($featureCode, $unitId)) {
            return false;
        }

        if ($user->is_super_admin) {
            return true;
        }

        $roleKeys = array_map(
            static fn (RoleKey|string $r): string => $r instanceof RoleKey ? $r->value : $r,
            $allowedRoles
        );

        $roles = $user->activeRoles()->whereIn('role_key', $roleKeys)->get();

        if ($roles->isEmpty()) {
            return false;
        }

        if ($scopeType === null) {
            return true;
        }

        return $roles->contains(fn (UserRole $role): bool => $this->roleCoversScope($role, $scopeType, $scopeId));
    }

    public function roleCoversScope(UserRole $role, string $targetScopeType, ?int $targetScopeId): bool
    {
        if ($role->scope_type === 'group') {
            return true;
        }

        if ($role->scope_type === $targetScopeType && ($role->scope_id === null || $role->scope_id === $targetScopeId)) {
            return true;
        }

        if ($role->scope_type === 'stage' && $targetScopeType === 'unit' && $targetScopeId !== null) {
            $unit = Unit::find($targetScopeId);

            return $unit !== null && (int) $unit->age_stage_id === (int) $role->scope_id;
        }

        return false;
    }

    public function authorizedUnitIds(User $user): Collection
    {
        if ($user->is_super_admin || $user->hasAnyRole([RoleKey::GroupLeader, RoleKey::Deputy, RoleKey::AdminOfficer, RoleKey::EducationalOfficer])) {
            $groupRoles = $user->activeRoles()->where('scope_type', 'group')->exists();
            if ($user->is_super_admin || $groupRoles) {
                return Unit::pluck('id');
            }
        }

        $unitIds = $user->activeRoles()
            ->where('scope_type', 'unit')
            ->whereNotNull('scope_id')
            ->pluck('scope_id');

        $stageIds = $user->activeRoles()
            ->where('scope_type', 'stage')
            ->whereNotNull('scope_id')
            ->pluck('scope_id');

        if ($stageIds->isNotEmpty()) {
            $stageUnits = Unit::whereIn('age_stage_id', $stageIds)->pluck('id');
            $unitIds = $unitIds->merge($stageUnits);
        }

        return $unitIds->unique()->values();
    }

    public function canViewChildAsGuardian(User $user, Person $child): bool
    {
        if (! $this->features->isEnabled('M02')) {
            return false;
        }

        if ($user->is_super_admin) {
            return true;
        }

        $guardian = $user->person;
        if (! $guardian) {
            return false;
        }

        return $guardian->verifiedGuardianLinks()
            ->where('child_person_id', $child->id)
            ->exists();
    }

    public function canViewSafeguardingReport(User $user, SafeguardingReport $report): bool
    {
        if (! $user->isAccountActive() || session()->has('ummah_role_preview_id')) {
            return false;
        }

        if ($user->is_super_admin) {
            return true;
        }

        $personId = $user->person?->id;

        if ($personId !== null && (int) $report->subject_person_id === (int) $personId) {
            return false;
        }

        if ($user->id === $report->reporter_user_id) {
            return true;
        }

        if (! $user->hasRole(RoleKey::SafeguardingOfficer)) {
            return false;
        }

        return $personId !== null && (
            (int) $report->assigned_officer_person_id === (int) $personId
            || (int) $report->alternate_officer_person_id === (int) $personId
            || $report->assigned_officer_person_id === null
        );
    }

    public function canApproveOwnRequest(User $approver, ?int $requesterUserId, bool $separationRequired = true): bool
    {
        if (! $separationRequired || $requesterUserId === null) {
            return true;
        }

        return (int) $approver->id !== (int) $requesterUserId;
    }

    public function canAccessPortal(User $user, PortalType $portal): bool
    {
        if (! $user->isAccountActive()) {
            return false;
        }

        if ($portal === PortalType::Parent && ! $this->features->isEnabled('M02')) {
            return false;
        }

        if ($portal === PortalType::Member && ! $this->features->isEnabled('M03')) {
            return false;
        }

        if ($user->is_super_admin && session()->has('ummah_role_preview_id')) {
            $preview = RolePreviewSession::find(session('ummah_role_preview_id'));
            if ($preview && (int) $preview->admin_user_id === (int) $user->id && $preview->ended_at === null) {
                $previewRole = RoleKey::tryFrom($preview->preview_role_key);
                if ($previewRole && $previewRole->portal() === $portal) {
                    return true;
                }
            }
        }

        if ($user->is_super_admin) {
            return true;
        }

        return in_array($portal, $user->availablePortals(), true);
    }
}
