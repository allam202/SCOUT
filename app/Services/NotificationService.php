<?php

namespace App\Services;

use App\Models\NotificationLog;
use App\Models\PortalNotification;
use App\Models\User;
use Throwable;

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

        $phone = $recipient->phone ?: $recipient->person?->phone;
        if ($phone) {
            try {
                $templateKey = ($isSafetyMandatory || $priority === 'urgent')
                    ? 'urgent_safety_alert'
                    : (in_array($sourceType, ['operational_task', 'task_assigned', 'task_reassigned', 'task_apology', 'task_reminder'], true)
                        ? 'task_reminder'
                        : ($sourceType === 'member_due' ? 'due_reminder' : 'portal_notification'));

                app(WhatsAppService::class)->sendTemplate(
                    $templateKey,
                    $phone,
                    [
                        'name' => $recipient->name,
                        'guardian_name' => $recipient->name,
                        'title' => $titleAr,
                        'body' => $bodyAr ?? '',
                        'task_title' => $titleAr,
                        'due_at' => now()->addDay()->format('Y-m-d'),
                        'unit_name' => '',
                        'action_url' => $actionUrl ?? route('portal.home'),
                        'checkout_url' => $actionUrl ?? route('parent.checkout'),
                        'scout_name' => $recipient->name,
                        'amount' => '',
                    ],
                    $recipient,
                    $notification->id
                );
            } catch (Throwable) {
            }
        }

        return $notification;
    }

    public function resolveByDedupeKey(string $dedupeKey): void
    {
        PortalNotification::where('dedupe_key', $dedupeKey)
            ->whereNull('resolved_at')
            ->update(['resolved_at' => now()]);
    }
}
