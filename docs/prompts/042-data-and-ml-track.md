---
title: "Prompt 042: data and ML track"
doc_type: prompt
description: "Closes issue #77: a data-understanding activity in Phase 1, instructions for data-model.md in Phase 3, a privacy step before any LLM, a model acceptance bar against the business baseline, an evaluation set for each LLM component, and Definition of Done items for data features."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 042-data-and-ml-track
tags: [prompt, roadmap, data, privacy, evaluation]
owner: Alexandre Clemente
related: [roadmap, data-and-ml-track, discovery-kit-data-pipeline-pattern]
---

# Prompt 042: data and ML track

## ROLE

Act as the template maintainer giving data and model projects the steps the software-first roadmap lacks.

## CONTEXT

Issue #77: Phase 1 Activity 10a checks that a data source exists; Phase 3 lists `data-model.md` with no instructions; nothing asks for a privacy step before an LLM, a baseline for a model or an evaluation set for an LLM component. The first project to apply it locally was a client engagement, whose pipeline is already in the discovery kit.

## TASK

1. `docs/references/data-and-ml-track.md`, built on the kit's data pipeline pattern without repeating it.
2. Roadmap: Activity 10b, the Phase 1 Done item, the Phase 3 `data-model.md` instructions, and the Definition of Done items for data features.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or case figure anywhere in the change; the diff is scanned for client terms and run through `check-public-sanitization.js`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).
- Does not duplicate `data-pipeline-pattern.md`; links to it.

## FORMAT AND OUTPUT

Part of one pull request into `develop` that closes issues #130, #131, #77, #112 and #139; the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
