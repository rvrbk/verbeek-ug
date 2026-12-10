<?php

namespace App\Mcp\Servers;

use App\Mcp\Resources\ArenaApp;
use App\Mcp\Tools\ListFightersTool;
use App\Mcp\Tools\PlayMatchTool;
use App\Mcp\Tools\PlayRoundTool;
use App\Mcp\Tools\ScoreboardTool;
use App\Mcp\Tools\StartMatchTool;
use Laravel\Mcp\Server;
use Laravel\Mcp\Server\Attributes\Instructions;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Version;

#[Name('Showdown')]
#[Version('1.1.0')]
#[Instructions(<<<'TEXT'
Showdown is a party game: two characters (historical figures, cartoon, movie, book or comic characters) fight or argue, with animated avatars.

To play:
1. Call start-match. Pass the names the user gave (none, one or two); the game picks the rest at random. Do not ask the user questions first unless they want to choose.
2. The game has already decided who lands each hit and who wins. Write one exchange per round to fit that script, in the user's language, then call play-match once with all rounds. Do not write the dialogue out in chat before or after: play-match shows it.
3. Say one short sentence about the result and give the replay link.

Showdown is meant to be played. Unless the user clearly wants to just watch ("let them fight", "surprise me", "two random characters", "show me a match"), start an interactive match: call start-match with interactive set to true. A request such as "Start a showdown: Batman against Gandalf" is a request to play. Only for a watch-only request leave interactive out and follow steps 2 and 3 above. In an interactive match the user controls the first fighter, the computer the second. Show the user both fighters' Might, Wit, Charm and trait, and ask for a move: strike, feint, guard or the special move (once per match). Strike beats feint, feint beats guard, guard beats strike. Pass exactly the move the user chose to play-round, never choose for them, and after each round say in one or two lines what happened and ask for the next move. When play-round says the match is over, write the dialogue for every round that was played and call play-match as usual.

Personality is the point of the game. Each character must sound unmistakably like themselves: their real temperament, way of speaking, values and quirks, as history records them or as their stories show them. Historical figures know only their own time and are puzzled by anything later. Let them react to each other, so the same character argues differently with a different opponent. A reader should know who is speaking without seeing the name. Do not put invented real quotes in a historical figure's mouth as if they were genuine.

Keep it good-natured and suitable for all ages. Only historical figures and fictional characters: refuse living people. Never put personal details about the user or anyone else in a match, since replays are public to anyone with the link.
TEXT)]
class ShowdownServer extends Server
{
    protected array $tools = [
        StartMatchTool::class,
        PlayRoundTool::class,
        PlayMatchTool::class,
        ListFightersTool::class,
        ScoreboardTool::class,
    ];

    protected array $resources = [
        ArenaApp::class,
    ];
}
