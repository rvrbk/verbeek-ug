<?php

namespace Tests\Feature;

use Tests\TestCase;

class BusinessCardTest extends TestCase
{
    public function test_the_card_page_links_to_contact_booking_and_the_site_and_stays_out_of_search(): void
    {
        config(['card.phone' => '+31 6 12345678']);

        $this->get('/card')->assertOk()
            ->assertSee('<meta name="robots" content="noindex">', false)
            ->assertSee('Add to contacts')
            ->assertSee('https://lore.verbeek.ug/pointy/introduction?site=verbeek-ug', false)
            ->assertSee('mailto:info@verbeek.ug', false)
            ->assertSee('tel:+31612345678', false)
            ->assertSee('https://wa.me/31612345678', false)
            ->assertSee('href="https://verbeek.ug"', false);
    }

    public function test_the_phone_buttons_are_left_out_when_no_phone_is_set(): void
    {
        config(['card.phone' => null]);

        $this->get('/card')->assertOk()->assertDontSee('tel:', false)->assertDontSee('wa.me', false);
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
    }

    public function test_the_card_is_not_in_the_sitemap(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertDontSee('/card');
    }
}
