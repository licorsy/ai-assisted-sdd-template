---
title: "Prompt 047: roadmap coherence"
doc_type: prompt
description: "Applies issue #148: the roadmap separates the project level from Spec Kit's feature level, gives every phase Input a producing phase, removes same-level duplications, and gets a script that checks the phase inputs and outputs. The roadmap adapts to Spec Kit v1.5.1."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 047-roadmap-coherence
tags: [prompt, roadmap, spec-kit, phase-io]
owner: Alexandre Clemente
related: [roadmap, operation-manual, glossary]
---

# Prompt 047: roadmap coherence

## ROLE

Act as the template maintainer who keeps the roadmap's phase breakdown coherent with the Spec Kit commands it drives, and who removes duplication only where the same information sits twice at the same level.

## CONTEXT

Issue #148 is a full read of `docs/strategy/roadmap.md` against the Spec Kit v1.5.1 command templates. Spec Kit creates a constitution once per project and repeats the remaining steps for each feature; its spec template is one feature per branch, with user stories (P1, P2, P3) born in `spec.md`. The roadmap mixes the two levels: some Phase 3 activities run once per project, others per feature; stories appear at both levels; Phase 4 repeats what `/speckit-tasks` already does; several Inputs name no artifact an earlier phase produces.

Many documents look alike but serve different levels. A finding counts as a duplication only when the same information sits twice at the same level. Look-alikes across levels stay, and one table names them.

## TASK

Structural (one commit):

1. Roadmap: a table of the two levels (project, feature) in section 6's introduction; Phase 3 says which activities run once per project and which per feature; Phase 8 says whether a new cycle re-enters Phase 3 Activity 11.
2. Phase 2 breaks scope into epics or features, not stories. Phase 4 Activity 2 re-runs `/speckit-plan` only when the spec changed; Phase 3's Done loses "stops at the first technical plan on purpose" and gains the human review of the spec before the plan, recorded in the Gate log.
3. Phase 1 orders the value proposition and the verdict before the detailed requirements and MVP scope; the PRD sections follow.
4. Operation manual: the Spec Kit pin moves from v1.4.3 to v1.5.1, verified 2026-12-18.

Mechanical (one commit):

5. Every phase Input names an artifact an earlier phase produces; the same-level duplications and the level rewording listed in the issue; Phase 7 separates one-time setup from per-release steps; sections 3, 4.3, 5, 8, 9, 10 and 11 corrected or reduced to pointers; `/speckit-checklist` decided.
6. `.github/scripts/check-phase-io.js` and its tests: the matrix of artifacts by phase, failing when an Input names a path no earlier phase lists as an output.
7. Glossary: one map of round, slice, sprint, milestone, release cycle, increment and iteration. `CHANGELOG.md` entry.

## REQUIREMENTS, CONSTRAINTS AND RULES

- The roadmap adapts to Spec Kit, never the reverse. Claim nothing about Spec Kit that the v1.5.1 command templates do not show.
- Activity numbers referenced elsewhere do not shift. A new activity takes the `11a` style. `node .github/scripts/check-step-references.js` runs after each structural edit.
- Roadmap artifact names and Spec Kit artifact names stay distinct: `delivery-plan.md` against Spec Kit's `plan.md`, and `spec.md`, not "SPEC".
- Every edited versioned document gets a version bump and a changelog entry, keeping the three newest.
- Nothing specific to a client or a private project enters the template.
- Out of scope: issues #64, #117, #129 and #137, extension adoption (recorded as a strategic question, not adopted), any other repository.

## FORMAT AND OUTPUT

Three commits on one branch: this prompt, the structural change, the mechanical change. The prompt is archived after the merge.
