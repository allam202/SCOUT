<?php

namespace App\Enums;

enum AttendanceMethod: string
{
    case Manual = 'manual';
    case Qr = 'qr';
    case Nfc = 'nfc';
    case TempCode = 'temp_code';
    case PatrolBulk = 'patrol_bulk';
    case OfflineSync = 'offline_sync';

    public function label(): string
    {
        return match ($this) {
            self::Manual => 'تسجيل يدوي',
            self::Qr => 'بطاقة QR',
            self::Nfc => 'بطاقة NFC',
            self::TempCode => 'رمز اجتماع مؤقت',
            self::PatrolBulk => 'تسجيل جماعي للفريق',
            self::OfflineSync => 'مزامنة غير متصلة',
        };
    }

    public function featureCode(): string
    {
        return match ($this) {
            self::Manual, self::PatrolBulk, self::OfflineSync => 'M07',
            self::Qr => 'M08',
            self::Nfc => 'M09',
            self::TempCode => 'M10',
        };
    }
}
