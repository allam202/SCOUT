<?php

namespace App\Enums;

enum AssignmentStatus: string
{
    case Draft = 'draft';
    case PendingApproval = 'pending_approval';
    case ApprovedFuture = 'approved_future';
    case Active = 'active';
    case Suspended = 'suspended';
    case Ended = 'ended';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'مسودة',
            self::PendingApproval => 'قيد الاعتماد',
            self::ApprovedFuture => 'معتمد مستقبليًا',
            self::Active => 'ساري',
            self::Suspended => 'موقوف مؤقتًا',
            self::Ended => 'منتهٍ',
            self::Cancelled => 'ملغى قبل السريان',
        };
    }
}
