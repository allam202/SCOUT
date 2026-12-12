<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NotificationLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'portal_notification_id',
        'recipient_user_id',
        'channel',
        'reason',
        'status',
        'scheduled_at',
        'attempted_at',
        'read_at',
        'error_message',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'attempted_at' => 'datetime',
            'read_at' => 'datetime',
        ];
    }
}
