<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MeetingExternalParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'scout_meeting_id',
        'camp_id',
        'name_ar',
        'role_label',
        'phone',
        'organization',
        'notes',
    ];
}
