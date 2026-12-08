<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Moderate match | Showdown</title>
    <style>body{font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem;line-height:1.5}button{padding:.6rem 1rem;margin-right:.5rem;cursor:pointer}</style>
</head>
<body>
    @php([$a, $b] = $match->fighters)
    <h1>{{ $a['name'] }} vs {{ $b['name'] }}</h1>
    <p>{{ ucfirst($match->mode) }}@if ($match->topic) about: {{ $match->topic }}@endif. Winner: {{ $match->winner === 'a' ? $a['name'] : $b['name'] }}.</p>
    <p><strong>{{ $match->published_at ? 'Published' : 'Not published' }}</strong></p>
    @foreach ($match->story['rounds'] ?? [] as $round)
        <p>{{ $a['name'] }}: {{ $round['a'] }}<br>{{ $b['name'] }}: {{ $round['b'] }}<br><em>{{ $round['move'] }}</em></p>
    @endforeach
    <p>{{ $match->story['finale'] ?? '' }}</p>
    <form method="post" action="{{ request()->fullUrl() }}">
        @csrf
        <button name="action" value="{{ $match->published_at ? 'unpublish' : 'publish' }}">{{ $match->published_at ? 'Unpublish' : 'Publish' }}</button>
        <button name="action" value="remove">Remove for good</button>
    </form>
</body>
</html>
