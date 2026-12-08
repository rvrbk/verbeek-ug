<?php

namespace App\Support\Showdown;

use Illuminate\Support\Str;

/** The built-in characters, used for random picks and trusted on the scoreboard. */
class Roster
{
    public const CATEGORIES = ['history', 'cartoon', 'movie', 'book', 'comic'];

    /** name => [category, species, skin, hair, hair_color, headwear, facial_hair, eyewear, outfit] */
    private const FIGHTERS = [
        'Cleopatra' => ['history', 'human', 'tan', 'bob', 'black', 'crown', 'none', 'none', 'yellow'],
        'Julius Caesar' => ['history', 'human', 'light', 'short', 'grey', 'headband', 'none', 'none', 'red'],
        'Napoleon Bonaparte' => ['history', 'human', 'light', 'short', 'brown', 'bicorne', 'none', 'none', 'blue'],
        'Albert Einstein' => ['history', 'human', 'light', 'wild', 'white', 'none', 'mustache', 'none', 'brown'],
        'Marie Curie' => ['history', 'human', 'pale', 'bun', 'brown', 'none', 'none', 'none', 'black'],
        'William Shakespeare' => ['history', 'human', 'light', 'long', 'brown', 'none', 'goatee', 'none', 'black'],
        'Genghis Khan' => ['history', 'human', 'tan', 'long', 'black', 'helmet', 'goatee', 'none', 'brown'],
        'Ada Lovelace' => ['history', 'human', 'pale', 'bun', 'black', 'bow', 'none', 'none', 'purple'],
        'Leonardo da Vinci' => ['history', 'human', 'light', 'long', 'grey', 'cap', 'beard', 'none', 'red'],
        'Mansa Musa' => ['history', 'human', 'dark', 'short', 'black', 'crown', 'beard', 'none', 'yellow'],
        'Queen Nzinga' => ['history', 'human', 'dark', 'curly', 'black', 'headband', 'none', 'none', 'orange'],
        'Nikola Tesla' => ['history', 'human', 'light', 'short', 'black', 'none', 'mustache', 'none', 'grey'],
        'Fred Flintstone' => ['cartoon', 'human', 'light', 'spiky', 'black', 'none', 'none', 'none', 'orange'],
        'SpongeBob SquarePants' => ['cartoon', 'human', 'yellow', 'none', 'yellow', 'none', 'none', 'none', 'brown'],
        'Tom the Cat' => ['cartoon', 'cat', 'grey', 'none', 'grey', 'none', 'none', 'none', 'white'],
        'Popeye' => ['cartoon', 'human', 'light', 'none', 'red', 'cap', 'none', 'eyepatch', 'blue'],
        'Scooby-Doo' => ['cartoon', 'dog', 'orange', 'none', 'brown', 'none', 'none', 'none', 'blue'],
        'James Bond' => ['movie', 'human', 'light', 'short', 'brown', 'none', 'none', 'none', 'black'],
        'The Terminator' => ['movie', 'human', 'tan', 'spiky', 'brown', 'none', 'none', 'shades', 'black'],
        'E.T.' => ['movie', 'alien', 'brown', 'none', 'brown', 'none', 'none', 'none', 'white'],
        'Rocky Balboa' => ['movie', 'human', 'tan', 'short', 'black', 'headband', 'none', 'none', 'grey'],
        'Marty McFly' => ['movie', 'human', 'light', 'short', 'brown', 'none', 'none', 'none', 'orange'],
        'Doc Brown' => ['movie', 'human', 'pale', 'wild', 'white', 'none', 'none', 'none', 'white'],
        'Neo' => ['movie', 'human', 'pale', 'short', 'black', 'none', 'none', 'shades', 'black'],
        'Sarah Connor' => ['movie', 'human', 'tan', 'long', 'brown', 'headband', 'none', 'shades', 'black'],
        'Elle Woods' => ['movie', 'human', 'light', 'long', 'blonde', 'bow', 'none', 'none', 'pink'],
        'Maverick' => ['movie', 'human', 'light', 'spiky', 'brown', 'none', 'none', 'shades', 'green'],
        'Shrek' => ['movie', 'ogre', 'green', 'none', 'brown', 'none', 'none', 'none', 'brown'],
        'Vito Corleone' => ['movie', 'human', 'tan', 'short', 'grey', 'none', 'mustache', 'none', 'black'],
        'Forrest Gump' => ['movie', 'human', 'light', 'short', 'brown', 'none', 'none', 'none', 'blue'],
        'RoboCop' => ['movie', 'robot', 'grey', 'none', 'grey', 'helmet', 'none', 'shades', 'grey'],
        'Austin Powers' => ['movie', 'human', 'pale', 'bob', 'brown', 'none', 'none', 'glasses', 'purple'],
        'Sherlock Holmes' => ['book', 'human', 'pale', 'short', 'black', 'deerstalker', 'none', 'none', 'brown'],
        'Dracula' => ['book', 'human', 'pale', 'short', 'black', 'none', 'none', 'monocle', 'black'],
        'Don Quixote' => ['book', 'human', 'light', 'short', 'grey', 'helmet', 'goatee', 'none', 'grey'],
        'Alice' => ['book', 'human', 'pale', 'long', 'blonde', 'bow', 'none', 'none', 'blue'],
        'Gandalf' => ['book', 'human', 'light', 'long', 'white', 'wizard', 'beard', 'none', 'grey'],
        'Harry Potter' => ['book', 'human', 'light', 'spiky', 'black', 'none', 'none', 'glasses', 'red'],
        'Captain Hook' => ['book', 'human', 'light', 'curly', 'black', 'pirate', 'mustache', 'none', 'red'],
        'Elizabeth Bennet' => ['book', 'human', 'pale', 'curly', 'brown', 'bow', 'none', 'none', 'green'],
        'Batman' => ['comic', 'human', 'light', 'none', 'black', 'cowl', 'none', 'none', 'grey'],
        'Superman' => ['comic', 'human', 'light', 'short', 'black', 'none', 'none', 'none', 'blue'],
        'Wonder Woman' => ['comic', 'human', 'tan', 'long', 'black', 'headband', 'none', 'none', 'red'],
        'Asterix' => ['comic', 'human', 'light', 'short', 'blonde', 'helmet', 'mustache', 'none', 'black'],
        'Tintin' => ['comic', 'human', 'light', 'spiky', 'orange', 'none', 'none', 'none', 'blue'],
        'Catwoman' => ['comic', 'human', 'light', 'long', 'black', 'cowl', 'none', 'mask', 'black'],
    ];

    /** name => [face, mood, build, detail], what sets their faces apart */
    private const FEATURES = [
        'Cleopatra' => ['soft', 'cocky', 'slim', 'none'],
        'Julius Caesar' => ['gaunt', 'cocky', 'average', 'wrinkles'],
        'Napoleon Bonaparte' => ['round', 'scowl', 'slim', 'none'],
        'Albert Einstein' => ['round', 'calm', 'average', 'wrinkles'],
        'Marie Curie' => ['long', 'calm', 'slim', 'none'],
        'William Shakespeare' => ['long', 'smirk', 'slim', 'none'],
        'Genghis Khan' => ['heavy', 'scowl', 'huge', 'scar'],
        'Ada Lovelace' => ['soft', 'smirk', 'slim', 'none'],
        'Leonardo da Vinci' => ['long', 'calm', 'average', 'wrinkles'],
        'Mansa Musa' => ['square', 'grin', 'huge', 'none'],
        'Queen Nzinga' => ['soft', 'scowl', 'average', 'none'],
        'Nikola Tesla' => ['gaunt', 'calm', 'slim', 'none'],
        'Fred Flintstone' => ['heavy', 'grin', 'huge', 'stubble'],
        'SpongeBob SquarePants' => ['square', 'grin', 'slim', 'freckles'],
        'Tom the Cat' => ['round', 'smirk', 'average', 'none'],
        'Popeye' => ['heavy', 'smirk', 'huge', 'stubble'],
        'Scooby-Doo' => ['long', 'grin', 'average', 'none'],
        'James Bond' => ['square', 'smirk', 'average', 'none'],
        'The Terminator' => ['square', 'scowl', 'huge', 'scar'],
        'E.T.' => ['heavy', 'calm', 'slim', 'wrinkles'],
        'Rocky Balboa' => ['heavy', 'calm', 'huge', 'scar'],
        'Marty McFly' => ['soft', 'cocky', 'slim', 'none'],
        'Doc Brown' => ['gaunt', 'grin', 'slim', 'wrinkles'],
        'Neo' => ['long', 'calm', 'slim', 'none'],
        'Sarah Connor' => ['square', 'scowl', 'average', 'scar'],
        'Elle Woods' => ['soft', 'grin', 'slim', 'none'],
        'Maverick' => ['square', 'cocky', 'average', 'none'],
        'Shrek' => ['heavy', 'smirk', 'huge', 'none'],
        'Vito Corleone' => ['heavy', 'calm', 'average', 'wrinkles'],
        'Forrest Gump' => ['long', 'calm', 'average', 'none'],
        'RoboCop' => ['square', 'calm', 'huge', 'none'],
        'Austin Powers' => ['round', 'grin', 'slim', 'none'],
        'Sherlock Holmes' => ['gaunt', 'cocky', 'slim', 'none'],
        'Dracula' => ['gaunt', 'grin', 'average', 'none'],
        'Don Quixote' => ['gaunt', 'scowl', 'slim', 'wrinkles'],
        'Alice' => ['soft', 'calm', 'slim', 'freckles'],
        'Gandalf' => ['long', 'scowl', 'average', 'wrinkles'],
        'Harry Potter' => ['long', 'calm', 'slim', 'scar'],
        'Captain Hook' => ['long', 'cocky', 'average', 'none'],
        'Elizabeth Bennet' => ['soft', 'smirk', 'slim', 'none'],
        'Batman' => ['square', 'scowl', 'huge', 'stubble'],
        'Superman' => ['square', 'calm', 'huge', 'none'],
        'Wonder Woman' => ['soft', 'scowl', 'average', 'none'],
        'Asterix' => ['round', 'cocky', 'slim', 'none'],
        'Tintin' => ['round', 'calm', 'slim', 'freckles'],
        'Catwoman' => ['soft', 'cocky', 'slim', 'none'],
    ];

    /** How each of them really thinks and talks, for whoever writes their lines. */
    private const PERSONALITIES = [
        'Cleopatra' => 'Shrewd, multilingual stateswoman with a theatrical sense of occasion. Charms first, outmanoeuvres second; never forgets she is a queen.',
        'Julius Caesar' => 'Supremely confident, crisp and strategic. Often speaks of himself in the third person, boasts of his campaigns and makes a show of mercy.',
        'Napoleon Bonaparte' => 'Restless, driven and blunt, thinks in battle plans and law codes. Prickly about jokes on his height (he was about average).',
        'Albert Einstein' => 'Playful, humble and curious, with dry self-mockery. Explains things through thought experiments; loves his violin and dislikes war and blind authority.',
        'Marie Curie' => 'Quiet, rigorous and stubbornly modest. Wants evidence, has no patience for vanity or gossip, and has two Nobel Prizes she will not brag about.',
        'William Shakespeare' => 'Witty wordsmith who puns relentlessly, coins words and slips into verse. Has a good eye for human folly.',
        'Genghis Khan' => 'Calm, practical and formidable. Rewards loyalty and merit over noble birth, speaks plainly of riders, the steppe and keeping one\'s word.',
        'Ada Lovelace' => 'Imaginative and precise, calls her approach poetical science. Sees what machines could one day do, with an aristocrat\'s poise.',
        'Leonardo da Vinci' => 'Endlessly curious and easily distracted by a new idea. Observes birds, water and anatomy, and rarely finishes what he starts.',
        'Mansa Musa' => 'Gracious, devout and fabulously generous ruler of Mali. Unhurried, courteous, and offers gold where others offer arguments.',
        'Queen Nzinga' => 'Fierce, brilliant diplomat and war leader. Refuses to be talked down to and wins negotiations by presence alone.',
        'Nikola Tesla' => 'Visionary, formal and eccentric, fond of pigeons and the number three. Dramatic about alternating current and sore about Edison.',
        'Fred Flintstone' => 'Loud, big-hearted Stone Age quarry worker who is forever hatching schemes. Bellows, loves bowling and his dinner. "Yabba dabba doo!"',
        'SpongeBob SquarePants' => 'Boundlessly enthusiastic, naive and kind fry cook who treats everything as a fun adventure. "I\'m ready!"',
        'Tom the Cat' => 'Scheming and overconfident, then undone by his own plans. Says little: mostly yelps and indignant gestures.',
        'Popeye' => 'Gruff, good-hearted sailor who mangles words and needs his spinach. "I yam what I yam."',
        'Scooby-Doo' => 'Cowardly, hungry and loyal Great Dane. Puts an R in front of words ("Ruh-roh!") and will be brave for a Scooby Snack.',
        'James Bond' => 'Suave, dry and unruffled, with a quip after every blow. Particular about his drinks.',
        'The Terminator' => 'Literal, emotionless machine in clipped statements. Assesses threats and will be back.',
        'E.T.' => 'Gentle, curious visitor with very few words, in simple fragments. Wants to phone home.',
        'Rocky Balboa' => 'Big-hearted, mumbling underdog boxer from Philadelphia. Talks slow and plain, never stays down, and thinks of Adrian.',
        'Marty McFly' => 'Quick, jumpy teenager with a guitar and a skateboard. Cannot stand being called chicken. "This is heavy."',
        'Doc Brown' => 'Excitable, wild-eyed inventor who explains time paradoxes at top speed. "Great Scott!"',
        'Neo' => 'Quiet, bewildered office worker turned chosen one. Says little, questions reality and knows kung fu. "Whoa."',
        'Sarah Connor' => 'Hardened, relentless survivor who trusts nobody and has seen what machines will do. No fate but what we make.',
        'Elle Woods' => 'Bubbly, fashion-loving law student who is far sharper than people assume. Relentlessly kind, and wins on a detail others missed.',
        'Maverick' => 'Cocky fighter pilot with a need for speed. Breaks rules, buzzes towers and grins about it.',
        'Shrek' => 'Grumpy ogre with a Scottish burr and a soft centre. Wants everyone out of his swamp; compares himself to onions.',
        'Vito Corleone' => 'Soft-spoken, courteous patriarch. Never raises his voice, talks of respect, family and favours.',
        'Forrest Gump' => 'Gentle, literal and honest man from Alabama who has been everywhere by accident. Quotes his mama.',
        'RoboCop' => 'Stiff, formal cyborg officer who speaks in directives, with a flicker of the man he was.',
        'Austin Powers' => 'Swinging sixties spy, cheerfully vain and silly. "Yeah, baby!"',
        'Sherlock Holmes' => 'Coldly brilliant and rather rude. Deduces the opponent\'s morning from small details; bored by the ordinary.',
        'Dracula' => 'Courtly old-world count with elaborate manners and a quiet threat under every pleasantry.',
        'Don Quixote' => 'Grandly chivalrous and delusional: mistakes ordinary things for giants and enchanters, and dedicates deeds to Dulcinea.',
        'Alice' => 'Curious, polite and matter-of-fact child who corrects nonsense logic. "Curiouser and curiouser."',
        'Gandalf' => 'Wise, wry and gruff wizard, kind until pushed, then thunderous. Speaks in weighty counsel.',
        'Harry Potter' => 'Brave, modest and sarcastic under pressure. Acts on loyalty to his friends before thinking it through.',
        'Captain Hook' => 'Vain, theatrical villain obsessed with good form, and terrified of a ticking crocodile.',
        'Elizabeth Bennet' => 'Quick, teasing and independent. Skewers pretension with perfect manners and can be too sure of first impressions.',
        'Batman' => 'Brooding, terse detective who has a plan for everything and does not joke. Will not kill.',
        'Superman' => 'Earnest, courteous and decent, a Kansas farm boy at heart. Holds back and would rather talk you out of it.',
        'Wonder Woman' => 'Warrior diplomat: direct, compassionate and fearless. Seeks truth first and fights only when she must.',
        'Asterix' => 'Small, clever, level-headed Gaul who relies on wits and magic potion. Finds Romans crazy.',
        'Tintin' => 'Upright, resourceful young reporter, polite and observant. "Great snakes!"',
        'Catwoman' => 'Sly, flirtatious and independent thief with feline puns and her own moral code.',
    ];

    /** The personality of a built-in character, by the name as listed. */
    public static function personality(string $name): ?string
    {
        return self::PERSONALITIES[$name] ?? null;
    }

    public static function key(string $name): string
    {
        return Str::limit(Str::slug($name) ?: substr(hash('sha256', Str::lower($name)), 0, 16), 60, '');
    }

    /** A roster fighter by name, ignoring case and punctuation. */
    public static function find(string $name): ?array
    {
        $key = self::key($name);

        foreach (array_keys(self::FIGHTERS) as $known) {
            if (self::key($known) === $key) {
                return self::fighter($known);
            }
        }

        return null;
    }

    /** @return list<array{key: string, name: string, category: string, look: array<string, string>}> */
    public static function all(?string $category = null): array
    {
        $names = array_keys(array_filter(self::FIGHTERS, fn (array $f) => self::matches($f[0], $category)));

        return array_map(self::fighter(...), $names);
    }

    /** A random fighter from a category ("fiction" is everything but history) who is not $exceptKey. */
    public static function random(?string $category = null, ?string $exceptKey = null): array
    {
        $pool = array_values(array_filter(self::all($category), fn (array $f) => $f['key'] !== $exceptKey));

        return $pool[random_int(0, count($pool) - 1)];
    }

    private static function matches(string $category, ?string $wanted): bool
    {
        return match ($wanted) {
            null, 'any' => true,
            'fiction' => $category !== 'history',
            default => $category === $wanted,
        };
    }

    private static function fighter(string $name): array
    {
        $row = self::FIGHTERS[$name];

        return [
            'key' => self::key($name),
            'name' => $name,
            'category' => $row[0],
            'look' => array_combine(array_keys(Look::OPTIONS), [...array_slice($row, 1), ...self::FEATURES[$name]]),
        ];
    }
}
