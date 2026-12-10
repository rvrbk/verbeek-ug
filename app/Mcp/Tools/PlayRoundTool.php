<?php

namespace App\Mcp\Tools;

use App\Mcp\Resources\ArenaApp;
use App\Models\ShowdownMatch;
use App\Support\Showdown\Duel;
use App\Support\Showdown\Referee;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\ResponseFactory;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\RendersApp;
use Laravel\Mcp\Server\Attributes\Title;
use Laravel\Mcp\Server\Tool;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[Name('play-round')]
#[Title('Play a round')]
#[Description('Play one round of an interactive match with the move the user chose for fighter a. Shows the animated arena for that round and returns what happened and the moves left, or tells you to call play-match when the match is over.')]
#[RendersApp(resource: ArenaApp::class)]
#[IsDestructive]
class PlayRoundTool extends Tool
{
    public function handle(Request $request): Response|ResponseFactory
    {
        $data = $request->validate([
            'match' => ['required', 'string'],
            'move' => ['required', Rule::in(Duel::MOVES)],
        ]);

        return DB::transaction(function () use ($data) {
            $match = ShowdownMatch::where('code', $data['match'])->lockForUpdate()->first();

            if (! $match || ! $match->interactive) {
                return Response::error('No such interactive match. Call start-match with interactive set to true.');
            }

            if (Duel::isOver($match->script)) {
                return Response::error('This match is over. Call play-match to tell its story.');
            }

            $fighters = $match->fighters;
            $allowed = Duel::available($fighters[0], $match->script, 'a');

            if (! in_array($data['move'], $allowed, true)) {
                return Response::error("{$data['move']} is not available now. The user can choose: ".implode(', ', $allowed).'.');
            }

            $round = Duel::resolve($fighters, $match->mode, $match->script, $data['move']);
            $script = [...$match->script, $round];
            $update = ['script' => $script];

            if ($round['ko']) {
                $winner = $round['attacker'];
                $index = $winner === 'a' ? 0 : 1;
                $update += [
                    'winner' => $winner,
                    'winner_key' => $fighters[$index]['key'],
                    'loser_key' => $fighters[1 - $index]['key'],
                ];
            }

            $match->update($update);

            return $this->report($match, $round, $script);
        });
    }

    private function report(ShowdownMatch $match, array $round, array $script): Response|ResponseFactory
    {
        [$a, $b] = $match->fighters;
        $names = ['a' => $a['name'], 'b' => $b['name']];
        $number = count($script);
        $text = sprintf(
            'Round %d: %s played %s, %s played %s. %s lands the %shit for %d damage. HP: %s %d, %s %d.',
            $number,
            $a['name'],
            $round['moves']['a'],
            $b['name'],
            $round['moves']['b'],
            $names[$round['attacker']],
            ! empty($round['clash']) ? 'glancing ' : '',
            $round['damage'],
            $a['name'],
            $round['hp']['a'],
            $b['name'],
            $round['hp']['b'],
        );

        if (! empty($round['traits'])) {
            $text .= ' Special moves: '.implode(', ', array_map(fn (string $trait) => Duel::SPECIALS[$trait][0].' ('.Referee::TRAITS[$trait][0].')', $round['traits'])).'.';
        }

        if ($round['ko']) {
            $text .= "\n\nKnockout: {$names[$round['attacker']]} wins. Now call play-match with exactly {$number} rounds of dialogue that follow these rounds, in order, and the finale.";
            $next = [];
        } else {
            $next = Duel::available($a, $script, 'a');
            $text .= "\n\nTell the user in one or two lines what happened, then ask which move to play next: ".implode(', ', $next).'.';
        }

        $text .= "\nIf the arena is shown above, it already animates this round: do not describe the blow in detail.";

        /* The arena app plays only the newest round of a live match, without dialogue or a replay link. */
        return Response::make(Response::text($text))->withStructuredContent([
            ...$match->replay(),
            'live' => true,
            'url' => null,
            'round' => $round,
            'hp' => $round['hp'],
            'finished' => $round['ko'],
            'available' => $next,
        ]);
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'match' => $schema->string()->description('The match code from start-match.')->required(),
            'move' => $schema->string()->enum(Duel::MOVES)->description('The move the user chose for fighter a. Never choose for them.')->required(),
        ];
    }
}
