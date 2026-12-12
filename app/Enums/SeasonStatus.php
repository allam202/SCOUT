<?php

namespace App\Enums;

enum SeasonStatus: string
{
    case Draft = 'draft';
    case Ready = 'ready';
    case Active = 'active';
    case Closing = 'closing';
    case Closed = 'closed';
    case Archived = 'archived';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'مسودة',
            self::Ready => 'جاهز',
            self::Active => 'نشط',
            self::Closing => 'قيد الإغلاق',
            self::Closed => 'مغلق',
            self::Archived => 'مؤرشف',
        };
    }
}
