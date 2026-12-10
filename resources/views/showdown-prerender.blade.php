{{-- Plain-HTML copy of the Showdown page, for crawlers that do not run JavaScript (rendered inside <noscript>). --}}
<main>
    <h1>{{ $text['h1'] }}</h1>
    <p>{{ $text['lead'] }}</p>
    <h2>{{ $text['gallery'] }}</h2>
    <p>{{ $text['gallery_text'] }}</p>
    @foreach (\App\Support\Showdown\Roster::CATEGORIES as $category)
        <h3>{{ $text['cat_' . $category] }}</h3>
        <p>{{ implode(', ', array_column(\App\Support\Showdown\Roster::all($category), 'name')) }}</p>
    @endforeach
    <h2>{{ $text['how'] }}</h2>
    <ol>
        <li>{{ $text['s1'] }}</li>
        <li>{{ $text['s2'] }}</li>
        <li>{{ $text['s3'] }}</li>
    </ol>
    <h3>{{ $text['own_title'] }}</h3>
    <p>{{ $text['own1'] }}</p>
    <p>{{ $text['own2'] }}</p>
    <p>{{ $text['own3'] }}</p>
    <h2>{{ $text['play'] }}</h2>
    <p>{{ $text['play_text'] }} {{ \App\Support\Seo::SITE }}/mcp/showdown</p>
    <p>{{ $text['claude_web'] }}</p>
    <p>{{ $text['others_text'] }} {{ $text['apps_note'] }}</p>
    <h2>{{ $text['req_title'] }}</h2>
    <p>{{ $text['req_text'] }}</p>
    <h2>{{ $text['help'] }}</h2>
    @for ($n = 1; $n <= 6; $n++)
        <h3>{{ $text['q' . $n] }}</h3>
        <p>{{ $text['answer' . $n] }}</p>
    @endfor
    <p>{{ $text['rules'] }}</p>
    <p><a href="{{ \App\Support\Seo::url('privacy', $lang) }}">{{ $text['privacy'] }}</a></p>
</main>
