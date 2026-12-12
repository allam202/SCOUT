<?php

namespace App\Console\Commands;

use App\Services\OpsBackupAndMigrationService;
use Illuminate\Console\Command;

class RunScheduledBackupsCommand extends Command
{
    protected $signature = 'ops:backup-check {--force : Execute a scheduled backup immediately regardless of interval}';

    protected $description = 'Checks backup schedule configuration, generates due backups, and enforces retention count.';

    public function handle(OpsBackupAndMigrationService $ops): int
    {
        $backup = $ops->runScheduledBackupIfDue((bool) $this->option('force'));

        if ($backup) {
            $this->info("تم إنشاء النسخة الاحتياطية بنجاح: {$backup->backup_name}");
        } else {
            $this->line('لا توجد نسخة احتياطية مستحقة حسب الجدولة الحالية.');
        }

        return self::SUCCESS;
    }
}
