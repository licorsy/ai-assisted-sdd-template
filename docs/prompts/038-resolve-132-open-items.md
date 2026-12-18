---
title: "Prompt 038: the open decisions of issue #132"
doc_type: prompt
description: "Closes the two items of issue #132 (documentation audit of 2026-12-13) that waited for a decision: the seeded Definition of Done asked for a dependency review that does not run outside licorsy, and two prompts carry the number 034."
status: archived
version: "1.1"
created: 2026-12-15
updated: 2026-12-15
language: en
id: 038-resolve-132-open-items
tags: [prompt, documentation, consistency]
owner: Alexandre Clemente
related: [037-fix-doc-drift-after-1-7, 033-secret-scan-any-owner, 034-context-budget, 034-fix-doc-drift-after-1-5]
---

# Prompt 038: the open decisions of issue #132

## ROLE

Act as the template maintainer closing the two audit items that prompt 037 left out because they needed a decision.

## CONTEXT

Issue #132 listed ten findings. Prompt 037 fixed eight. Two remained. Both are technical choices with a conventional answer, so they are decided here and recorded.

1. `agents/init.md`, `docs/strategy/roadmap.md` (Phase 0 seed) and `docs/manuals/examples/governance.md` stated the dependency-review criterion without condition, while the Phase 5 criterion, the CI table and `pr-checks.yml` say it runs only where `ci-security` does (owner `licorsy`). A generated project under another owner inherited a criterion it could never meet.
2. Two archived prompts, `034-fix-doc-drift-after-1-5` and `034-context-budget`, share a number. Both shipped in 1.7.0; the released changelog, the CI table and `check-context-budget.js` cite them.

## TASK

1. Seed the Definition of Done with the condition ("where it runs") and ask `governance.md` to record which case applies. Chosen over asking in `/template-init`: the caveat costs no question and the Phase 5 criterion already states the rule.
2. Keep both 034 prompts as shipped and record the exception in `docs/prompts/PROMPT-INDEX.md`: cite them by full slug, never reuse a number. Chosen over renumbering: a rename would break the links in released history for no gain. `check-context-budget.js` now cites `034-context-budget`.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No new rule, script or workflow.
- Issue #112 (the AIE-2 handoff) is out of scope.

## FORMAT AND OUTPUT

One pull request into `develop`, the `CHANGELOG.md` entries and this prompt's row in `docs/prompts/PROMPT-INDEX.md`. The prompt is archived after the merge.
