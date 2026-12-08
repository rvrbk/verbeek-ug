<?php

namespace App\Mcp\Tools;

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
#[Description('List the built-in characters the user can choose from. Any other historical figure or fictional character works too.')]
#[IsReadOnly]
class ListFightersTool extends Tool
{
    public function handle(Request $request): Response
    {
        $data = $request->validate(['category' => ['nullable', Rule::in(['any', 'fiction', ...Roster::CATEGORIES])]]);
        $groups = [];

        foreach (Roster::all($data['category'] ?? null) as $fighter) {
            $groups[$fighter['category']][] = $fighter['name'];
        }

        $lines = array_map(fn (string $category, array $names) => ucfirst($category).': '.implode(', ', $names), array_keys($groups), $groups);

        return Response::text(implode("\n", $lines));
    }

    public function schema(JsonSchema $schema): array
    {
        return ['category' => $schema->string()->enum(['any', 'fiction', ...Roster::CATEGORIES])];
    }
}
