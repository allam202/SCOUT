<?php

namespace App\Models;

use App\Enums\NominationStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PromotionNomination extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'nomination_type',
        'target_type',
        'target_id',
        'rule_version',
        'eligibility_snapshot',
        'status',
        'is_manual_exception',
        'exception_reason',
        'effective_at',
        'delivery_status',
        'nominated_by',
        'reviewed_by',
        'approved_by',
        'approved_at',
        'ceremony_id',
    ];

    protected function casts(): array
    {
        return [
            'eligibility_snapshot' => 'array',
            'status' => NominationStatus::class,
            'is_manual_exception' => 'boolean',
            'effective_at' => 'date',
            'approved_at' => 'datetime',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function ceremony(): BelongsTo
    {
        return $this->belongsTo(Ceremony::class);
    }
}
