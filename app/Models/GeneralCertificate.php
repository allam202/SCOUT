<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GeneralCertificate extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'template_name',
        'certificate_type',
        'title_ar',
        'event_name',
        'issuer_name',
        'issued_date',
        'reference_code',
        'verification_token',
        'status',
        'cancellation_reason',
        'replaced_by_id',
        'issued_by',
    ];

    protected function casts(): array
    {
        return [
            'issued_date' => 'date',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }
}
