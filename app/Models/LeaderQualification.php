<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LeaderQualification extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'title_ar',
        'track_stage',
        'issuing_body',
        'issued_at',
        'expires_at',
        'proof_path',
        'status',
        'reviewed_by',
    ];

    protected function casts(): array
    {
        return [
            'issued_at' => 'date',
            'expires_at' => 'date',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }
}
