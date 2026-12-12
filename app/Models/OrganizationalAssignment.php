<?php

namespace App\Models;

use App\Enums\AssignmentStatus;
use App\Enums\RoleKey;
use App\Enums\ScopeType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrganizationalAssignment extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'season_id',
        'title_ar',
        'role_key',
        'scope_type',
        'scope_id',
        'reports_to_assignment_id',
        'deputy_person_id',
        'starts_at',
        'ends_at',
        'status',
        'reason',
        'approved_by',
        'approved_at',
        'handover_tasks',
    ];

    protected function casts(): array
    {
        return [
            'role_key' => RoleKey::class,
            'scope_type' => ScopeType::class,
            'starts_at' => 'date',
            'ends_at' => 'date',
            'status' => AssignmentStatus::class,
            'approved_at' => 'datetime',
            'handover_tasks' => 'array',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function deputy(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'deputy_person_id');
    }

    public function reportsTo(): BelongsTo
    {
        return $this->belongsTo(self::class, 'reports_to_assignment_id');
    }
}
