<?php

namespace Tests\Feature;

use App\Mcp\Resources\ArenaApp;
use App\Mcp\Servers\ShowdownServer;
use App\Mcp\Tools\ListFightersTool;
use App\Mcp\Tools\PlayMatchTool;
use App\Mcp\Tools\PlayRoundTool;
use App\Mcp\Tools\ScoreboardTool;
use App\Mcp\Tools\StartMatchTool;
use App\Models\ShowdownMatch;
use App\Support\Showdown\Duel;
use App\Support\Showdown\Referee;
use App\Support\Showdown\Roster;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Laravel\Mcp\Server\Attributes\RendersApp;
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

    public function test_every_built_in_character_has_balanced_stats_and_a_known_trait(): void
    {
        foreach (Roster::all() as $fighter) {
            $this->assertSame(17, array_sum($fighter['stats']), $fighter['name']);
            $this->assertArrayHasKey($fighter['trait'], Referee::TRAITS, $fighter['name']);
        }
    }

    public function test_the_stronger_fighter_wins_more_often_but_not_always(): void
    {
        $superman = Roster::find('Superman');
        $einstein = Roster::find('Albert Einstein');
        $wins = ['fight' => 0, 'argue' => 0];

        foreach (array_keys($wins) as $mode) {
            for ($i = 0; $i < 600; $i++) {
                $wins[$mode] += Referee::roll([$superman, $einstein], $mode)['winner'] === 'a' ? 1 : 0;
            }
        }

        $this->assertGreaterThan(330, $wins['fight']);
        $this->assertLessThan(600, $wins['fight']);
        $this->assertLessThan(270, $wins['argue']);
        $this->assertGreaterThan(0, $wins['argue']);
    }

    public function test_traits_change_the_damage_and_are_reported_in_the_round(): void
    {
        $opener = ['stats' => ['might' => 5, 'wit' => 5, 'charm' => 5], 'trait' => 'opener'];
        $plain = ['stats' => ['might' => 5, 'wit' => 5, 'charm' => 5]];
        $sawOpener = false;

        for ($i = 0; $i < 100; $i++) {
            foreach (Referee::roll([$opener, $plain])['rounds'] as $round) {
                $sawOpener = $sawOpener || ($round['attacker'] === 'a' && in_array('opener', $round['traits'] ?? [], true));
                $this->assertNotContains('tough', $round['traits'] ?? []);
            }
        }

        $this->assertTrue($sawOpener);
    }

    public function test_the_players_see_stats_and_traits_through_the_mcp_tools(): void
    {
        ShowdownServer::tool(ListFightersTool::class)
            ->assertSee('Superman (M10 W3 C4, Tough)')
            ->assertSee('Finisher: hits do 12 extra damage');

        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Superman'], ['name' => 'Moby Dick']], 'mode' => 'fight'])
            ->assertSee('Might 10, Wit 3, Charm 4; trait Tough')
            ->assertStructuredContent(fn ($json) => $json->where('stats.a.might', 10)->where('traits.a', 'tough')->where('stats.b', null)->etc());
    }

    public function test_an_interactive_match_starts_without_a_rolled_outcome(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Batman'], ['name' => 'Gandalf']], 'interactive' => true, 'mode' => 'fight'])
            ->assertOk()
            ->assertSee('played by the user')
            ->assertSee('special = Killer instinct')
            ->assertStructuredContent(fn ($json) => $json->where('interactive', true)->where('available', ['strike', 'feint', 'guard', 'special'])->etc());

        $match = ShowdownMatch::sole();
        $this->assertTrue($match->interactive);
        $this->assertSame([], $match->script);
        $this->assertNull($match->winner);
    }

    public function test_the_player_plays_an_interactive_match_to_the_end_and_then_tells_it(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Batman'], ['name' => 'Gandalf']], 'interactive' => true]);
        $match = ShowdownMatch::sole();

        ShowdownServer::tool(PlayMatchTool::class, $this->story($match))->assertHasErrors();

        for ($i = 0; $i < 6 && ! Duel::isOver($match->fresh()->script); $i++) {
            ShowdownServer::tool(PlayRoundTool::class, ['match' => $match->code, 'move' => 'strike'])->assertOk();
        }

        $match = $match->fresh();
        $script = $match->script;
        $last = end($script);
        $this->assertTrue($last['ko']);
        $this->assertSame('strike', $last['moves']['a']);
        $this->assertSame($last['attacker'], $match->winner);
        $this->assertNotNull($match->winner_key);

        ShowdownServer::tool(PlayRoundTool::class, ['match' => $match->code, 'move' => 'strike'])->assertHasErrors();
        ShowdownServer::tool(PlayMatchTool::class, $this->story($match))->assertOk()->assertSee('/showdown/match/'.$match->code);
    }

    public function test_each_round_gives_the_arena_the_match_so_far_to_animate(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Batman'], ['name' => 'Gandalf']], 'interactive' => true]);
        $match = ShowdownMatch::sole();

        ShowdownServer::tool(PlayRoundTool::class, ['match' => $match->code, 'move' => 'guard'])
            ->assertStructuredContent(fn ($json) => $json
                ->where('live', true)
                ->where('url', null)
                ->where('code', $match->code)
                ->has('rounds', 1)
                ->has('rounds.0.moves.a')
                ->has('fighters.0.stats')
                ->etc());

        $this->assertSame([PlayRoundTool::class], array_filter([PlayRoundTool::class], fn ($tool) => (new \ReflectionClass($tool))->getAttributes(RendersApp::class)));
    }

    public function test_a_special_move_can_be_played_once_and_a_quick_match_has_no_rounds_to_play(): void
    {
        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Genghis Khan'], ['name' => 'Moby Dick']], 'interactive' => true]);
        $match = ShowdownMatch::sole();

        ShowdownServer::tool(PlayRoundTool::class, ['match' => $match->code, 'move' => 'special'])->assertOk();
        $match = $match->fresh();

        if (! Duel::isOver($match->script)) {
            ShowdownServer::tool(PlayRoundTool::class, ['match' => $match->code, 'move' => 'special'])->assertHasErrors();
        }

        ShowdownServer::tool(StartMatchTool::class, ['fighters' => [['name' => 'Moby Dick']]]);
        $quick = ShowdownMatch::latest('id')->first();
        ShowdownServer::tool(PlayRoundTool::class, ['match' => $quick->code, 'move' => 'strike'])->assertHasErrors();
    }

    public function test_the_move_triangle_and_special_effects_decide_each_round(): void
    {
        $brute = array_merge(Roster::find('Genghis Khan'), ['stats' => ['might' => 5, 'wit' => 5, 'charm' => 5]]);
        $plain = ['key' => 'x', 'name' => 'X', 'category' => 'custom', 'look' => []];

        for ($i = 0; $i < 100; $i++) {
            $round = Duel::resolve([$brute, $plain], 'fight', [], 'strike');
            $moves = $round['moves'];

            if ($moves['b'] === 'feint') {
                $this->assertSame('a', $round['attacker']);
            }

            if ($moves['b'] === 'guard') {
                $this->assertSame('b', $round['attacker']);
            }

            if ($moves['b'] === 'strike') {
                $this->assertTrue($round['clash']);
            }

            $this->assertNotSame('special', $moves['b']);
        }

        $this->assertSame(['strike', 'feint', 'guard', 'special'], Duel::available($brute, [], 'a'));
        $this->assertSame(['strike', 'feint', 'guard'], Duel::available($brute, [['moves' => ['a' => 'special']]], 'a'));
        $this->assertSame(['strike', 'feint', 'guard'], Duel::available(Roster::find('Rocky Balboa'), [], 'a'));
        $this->assertSame(['strike', 'feint', 'guard', 'special'], Duel::available(Roster::find('Rocky Balboa'), [['hp' => ['a' => 40, 'b' => 90], 'ko' => false]], 'a'));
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

    public function test_both_play_tools_point_at_the_current_fingerprinted_arena(): void
    {
        $uri = (new ArenaApp)->uri();
        $this->assertMatchesRegularExpression('#^ui://resources/arena-app-[0-9a-f]{8}$#', $uri);

        $tools = $this->postJson('/mcp/showdown', ['jsonrpc' => '2.0', 'id' => 1, 'method' => 'tools/list'], ['Origin' => 'https://example.com'])
            ->assertOk()
            ->json('result.tools');
        $arenaTools = collect($tools)->filter(fn (array $tool) => isset($tool['_meta']['ui']))->mapWithKeys(fn (array $tool) => [$tool['name'] => $tool['_meta']['ui']['resourceUri']]);

        $this->assertSame(['play-round' => $uri, 'play-match' => $uri], $arenaTools->all());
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
