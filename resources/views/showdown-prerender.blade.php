{{-- Plain-HTML copy of the Showdown page, for crawlers that do not run JavaScript (rendered inside <noscript>). --}}
<main>
    <h1>{{ $text['h1'] }}</h1>
    <p>{{ $text['lead'] }}</p>
    <h2>{{ $text['how'] }}</h2>
    <ol>
        <li>{{ $text['s1'] }}</li>
        <li>{{ $text['s2'] }}</li>
        <li>{{ $text['s3'] }}</li>
    </ol>
    <h2>{{ $text['play'] }}</h2>
    <p>{{ $text['play_text'] }} {{ \App\Support\Seo::SITE }}/mcp/showdown</p>
    <p>{{ $text['claude_web'] }}</p>
    <p>{{ $text['others_text'] }} {{ $text['apps_note'] }}</p>
    <p>{{ $text['rules'] }}</p>
</main>
