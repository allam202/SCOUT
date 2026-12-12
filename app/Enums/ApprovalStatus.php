<?php

namespace App\Enums;

enum ApprovalStatus: string
{
    case Draft = 'draft';
    case Submitted = 'submitted';
    case UnderReview = 'under_review';
    case ReturnedForEdits = 'returned_for_edits';
    case Approved = 'approved';
    case Rejected = 'rejected';
    case Cancelled = 'cancelled';
    case Executed = 'executed';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'مسودة',
            self::Submitted => 'مقدم',
            self::UnderReview => 'تحت المراجعة',
            self::ReturnedForEdits => 'معاد للتعديل',
            self::Approved => 'معتمد',
            self::Rejected => 'مرفوض',
            self::Cancelled => 'ملغى',
            self::Executed => 'منفذ',
        };
    }
}
