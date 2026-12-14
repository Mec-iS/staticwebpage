---
layout: guide
permalink: /research/
section: Research programme
title: Semiotics for LLMs
description: A sign is a pointer between semantic fields, in text embeddings, vector databases and tools. A sign is mimetic to the context and to how people uses it. A software factory multiplies these potential points of mimesis, that is why it is difficult to manage meaning in AI infrastructure.
---
[Agent memory](#memory) · [Selected papers](#papers) · [Formal verification](#verification) · [Research timeline](/graph-wiring.html#panel-1)

## How does an agent interpret a sign?

**Syntax.** A call site shows where a retry occurs. A test describes a sequence of requests. Each gives the agent a different view of the same operation.

**Semantics.** A ticket about duplicate orders may be relevant to a design note about idempotency. How can a search system bring them together when their vocabulary differs?

**Pragmatics.** An engineer fixing the defect needs the contract and a failing test. An engineer writing release notes needs the effect on customers. The task changes which evidence matters.

## Why spectral methods?

Imagine a table with one document per row and one embedding feature per column. Cosine search compares rows. Graph wiring studies how columns vary together across the collection. Each document then becomes a signal on that feature graph.

The graph Laplacian measures how much a signal changes between connected features. Spectral methods separate patterns that vary slowly across the graph from those that change rapidly. The research question is when this extra information helps an agent find useful evidence.

[See a concrete separation argument](https://www.genefold.ai/engineering/006.html) · [Try the workflow](/workflows/)

## Memory across agent sessions
{: #memory}

Months after a team fixes duplicate orders, a developer asks an agent to change the retry policy. What should the agent remember? The original ticket explains the failure, the design note records the decision, and a regression test shows which behaviour the change must preserve.

An agent can keep those records outside its prompt and retrieve them when needed. Can spectral search recover the design decision when the new request mentions retries but the note calls the safeguard an *idempotency key*?

<figure class="interview">
  <div class="label">Podcast interview · AAIF Live</div>
  <iframe src="https://www.youtube-nocookie.com/embed/S5xbQXBiLs4" title="AAIF Live interview: arrowspace: Vector Spaces and Graph Wiring" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=S5xbQXBiLs4">Watch arrowspace: Vector Spaces and Graph Wiring on YouTube ↗</a></figcaption>
</figure>

[Read about persistent agent context](https://www.genefold.ai/engineering/007.html) · [Explore GeneFold-VD Community](/software/#genefold-vd-community)

<section>
  <h2 id="papers">Selected papers</h2>
  {% for paper in site.data.papers %}
    <a class="entry" href="{% if paper.doi %}https://doi.org/{{ paper.doi }}{% else %}{{ paper.url }}{% endif %}">
      <small>{{ paper.topic }} · {{ paper.type | default: 'Preprint' }}</small>{{ paper.title }} ↗
    </a>
  {% endfor %}
</section>

## Formal verification
{: #verification}

Six private Lean 4 projects cover selected claims. The proof source is not publicly available. The scope includes:

- **ArrowSpace:** bounds and scale invariance of the search index under the stated parameter constraints.
- **Feature-space separation:** an example where identical row inner products permit different feature-based rankings.
- **Epiplexity:** model assumptions and coding costs, without certifying observed compression ratios.
- **Latent spaces:** invariance of the recombined geometry when the spectral cut moves.
- **Spectral similarity:** recovery of cosine under the identity operator.
- **Graph wiring:** conditions and counterexamples for the relation between graph energy and surface area.

[Compare formal and empirical evidence →](/evidence/)

## Prototypes

Public research repositories: [Epiplexity](https://github.com/tuned-org-uk/graph-wiring-epiplexity), [latent diffusion](https://github.com/tuned-org-uk/arrowspace-latent-diffusion) and [Vibrational Deduction Transformer](https://github.com/tuned-org-uk/vibrational-deduction-transformer). Check each repository for reuse terms.
