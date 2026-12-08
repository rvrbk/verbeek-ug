<?php

namespace Tests\Feature;

use App\Support\Showdown\Roster;
use Tests\TestCase;

class HomeSeoTest extends TestCase
{
    public function test_home_page_gives_crawlers_without_javascript_the_hero_in_every_language(): void
    {
        foreach (['en' => '/', 'fr' => '/fr', 'es' => '/es', 'pt' => '/pt'] as $lang => $path) {
            $home = json_decode(file_get_contents(resource_path('js/i18n/home.'.$lang.'.json')), true);

            $response = $this->get($path);

            $response->assertOk();
            $response->assertSee('<noscript>', false);
            $response->assertSee('<h1>'.e($home['hero']['title']).'</h1>', false);
            $response->assertSee(e($home['chat']['items'][0]['q']), false);
            $response->assertSee($home['slides']['items'][2]['headline'], false);
        }
    }

    public function test_share_image_is_versioned_so_social_networks_fetch_the_new_one(): void
    {
        $this->get('/')->assertSee('content="https://verbeek.ug/images/og-image.jpg?v=6"', false);
    }

    public function test_structured_data_says_worldwide_with_africa(): void
    {
        $this->get('/')->assertSee('"areaServed":[{"@type":"Continent","name":"Africa"},"Worldwide"]', false);
    }

    public function test_showdown_numbers_on_the_home_page_match_the_roster(): void
    {
        $characters = count(Roster::all());
        $page = file_get_contents(resource_path('js/pages/Home.vue'));

        $this->assertStringContainsString("{ key: 'characters', count: {$characters} }", $page);
        $this->assertStringContainsString("{ key: 'matchups', count: ".($characters * ($characters - 1) / 2).' }', $page);
    }
}
