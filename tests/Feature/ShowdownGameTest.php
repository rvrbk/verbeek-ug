<?php

namespace Tests\Feature;

use App\Mcp\Resources\ArenaApp;
use App\Mcp\Servers\ShowdownServer;
use App\Mcp\Tools\PlayMatchTool;
use App\Mcp\Tools\ScoreboardTool;
use App\Mcp\Tools\StartMatchTool;
use App\Models\ShowdownMatch;
use App\Support\Showdown\Referee;
use App\Support\Showdown\Roster;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class ShowdownGameTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Http::fake();
    }

    private function story(ShowdownMatch $match, array $override = []): array
    {
        return [
            'match' => $match->code,
            'rounds' => array_map(fn () => ['move' => 'Jab', 'a' => 'Take that.', 'b' => 'Never.'], $match->script),
            'finale' => 'Victory.',
            ...$override,
        ];
    }

    public function test_the_referee_always_ends_with_a_knockout_by_the_winner(): void
    {
        for ($i = 0; $i < 300; $i++) {
            ['winner' => $winner, 'rounds' => $rounds] = Referee::roll();
            $last = end($rounds);
            $loser = $winner === 'a' ? 'b' : 'a';

            $this->assertLessThanOrEqual(6, count($rounds));
            $this->assertSame([$winner, true, 0], [$last['attacker'], $last['ko'], $last['hp'][$loser]]);
            $this->assertGreaterThan(0, $last['hp'][$winner]);
        }
    }

    public function test_missing_fighters_are_picked_at_random_from_the_category(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['category' => 'comic'])->assertOk();

        $fighters = ShowdownMatch::sole()->fighters;
        $this->assertSame(['comic', 'comic'], array_column($fighters, 'category'));
        $this->assertNotSame($fighters[0]['key'], $fighters[1]['key']);
    }

    public function test_the_writer_is_told_who_each_character_is(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'dracula'], ['name' => 'Moby Dick']]])
            ->assertSee(Roster::personality('Dracula'))
            ->assertSee('Moby Dick (b): not a built-in character');
    }

    public function test_every_built_in_character_has_a_personality(): void
    {
        foreach (Roster::all() as $fighter) {
            $this->assertNotNull(Roster::personality($fighter['name']), $fighter['name']);
        }
    }

    public function test_a_chosen_character_keeps_only_known_avatar_parts(): void
    {
        ShowdownServer::tool(StartMatchTool::class, [
            'fighters' => [['name' => 'Moby Dick', 'look' => ['skin' => 'white', 'headwear' => '<script>']], ['name' => 'batman']],
        ])->assertOk();

        $match = ShowdownMatch::sole();
        $this->assertSame('white', $match->fighters[0]['look']['skin']);
        $this->assertSame('none', $match->fighters[0]['look']['headwear']);
        $this->assertSame('Batman', $match->fighters[1]['name']);
        $this->assertFalse($match->from_roster);
    }

    public function test_playing_a_match_stores_the_story_and_returns_the_replay_link(): void
    {
        $match = ShowdownMatch::factory()->untold()->create();

        ShowdownServer::tool(PlayMatchTool::class, $this->story($match))
            ->assertOk()
            ->assertSee('/showdown/match/'.$match->code);

        $this->assertNotNull($match->fresh()->told_at);
        $this->assertNull($match->fresh()->published_at);
    }

    public function test_links_in_a_story_are_refused(): void
    {
        $match = ShowdownMatch::factory()->untold()->create();

        ShowdownServer::tool(PlayMatchTool::class, $this->story($match, ['finale' => 'Buy now at cheap-pills.com']))
            ->assertHasErrors();

        $this->assertNull($match->fresh()->told_at);
    }

    public function test_the_story_must_follow_the_rolled_number_of_rounds(): void
    {
        $match = ShowdownMatch::factory()->untold()->create();

        ShowdownServer::tool(PlayMatchTool::class, $this->story($match, ['rounds' => []]))->assertHasErrors();
    }

    public function test_a_played_match_cannot_be_rewritten(): void
    {
        $match = ShowdownMatch::factory()->create();

        ShowdownServer::tool(PlayMatchTool::class, $this->story($match))->assertHasErrors();
    }

    public function test_only_published_matches_are_listed_and_unknown_names_stay_off_the_scoreboard(): void
    {
        $roster = ShowdownMatch::factory()->create();
        $custom = ShowdownMatch::factory()->custom()->create(['fighters' => [
            ['key' => 'rude-name', 'name' => 'Rude Name', 'look' => []],
            ['key' => 'other', 'name' => 'Other', 'look' => []],
        ]]);

        $this->getJson('/api/showdown')
            ->assertOk()
            ->assertJsonCount(0, 'matches')
            ->assertJsonFragment(['name' => 'Cleopatra', 'wins' => 1])
            ->assertJsonMissing(['name' => 'Rude Name']);
        ShowdownServer::tool(ScoreboardTool::class)->assertDontSee('Rude Name');

        $custom->update(['published_at' => now()]);

        $this->getJson('/api/showdown')->assertJsonPath('matches.0.code', $custom->code)->assertJsonFragment(['name' => 'Rude Name']);
        $this->getJson('/api/showdown/matches/'.$roster->code)->assertOk()->assertJsonPath('rounds.0.move', 'Royal slap');
    }

    public function test_visitors_can_browse_the_built_in_characters(): void
    {
        $this->getJson('/api/showdown')->assertJsonCount(count(Roster::all()), 'fighters');
        $this->get('/showdown')->assertSee('Elizabeth Bennet', false);
    }

    public function test_an_unplayed_match_has_no_replay(): void
    {
        $match = ShowdownMatch::factory()->untold()->create();

        $this->getJson('/api/showdown/matches/'.$match->code)->assertNotFound();
        $this->get('/showdown/match/'.$match->code)->assertNotFound();
    }

    public function test_publishing_needs_the_signed_link_and_a_post(): void
    {
        $match = ShowdownMatch::factory()->create();
        $url = \URL::signedRoute('showdown.moderate', ['match' => $match->code]);

        $this->post('/showdown/moderate/'.$match->code, ['action' => 'publish'])->assertForbidden();
        $this->get($url)->assertOk();
        $this->assertNull($match->fresh()->published_at);

        $this->post($url, ['action' => 'publish'])->assertRedirect();
        $this->assertNotNull($match->fresh()->published_at);
    }

    public function test_the_mcp_endpoint_serves_the_arena_app_without_sign_in(): void
    {
        $response = $this->postJson('/mcp/showdown', [
            'jsonrpc' => '2.0', 'id' => 1, 'method' => 'resources/read', 'params' => ['uri' => (new ArenaApp)->uri()],
        ], ['Origin' => 'https://example.com']);

        $response->assertOk();
        $this->assertStringContainsString('function createArena', $response->json('result.contents.0.text'));
    }

    public function test_the_showdown_headline_is_not_replaced_by_a_help_answer(): void
    {
        $this->get('/showdown')->assertOk()
            ->assertSee('<h1>Pick two characters. Let them fight it out.</h1>', false)
            ->assertSee('Some AI apps cannot show the animation in the chat.', false);
    }

    public function test_showdown_pages_have_their_own_seo_and_replays_stay_out_of_the_index(): void
    {
        $match = ShowdownMatch::factory()->create();

        $this->get('/fr/showdown')->assertOk()->assertSee('Showdown : duels', false)->assertSee('og-showdown.jpg?v=5', false)->assertSee('VideoGame', false);
        $this->get('/showdown/match/'.$match->code)->assertOk()->assertSee('Cleopatra vs Sherlock Holmes', false)->assertSee('noindex', false);
        $this->get('/sitemap.xml')->assertSee('https://verbeek.ug/pt/showdown', false)->assertDontSee('showdown/match', false);
    }
}
