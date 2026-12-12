<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SafeguardingReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'reporter_user_id',
        'subject_person_id',
        'assigned_officer_person_id',
        'alternate_officer_person_id',
        'severity',
        'summary',
        'confidential_details',
        'status',
        'access_audit',
    ];

    protected $hidden = [
        'confidential_details',
    ];

    protected function casts(): array
    {
        return [
            'confidential_details' => 'encrypted',
            'access_audit' => 'array',
        ];
    }

    public function reporter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reporter_user_id');
    }

    public function subjectPerson(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'subject_person_id');
    }

    public function assignedOfficer(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'assigned_officer_person_id');
    }
}
