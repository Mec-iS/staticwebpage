---
layout: default
title: Semiotic Memory for LLMs
description: Lorenzo Moriondo investigates how spectral search helps software agents recover the reasons behind past engineering decisions from code, tests and design notes.
editorial: true
featured_post: 024_relational_semiotics_for_llms
---
{% assign feature = site.posts | where: "slug", page.featured_post | first %}
<section class="opening">
  <div>
    <div class="label"><i></i> Independent research · London</div>
    <h1>Semiotic <br>Memory <br>for <em>LLMs</em></h1>
    <p class="deck">Spectral methods for agentic workflows in software factories.</p>
    <p>A test records what must happen. A design note explains why. Months later, how can a software agent connect the two when a developer asks for a change?</p>
    <div class="actions">
      {% if feature %}<a class="solid" href="{{ feature.url }}" aria-label="Featured post: {{ feature.title | escape }}">Featured post <span>→</span></a>{% endif %}
      <span class="more-links"><a href="/research/">Explore research →</a><a href="/software/">Open source ↗</a></span>
    </div>
  </div>
  <figure class="plate">
    <svg viewBox="0 0 560 400" role="img" aria-label="Illustration of a signal on a grid. Increasing the mode adds oscillations across the surface.">
      <g id="surface"></g>
    </svg>
    <figcaption><span>Fig. 01 &nbsp; / &nbsp; Grid eigenmode</span><label>Mode <input type="range" min="1" max="8" value="3" id="mode"><output for="mode">03</output></label></figcaption>
  </figure>
</section>
<script src="/assets/js/surface.js" defer></script>
<section class="band" id="devlog" aria-labelledby="devlog-title">
  <div>
    <div class="label">01 / Latest posts</div>
    <h2 id="devlog-title">DevLog</h2>
  </div>
  <div>
    {% if feature %}
    <a class="entry devlog-feature" href="{{ feature.url }}">
      <small>Featured · {{ feature.date | date: "%d %b %Y" }}</small>
      <h3>{{ feature.title | escape }}</h3>
      <p>{{ feature.description | escape }}</p>
      <span>Read the post →</span>
    </a>
    {% endif %}
    {% include devlog.html limit=2 exclude=feature.url %}
    <a href="/blog/#devlog">Browse all DevLog posts →</a>
  </div>
</section>
<section class="band">
  <div class="label">02 / Software factory</div>
  <div><h2>From issue to pull request</h2>
  <p>Follow a change through a repository. At each step, decide what evidence the agent needs, what it should retrieve and how a reviewer can check its work.</p>
  <a href="/workflows/">Walk through the example →</a></div>
</section>
<section class="band">
  <div class="label">03 / Research</div>
  <div><h2>What does similarity miss?</h2>
  <p>Two collections can have the same pairwise similarities and different relationships between features. Graph wiring makes those relationships available to a retrieval system.</p>
  <a href="/research/#papers">Read the papers →</a></div>
</section>
<section class="band">
  <div class="label">04 / Evaluation</div>
  <div><h2>Would the same fix work?</h2>
  <p>Compare human and model judgements on Unix &amp; Linux questions whose positions changed in search results.</p>
  <a href="/evidence/">Inspect the annotations →</a></div>
</section>
<section class="band">
  <div class="label">05 / Genefold Engineering</div>
  <div>{% include engineering.html featured=true %}<a href="/blog/">All writing →</a></div>
</section>
