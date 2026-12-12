<?php

namespace App\Enums;

enum FeatureStatus: string
{
    case Disabled = 'disabled';
    case NeedsSetup = 'needs_setup';
    case Enabled = 'enabled';
    case PhasingOut = 'phasing_out';

    public function label(): string
    {
        return match ($this) {
            self::Disabled => 'معطلة',
            self::NeedsSetup => 'تحتاج إعدادًا',
            self::Enabled => 'مفعلة',
            self::PhasingOut => 'قيد الإيقاف التدريجي',
        };
    }

    public function allowsNewOperations(): bool
    {
        return $this === self::Enabled;
    }

    public function allowsSettlement(): bool
    {
        return in_array($this, [self::Enabled, self::PhasingOut, self::NeedsSetup], true);
    }
}
