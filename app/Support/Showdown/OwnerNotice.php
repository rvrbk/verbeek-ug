<?php

namespace App\Support\Showdown;

use App\Models\ShowdownCharacterRequest;
use App\Models\ShowdownMatch;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;

/** Sends the owner a Telegram message: a signed link to publish or remove a new match, or a new character request. */
class OwnerNotice
{
    private const PER_DAY = 20;

    public static function send(ShowdownMatch $match): void
    {
        [$a, $b] = $match->fighters;

        self::deliver('showdown-notice', "New Showdown match: {$a['name']} vs {$b['name']}\n"
            ."Publish or remove it:\n".URL::signedRoute('showdown.moderate', ['match' => $match->code]));
    }

    public static function characterRequested(ShowdownCharacterRequest $request): void
    {
        $by = $request->display_name ? " from {$request->display_name}".($request->show_name ? ' (name may be shown)' : ' (keep the name private)') : '';

        self::deliver('showdown-request-notice', "New Showdown character request{$by}: {$request->character}"
            .($request->note ? "\n{$request->note}" : '')
            ."\nReview with: php artisan showdown:requests");
    }

    private static function deliver(string $limiterKey, string $text): void
    {
        $token = config('services.telegram.bot_token');
        $chatId = config('services.telegram.chat_id');

        if (! $token || ! $chatId || ! RateLimiter::attempt($limiterKey, self::PER_DAY, fn () => true, 86400)) {
            return;
        }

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
