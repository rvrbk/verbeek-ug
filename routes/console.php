<?php

use App\Models\ShowdownMatch;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('showdown:publish {code} {--remove}', function (string $code) {
    $match = ShowdownMatch::where('code', $code)->firstOrFail();
    $this->option('remove') ? $match->delete() : $match->update(['published_at' => now()]);
    $this->info($this->option('remove') ? 'Removed.' : 'Published.');
})->purpose('Publish or remove a Showdown match');
