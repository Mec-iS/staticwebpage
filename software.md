---
layout: guide
permalink: /software/
section: Open source
title: Tools for retrieval
description: Start with a library to investigate rankings or a database to keep technical context across agent sessions.
---
## ArrowSpace

Use ArrowSpace to compare embeddings with a graph over their features. For a first experiment, keep the embeddings fixed and vary the balance between angular similarity and spectral information. Inspect the documents that enter or leave the first ten results.

[Rust source · Apache 2.0](https://github.com/tuned-org-uk/arrowspace-rs) · [Python package](https://pypi.org/project/arrowspace/) · [Algorithm paper](https://doi.org/10.5281/zenodo.21679021)

## GeneFold-VD Community

Use the self-hosted database to search technical knowledge. Keep source identifiers with the indexed material so that a reviewer can trace a retrieved passage back to the original document.

[Community source · Apache 2.0](https://github.com/Genefold/genefold-vd-community) · [Context database design](https://www.genefold.ai/engineering/007.html)

## Related work

- [SmartCore](https://github.com/smartcorelib/smartcore) — machine learning and numerical methods in Rust.
- [Research prototypes](/research/#prototypes) — spectral conditioning, graph wiring and associative memory.

[Follow an example through code review →](/workflows/)
