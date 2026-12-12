<?php

namespace App\Enums;

enum PortalType: string
{
    case SuperAdmin = 'super_admin';
    case Management = 'management';
    case Leader = 'leader';
    case Parent = 'parent';
    case Member = 'member';

    public function label(): string
    {
        return match ($this) {
            self::SuperAdmin => 'بوابة السوبر أدمن',
            self::Management => 'بوابة إدارة المجموعة',
            self::Leader => 'بوابة القادة',
            self::Parent => 'بوابة ولي الأمر',
            self::Member => 'بوابة الأفراد والكشافين',
        };
    }

    public function routeName(): string
    {
        return match ($this) {
            self::SuperAdmin => 'super-admin.index',
            self::Management => 'management.index',
            self::Leader => 'leader.index',
            self::Parent => 'parent.index',
            self::Member => 'member.index',
        };
    }
}
