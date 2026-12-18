---
title: "Prompt 051: AI or deterministic code, and a spike for the LLM gateway"
doc_type: prompt
description: "Applies the parts of issue #137 decided on 2026-12-17: an 'AI or deterministic code?' field in the ADR template and in the intervention ladder of Phase 1 Activity 10, and the spike trigger (P11) for choosing an LLM gateway and per-call LLM observability. The layer dependency rule stays out."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 051-ai-or-deterministic
tags: [prompt, adr, llm, spike, phase-1, phase-3]
owner: Alexandre Clemente
related: [init, roadmap, prompt-engineering-guide, data-and-ml-track]
---

# Prompt 051: AI or deterministic code, and a spike for the LLM gateway

## ROLE

Act as the template maintainer adding guidance for generated projects that call an LLM, triggered only when they do.

## CONTEXT

ADRs are the decision record, and P6 is the observability baseline. Nothing tells a project whether a component should call a model at all, or how to choose the single place that calls it. The data track already holds one rule: the LLM never computes a number (`docs/references/data-and-ml-track.md`, section 6).

Decided on 2026-12-17: only the ADR field, its question in the intervention ladder, and a spike trigger for the gateway and per-call observability. The layer dependency rule stays out. The issue's "not before 25/01/2027" is overridden by that decision.

## TASK

1. ADR template (`agents/init.md`, the `0000-adr-template.md` row): an "AI or deterministic code?" section for a component that calls an LLM, answering why a rule or plain code cannot do it, what happens when the model is wrong, and who checks the output; one line when no component calls a model.
2. Roadmap Phase 1 Activity 10: on the B and C rungs, the same question for each part that would call a model, citing the data track's rule.
3. Roadmap Phase 3 Activity 3a and the prompt guide's P11: when the project calls a model, the gateway (timeout, retry, fallback model, cost ceiling, call log, personal data removed before the request leaves) and the per-call fields (model, tokens, cost, latency, prompt version, evaluation result) are chosen through a spike card, and the conclusion lands in an ADR.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No product is recommended: candidates are named as not evaluated.
- Activity numbers do not shift: the new activity is 3a.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

Part of one pull request into `develop` with prompts 048 to 050, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
