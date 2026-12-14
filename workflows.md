---
layout: guide
permalink: /workflows/
section: Software factory · Worked example
title: From issue to pull request
description: “Retrying a timed-out checkout creates a second order.” What should a coding agent read before it changes the retry logic?
---
This proposed experiment follows one issue through the software lifecycle. The repository and incident are illustrative.

## 01 / Define the requirement

Ask the agent to find the contract for repeated requests. The issue says “second order”; the contract might say “idempotency”. Record the expected behaviour and the source that defines it.

## 02 / Locate the decision

Index the contract, design notes, source files and tests with stable paths and a commit identifier. Use [GeneFold-VD Community](/software/) to retrieve candidate passages. Check whether the service or the database owns the uniqueness guarantee.

## 03 / Plan the change

Trace the request identifier from the client to the write. Ask the agent to cite the point where the identifier changes or disappears. Inspect that path before approving a patch.

## 04 / Test and review

Simulate a lost response after a successful write. Repeat the request with the same identifier and assert that exactly one order exists. A new identifier must still permit a new order. Ask the reviewer to check both cases against the original contract.

## 05 / Evaluate the retrieval

Freeze the repository, embedding model, query and context budget. Compare cosine search with spectral retrieval. Have a reviewer mark the required passages before seeing either ranking. Record which passages each method found in its first ten results and whether the patch passed both tests.

Keep those measurements separate: an agent can retrieve the contract and still write an incorrect patch.

[Inspect the public evaluation data →](/evidence/)
