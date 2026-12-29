<?php

/** The digital business card at /card, which the QR code on the printed card points to. */
return [
    'name' => 'Rik Verbeek',
    'job_title' => 'Founder and software developer',
    'organization' => 'verbeek.ug software solutions',
    'tagline' => 'Smart software for smart businesses: custom software, automation, mobile money and AI connected to your own systems.',
    'email' => 'info@verbeek.ug',
    'website' => 'https://verbeek.ug',
    'linkedin' => 'https://www.linkedin.com/in/rik-verbeek-5b145b5/',
    // Optional, with the country code (+31…). Without it the page shows no phone number, call or WhatsApp button.
    'phone' => env('CARD_PHONE'),
    // WhatsApp Business number: gets a WhatsApp button and goes into the contact file, but no call button.
    'whatsapp' => env('CARD_WHATSAPP', '+256746742550'),
];
