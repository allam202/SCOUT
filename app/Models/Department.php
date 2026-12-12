<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Department extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_group_id',
        'name_ar',
        'code',
        'type',
        'specialty',
        'head_person_id',
        'starts_at',
        'ends_at',
        'auto_expire',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'starts_at' => 'date',
            'ends_at' => 'date',
            'auto_expire' => 'boolean',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(ScoutGroup::class, 'scout_group_id');
    }

    public function head(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'head_person_id');
    }
}
