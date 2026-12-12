<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CouncilDecision extends Model
{
    use HasFactory;

    protected $fillable = [
        'council_meeting_id',
        'decision_number',
        'title_ar',
        'decision_text',
        'reason',
        'responsible_person_id',
        'due_at',
        'generated_type',
        'generated_id',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'due_at' => 'date',
        ];
    }

    public function councilMeeting(): BelongsTo
    {
        return $this->belongsTo(CouncilMeeting::class);
    }

    public function responsible(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'responsible_person_id');
    }
}
