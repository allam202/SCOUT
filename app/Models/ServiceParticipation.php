<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ServiceParticipation extends Model
{
    use HasFactory;

    protected $fillable = [
        'service_project_id',
        'person_id',
        'role_description',
        'hours',
        'approved_by',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'hours' => 'decimal:2',
            'approved_at' => 'datetime',
        ];
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(ServiceProject::class, 'service_project_id');
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }
}
