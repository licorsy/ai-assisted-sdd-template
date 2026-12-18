---
title: "Prompt 041: spike card and trigger"
doc_type: prompt
description: "Closes issue #131: one spike card and one spike-or-build trigger (P11) for P9, P10 and throwaway spikes, with a timebox and a quit criterion the human writes first, and the conclusion kept in an existing durable home."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 041-spike-card-and-trigger
tags: [prompt, prompt-patterns, spike]
owner: Alexandre Clemente
related: [prompt-engineering-guide, operation-manual, roadmap]
---

# Prompt 041: spike card and trigger

## ROLE

Act as the template maintainer giving a solo developer with AI a cap on exploration work, since there is no sprint.

## CONTEXT

Issue #131: spikes are scattered across P9, P10, the operation manual and the Activity 10 verdict. The card has not yet been tried on a real spike; the issue records that its first use is pending.

## TASK

1. Prompt-engineering guide: P11 with the card and the trigger; P9 and P10 point to it; the Section 12 table gets its row.
2. Operation manual, roadmap Activity 4 and Phase 5 Activity 3 cite it.
3. The conclusion lands in `build-vs-buy.md`, an ADR or the PRD's alternatives; the notes stay disposable; no new document type.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or case figure anywhere in the change; the diff is scanned for client terms and run through `check-public-sanitization.js`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).
- The card fits on one screen; the hypothesis and the quit criterion are written by the human before the agent researches.

## FORMAT AND OUTPUT

Part of one pull request into `develop` that closes issues #130, #131, #77, #112 and #139; the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
