{{-- Plain-HTML copy of the privacy policy, for readers that do not run JavaScript (rendered inside <noscript>). --}}
<main>
    <h1>{{ $text['h1'] }}</h1>
    <p>{{ $text['updated'] }}</p>
    <p>{{ $text['intro'] }}</p>
    @foreach ($text['sections'] as $section)
        <h2>{{ $section['heading'] }}</h2>
        <p>{{ $section['body'] }}</p>
    @endforeach
</main>
