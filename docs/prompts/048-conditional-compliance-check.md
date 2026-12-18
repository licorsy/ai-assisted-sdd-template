---
title: "Prompt 048: conditional compliance check"
doc_type: prompt
description: "Closes issue #64: a compliance check for privacy and regulated domains, modeled on Activity 7a and P4, with a trigger, one step per phase, and a not-applicable record that names its reopening condition. It builds on the privacy step of the data and ML track instead of adding a second inventory."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 048-conditional-compliance-check
tags: [prompt, roadmap, compliance, privacy, phase-1, phase-7]
owner: Alexandre Clemente
related: [roadmap, data-and-ml-track, prompt-engineering-guide]
---

# Prompt 048: conditional compliance check

## ROLE

Act as the template maintainer adding a conditional check to the roadmap without adding a new document type.

## CONTEXT

Security has a conditional trigger with teeth (Phase 3 Activity 7a and P4 in Phase 6). Privacy and sector regulation have none: the roadmap mentions regulatory exposure only when choosing a path (section 4.4). A project whose domain is regulated but which collects no personal data has no place to record "this does not apply today, and here is what would change that".

What already exists and is reused, not repeated:

- Phase 1 Activity 10b keeps a five-point record per data source, including its personal data (`docs/references/data-and-ml-track.md`, section 1). That is the data inventory.
- Section 4 of the same file is the privacy step before any model (anonymization or pseudonymization, a deterministic check). Its last line says a compliance check is a separate topic.
- The prompt guide's section 12 tells compliance-sensitive domains to add their rules as "item 12 on the P4 checklist", a number that changes with prompt 049.

## TASK

1. Roadmap Phase 1: Activity 10c, the trigger (personal data collected or processed, a regulated domain, minors as users, cross-border transfer) and the record in a `Compliance` section of the PRD: the applicable rules as constraints, or "not applicable" with the reason and the reopening condition. The data inventory is 10b's record.
2. Roadmap Phases 2, 3, 6 and 7: the affected features named in their backlog Issues, the acceptance scenarios in `spec.md`, privacy by design in an ADR, compliance tests inside the P4 audit, and a pre-launch check that also re-reads the reopening condition.
3. Done items at the Phase 1 and Phase 7 exits, so `orchestrator-reviewer` can check the record.
4. Point the data track's section 4 and the prompt guide's section 12 to Activity 10c.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No new document: the record lives in the PRD; the inventory stays in `build-vs-buy.md` (10b).
- Examples stay generic (advertising by regulated professions, health, finance); no regulation of a specific client project is named.
- Activity numbers do not shift: the new activity is 10c.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

Part of one pull request into `develop` with prompts 049 to 051, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
