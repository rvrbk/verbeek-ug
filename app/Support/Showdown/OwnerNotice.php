<?php

namespace App\Support\Showdown;

use App\Models\ShowdownMatch;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;

/** Sends the owner a Telegram message with a signed link to publish or remove a new match. */
class OwnerNotice
{
    private const PER_DAY = 20;

    public static function send(ShowdownMatch $match): void
    {
        $token = config('services.telegram.bot_token');
        $chatId = config('services.telegram.chat_id');

        if (! $token || ! $chatId || ! RateLimiter::attempt('showdown-notice', self::PER_DAY, fn () => true, 86400)) {
            return;
        }

        [$a, $b] = $match->fighters;
        $text = "New Showdown match: {$a['name']} vs {$b['name']}\n"
            ."Publish or remove it:\n".URL::signedRoute('showdown.moderate', ['match' => $match->code]);

        try {
            Http::timeout(5)
                ->post("https://api.telegram.org/bot{$token}/sendMessage", ['chat_id' => $chatId, 'text' => $text, 'disable_web_page_preview' => true])
                ->throw();
        } catch (\Throwable $e) {
            // Never log the exception message: it can contain the bot token in the URL.
            Log::error('Failed to send Showdown notification: '.class_basename($e));
        }
    }
}
