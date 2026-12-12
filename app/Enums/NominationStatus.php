<?php

namespace App\Enums;

enum NominationStatus: string
{
    case Ineligible = 'ineligible';
    case NearEligible = 'near_eligible';
    case Eligible = 'eligible';
    case Nominated = 'nominated';
    case UnderReview = 'under_review';
    case NeedsCompletion = 'needs_completion';
    case Approved = 'approved';
    case Scheduled = 'scheduled';
    case Executed = 'executed';
    case Rejected = 'rejected';
    case Deferred = 'deferred';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Ineligible => 'غير مستحق',
            self::NearEligible => 'قريب',
            self::Eligible => 'مستحق',
            self::Nominated => 'مرشح',
            self::UnderReview => 'قيد المراجعة',
            self::NeedsCompletion => 'يحتاج استكمالًا',
            self::Approved => 'معتمد',
            self::Scheduled => 'مجدول للتنفيذ',
            self::Executed => 'منفذ',
            self::Rejected => 'مرفوض',
            self::Deferred => 'مؤجل',
            self::Cancelled => 'ملغى',
        };
    }
}
