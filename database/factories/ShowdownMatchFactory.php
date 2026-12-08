<?php

namespace Database\Factories;

use App\Models\ShowdownMatch;
use App\Support\Showdown\Roster;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ShowdownMatch>
 */
class ShowdownMatchFactory extends Factory
{
    public function definition(): array
    {
        return [
            'mode' => 'fight',
            'language' => 'en',
            'fighters' => [Roster::find('Cleopatra'), Roster::find('Sherlock Holmes')],
            'script' => [['attacker' => 'a', 'damage' => 100, 'hp' => ['a' => 100, 'b' => 0], 'ko' => true]],
            'story' => ['rounds' => [['a' => 'Kneel.', 'b' => 'Elementary.', 'move' => 'Royal slap']], 'finale' => 'Egypt wins.'],
            'winner' => 'a',
            'winner_key' => 'cleopatra',
            'loser_key' => 'sherlock-holmes',
            'from_roster' => true,
            'told_at' => now(),
        ];
    }

    public function untold(): static
    {
        return $this->state(['story' => null, 'told_at' => null]);
    }

    public function custom(): static
    {
        return $this->state(['from_roster' => false]);
    }

    public function published(): static
    {
        return $this->state(['published_at' => now()]);
    }
}
