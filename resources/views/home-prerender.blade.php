<h1>{{ $home['hero']['title'] }}</h1>
<p>{{ $home['hero']['subtitle'] }}</p>
<p>{{ $home['hero']['description'] }}</p>
<h2>{{ $home['flow']['title'] }}</h2>
<ol>
@foreach (['paid', 'matched', 'sent'] as $step)
    <li>{{ $home['flow'][$step] }}: {{ $home['flow'][$step . '_sub'] }}</li>
@endforeach
</ol>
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
