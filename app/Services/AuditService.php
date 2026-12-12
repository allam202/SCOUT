<?php

namespace App\Services;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Arr;

class AuditService
{
    /**
     * Record a sensitive system or domain action without leaking secrets or raw medical notes.
     */
    public function log(
        string $action,
        ?User $actor = null,
        ?Model $subject = null,
        ?string $reason = null,
        array $oldValues = [],
        array $newValues = [],
        ?string $scopeType = null,
        ?int $scopeId = null,
    ): AuditLog {
        $sanitizedOld = $this->sanitize($oldValues);
        $sanitizedNew = $this->sanitize($newValues);

        return AuditLog::create([
            'actor_user_id' => $actor?->id,
            'action' => $action,
            'auditable_type' => $subject ? $subject->getMorphClass() : null,
            'auditable_id' => $subject?->getKey(),
            'scope_type' => $scopeType,
            'scope_id' => $scopeId,
            'reason' => $reason,
            'old_values' => $sanitizedOld ?: null,
            'new_values' => $sanitizedNew ?: null,
            'ip_address' => app()->runningInConsole() ? '127.0.0.1' : request()->ip(),
            'user_agent' => app()->runningInConsole() ? 'console' : mb_substr((string) request()->userAgent(), 0, 250),
            'occurred_at' => now(),
        ]);
    }

    private function sanitize(array $values): array
    {
        return Arr::except($values, [
            'password',
            'remember_token',
            'confidential_details',
            'medications_precautions',
            'allergies',
            'api_key',
            'api_secret',
        ]);
    }
}
