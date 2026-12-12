<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FeeExemption extends Model
{
    use HasFactory;

    protected $fillable = [
        'member_due_id',
        'request_type',
        'amount',
        'reason',
        'requested_by_user_id',
        'status',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
        ];
    }

    public function due(): BelongsTo
    {
        return $this->belongsTo(MemberDue::class, 'member_due_id');
    }
}
