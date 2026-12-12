<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AttendanceDevice extends Model
{
    use HasFactory;

    protected $fillable = [
        'name_ar',
        'venue_id',
        'responsible_person_id',
        'supported_methods',
        'status',
        'last_used_at',
        'last_tested_at',
    ];

    protected function casts(): array
    {
        return [
            'supported_methods' => 'array',
            'last_used_at' => 'datetime',
            'last_tested_at' => 'datetime',
        ];
    }

    public function venue(): BelongsTo
    {
        return $this->belongsTo(Venue::class);
    }

    public function responsiblePerson(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'responsible_person_id');
    }
}
