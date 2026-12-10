<?php

namespace App\Support\Showdown;

/**
 * Rolls the whole match up front, so neither the player nor the model chooses the winner.
 * Both start at 100; each round one side lands a hit, until a knockout. Round six always ends it.
 *
 * Built-in characters have stats and a trait that tilt the odds without deciding them: the better
 * fighter for the mode lands more hits, but the underdog still wins now and then. Custom characters
 * and old matches have no stats and fight as equals.
 */
class Referee
{
    private const MAX_ROUNDS = 6;

    public const STATS = ['might', 'wit', 'charm'];

    /** Hit weight of each stat per mode; a fight is won with muscle, an argument with brains and charm. */
    private const WEIGHTS = [
        'fight' => ['might' => 6, 'wit' => 3, 'charm' => 1],
        'argue' => ['might' => 1, 'wit' => 5, 'charm' => 4],
    ];

    /** key => [name, what it does], for whoever narrates the match and for the character list. */
    public const TRAITS = [
        'brute' => ['Brute', 'every hit they land does 5 extra damage'],
        'tough' => ['Tough', 'every hit they take does 5 less damage (never below 10)'],
        'opener' => ['Opener', 'the first hit they land does 12 extra damage'],
        'finisher' => ['Finisher', 'hits do 12 extra damage once the opponent is at 50 or less'],
        'dodge' => ['Dodge', 'the first hit against them does only half damage'],
        'underdog' => ['Underdog', 'at 40 HP or less they land hits far more often'],
    ];

    /**
     * @param  array{0?: array<string, mixed>, 1?: array<string, mixed>}  $fighters  Fighters a and b, with optional stats and trait.
     * @return array{winner: string, rounds: list<array{attacker: string, damage: int, hp: array{a: int, b: int}, ko: bool, traits?: list<string>}>}
     */
    public static function roll(array $fighters = [], string $mode = 'fight'): array
    {
        $sides = ['a' => $fighters[0] ?? [], 'b' => $fighters[1] ?? []];
        $hp = ['a' => 100, 'b' => 100];
        $opened = ['a' => false, 'b' => false];
        $dodged = ['a' => false, 'b' => false];
        $rounds = [];

        for ($round = 1; ; $round++) {
            $last = $round === self::MAX_ROUNDS;
            $attacker = $last && $hp['a'] !== $hp['b']
                ? ($hp['a'] > $hp['b'] ? 'a' : 'b')
                : self::pickAttacker($sides, $hp, $mode);
            $defender = $attacker === 'a' ? 'b' : 'a';
            $attackTrait = $sides[$attacker]['trait'] ?? null;
            $defendTrait = $sides[$defender]['trait'] ?? null;
            $fired = [];

            if ($last) {
                $damage = $hp[$defender];
            } else {
                $damage = random_int(22, 45);

                if ($attackTrait === 'brute') {
                    $damage += 5;
                    $fired[] = 'brute';
                }

                if ($attackTrait === 'opener' && ! $opened[$attacker]) {
                    $damage += 12;
                    $fired[] = 'opener';
                }

                if ($attackTrait === 'finisher' && $hp[$defender] <= 50) {
                    $damage += 12;
                    $fired[] = 'finisher';
                }

                if ($defendTrait === 'tough') {
                    $damage = max(10, $damage - 5);
                    $fired[] = 'tough';
                }

                if ($defendTrait === 'dodge' && ! $dodged[$defender]) {
                    $damage = intdiv($damage, 2);
                    $fired[] = 'dodge';
                }

                $damage = min($damage, $hp[$defender]);
            }

            $opened[$attacker] = true;
            $dodged[$defender] = $dodged[$defender] || in_array('dodge', $fired, true);
            $hp[$defender] -= $damage;
            $ko = $hp[$defender] === 0;
            $rounds[] = ['attacker' => $attacker, 'damage' => $damage, 'hp' => $hp, 'ko' => $ko]
                + ($fired ? ['traits' => $fired] : []);

            if ($ko) {
                return ['winner' => $attacker, 'rounds' => $rounds];
            }
        }
    }

    /** A weighted coin flip, kept between 30% and 70% so a weaker fighter always has a chance. */
    public static function pickAttacker(array $sides, array $hp, string $mode): string
    {
        $power = [];

        foreach ($sides as $side => $fighter) {
            $power[$side] = self::power($fighter['stats'] ?? [], $mode);

            if (($fighter['trait'] ?? null) === 'underdog' && $hp[$side] <= 40) {
                $power[$side] *= 1.6;
            }
        }

        $chanceA = max(0.3, min(0.7, $power['a'] / ($power['a'] + $power['b'])));

        return random_int(1, 1000) <= $chanceA * 1000 ? 'a' : 'b';
    }

    /** @param  array<string, int>  $stats */
    public static function power(array $stats, string $mode): float
    {
        $weights = self::WEIGHTS[$mode] ?? self::WEIGHTS['fight'];

        return max(1, array_sum(array_map(fn (string $stat) => ($stats[$stat] ?? 5) * $weights[$stat], self::STATS)));
    }
}
