<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ScoutGroup extends Model
{
    use HasFactory;

    protected $fillable = [
        'name_ar',
        'name_alt',
        'logo_path',
        'colors',
        'contact_email',
        'contact_phone',
        'timezone',
        'locale',
        'calendar_display',
        'default_meeting_days',
        'age_calculation_policy',
        'membership_statuses_config',
        'governance_rules',
        'public_intro',
        'backup_policy',
        'status',
        'setup_completed',
    ];

    protected function casts(): array
    {
        return [
            'colors' => 'array',
            'default_meeting_days' => 'array',
            'age_calculation_policy' => 'array',
            'membership_statuses_config' => 'array',
            'governance_rules' => 'array',
            'public_intro' => 'array',
            'backup_policy' => 'array',
            'setup_completed' => 'boolean',
        ];
    }

    public function venues(): HasMany
    {
        return $this->hasMany(Venue::class);
    }

    public function departments(): HasMany
    {
        return $this->hasMany(Department::class);
    }

    public function ageStages(): HasMany
    {
        return $this->hasMany(AgeStage::class)->orderBy('sort_order');
    }

    public function units(): HasMany
    {
        return $this->hasMany(Unit::class);
    }

    public function seasons(): HasMany
    {
        return $this->hasMany(Season::class)->orderByDesc('starts_at');
    }

    public function educationalAspects(): HasMany
    {
        return $this->hasMany(EducationalAspect::class)->orderBy('sort_order');
    }

    public function activeSeason(): ?Season
    {
        return $this->seasons()->where('status', 'active')->first();
    }
}
