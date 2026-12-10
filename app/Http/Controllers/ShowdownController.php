<?php

namespace App\Http\Controllers;

use App\Models\ShowdownCharacterRequest;
use App\Models\ShowdownMatch;
use App\Support\Showdown\CleanText;
use App\Support\Showdown\OwnerNotice;
use App\Support\Showdown\Roster;
use App\Support\Showdown\Scoreboard;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\View\View;

class ShowdownController extends Controller
{
    /** For the whole site, so a flood of requests cannot fill the owner's Telegram or the database. */
    private const REQUESTS_PER_DAY = 100;

    public function index(): JsonResponse
    {
        return response()->json([
            'fighters' => Roster::all(),
            'scoreboard' => Scoreboard::top(),
            'matches' => ShowdownMatch::published()->latest('published_at')->limit(12)->get()
                ->map(fn (ShowdownMatch $match) => [
                    'code' => $match->code,
                    'mode' => $match->mode,
                    'topic' => $match->topic,
                    'winner' => $match->winner,
                    'fighters' => $match->fighters,
                ]),
        ]);
    }

    /** A visitor suggests a character. Nothing goes live until the owner has reviewed it and added it to the roster. */
    public function requestCharacter(Request $request): JsonResponse
    {
        $data = $request->validate([
            'character' => ['required', 'string', 'min:2', 'max:60', new CleanText],
            'note' => ['nullable', 'string', 'max:300', new CleanText],
            'display_name' => ['nullable', 'string', 'max:40', new CleanText],
            'show_name' => ['nullable', 'boolean'],
        ]);

        // A hidden field only bots fill in: pretend it worked.
        if ($request->filled('website')) {
            return response()->json(['ok' => true]);
        }

        if (! RateLimiter::attempt('showdown-character-requests', self::REQUESTS_PER_DAY, fn () => true, 86400)) {
            return response()->json(['message' => 'Too many requests today. Try again tomorrow.'], 429);
        }

        $name = trim((string) ($data['display_name'] ?? ''));
        $characterRequest = ShowdownCharacterRequest::create([
            'character' => trim($data['character']),
            'note' => trim((string) ($data['note'] ?? '')) ?: null,
            'display_name' => $name ?: null,
            'show_name' => $name !== '' && ($data['show_name'] ?? false),
        ]);

        defer(fn () => OwnerNotice::characterRequested($characterRequest));

        return response()->json(['ok' => true], 201);
    }

    public function show(ShowdownMatch $match): JsonResponse
    {
        abort_unless((bool) $match->told_at, 404);

        return response()->json($match->replay());
    }

    /** The owner's page behind the signed link. Only a POST changes anything, so link previews are harmless. */
    public function moderate(ShowdownMatch $match): View
    {
        return view('showdown-moderate', ['match' => $match]);
    }

    public function decide(Request $request, ShowdownMatch $match): RedirectResponse|string
    {
        $action = $request->validate(['action' => ['required', 'in:publish,unpublish,remove']])['action'];

        if ($action === 'remove') {
            $match->delete();

            return 'Match removed.';
        }

        $match->update(['published_at' => $action === 'publish' ? now() : null]);

        return redirect()->to($request->fullUrl());
    }
}
