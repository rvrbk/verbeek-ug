<?php

namespace App\Support\Showdown;

use App\Models\ShowdownMatch;

class Scoreboard
{
    /** @return list<array{key: string, name: string, look: array, wins: int, losses: int}> */
    public static function top(int $limit = 10): array
    {
        $rows = [];

        foreach (ShowdownMatch::ranked()->latest('told_at')->limit(2000)->get(['fighters', 'winner']) as $match) {
            foreach (['a', 'b'] as $i => $side) {
                $fighter = $match->fighters[$i];
                $rows[$fighter['key']] ??= ['key' => $fighter['key'], 'name' => $fighter['name'], 'look' => $fighter['look'], 'wins' => 0, 'losses' => 0];
                $rows[$fighter['key']][$match->winner === $side ? 'wins' : 'losses']++;
            }
        }

        $rows = array_values($rows);
        usort($rows, fn (array $x, array $y) => [$y['wins'], $x['losses'], $x['name']] <=> [$x['wins'], $y['losses'], $y['name']]);

        return array_slice($rows, 0, $limit);
    }
}
