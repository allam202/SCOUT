<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RiskAssessment extends Model
{
    use HasFactory;

    protected $fillable = [
        'assessable_type',
        'assessable_id',
        'hazard_description',
        'exposed_groups',
        'likelihood',
        'impact',
        'mitigations',
        'responsible_person_id',
        'residual_status',
        'review_at',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'review_at' => 'date',
        ];
    }
}
