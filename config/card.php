<?php

/** The digital business card at /card, which the QR code on the printed card points to. */
return [
    'name' => 'Rik Verbeek',
    'job_title' => 'Founder and software developer',
    'organization' => 'verbeek.ug software solutions',
    'tagline' => 'Smart software for smart businesses: custom software, automation, mobile money and AI connected to your own systems.',
    'email' => 'info@verbeek.ug',
    'website' => 'https://verbeek.ug',
    // Optional, with the country code (+31…). Without it the page shows no phone number, call or WhatsApp button.
    'phone' => env('CARD_PHONE'),
    'booking_url' => 'https://lore.verbeek.ug/pointy/introduction?site=verbeek-ug',
    'links' => [
        ['label' => 'Send a message', 'url' => 'https://verbeek.ug/contact'],
        ['label' => 'See our work', 'url' => 'https://verbeek.ug/portfolio'],
        ['label' => 'GitHub', 'url' => 'https://github.com/rvrbk'],
    ],
];
