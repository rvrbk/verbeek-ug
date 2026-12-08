<?php

namespace App\Support\Showdown;

use Illuminate\Support\Str;

/**
 * What an avatar looks like. Only these values exist, so a look can never carry markup into the page.
 * The drawing itself is in resources/js/showdown/arena.js.
 */
class Look
{
    public const OPTIONS = [
        'species' => ['human', 'robot', 'cat', 'mouse', 'rabbit', 'duck', 'bear', 'dog', 'alien', 'ogre'],
        'skin' => ['pale', 'light', 'tan', 'brown', 'dark', 'green', 'blue', 'yellow', 'grey', 'pink', 'orange', 'black', 'white', 'red'],
        'hair' => ['none', 'short', 'long', 'curly', 'bun', 'mohawk', 'afro', 'spiky', 'bob', 'wild'],
        'hair_color' => ['black', 'brown', 'blonde', 'red', 'grey', 'white', 'blue', 'green', 'pink', 'orange'],
        'headwear' => ['none', 'crown', 'tophat', 'wizard', 'pirate', 'cowl', 'helmet', 'cap', 'deerstalker', 'bicorne', 'headband', 'bow', 'horns'],
        'facial_hair' => ['none', 'beard', 'mustache', 'goatee'],
        'eyewear' => ['none', 'glasses', 'monocle', 'mask', 'eyepatch', 'shades'],
        'outfit' => ['red', 'blue', 'green', 'purple', 'yellow', 'black', 'white', 'grey', 'orange', 'brown', 'pink'],
        'face' => ['square', 'long', 'round', 'soft', 'gaunt', 'heavy'],
        'mood' => ['smirk', 'scowl', 'grin', 'calm', 'cocky'],
        'build' => ['slim', 'average', 'huge'],
        'detail' => ['none', 'stubble', 'wrinkles', 'scar', 'freckles'],
    ];

    /** Fill in whatever is missing or unknown, the same way every time for the same name. */
    public static function normalize(string $name, array $look = []): array
    {
        $hash = hash('sha256', Str::lower($name));
        $result = [];

        foreach (array_keys(self::OPTIONS) as $i => $part) {
            $options = self::OPTIONS[$part];
            $value = $look[$part] ?? null;

            if (! in_array($value, $options, true)) {
                $value = match ($part) {
                    'species' => 'human',
                    'headwear', 'facial_hair', 'eyewear', 'detail' => 'none',
                    'build' => 'average',
                    'skin' => $options[hexdec(substr($hash, $i * 2, 2)) % 5],
                    default => $options[hexdec(substr($hash, $i * 2, 2)) % count($options)],
                };
            }

            $result[$part] = $value;
        }

        return $result;
    }
}
