---
title: "Prompt 034: a context budget for AGENTS.md and CLAUDE.md"
doc_type: prompt
description: "Closes the context-budget item of issue #112. The files an agent loads in every session had no size limit, in the template or in generated projects. This prompt adds a script, its test and a workflow that fail above 200 lines or 25 KB and warn above 100 lines."
status: archived
version: "1.1"
created: 2026-12-10
updated: 2026-12-14
language: en
id: 034-context-budget
tags: [prompt, ci, context-engineering]
owner: Alexandre Clemente
related: [033-secret-scan-any-owner]
---

# Prompt 034: a context budget for AGENTS.md and CLAUDE.md

## ROLE

Act as the template maintainer responsible for what every agent session in a generated project loads.

## CONTEXT

`AGENTS.md` and `CLAUDE.md` are read at the start of every session. Nothing limited their size. The Claude Code documentation sets a target of under 200 lines for `CLAUDE.md`, and [a study of repository context files](https://arxiv.org/abs/2602.11988) found that they do not generally improve task success and raise inference cost by over 20%.

## TASK

1. `.github/scripts/check-context-budget.js` and its test: fail above 200 lines or 25 KB, warn above 100 lines.
2. `.github/workflows/context-budget-check.yml`: run the check on every pull request.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No new dependency; the same Node script shape as the other governance checks.
- No `docgov` rule for now: it would require a plugin release.
- The 25 KB ceiling is a judgement of this prompt, borrowed from the load limit of Claude Code's `MEMORY.md`, not from guidance about these two files.

## FORMAT AND OUTPUT

One pull request into `develop` with the changes above, the `CHANGELOG.md` entry and this prompt's index row.
