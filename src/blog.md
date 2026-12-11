---
layout: page.liquid
title: blog
header: BLOG
---

# {{ header }}

<ul>
{%- for post in collections.post -%}
  {% include 'post-card.liquid' %}
{%- endfor -%}
</ul>


