<?php

namespace App\Mcp\Tools;

use App\Support\Showdown\Referee;
use App\Support\Showdown\Roster;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Illuminate\Validation\Rule;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Title;
use Laravel\Mcp\Server\Tool;
use Laravel\Mcp\Server\Tools\Annotations\IsReadOnly;

#[Name('list-fighters')]
#[Title('List fighters')]
#[Description('List the built-in characters the user can choose from, with their Might, Wit and Charm and their trait, so the user can pick who wins a fight or an argument. Any other historical figure or fictional character works too, but fights as an average one.')]
#[IsReadOnly]
class ListFightersTool extends Tool
{
    public function handle(Request $request): Response
    {
        $data = $request->validate(['category' => ['nullable', Rule::in(['any', 'fiction', ...Roster::CATEGORIES])]]);
        $groups = [];

        foreach (Roster::all($data['category'] ?? null) as $fighter) {
            $groups[$fighter['category']][] = "{$fighter['name']} (M{$fighter['stats']['might']} W{$fighter['stats']['wit']} C{$fighter['stats']['charm']}, ".Referee::TRAITS[$fighter['trait']][0].')';
        }

        $lines = array_map(fn (string $category, array $names) => ucfirst($category).': '.implode(', ', $names), array_keys($groups), $groups);

        $traits = array_map(fn (array $trait) => "{$trait[0]}: {$trait[1]}", array_values(Referee::TRAITS));

        return Response::text(implode("\n", $lines)
            ."\n\nM = Might (decides fights), W = Wit and C = Charm (decide arguments). Traits:\n".implode("\n", $traits));
    }

    public function schema(JsonSchema $schema): array
    {
        return ['category' => $schema->string()->enum(['any', 'fiction', ...Roster::CATEGORIES])];
    }
}
