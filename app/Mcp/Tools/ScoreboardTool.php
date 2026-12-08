<?php

namespace App\Mcp\Tools;

use App\Support\Showdown\Scoreboard;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Title;
use Laravel\Mcp\Server\Tool;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

#[Name('scoreboard')]
#[Title('Show the scoreboard')]
#[Description('The characters with the most wins.')]
#[IsReadOnly]
class ScoreboardTool extends Tool
{
    public function handle(Request $request): Response
    {
        $rows = Scoreboard::top();

        if ($rows === []) {
            return Response::text('Nobody has won yet.');
        }

        return Response::text(implode("\n", array_map(
            fn (array $row, int $i) => ($i + 1).". {$row['name']}: {$row['wins']} wins, {$row['losses']} losses",
            $rows,
            array_keys($rows),
        )));
    }
}
