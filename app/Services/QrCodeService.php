<?php

namespace App\Services;

use chillerlan\QRCode\Common\EccLevel;
use chillerlan\QRCode\Output\QROutputInterface;
use chillerlan\QRCode\QRCode;
use chillerlan\QRCode\QROptions;
use Throwable;

class QrCodeService
{
    public function toSvgDataUri(string $payload, int $scale = 5): string
    {
        $options = new QROptions([
            'outputType' => QROutputInterface::MARKUP_SVG,
            'eccLevel' => EccLevel::M,
            'outputBase64' => true,
            'scale' => $scale,
            'quietzoneSize' => 2,
        ]);

        return (new QRCode($options))->render($payload);
    }

    public function decodeFromImageBlob(string $binary): ?string
    {
        if ($binary === '') {
            return null;
        }

        try {
            $result = (new QRCode)->readFromBlob($binary);

            return trim((string) $result->data) ?: null;
        } catch (Throwable) {
            return null;
        }
    }
}
