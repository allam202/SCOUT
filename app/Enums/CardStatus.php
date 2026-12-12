<?php

namespace App\Enums;

enum CardStatus: string
{
    case Unissued = 'unissued';
    case Active = 'active';
    case Lost = 'lost';
    case Damaged = 'damaged';
    case Suspended = 'suspended';
    case Replaced = 'replaced';
    case Expired = 'expired';

    public function label(): string
    {
        return match ($this) {
            self::Unissued => 'غير صادرة',
            self::Active => 'نشطة',
            self::Lost => 'مفقودة',
            self::Damaged => 'تالفة',
            self::Suspended => 'موقوفة',
            self::Replaced => 'مستبدلة',
            self::Expired => 'منتهية الصلاحية',
        };
    }
}
