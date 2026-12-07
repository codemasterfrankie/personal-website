---
layout: blog.liquid
pagination:
  data: collections.blog
  size: 10
  alias: blog
---

{% block content %}
<article>
<a href="/blog">back to blog</a>;

<header>
<h1>{{ title }}</h1>
<time dateTime="{{ date | dateIso }}">
{{ date | dateIso }}
</time>
{% if description %}
<p>{{ description }}</p>
{% endif %}
</header>

<div class="content">
{{ content | safe }}
</div>

<a href="/blog">back to blog</a>
</article>
{% endblock %}