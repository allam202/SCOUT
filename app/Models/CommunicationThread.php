<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CommunicationThread extends Model
{
    use HasFactory;

    protected $fillable = [
        'subject',
        'thread_type',
        'child_person_id',
        'unit_id',
        'initiator_user_id',
        'assigned_user_id',
        'status',
        'due_reply_at',
    ];

    protected function casts(): array
    {
        return [
            'due_reply_at' => 'datetime',
        ];
    }

    public function messages(): HasMany
    {
        return $this->hasMany(CommunicationMessage::class)->orderBy('created_at');
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'child_person_id');
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(Unit::class);
    }
}
