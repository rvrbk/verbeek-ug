<?php

namespace App\Http\Controllers;

use App\Models\ShowdownMatch;
use App\Support\Showdown\Roster;
use App\Support\Showdown\Scoreboard;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ShowdownController extends Controller
{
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
