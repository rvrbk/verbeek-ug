<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\View\View;

/** The page a scanned business card QR code leads to, and the contact file it offers. */
class BusinessCardController extends Controller
{
    public function show(): View
    {
        $card = config('card');
        $phone = filled($card['phone']) ? preg_replace('/[^0-9+]/', '', $card['phone']) : null;

        return view('card', [
            'card' => $card,
            'phone' => $phone,
            'whatsapp' => $phone && str_starts_with($phone, '+') ? 'https://wa.me/'.ltrim($phone, '+') : null,
        ]);
    }

    public function vcard(): Response
    {
        return response($this->vcardText(), 200, [
            'Content-Type' => 'text/vcard; charset=utf-8',
            'Content-Disposition' => 'inline; filename="rik-verbeek.vcf"',
        ]);
    }

    private function vcardText(): string
    {
        $card = config('card');
        $escape = fn (string $value): string => str_replace(['\\', "\n", ',', ';'], ['\\\\', '\\n', '\\,', '\;'], $value);
        [$first, $last] = array_pad(preg_split('/\s+/', trim($card['name']), 2), 2, '');

        $lines = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'N:'.$escape($last).';'.$escape($first).';;;',
            'FN:'.$escape($card['name']),
            'ORG:'.$escape($card['organization']),
            'TITLE:'.$escape($card['job_title']),
            'EMAIL;TYPE=INTERNET,WORK:'.$escape($card['email']),
        ];

        if (filled($card['phone'])) {
            $lines[] = 'TEL;TYPE=CELL,VOICE:'.preg_replace('/[^0-9+]/', '', $card['phone']);
        }

        $lines[] = 'URL:'.$card['website'];
        $lines[] = 'NOTE:'.$escape($card['tagline']);
        $lines[] = 'END:VCARD';

        return implode("\r\n", $lines)."\r\n";
    }
}
