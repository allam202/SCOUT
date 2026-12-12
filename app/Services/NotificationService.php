<?php

namespace App\Services;

use App\Models\NotificationLog;
use App\Models\PortalNotification;
use App\Models\User;

class NotificationService
{
    public function __construct(private FeatureRegistryService $features) {}

    public function notify(
        User $recipient,
        string $titleAr,
        ?string $bodyAr = null,
        string $sourceType = 'system',
        ?int $sourceId = null,
        string $priority = 'normal',
        bool $requiresAction = false,
        ?string $actionUrl = null,
        ?string $dedupeKey = null,
        bool $isSafetyMandatory = false,
    ): ?PortalNotification {
        if (! $recipient->isAccountActive()) {
            return null;
        }

        if (! $isSafetyMandatory && ! $this->features->isEnabled('M05')) {
            return null;
        }

        if ($dedupeKey !== null && PortalNotification::where('user_id', $recipient->id)->where('dedupe_key', $dedupeKey)->exists()) {
            return null;
        }

        $notification = PortalNotification::create([
            'user_id' => $recipient->id,
            'title_ar' => $titleAr,
            'body_ar' => $bodyAr,
            'source_type' => $sourceType,
            'source_id' => $sourceId,
            'priority' => $priority,
            'requires_action' => $requiresAction,
            'action_url' => $actionUrl,
            'dedupe_key' => $dedupeKey,
        ]);

        NotificationLog::create([
            'portal_notification_id' => $notification->id,
            'recipient_user_id' => $recipient->id,
            'channel' => 'portal',
            'reason' => $sourceType,
            'status' => 'sent',
            'scheduled_at' => now(),
            'attempted_at' => now(),
        ]);

        return $notification;
    }

    public function resolveByDedupeKey(string $dedupeKey): void
    {
        PortalNotification::where('dedupe_key', $dedupeKey)
            ->whereNull('resolved_at')
            ->update(['resolved_at' => now()]);
    }
}
