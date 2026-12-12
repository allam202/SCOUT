<?php

namespace App\Enums;

enum TaskStatus: string
{
    case New = 'new';
    case AwaitingConfirmation = 'awaiting_confirmation';
    case Accepted = 'accepted';
    case InProgress = 'in_progress';
    case NeedsInfo = 'needs_info';
    case PendingReview = 'pending_review';
    case ReturnedForEdits = 'returned_for_edits';
    case ApprovedCompleted = 'approved_completed';
    case Deferred = 'deferred';
    case Cancelled = 'cancelled';
    case Blocked = 'blocked';

    public function label(): string
    {
        return match ($this) {
            self::New => 'جديدة',
            self::AwaitingConfirmation => 'بانتظار التأكيد',
            self::Accepted => 'مقبولة',
            self::InProgress => 'قيد التنفيذ',
            self::NeedsInfo => 'تحتاج معلومات',
            self::PendingReview => 'بانتظار المراجعة',
            self::ReturnedForEdits => 'معادة للتعديل',
            self::ApprovedCompleted => 'معتمدة / مكتملة',
            self::Deferred => 'مؤجلة',
            self::Cancelled => 'ملغاة',
            self::Blocked => 'متعذرة',
        };
    }
}
