<h1>{{ $home['hero']['title'] }}</h1>
<p>{{ $home['hero']['subtitle'] }}</p>
<p>{{ $home['hero']['description'] }}</p>
<h2>{{ $home['chat']['headline'] }}</h2>
<dl>
@foreach ($home['chat']['items'] as $item)
    <dt>{{ $item['q'] }}</dt>
    <dd>{{ $item['a'] }}</dd>
@endforeach
</dl>
<p>{{ $home['chat']['note'] }}</p>
@foreach ($home['slides']['items'] as $slide)
<h2>{{ $slide['headline'] }}</h2>
<p>{{ $slide['text'] }}</p>
<ul>
@foreach ($slide['lines'] as $line)
    <li>{{ $line }}</li>
@endforeach
</ul>
<p>{{ $slide['gain'] }}</p>
@endforeach
@foreach ($home['gains'] as $gain)
<h2>{{ $gain['title'] }}</h2>
<p>{{ $gain['text'] }}</p>
@endforeach
<h2>{{ $home['hero']['steps_label'] }}</h2>
<ol>
@foreach ($home['hero']['steps'] as $step)
    <li>{{ $step }}</li>
@endforeach
</ol>
<h2>{{ $data['labels']['solutions'] }}</h2>
<ul>
@foreach ($data['order'] as $slug)
    <li><a href="{{ \App\Support\Seo::url('solutions/' . $slug, $lang) }}">{{ $data['pages'][$slug]['card_title'] }}</a>: {{ $data['pages'][$slug]['summary'] }}</li>
@endforeach
</ul>
<h2>{{ $showdown['teaser_title'] }}</h2>
<p>{{ $showdown['teaser_text'] }} <a href="{{ \App\Support\Seo::url('showdown', $lang) }}">{{ $showdown['teaser_button'] }}</a></p>
