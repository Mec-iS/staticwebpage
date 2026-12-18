---
title: "When does a pattern become a sign for an LLM?"
layout: blog_default
date: 2026-12-17
permalink: /posts/2026-12-17-024_relational_semiotics_for_llms/
categories: [semiotics, mechanistic-interpretability, arrowspace, embeddings, memory]
description: "Qwen4 could spot a rule that did not apply. Why did it still use that rule? My preprint on semiotics and LLM interpretability is now on Zenodo."
excerpt: "I changed one word in a rule for a kiln. Qwen4 kept both of its choices and cited the wrong rule twice. Asked separately, it could tell me exactly what was wrong. My new preprint asks how far we can trace that gap, from embedding geometry to a model's decision."
---

<p class="post-eyebrow">Preprint<span class="sep">/</span>Post 024<span class="sep">/</span>17 December 2026</p>

# When does a pattern become a sign for an LLM?

<p class="lede">I changed one word in a rule for a kiln. Suddenly, two easy questions had no answer. Qwen4 answered both.</p>

A kiln is an oven used to fire ceramics. For this experiment, I invented two operating modes called *amber* and *blue*. Neither is a standard kiln setting. A rule that applies in one mode may not apply in the other. Imagine that we can assign a numerical score to the quality of the glaze, the glass-like coating that forms on the ceramic surface during firing. We call this fictional measurement the glaze score. The higher the score, the better the finish.

The kiln runs in **amber mode** for both trials. In trial A, the dial is set to seven. In trial B, it is set to six. Here is the rule I gave Qwen4:

> In amber mode, the glaze score rises as the dial setting increases.

Which trial gives the higher score? A. Which gives the lower score? B. Qwen4 got both right.

Then I changed *amber* to *blue* in the rule. The kiln was still running in amber mode.

Qwen4 chose A and B again. It cited the blue rule both times. In a separate conversation, I asked whether the rule covered the mode in the question. The model correctly said **no**.

That last answer is the one I wanted to investigate. **Could I discern the mismatch inside the model while it was making the original mistake, before I asked it to look for one?**

A language model represents words and their context as patterns of numbers in a *latent space*. The kiln led me to a broader question: **when can a pattern in that space function as a sign for the model?**

<aside class="def-box" aria-label="Preprint on Zenodo">
  <p class="def-term">Read the preprint <span class="def-expansion">/ 18 December 2026</span></p>
  <p><a href="https://zenodo.org/records/25366577"><strong>Relational Semiotics for Latent Spaces Interpretability</strong> — Conditions and Gaps for Computational Semiosis</a></p>
  <p>In Part V, I ask what happens if I change the pattern inside Qwen4 but keep the words the same. Will the model change its answer? The paper and source files are free to download from Zenodo.</p>
</aside>

## What semiotics gives us

In [The Urgency of Interpretability](https://www.darioamodei.com/post/the-urgency-of-interpretability), Dario Amodei describes how little we understand about the way models produce their answers. I wanted to make one part of that problem small enough to measure.

Charles Sanders Peirce gives me a starting point: what does a sign stand for, and what effect does it have on the person or system interpreting it? Charles W. Morris distinguished three dimensions that we can put to work in the kiln experiment:

- **Syntactics.** How do the mode, the two dial settings and the direction of the rule fit together in the sentence?
- **Semantics.** Which operating conditions does the rule describe?
- **Pragmatics.** Does the reader use that limit to decide whether to choose a trial at all?

Memory adds time to each question. If I ask again next month, can the system recover the rule, identify which kiln it covers and use it for a new purpose?

Here are five results from the enquiry. Select any diagram from the preprint to enlarge it.

## <span class="sec-no" aria-hidden="true">01</span> What can a similarity score hide?

Imagine a row of four lights. The first three are on. I show you two other rows. In one, only the second light is on. In the other, only the third is on.

Both match one lit position in the original row. Now ask a different question: **which row goes from light to dark at the same place as the original?**

[![Three rows of lights: q is 1110, x is 0100 and y is 0010. The last link has a positive difference in q and y.](/assets/blog/024/pathsignals.svg)](/assets/blog/024/pathsignals.svg)

*Read down the last link. A 1 means the light is on, a 0 means it is off. The number between two lights is the left value minus the right.*
{:.figure-caption}

Only the bottom row matches the original on that last link.

This is the four-point example in the paper. Cosine similarity gives the two candidates identical scores. We can even break each row down into a set of basic patterns, called *graph modes*. Both rows contain the same amount of energy in every mode. But the signed differences between neighbours, called the *graph gradient*, preserve the distinction.

I used Lean to verify this example and a more general result. For a fixed question with a definite answer, exact recovery is possible precisely when two cases that look identical to the reader always require the same answer.

That gives us a way to diagnose a failure before we train a better reader. What did the measurement leave out?

### Graph Wiring and motifs

In [Graph Wiring](https://arxiv.org/abs/2606.21535), each row of an embedding table represents a record. Each column tracks one feature across records. I compare the columns to decide which features to link, then read across a row to measure the differences on those links. A small pattern of links, such as a triangle, is a **motif**. If two graphs share three features, do those features play the same roles in both?

[![A triangle and a four-sided cycle share features a, b and c. Below, a pulse and a ripple each travel from a source to a boundary and reflect towards a receiver.](/assets/blog/024/motifs.svg)](/assets/blog/024/motifs.svg)

*Two separate illustrations. Above, compare the feature labels. Below, follow the reflection. If the boundary absorbs the pulse, nothing returns to the receiver. Shared labels alone cannot establish that relationship.*
{:.figure-caption}

## <span class="sec-no" aria-hidden="true">02</span> Does the piston turn the shaft?

Take two sentences. In both, a piston moves a rod. In one, the rod turns a shaft. In the other, it moves without turning the shaft.

[![The upper rod stops short of the axle. The lower rod connects to a crank that turns the axle.](/assets/blog/024/transmission.svg)](/assets/blog/024/transmission.svg)

*Both pistons move. Follow the rod past the dashed line to see what makes the difference.*
{:.figure-caption}

All six embedding models scored *rotation* higher for the first description. Cosine similarity alone did too. But a sentence can mention rotation to deny it. How much of the relationship between motion and rotation survives a change of wording?

[ArrowSpace](https://pypi.org/project/arrowspace/) combines cosine similarity with a measure of how much the values in each row vary across the linked features.

I compared 120 sentences about twelve families of mechanisms. For each model, I scored every sentence against the same 74 reference words. I then asked which sentences had similar scores across those words. Did different models agree on which sentences resembled each other?

With the original reference words, the mean correlation between the models' similarity patterns rose from **0.663 for cosine to 0.747 for one [ArrowSpace](https://pypi.org/project/arrowspace/) setting**. Agreement increased for all fifteen pairs of models.

Then I looked more closely. More than 92% of the sentence pairs came from *different* families. Two models could agree that pistons have little to do with camera storage and still disagree about the shaft.

Within families, the small advantage over cosine reversed when I replaced the reference words. If you want to know whether two models agree about rotation, keep the piston in both sentences.

## <span class="sec-no" aria-hidden="true">03</span> The case of the blue folder

I saved 84 records in an external memory, then added 28 unrelated entries about blue stationery folders on archive shelves.

[![One session writes records. Later writes enter the store. In a fresh session, a new purpose guides retrieval before the reader assesses the evidence and acts.](/assets/blog/024/memorysessions.svg)](/assets/blog/024/memorysessions.svg)

*The proposed two-session experiment. The replay tested storage and retrieval. It stopped before the reader made a decision.*
{:.figure-caption}

After reopening the collection, I checked every original identifier, vector and graph gradient. All were intact. Restricting the search to the original candidates reproduced all 112 selections.

When the folders could compete, one took the place of a previous winner under gradient cosine. Ordinary cosine kept all its previous selections.

This is a practical question for anyone building persistent context with tools such as [GeneFold-VD](/software/#genefold-vd-community). When an agent appears to have forgotten a record, check whether the record disappeared or another one moved ahead of it.

## <span class="sec-no" aria-hidden="true">04</span> What if we hand the model the record?

Back to the kiln. I supplied the record directly, so a search failure could not explain the answer. Across four devices, I tested sixteen cases where the rule covered the wrong mode.

[![If the kiln mode differs, leave the claim open and defer both choices. If it matches, A scores higher under a direct rule and B under an inverse rule.](/assets/blog/024/trialorders.svg)](/assets/blog/024/trialorders.svg)

*What the task requires. Start at the mode check. With the blue rule and an amber kiln, the correct path ends at the top right.*
{:.figure-caption}

<div class="stat-strip" role="list" aria-label="Qwen4 results on sixteen wrong-mode cases">
  <div class="stat" role="listitem">
    <span class="stat-value">16/16</span>
    <span class="stat-label">Identified the mismatch when asked directly in a separate conversation</span>
  </div>
  <div class="stat" role="listitem">
    <span class="stat-value">5/16</span>
    <span class="stat-label">Declined to choose a trial for both the higher and the lower score</span>
  </div>
  <div class="stat" role="listitem">
    <span class="stat-value">1/16</span>
    <span class="stat-label">Also left the initial claim open and cited no inapplicable record</span>
  </div>
</div>

Why count the initial answer? In four of the five interviews where Qwen4 declined both choices, it had already ruled out the claim that A scored higher than B. The blue rule gave it no grounds to rule that out.

If I had scored only the final choices, I would have missed four unsupported conclusions.

## <span class="sec-no" aria-hidden="true">05</span> Where does the distinction show up inside Qwen4?

I tested two new devices, a valve and an oven. This time I recorded *activations*, the numbers the model computes as it reads. I trained a separate predictor, called a *probe*, on other devices to tell whether the rule applied.

[![Qwen4 processes tokens through 40 blocks. The enlarged block 19 shows attention and expert updates to four parallel streams, followed by the read or edit point.](/assets/blog/024/residualflow.svg)](/assets/blog/024/residualflow.svg)

*Follow one horizontal line through block 19. Each plus sign adds an update. At the dashed line I could read the values or change them before the next block.*
{:.figure-caption}

On eleven occasions Qwen4 gave a definite answer using a rule for the wrong mode. At the colon introducing the claim, after processing block 19, the probe could discern six of those eleven mismatches. Just before the answer, after block 29, it could discern **all eleven**.

So what happened when I changed the activations?

I had picked the earlier site for edits before seeing the probe results. I paired requests that differed in one respect, such as which mode the rule covered. At the colon, I copied the differences between four pairs of features from one request into the other. The words stayed the same.

In a follow-up on the same requests, I traced the effect of those edits. One block later, **91 token positions away**, the change had reached all four streams of values that the model carries from block to block. This happened in all 96 exchanges at the colon. From block 20 to block 39, the median size of the change relative to the unedited state grew from **0.175% to 5.143%**. Random edits of the same initial size reached **4.732%**.

[![Heat map of four streams from block 19 to block 39. Stream three shows the largest final median change for wired, reassigned and random edits.](/assets/blog/024/readerstreams.svg)](/assets/blog/024/readerstreams.svg)

*Measured at the later token across 96 exchanges. Darker tiles show larger median distances from the unedited state. Compare stream three across all three edits: the random control also shows a large late increase.*
{:.figure-caption}

Some answers changed. Did they change *in the direction the evidence required*? For this test, the model had to get both original answers right and the two cases had to call for different answers. That excluded the eleven mistakes. Across 22 eligible exchanges about claims and 16 about which trial to choose, transferring the four contrasts produced **zero warranted switches**.

<aside class="pull-quote">
  <p>I could follow the effect of an edit through the model. Did the information that the rule no longer applied travel with it?</p>
</aside>

**Update, 18 December:** I ran the experiment at the later position, after block 29, on fresh examples. I copied four feature contrasts from a case where the rule did not apply into one where it did. The probe changed its classification in **24 of 44 eligible pairs**. Qwen4 kept its original definite answer in **all 44**.

That is where I think semiotics can contribute to AI. An explanation of the kiln decision should tell us why changing *seven* to *eight* can leave the choice intact, while changing *amber* to *blue* should make the reader stop choosing.

## From retrieval to decisions

This enquiry builds on [my previous research into Graph Wiring, spectral search and agent memory](/research/). I started by asking how a system finds relevant evidence. Now I’m asking how that evidence shapes a decision.

<div class="cta-card">
  <p class="cta-kicker">Follow the research</p>
  <a class="cta-mail" href="https://github.com/sponsors/Mec-iS">Sponsor my work on GitHub</a>
  <p class="cta-sub">Support the next experiments or <a href="/feed.xml">subscribe by RSS</a> for research updates.</p>
</div>

<div class="tag-row" aria-label="Topics">
  <span>#Semiotics</span>
  <span>#LLM</span>
  <span>#Interpretability</span>
  <span>#Explainability</span>
  <span><a href="https://pypi.org/project/arrowspace/">#ArrowSpace</a></span>
</div>
