<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ArchiveItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'title_ar',
        'category',
        'season_id',
        'unit_id',
        'scout_meeting_id',
        'camp_id',
        'file_path',
        'tagged_person_ids',
        'consent_verified',
        'publish_status',
        'owner_user_id',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'tagged_person_ids' => 'array',
            'consent_verified' => 'boolean',
        ];
    }
}
