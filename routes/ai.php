<?php

use App\Mcp\Servers\ShowdownServer;
use Laravel\Mcp\Facades\Mcp;

// Showdown is a public game: no sign-in, so it is rate limited and can only create and read matches.
Mcp::web('/mcp/showdown', ShowdownServer::class)
    ->middleware('throttle:240,1,showdown')
    ->name('mcp.showdown');
