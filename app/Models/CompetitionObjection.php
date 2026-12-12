<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompetitionObjection extends Model
{
    use HasFactory;

    protected $fillable = [
        'competition_id',
        'small_team_id',
        'reason',
        'status',
        'resolution_notes',
    ];

    public function competition(): BelongsTo
    {
        return $this->belongsTo(Competition::class);
    }

    public function smallTeam(): BelongsTo
    {
        return $this->belongsTo(SmallTeam::class);
    }
}
