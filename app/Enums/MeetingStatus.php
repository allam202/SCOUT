<?php

namespace App\Enums;

enum MeetingStatus: string
{
    case Draft = 'draft';
    case UnderReview = 'under_review';
    case Approved = 'approved';
    case Scheduled = 'scheduled';
    case Ready = 'ready';
    case Running = 'running';
    case Paused = 'paused';
    case ExecutionEnded = 'execution_ended';
    case Evaluating = 'evaluating';
    case Closed = 'closed';
    case Postponed = 'postponed';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'مسودة',
            self::UnderReview => 'قيد المراجعة',
            self::Approved => 'معتمد',
            self::Scheduled => 'مجدول',
            self::Ready => 'جاهز',
            self::Running => 'جاري',
            self::Paused => 'متوقف مؤقتًا',
            self::ExecutionEnded => 'انتهى التنفيذ',
            self::Evaluating => 'قيد التقييم',
            self::Closed => 'مغلق',
            self::Postponed => 'مؤجل',
            self::Cancelled => 'ملغى',
        };
    }
}
