<?php

namespace App\Models;

use App\Enums\CardStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ScoutCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'person_id',
        'card_number',
        'qr_token',
        'nfc_uid',
        'template_style',
        'status',
        'issued_at',
        'expires_at',
        'replaced_by_card_id',
        'issued_by',
        'status_reason',
    ];

    protected function casts(): array
    {
        return [
            'status' => CardStatus::class,
            'issued_at' => 'datetime',
            'expires_at' => 'datetime',
        ];
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function isUsable(): bool
    {
        if ($this->status !== CardStatus::Active) {
            return false;
        }

        if ($this->expires_at !== null && $this->expires_at->isPast()) {
            return false;
        }

        return true;
    }
}
