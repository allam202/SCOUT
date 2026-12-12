<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TransferProposal extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'transfer_type',
        'from_stage_id',
        'from_unit_id',
        'from_team_id',
        'to_stage_id',
        'to_unit_id',
        'to_team_id',
        'reason',
        'status',
        'eligible_at',
        'effective_at',
        'deferred_until',
        'conflict_checks',
        'transition_program_notes',
        'parent_notified_at',
        'integration_followup_due_at',
        'proposed_by',
        'approved_by',
        'executed_at',
    ];

    protected function casts(): array
    {
        return [
            'eligible_at' => 'date',
            'effective_at' => 'date',
            'deferred_until' => 'date',
            'conflict_checks' => 'array',
            'parent_notified_at' => 'datetime',
            'integration_followup_due_at' => 'date',
            'executed_at' => 'datetime',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function fromStage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'from_stage_id');
    }

    public function toStage(): BelongsTo
    {
        return $this->belongsTo(AgeStage::class, 'to_stage_id');
    }

    public function fromUnit(): BelongsTo
    {
        return $this->belongsTo(Unit::class, 'from_unit_id');
    }

    public function toUnit(): BelongsTo
    {
        return $this->belongsTo(Unit::class, 'to_unit_id');
    }

    public function fromTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class, 'from_team_id');
    }

    public function toTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class, 'to_team_id');
    }
}
