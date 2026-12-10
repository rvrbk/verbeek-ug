<?php

namespace App\Mcp\Tools;

use App\Models\ShowdownMatch;
use App\Support\Showdown\CleanText;
use App\Support\Showdown\Duel;
use App\Support\Showdown\Look;
use App\Support\Showdown\Referee;
use App\Support\Showdown\Roster;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\Rule;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\ResponseFactory;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Title;
use Laravel\Mcp\Server\Tool;
use Laravel\Mcp\Server\Tools\Annotations\IsDestructive;

#[Name('start-match')]
#[Title('Start a match')]
#[Description('Start a fight or an argument between two characters. By default it returns the fighters and the round-by-round outcome that your dialogue must follow; then call play-match. With interactive set to true the user plays the first fighter and chooses a move each round instead.')]
#[IsDestructive]
class StartMatchTool extends Tool
{
    /** Hosted chats share a few IP addresses, so the daily cap is for the whole game rather than per visitor. */
    private const MATCHES_PER_DAY = 1000;

    public function handle(Request $request): Response|ResponseFactory
    {
        $data = $request->validate([
            'fighters' => ['nullable', 'array', 'max:2'],
            'fighters.*.name' => ['required', 'string', 'max:40', new CleanText],
            'fighters.*.look' => ['nullable', 'array'],
            'mode' => ['nullable', Rule::in(['fight', 'argue'])],
            'topic' => ['nullable', 'string', 'max:120', new CleanText],
            'category' => ['nullable', Rule::in(['any', 'fiction', ...Roster::CATEGORIES])],
            'language' => ['nullable', 'string', 'regex:/^[a-z]{2}$/'],
            'interactive' => ['nullable', 'boolean'],
        ]);

        if (! RateLimiter::attempt('showdown-matches', self::MATCHES_PER_DAY, fn () => true, 86400)) {
            return Response::error('The arena is full for today. Try again tomorrow.');
        }

        $fighters = array_map(
            fn (array $f) => Roster::find($f['name']) ?? [
                'key' => Roster::key($f['name']),
                'name' => trim($f['name']),
                'category' => 'custom',
                'look' => Look::normalize($f['name'], $f['look'] ?? []),
            ],
            array_values($data['fighters'] ?? []),
        );

        while (count($fighters) < 2) {
            $fighters[] = Roster::random($data['category'] ?? null, $fighters[0]['key'] ?? null);
        }

        $mode = $data['mode'] ?? ['fight', 'argue'][random_int(0, 1)];

        if ($data['interactive'] ?? false) {
            return $this->startInteractive($fighters, $mode, $data);
        }

        $roll = Referee::roll($fighters, $mode);
        $winner = $roll['winner'] === 'a' ? 0 : 1;

        $match = ShowdownMatch::create([
            'mode' => $mode,
            'topic' => $data['topic'] ?? null,
            'language' => $data['language'] ?? 'en',
            'fighters' => $fighters,
            'script' => $roll['rounds'],
            'winner' => $roll['winner'],
            'winner_key' => $fighters[$winner]['key'],
            'loser_key' => $fighters[1 - $winner]['key'],
            'from_roster' => $fighters[0]['category'] !== 'custom' && $fighters[1]['category'] !== 'custom',
        ]);

        [$a, $b] = $fighters;
        $lines = array_map(fn (array $round, int $i) => sprintf(
            'Round %d: %s lands the hit (%d damage)%s',
            $i + 1,
            $round['attacker'] === 'a' ? $a['name'] : $b['name'],
            $round['damage'],
            $round['ko'] ? ' and wins by knockout' : '',
        ).self::traitNote($round), $roll['rounds'], array_keys($roll['rounds']));

        $personalities = [
            'a' => Roster::personality($a['name']),
            'b' => Roster::personality($b['name']),
        ];
        $profiles = array_map(fn (string $side, array $fighter) => "{$fighter['name']} ({$side}): ".($personalities[$side]
            ?? 'not a built-in character, so use what you know of their real personality, speech and habits')
            .(isset($fighter['stats']) ? ' '.Roster::describe($fighter) : ''), ['a', 'b'], $fighters);

        $what = $match->mode === 'fight' ? 'fight' : 'argument (a "hit" is the point that lands with the crowd)';

        return Response::make(Response::text(
            "Match {$match->code}: {$a['name']} (a) vs {$b['name']} (b), a {$what}"
            .($match->topic ? " about: {$match->topic}" : '').".\n\n"
            ."Who they are:\n".implode("\n", $profiles)."\n\n"
            .implode("\n", $lines)
            ."\n\nNow call play-match with exactly ".count($lines).' rounds, in this order.'
        ))->withStructuredContent([
            'match' => $match->code,
            'mode' => $match->mode,
            'fighters' => ['a' => $a['name'], 'b' => $b['name']],
            'personalities' => $personalities,
            'stats' => ['a' => $a['stats'] ?? null, 'b' => $b['stats'] ?? null],
            'traits' => ['a' => $a['trait'] ?? null, 'b' => $b['trait'] ?? null],
            'rounds' => $roll['rounds'],
        ]);
    }

    /**
     * The player controls fighter a and chooses a move every round with play-round; nothing is rolled yet.
     *
     * @param  list<array<string, mixed>>  $fighters
     * @param  array<string, mixed>  $data
     */
    private function startInteractive(array $fighters, string $mode, array $data): Response|ResponseFactory
    {
        $match = ShowdownMatch::create([
            'mode' => $mode,
            'topic' => $data['topic'] ?? null,
            'language' => $data['language'] ?? 'en',
            'fighters' => $fighters,
            'script' => [],
            'from_roster' => $fighters[0]['category'] !== 'custom' && $fighters[1]['category'] !== 'custom',
            'interactive' => true,
        ]);

        [$a, $b] = $fighters;
        $moves = Duel::available($a, [], 'a');
        $profiles = array_map(fn (string $side, array $fighter) => "{$fighter['name']} ({$side}): ".(Roster::personality($fighter['name'])
            ?? 'not a built-in character, so use what you know of their real personality, speech and habits')
            .(isset($fighter['stats']) ? ' '.Roster::describe($fighter).' '.Duel::describe($fighter) : ''), ['a', 'b'], $fighters);
        $what = $mode === 'fight' ? 'fight' : 'argument (a "hit" is the point that lands with the crowd)';

        return Response::make(Response::text(
            "Interactive match {$match->code}: {$a['name']} (a, played by the user) vs {$b['name']} (b, the computer), a {$what}"
            .($match->topic ? " about: {$match->topic}" : '').".\n\n"
            ."Who they are:\n".implode("\n", $profiles)."\n\n"
            ."Moves: strike beats feint, feint beats guard, guard beats strike; the same move on both sides is a glancing clash. The special move can be used once. Hit points start at 100 and the fight lasts at most 6 rounds.\n\n"
            ."Show the user the fighters' stats and ask which move they play first: ".implode(', ', $moves).'. Their choice goes to play-round; never choose for them. '
            .'When the match is over, call play-match with the dialogue.'
        ))->withStructuredContent([
            'match' => $match->code,
            'mode' => $mode,
            'interactive' => true,
            'fighters' => ['a' => $a['name'], 'b' => $b['name']],
            'stats' => ['a' => $a['stats'] ?? null, 'b' => $b['stats'] ?? null],
            'traits' => ['a' => $a['trait'] ?? null, 'b' => $b['trait'] ?? null],
            'available' => $moves,
        ]);
    }

    /** Tells the writer when a trait changed the hit, so the dialogue can show it. */
    private static function traitNote(array $round): string
    {
        if (empty($round['traits'])) {
            return '';
        }

        return ' ['.implode(', ', array_map(fn (string $key) => Referee::TRAITS[$key][0], $round['traits'])).' made the difference: show it]';
    }

    public function schema(JsonSchema $schema): array
    {
        $look = [];

        foreach (Look::OPTIONS as $part => $options) {
            $look[$part] = $schema->string()->enum($options);
        }

        return [
            'fighters' => $schema->array()->max(2)->description('Zero, one or two characters the user chose. Missing ones are picked at random.')->items(
                $schema->object([
                    'name' => $schema->string()->max(40)->required(),
                    'look' => $schema->object($look)->description('How to draw the avatar. Always fill this in for characters that are not in list-fighters, choosing what makes them recognisable.'),
                ])
            ),
            'mode' => $schema->string()->enum(['fight', 'argue'])->description('Random when left out.'),
            'topic' => $schema->string()->max(120)->description('What they argue or fight about. Optional.'),
            'category' => $schema->string()->enum(['any', 'fiction', ...Roster::CATEGORIES])->description('Where random picks come from.'),
            'language' => $schema->string()->description('Two-letter code of the language you will write the dialogue in, e.g. en, fr, es, pt.'),
            'interactive' => $schema->boolean()->description('Set to true unless the user clearly only wants to watch: they control the first fighter and choose a move every round (play-round). Leave out only for a watch-only quick match that is decided for them.'),
        ];
    }
}
