<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Council extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'unit_id',
        'name_ar',
        'council_type',
        'chair_person_id',
        'secretary_person_id',
        'member_person_ids',
        'quorum_count',
        'voting_mode',
        'starts_at',
        'ends_at',
    ];

    protected function casts(): array
    {
        return [
            'member_person_ids' => 'array',
            'starts_at' => 'date',
            'ends_at' => 'date',
        ];
    }

    public function meetings(): HasMany
    {
        return $this->hasMany(CouncilMeeting::class);
    }

    public function chair(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'chair_person_id');
    }
}
