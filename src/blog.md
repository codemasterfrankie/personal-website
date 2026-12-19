---
layout: page.liquid
title: blog
header: Blog
---

# {{ header }}

{%- for post in collections.post -%}
  {% include 'post-card.liquid' %}
{%- endfor -%}



