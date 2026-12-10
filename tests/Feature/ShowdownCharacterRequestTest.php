<?php

namespace Tests\Feature;

use App\Models\ShowdownCharacterRequest;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class ShowdownCharacterRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Http::fake();
        RateLimiter::clear('showdown-character-requests');
    }

    public function test_a_visitor_can_request_a_character_and_allow_their_name_to_be_shown(): void
    {
        $this->postJson('/api/showdown/requests', [
            'character' => 'Hercule Poirot',
            'note' => 'The Belgian detective.',
            'display_name' => 'Anna',
            'show_name' => true,
        ])->assertCreated();

        $this->assertDatabaseHas('showdown_character_requests', [
            'character' => 'Hercule Poirot',
            'display_name' => 'Anna',
            'show_name' => true,
            'handled_at' => null,
        ]);
    }

    public function test_the_name_is_never_shown_without_a_name_or_without_consent(): void
    {
        $this->postJson('/api/showdown/requests', ['character' => 'Poirot', 'show_name' => true])->assertCreated();
        $this->postJson('/api/showdown/requests', ['character' => 'Marple', 'display_name' => 'Bo'])->assertCreated();

        $this->assertFalse(ShowdownCharacterRequest::firstWhere('character', 'Poirot')->show_name);
        $this->assertFalse(ShowdownCharacterRequest::firstWhere('character', 'Marple')->show_name);
    }

    public function test_links_contact_details_and_missing_characters_are_refused(): void
    {
        $this->postJson('/api/showdown/requests', ['character' => 'Buy at cheap-pills.com'])->assertUnprocessable();
        $this->postJson('/api/showdown/requests', ['character' => 'Poirot', 'note' => 'mail me at a@b.com'])->assertUnprocessable();
        $this->postJson('/api/showdown/requests', ['character' => 'Poirot', 'display_name' => 'call 0612345678'])->assertUnprocessable();
        $this->postJson('/api/showdown/requests', [])->assertUnprocessable();

        $this->assertDatabaseCount('showdown_character_requests', 0);
    }

    public function test_a_filled_hidden_field_is_ignored_without_telling_the_bot(): void
    {
        $this->postJson('/api/showdown/requests', ['character' => 'Poirot', 'website' => 'x'])->assertOk();

        $this->assertDatabaseCount('showdown_character_requests', 0);
    }

    public function test_requests_per_visitor_are_throttled(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/showdown/requests', ['character' => "Character {$i}"])->assertCreated();
        }

        $this->postJson('/api/showdown/requests', ['character' => 'One too many'])->assertStatus(429);
    }

    public function test_the_owner_gets_a_telegram_message_with_the_request(): void
    {
        config(['services.telegram.bot_token' => 'token', 'services.telegram.chat_id' => '1']);

        $this->postJson('/api/showdown/requests', ['character' => 'Hercule Poirot', 'display_name' => 'Anna', 'show_name' => true])->assertCreated();

        Http::assertSent(fn ($request) => str_contains($request['text'], 'Hercule Poirot') && str_contains($request['text'], 'Anna'));
    }

    public function test_the_owner_can_list_pending_requests_and_mark_them_handled(): void
    {
        $request = ShowdownCharacterRequest::factory()->create(['character' => 'Hercule Poirot']);

        $this->artisan('showdown:requests')->expectsOutputToContain('Hercule Poirot')->assertSuccessful();
        $this->artisan('showdown:requests', ['--handled' => [$request->id]])->doesntExpectOutputToContain('Hercule Poirot')->assertSuccessful();

        $this->assertNotNull($request->fresh()->handled_at);
    }

    public function test_the_page_text_and_the_roster_carry_the_request_form_and_credit(): void
    {
        $this->get('/showdown')->assertOk()->assertSee('Missing your favourite character?', false);
        $this->getJson('/api/showdown')->assertJsonPath('fighters.0.requested_by', null);
    }

    public function test_a_new_request_is_pushed_to_lore_when_configured(): void
    {
        config(['services.lore.url' => 'https://lore.test', 'services.lore.token' => 'secret-token']);

        $this->postJson('/api/showdown/requests', ['character' => 'Poirot', 'note' => 'Belgian', 'display_name' => 'Anna', 'show_name' => true])->assertCreated();

        Http::assertSent(fn ($request) => $request->url() === 'https://lore.test/api/showdown/requests'
            && $request->hasHeader('Authorization', 'Bearer secret-token')
            && $request['character'] === 'Poirot'
            && $request['display_name'] === 'Anna'
            && $request['show_name'] === true);
    }

    public function test_a_failing_lore_does_not_break_the_request(): void
    {
        config(['services.lore.url' => 'https://lore.test', 'services.lore.token' => 'secret-token']);
        Http::fake(['lore.test/*' => Http::response([], 500)]);

        $this->postJson('/api/showdown/requests', ['character' => 'Poirot'])->assertCreated();

        $this->assertDatabaseCount('showdown_character_requests', 1);
    }
}
