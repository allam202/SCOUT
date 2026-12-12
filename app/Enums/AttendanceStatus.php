<?php

namespace App\Enums;

enum AttendanceStatus: string
{
    case PresentOnTime = 'present_on_time';
    case Late = 'late';
    case AbsentExcused = 'absent_excused';
    case AbsentUnexcused = 'absent_unexcused';
    case LeftEarly = 'left_early';
    case PartiallyPresent = 'partially_present';
    case Exempt = 'exempt';
    case Unresolved = 'unresolved';

    public function label(): string
    {
        return match ($this) {
            self::PresentOnTime => 'حاضر في الوقت',
            self::Late => 'متأخر',
            self::AbsentExcused => 'غائب بعذر',
            self::AbsentUnexcused => 'غائب بدون عذر',
            self::LeftEarly => 'غادر مبكرًا',
            self::PartiallyPresent => 'حاضر جزئيًا',
            self::Exempt => 'معفى / غير مطلوب',
            self::Unresolved => 'غير محسوم',
        };
    }

    public function countsAsPresent(): bool
    {
        return in_array($this, [
            self::PresentOnTime,
            self::Late,
            self::LeftEarly,
            self::PartiallyPresent,
        ], true);
    }
}
