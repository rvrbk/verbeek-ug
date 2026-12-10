<?php

namespace Database\Factories;

use App\Models\ShowdownCharacterRequest;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ShowdownCharacterRequest>
 */
class ShowdownCharacterRequestFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        return [
            'character' => 'Hercule Poirot',
            'note' => 'The Belgian detective with the moustache.',
            'display_name' => 'Anna',
            'show_name' => true,
        ];
    }
}
