---
title: Hello world
layout: base.njk
---
!{{ collections.modules.length }}! modules found
{{ collections.all.length }} (all, for reference)

{# NOTE: only nunjucks comments are actually treated as comments #}
{% for mod in collections.modules %}
<section id={{ mod.data.id }}>
	<div class="page">
		<div class="header"></div>
		<div class="page-content">
			{% set mp = mod.inputPath %}
			{% set board_path_mp = mp.slice(2, mp.lastIndexOf('/')+1)+"front_view.svg" %}
			{% include board_path_mp %}
			<h2>{{ mod.data.title }}</h2>
			<p><em>{{ mod.data.blurb }}</em></p>
			<p>{{ mod.data.instructions }}</p>
			{{ mod.content | safe }}
		<div class="footer"></div>
	</div>
</section>
{% endfor %}

<h2>Relative Modules</h2>
<ul>
{% for mod in collections.rModules %}
    <li>
        <h3>{{ mod.data.title }}</h3>
        <h3>{{ mod.inputPath }}</h3>
    </li>
{% endfor %}
</ul>
