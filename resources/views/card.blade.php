<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $card['name'] }} | {{ $card['organization'] }}</title>
    <meta name="description" content="{{ $card['job_title'] }} at {{ $card['organization'] }}. Save the contact, book an introduction call or send a message.">
    <meta name="robots" content="noindex">
    <link rel="canonical" href="https://verbeek.ug/card">
    <meta property="og:site_name" content="verbeek.ug software solutions">
    <meta property="og:title" content="{{ $card['name'] }} | {{ $card['organization'] }}">
    <meta property="og:description" content="{{ $card['tagline'] }}">
    <meta property="og:type" content="profile">
    <meta property="og:url" content="https://verbeek.ug/card">
    <meta property="og:image" content="https://verbeek.ug/logo.png">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; min-height: 100vh; background: #003885; color: #fff; font-family: 'Ubuntu', 'Helvetica Neue', ui-sans-serif, system-ui, sans-serif; line-height: 1.5; -webkit-font-smoothing: antialiased; }
        main { max-width: 26rem; margin: 0 auto; padding: 2.5rem 1.25rem 3rem; }
        .brand { font-size: .8rem; letter-spacing: .15em; text-transform: uppercase; color: #f5ab8b; }
        h1 { margin: .5rem 0 0; font-size: 2rem; line-height: 1.15; }
        .role { margin: .35rem 0 0; color: rgba(255, 255, 255, .75); }
        .tagline { margin: 1rem 0 0; font-size: .95rem; color: rgba(255, 255, 255, .85); }
        .stack { display: grid; gap: .75rem; margin-top: 1.5rem; }
        .btn { display: block; padding: .9rem 1rem; border-radius: .5rem; border: 1px solid rgba(255, 255, 255, .35); color: #fff; text-align: center; text-decoration: none; font-weight: 500; }
        .btn:hover, .btn:focus-visible { background: rgba(255, 255, 255, .12); }
        .btn-primary { background: #f5ab8b; border-color: #f5ab8b; color: #002a66; font-size: 1.05rem; }
        .btn-primary:hover, .btn-primary:focus-visible { background: #f8bfa5; }
        .rows { margin-top: 1.5rem; border-top: 1px solid rgba(255, 255, 255, .2); }
        .rows a { display: flex; gap: 1rem; padding: .85rem 0; border-bottom: 1px solid rgba(255, 255, 255, .2); color: #fff; text-decoration: none; }
        .rows span { width: 4.5rem; flex-shrink: 0; color: rgba(255, 255, 255, .6); }
        .rows a:hover b, .rows a:focus-visible b { text-decoration: underline; }
        .rows b { font-weight: 500; overflow-wrap: anywhere; }
    </style>
</head>
<body>
<main>
    <div class="brand">{{ $card['organization'] }}</div>
    <h1>{{ $card['name'] }}</h1>
    <p class="role">{{ $card['job_title'] }}</p>
    <p class="tagline">{{ $card['tagline'] }}</p>

    <div class="stack">
        <a class="btn btn-primary" href="{{ route('card.vcard') }}">Add to contacts</a>
        <a class="btn" href="{{ $card['booking_url'] }}" rel="noopener">Book an introduction call</a>
        @if($whatsapp)<a class="btn" href="{{ $whatsapp }}" rel="noopener">WhatsApp</a>@endif
        @foreach($card['links'] as $link)<a class="btn" href="{{ $link['url'] }}" rel="noopener">{{ $link['label'] }}</a>@endforeach
    </div>

    <div class="rows">
        @if($phone)<a href="tel:{{ $phone }}"><span>Phone</span><b>{{ $card['phone'] }}</b></a>@endif
        <a href="mailto:{{ $card['email'] }}"><span>Email</span><b>{{ $card['email'] }}</b></a>
        <a href="{{ $card['website'] }}"><span>Website</span><b>{{ preg_replace('#^https?://#', '', $card['website']) }}</b></a>
    </div>
</main>
</body>
</html>
