<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PortalNotification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title_ar',
        'body_ar',
        'source_type',
        'source_id',
        'priority',
        'requires_action',
        'action_url',
        'dedupe_key',
        'read_at',
        'resolved_at',
    ];

    protected function casts(): array
    {
        return [
            'requires_action' => 'boolean',
            'read_at' => 'datetime',
            'resolved_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
