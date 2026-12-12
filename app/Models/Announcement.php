<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Announcement extends Model
{
    use HasFactory;

    protected $fillable = [
        'title_ar',
        'body_ar',
        'priority',
        'target_scope_type',
        'target_scope_id',
        'target_portal',
        'requires_read_receipt',
        'publish_at',
        'expires_at',
        'published_by',
    ];

    protected function casts(): array
    {
        return [
            'requires_read_receipt' => 'boolean',
            'publish_at' => 'datetime',
            'expires_at' => 'datetime',
        ];
    }

    public function reads(): HasMany
    {
        return $this->hasMany(AnnouncementRead::class);
    }
}
