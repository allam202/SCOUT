<?php

namespace App\Models;

use App\Enums\FeatureStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SystemFeature extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name_ar',
        'description_ar',
        'category',
        'is_core',
        'is_unit_splittable',
        'status',
        'dependencies',
        'affected_portals',
        'responsible_user_id',
        'setup_checklist',
        'config',
        'delegated_to_group_management',
        'effective_at',
        'last_changed_by',
        'last_changed_at',
    ];

    protected function casts(): array
    {
        return [
            'is_core' => 'boolean',
            'is_unit_splittable' => 'boolean',
            'status' => FeatureStatus::class,
            'dependencies' => 'array',
            'affected_portals' => 'array',
            'setup_checklist' => 'array',
            'config' => 'array',
            'delegated_to_group_management' => 'boolean',
            'effective_at' => 'datetime',
            'last_changed_at' => 'datetime',
        ];
    }

    public function responsibleUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'responsible_user_id');
    }

    public function unitOverrides(): HasMany
    {
        return $this->hasMany(UnitFeatureOverride::class);
    }

    public function drafts(): HasMany
    {
        return $this->hasMany(FeatureDraft::class);
    }

    public function isEnabled(?int $unitId = null): bool
    {
        if ($this->is_core) {
            return true;
        }

        if ($this->status !== FeatureStatus::Enabled) {
            return false;
        }

        if ($unitId !== null && $this->is_unit_splittable) {
            $override = $this->unitOverrides()->where('unit_id', $unitId)->first();
            if ($override !== null) {
                return $override->is_enabled;
            }
        }

        return true;
    }
}
