<?php

namespace Tests\Feature;

use Tests\TestCase;

class PrivacyPageTest extends TestCase
{
    public function test_the_privacy_policy_is_served_translated_and_listed(): void
    {
        $this->get('/privacy')
            ->assertOk()
            ->assertSee('<link rel="canonical" href="https://verbeek.ug/privacy">', false)
            ->assertSee('How long we keep it');
        $this->get('/pt/privacy')->assertOk()->assertSee('Os seus direitos');

        $this->get('/sitemap.xml')->assertSee('<loc>https://verbeek.ug/es/privacy</loc>', false);
    }
}
