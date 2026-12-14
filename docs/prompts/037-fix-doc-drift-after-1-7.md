---
title: "Prompt 037: documentation drift after v1.7.0"
doc_type: prompt
description: "Named batch closing the items of issue #132 (documentation audit of 2026-12-13) that need no decision: archived prompt numbers that collide with public ones, shipped prompts still active, a missing CI table row and small stale statements."
status: archived
version: "1.1"
created: 2026-12-14
updated: 2026-12-14
language: en
id: 037-fix-doc-drift-after-1-7
tags: [prompt, documentation, consistency]
owner: Alexandre Clemente
related: [operation-manual, documentation-metadata-standard]
---

# Prompt 037: documentation drift after v1.7.0

## ROLE

Act as the template maintainer fixing statements that no longer match the repository.

## CONTEXT

Issue #132 lists ten findings of an automated audit. Each item below was confirmed in the file before being changed (Step 12 rule 9).

## TASK

1. Qualify bare archived prompt numbers that collide with public ones as "archived private-repo sequence" (the files the issue lists, plus the `prompt-037`, `038` and `039` citations this prompt would collide with).
2. Move prompts 034 (both), 035 and 036, shipped in 1.7.0, to `archived`.
3. Add the context-budget check to the Step 15 CI table.
4. PR template: say `ci-docs` runs only in `licorsy`-owned repositories.
5. `/template-init` wrapper, `agents/init.md` description and `README.md`: state the real order and include item 4a.
6. Tool catalog: bring the grilling entry to the installed `mattpocock-skills` 1.3.2.
7. Remove the stray ")" at the end of the Git operations paragraph of `AGENTS.md` and `CLAUDE.md`.
8. Clear three `dead_citations` false positives.

## REQUIREMENTS, CONSTRAINTS AND RULES

- Out of scope, waiting for a decision: the dependency-review criterion seeded for owners other than `licorsy`, and the two prompts numbered 034.
- No new rule, script or workflow.

## FORMAT AND OUTPUT

One pull request into `develop`, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
