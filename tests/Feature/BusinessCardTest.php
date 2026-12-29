<?php

namespace Tests\Feature;

use Tests\TestCase;

class BusinessCardTest extends TestCase
{
    public function test_the_card_pages_are_kept_out_of_search_in_every_language(): void
    {
        foreach (['/card', '/card/qr', '/fr/card', '/es/card/qr', '/pt/card'] as $path) {
            $this->get($path)->assertOk()->assertSee('<meta name="robots" content="noindex, follow">', false);
        }

        $this->get('/fr/card')->assertSee('<title>Carte de visite | verbeek.ug software solutions</title>', false)
            ->assertSee('<link rel="canonical" href="https://verbeek.ug/fr/card">', false);
        $this->get('/card/qr')->assertSee('<title>Business card | verbeek.ug software solutions</title>', false);
    }

    public function test_the_card_is_not_in_the_sitemap(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertDontSee('/card');
    }

    public function test_the_phone_buttons_need_a_phone_number(): void
    {
        config(['card.phone' => null, 'card.whatsapp' => null]);
        $this->getJson('/api/card')->assertOk()->assertExactJson(['phone' => null, 'whatsapp' => null]);

        config(['card.phone' => '+31 6 12345678']);
        $this->getJson('/api/card')->assertExactJson(['phone' => '+31612345678', 'whatsapp' => 'https://wa.me/31612345678']);
    }

    public function test_a_whatsapp_number_gets_a_whatsapp_button_but_no_call_button(): void
    {
        config(['card.phone' => null, 'card.whatsapp' => '+256 746 742550']);

        $this->getJson('/api/card')->assertExactJson(['phone' => null, 'whatsapp' => 'https://wa.me/256746742550']);
        $this->assertStringContainsString("TEL;TYPE=CELL,VOICE:+256746742550\r\n", $this->get('/card/contact.vcf')->getContent());
    }

    public function test_the_contact_file_holds_name_email_website_and_phone(): void
    {
        config(['card.phone' => '+31 6 12345678']);

        $response = $this->get('/card/contact.vcf')->assertOk()->assertHeader('Content-Type', 'text/vcard; charset=utf-8');
        $text = $response->getContent();

        $this->assertStringContainsString("BEGIN:VCARD\r\nVERSION:3.0\r\nN:Verbeek;Rik;;;\r\nFN:Rik Verbeek\r\n", $text);
        $this->assertStringContainsString("EMAIL;TYPE=INTERNET,WORK:info@verbeek.ug\r\n", $text);
        $this->assertStringContainsString("TEL;TYPE=CELL,VOICE:+31612345678\r\n", $text);
        $this->assertStringContainsString("URL:https://verbeek.ug\r\n", $text);
        $this->assertStringContainsString("X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/rik-verbeek-5b145b5/\r\n", $text);
    }
}
