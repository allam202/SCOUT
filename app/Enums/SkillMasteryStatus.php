<?php

namespace App\Enums;

enum SkillMasteryStatus: string
{
    case NotStarted = 'not_started';
    case Exposed = 'exposed';
    case InTraining = 'in_training';
    case NeedsPractice = 'needs_practice';
    case ReadyForEval = 'ready_for_eval';
    case Mastered = 'mastered';
    case NeedsReeval = 'needs_reeval';
    case NotApplicable = 'not_applicable';

    public function label(): string
    {
        return match ($this) {
            self::NotStarted => 'لم تبدأ',
            self::Exposed => 'تعرض للمحتوى',
            self::InTraining => 'تحت التدريب',
            self::NeedsPractice => 'تحتاج ممارسة',
            self::ReadyForEval => 'جاهزة للتقييم',
            self::Mastered => 'متقنة',
            self::NeedsReeval => 'تحتاج إعادة تقييم',
            self::NotApplicable => 'غير منطبقة',
        };
    }
}
