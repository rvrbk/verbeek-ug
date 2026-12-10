<?php

namespace App\Mcp\Resources;

use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\AppResource;
use Laravel\Mcp\Server\Attributes\AppMeta;
use Laravel\Mcp\Server\Attributes\Description;

#[Description('The animated Showdown arena.')]
#[AppMeta(prefersBorder: false)]
class ArenaApp extends AppResource
{
    /**
     * Chat apps keep the page they fetched for a URI, so the address carries a fingerprint of the player:
     * every change to arena.js or arena.css makes clients fetch the new version.
     */
    public function uri(): string
    {
        $fingerprint = substr(md5_file(resource_path('js/showdown/arena.js')).md5_file(resource_path('js/showdown/arena.css')), 0, 8);

        return "ui://resources/arena-app-{$fingerprint}";
    }

    public function handle(Request $request): Response
    {
        // The site and this app share one player; it is inlined because the sandbox cannot load our files.
        return Response::view('mcp.arena', [
            'title' => 'Showdown',
            'script' => file_get_contents(resource_path('js/showdown/arena.js')),
            'style' => file_get_contents(resource_path('js/showdown/arena.css')),
        ]);
    }
}
