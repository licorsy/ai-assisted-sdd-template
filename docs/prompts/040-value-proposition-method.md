---
title: "Prompt 040: value-proposition method"
doc_type: prompt
description: "Closes issue #130: Phase 1 Activity 12 gets a method (segment, four Us with evidence, before and after with gain divided by adoption effort, whole product), written once in docs/references and cited from the roadmap and the go-to-market roadmap."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 040-value-proposition-method
tags: [prompt, roadmap, discovery, value-proposition]
owner: Alexandre Clemente
related: [roadmap, go-to-market, value-proposition-method]
---

# Prompt 040: value-proposition method

## ROLE

Act as the template maintainer giving Phase 1 a way to test whether a pain is strong enough to be adopted.

## CONTEXT

Issue #130: Activity 12 says "define the initial value proposition" with no method, and `go-to-market.md` assumes the pain was qualified upstream. The method comes from a value-proposition lecture known through a human-made summary only.

## TASK

1. `docs/references/value-proposition-method.md`: minimum viable segment, the four Us with evidence, before and after, gain divided by adoption effort (the 10 to 1 figure is a rule of thumb, not a measured threshold), the whole product.
2. Roadmap Activity 12 points to it; Phase 1 Done requires each U to cite evidence.
3. `go-to-market.md` cites it as the Phase 1 input.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or case figure anywhere in the change; the diff is scanned for client terms and run through `check-public-sanitization.js`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).
- No new artifact: the result lives in the PRD's value-proposition section.

## FORMAT AND OUTPUT

Part of one pull request into `develop` that closes issues #130, #131, #77, #112 and #139; the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
