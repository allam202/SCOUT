<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SupportPlan extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'reason_category',
        'objective_description',
        'observation_source',
        'goal_ar',
        'responsible_person_id',
        'support_actions',
        'review_date',
        'parent_shared',
        'outcomes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'support_actions' => 'array',
            'review_date' => 'date',
            'parent_shared' => 'boolean',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function responsible(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'responsible_person_id');
    }
}
