<?php

namespace App\Enums;

enum ScopeType: string
{
    case Group = 'group';
    case Department = 'department';
    case Stage = 'stage';
    case Unit = 'unit';
    case SmallTeam = 'small_team';
    case Activity = 'activity';
    case Camp = 'camp';
    case Council = 'council';
    case Person = 'person';

    public function label(): string
    {
        return match ($this) {
            self::Group => 'المجموعة',
            self::Department => 'إدارة / لجنة',
            self::Stage => 'مرحلة',
            self::Unit => 'وحدة',
            self::SmallTeam => 'فريق صغير / طليعة',
            self::Activity => 'نشاط / اجتماع',
            self::Camp => 'معسكر / رحلة',
            self::Council => 'مجلس',
            self::Person => 'فرد',
        };
    }
}
