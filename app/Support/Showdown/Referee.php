<?php

namespace App\Support\Showdown;

/**
 * Rolls the whole match up front, so neither the player nor the model chooses the winner.
 * Both start at 100; each round one side lands a hit, until a knockout. Round six always ends it.
 */
class Referee
{
    private const MAX_ROUNDS = 6;

    /** @return array{winner: string, rounds: list<array{attacker: string, damage: int, hp: array{a: int, b: int}, ko: bool}>} */
    public static function roll(): array
    {
        $hp = ['a' => 100, 'b' => 100];
        $rounds = [];

        for ($round = 1; ; $round++) {
            $last = $round === self::MAX_ROUNDS;
            $attacker = $last && $hp['a'] !== $hp['b']
                ? ($hp['a'] > $hp['b'] ? 'a' : 'b')
                : ['a', 'b'][random_int(0, 1)];
            $defender = $attacker === 'a' ? 'b' : 'a';
            $damage = $last ? $hp[$defender] : min(random_int(22, 45), $hp[$defender]);
            $hp[$defender] -= $damage;
            $ko = $hp[$defender] === 0;
            $rounds[] = ['attacker' => $attacker, 'damage' => $damage, 'hp' => $hp, 'ko' => $ko];

            if ($ko) {
                return ['winner' => $attacker, 'rounds' => $rounds];
            }
        }
    }
}
