<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ServiceProject extends Model
{
    use HasFactory;

    protected $fillable = [
        'season_id',
        'title_ar',
        'educational_aspect_id',
        'sdg_goal',
        'beneficiary_group',
        'need_description',
        'scope',
        'indicators',
        'expected_outputs',
        'leader_person_id',
        'starts_at',
        'ends_at',
        'budget_amount',
        'partners',
        'phases',
        'status',
        'actual_outputs',
    ];

    protected function casts(): array
    {
        return [
            'starts_at' => 'date',
            'ends_at' => 'date',
            'budget_amount' => 'decimal:2',
            'phases' => 'array',
        ];
    }

    public function season(): BelongsTo
    {
        return $this->belongsTo(Season::class);
    }

    public function participations(): HasMany
    {
        return $this->hasMany(ServiceParticipation::class);
    }
}
