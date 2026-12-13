<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use RuntimeException;

/**
 * SWATLAP WhatsCRM Provider SDK Client for external Laravel systems
 * (SWATLAP Academy, PackSync ERP, Clinic/Restaurant systems, UMMAH Scout, etc.)
 *
 * Configuration in your external system .env / settings:
 *   WHATSCRM_API_URL=https://crm.your-domain.com/api/v1/whatsapp
 *   WHATSCRM_APP_ID=wapp_...
 *   WHATSCRM_APP_KEY=wapp_key_...
 */
final class SwatlapWhatsCrmClient
{
    public function __construct(
        private readonly string $apiUrl,
        private readonly string $appId,
        private readonly string $appKey,
        private readonly int $timeoutSeconds = 15,
    ) {}

    /**
     * Verify connection and inspect the linked WhatsApp number & usage quota.
     *
     * @return array<string, mixed>
     */
    public function verifyConnection(): array
    {
        return $this->request('GET', '/application');
    }

    /**
     * Send a text WhatsApp message through the linked CRM number.
     *
     * @return array<string, mixed>
     */
    public function sendText(string $to, string $message, ?string $idempotencyKey = null, ?int $delayMs = null): array
    {
        $payload = array_filter([
            'to' => $to,
            'type' => 'text',
            'message' => $message,
            'idempotency_key' => $idempotencyKey,
            'delay' => $delayMs,
        ], fn (mixed $value): bool => $value !== null);

        return $this->request('POST', '/messages', $payload);
    }

    /**
     * Send an image, video, audio, voice note, or document (base64 or URL).
     *
     * @param  'image'|'video'|'audio'|'voice'|'document'  $type
     * @return array<string, mixed>
     */
    public function sendMedia(
        string $to,
        string $type,
        string $mediaUrlOrBase64,
        ?string $filename = null,
        ?string $caption = null,
        ?string $mimetype = null,
        ?string $idempotencyKey = null,
    ): array {
        $payload = array_filter([
            'to' => $to,
            'type' => $type,
            'media' => $mediaUrlOrBase64,
            'filename' => $filename,
            'caption' => $caption,
            'mimetype' => $mimetype,
            'idempotency_key' => $idempotencyKey,
        ], fn (mixed $value): bool => $value !== null);

        return $this->request('POST', '/messages', $payload);
    }

    /**
     * Check tracked WhatsApp delivery status by message UUID.
     *
     * @return array<string, mixed>
     */
    public function getMessageStatus(string $messageUuid): array
    {
        return $this->request('GET', '/messages/'.$messageUuid);
    }

    /**
     * Fetch daily & monthly usage statistics for this application.
     *
     * @return array<string, mixed>
     */
    public function getUsage(): array
    {
        return $this->request('GET', '/usage');
    }

    /**
     * Verify incoming signed webhook signature from X-WhatsCRM-Signature.
     */
    public static function verifyWebhookSignature(string $rawBody, string $signatureHeader, string $webhookSecret): bool
    {
        $expected = 'sha256='.hash_hmac('sha256', $rawBody, $webhookSecret);

        return hash_equals($expected, $signatureHeader);
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    private function request(string $method, string $path, array $payload = []): array
    {
        $base = rtrim($this->apiUrl, '/');
        $response = Http::timeout($this->timeoutSeconds)
            ->withHeaders([
                'X-App-Id' => $this->appId,
                'Authorization' => 'Bearer '.$this->appKey,
                'Accept' => 'application/json',
            ])
            ->send($method, $base.$path, $method === 'GET' ? ['query' => $payload] : ['json' => $payload]);

        $decoded = $response->json() ?? [];
        if (! $response->successful()) {
            $msg = is_string($decoded['message'] ?? null) ? $decoded['message'] : ('HTTP '.$response->status());
            throw new RuntimeException('WhatsCRM API Error: '.$msg);
        }

        return is_array($decoded) ? $decoded : [];
    }
}
