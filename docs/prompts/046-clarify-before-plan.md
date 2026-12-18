---
title: "Prompt 046: clarify before the plan"
doc_type: prompt
description: "Closes the decision left in issue #109: the roadmap runs /speckit-clarify after the first /speckit-plan, while Spec Kit's own command template expects the clarification to be completed before the plan. The roadmap adapts to Spec Kit."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 046-clarify-before-plan
tags: [prompt, roadmap, spec-kit, phase-3, phase-4]
owner: Alexandre Clemente
related: [roadmap, operation-manual]
---

# Prompt 046: clarify before the plan

## ROLE

Act as the template maintainer keeping the roadmap's phase breakdown consistent with the Spec Kit commands it drives.

## CONTEXT

Issue #109 left one decision open: the Phase 3 criterion "zero `[NEEDS CLARIFICATION]` markers in `spec.md`" against `/speckit-clarify` running in Phase 4. Read against the Spec Kit command templates at v1.4.3 (the version the manual pins) and v1.5.1 (the latest stable on 2026-12-18; the clarify template is identical in both):

- `/speckit-specify` resolves its own `[NEEDS CLARIFICATION]` markers (at most three) with the human before it finishes, so zero markers is Spec Kit's own bar, not a conflict.
- `/speckit-clarify` is a separate, wider scan (at most five questions) that writes a `## Clarifications` section, and its template says it is expected to run and be completed before `/speckit-plan`.
- The roadmap ran the first plan in Phase 3 and clarify in Phase 4, the reverse of that order. The manual's Step 5 list already had Spec Kit's order.

## TASK

1. Roadmap: Activity 11a in Phase 3 runs `/speckit-clarify` before the first plan; the `## Clarifications` artifact and a Done item move to Phase 3; Phase 4 Activity 1 re-runs it only for a new ambiguity.
2. Operation manual: Step 4's table and the Step 5 note follow the same order.

## REQUIREMENTS, CONSTRAINTS AND RULES

- The roadmap adapts to Spec Kit, not the reverse. Roadmap documents (`docs/`) and Spec Kit artifacts (`specs/`, `.specify/`, `/speckit-*`) stay named apart.
- Activity numbers do not shift: the new step is 11a and Phase 4 keeps its numbering.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

One pull request into `develop`, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
