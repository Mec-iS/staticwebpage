---
layout: guide
permalink: /evidence/
section: Evidence
title: How to check a result
description: Mathematical proofs, retrieval benchmarks and human judgements answer different questions about a search system.
---
## Main paper

**[From Embedding Geometry to Spectral Search: Energy Dispersion Networks For Vector Retrieval](https://arxiv.org/abs/2606.21535)**

Lorenzo Moriondo and Ilias Azizi · arXiv preprint · Revised 13 July 2026

The authors use ArrowSpace to test whether adding spectral information to geometric similarity makes lower-ranked results more consistent with the top matches.

[Read the PDF](https://arxiv.org/pdf/2606.21535) · [Explore the retrieval benchmarks](/graph-wiring.html#panel-3)

## Would the same solution work?

The [Unix & Linux Stack Exchange dataset](https://huggingface.co/datasets/genefold-ai/stackexchange-human-annotated) covers 100 queries. A judge decided whether one method could solve both questions in each pair, allowing for incidental differences.

| Coverage | Pairs |
|:---|---:|
| Model judgement | 886 |
| Also reviewed by humans | 469 |
| Entered or left the top ten, all human-reviewed | 337 |

The sample focuses on changed rankings. It cannot estimate accuracy across the full corpus. For a descriptive comparison, start with the 100 randomly sampled pairs. Keep missing human labels separate from explicit “unknown” verdicts. Neither judge supplies ground truth.

The annotations contain identifiers rather than question text. Join them to the [pinned corpus](https://huggingface.co/datasets/mteb/cqadupstack-unix/tree/3197b09145642430d9db451fcdc1e1987e54d74c). Credit Genefold AI LTD for the annotations under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The posts have separate terms.

## What changed in the ranking?

The [retrieval dashboard](/graph-wiring.html#panel-3) compares search methods on a separate collection of vulnerability records. Inspect the leading results, the lower ranks and the effect of changing the cut-off. These measurements concern retrieval, not the quality of generated code.

[Benchmark design](https://www.genefold.ai/engineering/001.html) · [Summary CSV](/assets/data/cve/cve_summary.csv) · [Run parameters](/assets/data/cve/cve_run_metadata.json)

## What does a proof establish?

For a fixed positive semidefinite operator, the normalised spectral kernel recovers cosine similarity when the operator is the identity and both vectors are nonzero. This tells us how the metric behaves in a specific case. It does not predict which ranking a developer will prefer.

[See the scope of formal verification →](/research/#verification)
