---
title: "Prompt 039: non-software exit and discovery kit"
doc_type: prompt
description: "Closes issue #138 (Phase 1 can only end in software) and adds what a discovery for someone else needs: an engagement frame, a method kit under docs/references/, and optional folders for raw inputs and untracked data created by /template-init."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: 039-non-software-exit-and-discovery-kit
tags: [prompt, roadmap, discovery, client-engagement]
owner: Alexandre Clemente
related: [roadmap, operation-manual, documentation-metadata-standard]
---

# Prompt 039: non-software exit and discovery kit

## ROLE

Act as the template maintainer making discovery serve a client, whose right answer is not always software.

## CONTEXT

Issue #138: every Phase 1 exit ends in software, and the short path forbids skipping Phases 3 and 5. A first client engagement run on this template, plus a cross-model market research on discovery practice (product management, project management, business analysis, service design, consulting, process improvement), showed the same gaps: no verdict for process, training or "do nothing", no engagement frame, and nowhere to put raw client inputs or real data safely. The client case informed the shapes; nothing of the client is in this change.

## TASK

1. Roadmap: add verdicts D (change process, roles, training or incentives), E (a lightweight artifact only) and F (do nothing) to Activity 10, with the intervention ladder, the gain, cost and adoption effort per verdict, and the closure after Phase 1.
2. Roadmap section 4.2 rule 4: it binds only when software is built; D, E and F close after Phase 1 with no ADR.
3. Roadmap Activity 2: one non-software approach in every brainstorm. Activity 1a: the engagement frame (question, decider, time-box and stop criteria, data access, out of scope, allowed outcomes) for client work.
4. Purpose (section 1) and `README.md`: solution-agnostic wording.
5. Phase 0 and the folder tree: `docs/context/` (versioned raw inputs) and `data/`, `secrets/` (untracked), created by `/template-init` on request; `.gitignore` ignores the untracked ones; the link check skips `docs/context/`.
6. `docs/references/discovery-kit/`: interview and visit, consent and data handling (with a commercial variant), data pipeline pattern, analysis and panels, records.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or academic reference anywhere in the change.
- The verdict stays where it lives today (`build-vs-buy.md`, `docs/status.md`); no new artifact for it.
- The idempotency contract of `/template-init` is unchanged: it creates only empty folders and one README, edits no existing file.
- Out of scope: issue #130 (value-proposition method) and #131 (spike card), each its own prompt; issue #139 (flow between the template and generated projects).
- Reviewed by a model of another family before the merge.

## FORMAT AND OUTPUT

One pull request into `develop`, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
