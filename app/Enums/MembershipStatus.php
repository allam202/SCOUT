<?php

namespace App\Enums;

enum MembershipStatus: string
{
    case NewApplicant = 'new_applicant';
    case Active = 'active';
    case TemporaryLeave = 'temporary_leave';
    case Inactive = 'inactive';
    case Withdrawn = 'withdrawn';
    case Former = 'former';
    case Alumni = 'alumni';
    case Custom = 'custom';

    public function label(): string
    {
        return match ($this) {
            self::NewApplicant => 'منتسب جديد',
            self::Active => 'نشط',
            self::TemporaryLeave => 'إجازة مؤقتة',
            self::Inactive => 'غير نشط',
            self::Withdrawn => 'منسحب',
            self::Former => 'عضو سابق',
            self::Alumni => 'خريج',
            self::Custom => 'حالة مخصصة',
        };
    }

    public function expectsAttendance(): bool
    {
        return in_array($this, [self::NewApplicant, self::Active], true);
    }
}
