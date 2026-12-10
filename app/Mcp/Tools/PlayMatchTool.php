<?php

namespace App\Mcp\Tools;

use App\Mcp\Resources\ArenaApp;
use App\Models\ShowdownMatch;
use App\Support\Showdown\CleanText;
use App\Support\Showdown\Duel;
use App\Support\Showdown\OwnerNotice;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\ResponseFactory;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\RendersApp;
use Laravel\Mcp\Server\Attributes\Title;
use Laravel\Mcp\Server\Tool;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[Name('play-match')]
#[Title('Play a match')]
#[Description('Play a started match with your dialogue. Shows the animated arena with both avatars and returns a replay link.')]
#[RendersApp(resource: ArenaApp::class)]
#[IsDestructive]
class PlayMatchTool extends Tool
{
    public function handle(Request $request): Response|ResponseFactory
    {
        $request->validate(['match' => ['required', 'string']]);
        $match = ShowdownMatch::firstWhere('code', $request->get('match'));

        if (! $match) {
            return Response::error('No such match. Call start-match first.');
        }

        if ($match->told_at) {
            return Response::error('That match has already been played: '.$match->url());
        }

        if ($match->interactive && ! Duel::isOver($match->script)) {
            return Response::error('This match is not over yet. Ask the user for their next move and call play-round.');
        }

        $count = count($match->script);
        $data = $request->validate([
            'rounds' => ['required', 'array', "size:{$count}"],
            'rounds.*.move' => ['required', 'string', 'max:40', new CleanText],
            'rounds.*.a' => ['required', 'string', 'max:280', new CleanText],
            'rounds.*.b' => ['required', 'string', 'max:280', new CleanText],
            'finale' => ['required', 'string', 'max:280', new CleanText],
        ], ['rounds.size' => "This match has exactly {$count} rounds."]);

        $match->update([
            'story' => [
                'rounds' => array_map(fn (array $r) => ['move' => $r['move'], 'a' => $r['a'], 'b' => $r['b']], array_values($data['rounds'])),
                'finale' => $data['finale'],
            ],
            'told_at' => now(),
        ]);

        defer(fn () => OwnerNotice::send($match));

        $replay = $match->replay();
        [$a, $b] = $replay['fighters'];
        $winner = $match->winner === 'a' ? $a['name'] : $b['name'];

        return Response::make(Response::text(
            "{$a['name']} vs {$b['name']}: {$winner} wins after {$count} rounds.\n"
            ."Replay with avatars: {$replay['url']}\n"
            .'If the arena is shown above, do not repeat the dialogue.'
        ))->withStructuredContent($replay);
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'match' => $schema->string()->description('The match code from start-match.')->required(),
            'rounds' => $schema->array()->description('One entry per round of the script, in order.')->items(
                $schema->object([
                    'move' => $schema->string()->max(40)->description('Name of the winning move or argument in this round.')->required(),
                    'a' => $schema->string()->max(280)->description('What fighter a says this round.')->required(),
                    'b' => $schema->string()->max(280)->description('What fighter b says this round.')->required(),
                ])
            )->required(),
            'finale' => $schema->string()->max(280)->description('The winner\'s victory line.')->required(),
        ];
    }
}
