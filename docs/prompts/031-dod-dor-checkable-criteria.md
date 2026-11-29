---
title: "Prompt 031: one Definition of Done, a Definition of Ready, and checkable phase criteria"
doc_type: prompt
description: "Closes issue #73. Phase 4 asked for a definition of done per task, which multiplies criteria nobody checks, and 14 Done bullets could not be checked as written ('a new person can understand the project in up to 15 minutes', 'PRD approved', 'minimum tests pass'). The roadmap gets one project-level Definition of Done in governance.md, seeded by /template-init; a Definition of Ready for tasks entering Phase 5; and Done bullets that each name something a reviewer or a script can check, including the security checks Phase 5 lacked and ISO/IEC 25010 targets for non-functional requirements."
status: archived
version: "1.1"
created: 2026-11-28
updated: 2026-11-29
language: en
id: 031-dod-dor-checkable-criteria
tags: [prompt, roadmap, definition-of-done, definition-of-ready, acceptance-criteria]
owner: Alexandre Clemente
related: [030-trim-roadmap-artifacts, roadmap, init, glossary, role-operating-guide]
---

# Prompt 031: one Definition of Done, a Definition of Ready, and checkable phase criteria

## ROLE

Act as the template maintainer making each phase gate verifiable, so a gate passes on evidence rather than on someone's impression.

## CONTEXT

Issue #73, from a review of every phase's "Acceptance criteria / Done" on 2026-11-12. In the Scrum Guide (2020) the Definition of Done is one shared bar every increment meets; what varies per item is its acceptance criteria. This roadmap asked for one per task, and the glossary kept that on purpose. Fourteen Done bullets were judgments with no stated evidence. Phase 5 had no security criterion although generated projects inherit dependency review and secret scanning through `pr-checks.yml`, and non-functional requirements had no targets for Phase 6 to verify. Builds on prompt 030, which created `docs/architecture.md`, `docs/delivery-plan.md` and the PRD sections these criteria cite.

## TASK

1. `docs/strategy/roadmap.md`: rewrite every phase's Done list so each bullet names an artifact, a field, a count, or a recorded approval (who, date, version). Phase 0 gains the five-question cold read of `README.md` and the versioning conventions in `governance.md`; Phase 1 the measurable success metric, the three compared alternatives and ISO/IEC 25010 targets; Phase 3 the C4 diagrams, zero `[NEEDS CLARIFICATION]` markers and the Constitution Check; Phase 4 the Spec Kit task format, the Definition of Ready and `FR-###` coverage; Phase 5 the Definition of Done, CI, dependency review and secret scan, and the pull request approval as the checkpoint; Phase 6 per-scenario results; Phases 7-8 named evidence in `status.md` and the repeated cold read.
2. Phase 0 instructions define the Definition of Done and its default list; Phase 4 instructions define the Definition of Ready.
3. `agents/init.md`: the `governance.md` stub carries the conventions and the seeded Definition of Done.
4. Glossary, role guide Sections 11 and 13, the gate-verification README example, and the governance worked example follow.
5. `CHANGELOG.md` `[Unreleased]` entry and this prompt's index row.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[HIGH]** The Definition of Done exists once, in `governance.md`; other documents point to it.
- **[HIGH]** No criterion cites a check the project does not have: the security checks are the ones `pr-checks.yml` already calls.
- **[MEDIUM]** Sign-off records stay in `status.md` until issue #62 (stakeholder review archive) decides otherwise.

## FORMAT AND OUTPUT

One pull request to `develop` on `feat/073-dod-dor-checkable-criteria`, after prompt 030's.

Verification: every Done bullet names something a reviewer or a script can check; `docgov check` adds no finding; issue #73 closes when the change reaches `main`.
