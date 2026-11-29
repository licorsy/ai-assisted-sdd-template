---
title: "Prompt 029: /template-init briefs the Git-governance setup"
doc_type: prompt
description: "Closes issue #59. A repository created from the template starts with main only, no hooks and GitHub's default merge settings, none of which match what the git-governance plugin expects, and nothing in the bootstrap says so. /template-init gains item 4b: read-only inspection of the develop branch and the hooks, the fixes handed to /git-governance:git-check as a human task, and the result (enforced, behavioral only, pending) recorded in /docs/status.md and the final report. CLAUDE.md and AGENTS.md stop claiming branch protection works on every GitHub plan."
status: archived
version: "1.1"
created: 2026-11-28
updated: 2026-11-29
language: en
id: 029-git-governance-in-bootstrap
tags: [prompt, bootstrap, template-init, git-governance, branch-protection]
owner: Alexandre Clemente
related: [028-fix-generated-project-release-integrity, init]
---

# Prompt 029: /template-init briefs the Git-governance setup

## ROLE

Act as the template maintainer closing a gap between the bootstrap and the `git-governance` plugin the template already enables.

## CONTEXT

Issue #59. "Use this template" gives a new repository `main` only, no `.git/hooks`, and GitHub's default merge settings. The `git-governance` plugin expects `develop`, the pre-commit and commit-msg hooks, its merge settings and branch-protection rulesets. `/template-init` said nothing about any of it, so the first `/orchestrator` run started on a repository that did not match the rules the adapters cite.

Two findings recur and are not defects. A private repository on a Free plan gets HTTP 403 from the rulesets API, so protection can only be behavioral. And `git-check` flags a full `CLAUDE.md` without an `@AGENTS.md` import, a shape this template keeps on purpose (ADR-0003 principle 2). `CLAUDE.md` and `AGENTS.md` also claimed the protection script always applies, which is false on that plan.

## TASK

1. `agents/init.md`: new item 4b. Inspect read-only (local `develop`, `.git/hooks/pre-commit`, `.git/hooks/commit-msg`); brief the fixes as a human task through `/git-governance:git-check`, with the manual commands as fallback; name the two expected findings; record `enforced`, `behavioral only` or `pending` in `/docs/status.md`. Relax rule 3 to allow read-only inspection. The final report states the protection result on its own line.
2. `/docs/status.md` row in the init table gains the Git-governance field.
3. `CLAUDE.md` and `AGENTS.md`: the branch-protection paragraph names the Free-plan limit and points to item 4b, kept in sync.
4. README and QUICKSTART `/template-init` summaries name the Git-governance briefing.
5. `CHANGELOG.md` `[Unreleased]` entry and this prompt's index row.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[CRITICAL]** `/template-init` never changes Git or GitHub state; it inspects and briefs. `git-check` owns the expected state, so init does not restate it.
- **[HIGH]** Idempotent: a second run that finds the result already recorded skips item 4b.
- **[MEDIUM]** `CLAUDE.md` and `AGENTS.md` change in the same commit with matching text (sync-enforced pair).

## FORMAT AND OUTPUT

One pull request to `develop` on `feat/059-git-governance-in-bootstrap`.

Verification: pre-commit hooks pass; the docgov check reports no new finding; issue #59 closes when the change reaches `main`.
