<?php

use App\Models\ShowdownCharacterRequest;
use App\Models\ShowdownMatch;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('showdown:requests {--handled=* : Ids to mark as handled}', function () {
    ShowdownCharacterRequest::whereIn('id', $this->option('handled'))->update(['handled_at' => now()]);

    $rows = ShowdownCharacterRequest::pending()->oldest()->get()->map(fn (ShowdownCharacterRequest $r) => [
        $r->id,
        $r->character,
        $r->note,
        $r->display_name ? $r->display_name.($r->show_name ? ' (show)' : ' (private)') : '',
        $r->created_at->toDateString(),
    ]);

    $this->table(['ID', 'Character', 'Note', 'Name', 'Date'], $rows);
})->purpose('List the pending Showdown character requests, or mark some as handled');

Artisan::command('showdown:publish {code} {--remove}', function (string $code) {
    $match = ShowdownMatch::where('code', $code)->firstOrFail();
    $this->option('remove') ? $match->delete() : $match->update(['published_at' => now()]);
    $this->info($this->option('remove') ? 'Removed.' : 'Published.');
})->purpose('Publish or remove a Showdown match');
