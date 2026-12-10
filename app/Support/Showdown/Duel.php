<?php

namespace App\Support\Showdown;

/**
 * An interactive match: the player controls fighter a and picks a move each round; fighter b picks at random.
 *
 * Strike beats feint, feint beats guard, guard beats strike. The same move on both sides is a clash,
 * decided by the stats at half damage. Each trait is also a special move, usable once per match, that
 * counts as a strike, feint or guard and adds its own effect. The round winner always lands the hit.
 * Round six is the final bell: whoever leads lands the last blow, as in a quick match.
 */
class Duel
{
    public const MOVES = ['strike', 'feint', 'guard', 'special'];

    private const MAX_ROUNDS = 6;

    private const BEATS = ['strike' => 'feint', 'feint' => 'guard', 'guard' => 'strike'];

    /** trait => [name, counts as, extra damage, heal, extra damage when the foe is at 50 or less, needs own HP at 50 or less] */
    public const SPECIALS = [
        'brute' => ['Power blow', 'strike', 15, 0, 0, false],
        'opener' => ['Surprise attack', 'feint', 12, 0, 0, false],
        'finisher' => ['Killer instinct', 'strike', 10, 0, 15, false],
        'underdog' => ['Comeback', 'strike', 20, 0, 0, true],
        'tough' => ['Brace', 'guard', 0, 10, 0, false],
        'dodge' => ['Counter', 'guard', 10, 0, 0, false],
    ];

    /**
     * The moves a side may play now.
     *
     * @param  array<string, mixed>  $fighter
     * @param  list<array<string, mixed>>  $script
     * @return list<string>
     */
    public static function available(array $fighter, array $script, string $side): array
    {
        $moves = ['strike', 'feint', 'guard'];
        $special = self::SPECIALS[$fighter['trait'] ?? ''] ?? null;
        $used = collect($script)->contains(fn (array $round) => ($round['moves'][$side] ?? null) === 'special');

        if ($special && ! $used && (! $special[5] || self::hp($script)[$side] <= 50)) {
            $moves[] = 'special';
        }

        return $moves;
    }

    /** @return array{a: int, b: int} */
    public static function hp(array $script): array
    {
        return $script ? end($script)['hp'] : ['a' => 100, 'b' => 100];
    }

    public static function isOver(array $script): bool
    {
        return $script && end($script)['ko'];
    }

    /**
     * Plays one round and returns it in the same shape as a quick match round, plus what each side played.
     *
     * @param  array{0: array<string, mixed>, 1: array<string, mixed>}  $fighters
     * @param  list<array<string, mixed>>  $script  The rounds so far.
     * @return array<string, mixed>
     */
    public static function resolve(array $fighters, string $mode, array $script, string $playerMove): array
    {
        $sides = ['a' => $fighters[0], 'b' => $fighters[1]];
        $moves = ['a' => $playerMove, 'b' => self::opponentMove($sides['b'], $script)];
        $hp = self::hp($script);
        $round = count($script) + 1;
        $fired = [];
        $heal = ['a' => 0, 'b' => 0];
        $class = [];

        foreach ($sides as $side => $fighter) {
            $special = $moves[$side] === 'special' ? self::SPECIALS[$fighter['trait']] : null;
            $class[$side] = $special ? $special[1] : $moves[$side];

            if ($special) {
                $fired[] = $fighter['trait'];
                $heal[$side] = $special[3];
                $hp[$side] = min(100, $hp[$side] + $special[3]);
            }
        }

        $clash = $class['a'] === $class['b'];
        $attacker = match (true) {
            $round === self::MAX_ROUNDS && $hp['a'] !== $hp['b'] => $hp['a'] > $hp['b'] ? 'a' : 'b',
            $clash => Referee::pickAttacker($sides, $hp, $mode),
            default => self::BEATS[$class['a']] === $class['b'] ? 'a' : 'b',
        };
        $defender = $attacker === 'a' ? 'b' : 'a';

        if ($round === self::MAX_ROUNDS) {
            $damage = $hp[$defender];
        } else {
            $edge = (int) round((Referee::power($sides[$attacker]['stats'] ?? [], $mode) - Referee::power($sides[$defender]['stats'] ?? [], $mode)) / 10);
            $damage = random_int(22, 45) + max(-5, min(8, $edge));

            if ($moves[$attacker] === 'special') {
                $special = self::SPECIALS[$sides[$attacker]['trait']];
                $damage += $special[2] + ($hp[$defender] <= 50 ? $special[4] : 0);
            }

            $damage = min($clash ? max(5, intdiv($damage, 2)) : $damage, $hp[$defender]);
        }

        $hp[$defender] -= $damage;
        $ko = $hp[$defender] === 0;

        return ['attacker' => $attacker, 'damage' => $damage, 'hp' => $hp, 'ko' => $ko, 'moves' => $moves]
            + ($clash ? ['clash' => true] : [])
            + ($fired ? ['traits' => $fired] : [])
            + (array_sum($heal) ? ['heal' => $heal] : []);
    }

    /** The computer's pick: any move it may play, all equally likely. */
    private static function opponentMove(array $fighter, array $script): string
    {
        $moves = self::available($fighter, $script, 'b');

        return $moves[random_int(0, count($moves) - 1)];
    }

    /** What a special move does, for the player choosing it. */
    public static function describe(array $fighter): ?string
    {
        $special = self::SPECIALS[$fighter['trait'] ?? ''] ?? null;

        if (! $special) {
            return null;
        }

        [$name, $counts] = $special;
        $effects = array_filter([
            $special[2] ? "+{$special[2]} damage" : null,
            $special[4] ? "+{$special[4]} more when the foe is at 50 or less" : null,
            $special[3] ? "heals {$special[3]}" : null,
            $special[5] ? 'only at 50 HP or less' : null,
        ]);

        return "special = {$name}: once per match, counts as a {$counts}".($effects ? ' ('.implode(', ', $effects).')' : '');
    }
}
