---
title: "Prompt 033: secret scan for any owner, and a Definition of Done an increment can meet"
doc_type: prompt
description: "Closes issues #116 and #108. ci-security was guarded to the licorsy owner, so a generated project under any other owner skipped secret scanning and still looked green, and the seeded Definition of Done asked an increment pull request into develop for a dependency review that only runs on promotions. This prompt adds a local secret-scan job for other owners and rewords the criterion."
status: archived
version: "1.1"
created: 2026-12-10
updated: 2026-12-10
language: en
id: 033-secret-scan-any-owner
tags: [prompt, ci, security, definition-of-done]
owner: Alexandre Clemente
related: [031-dod-dor-checkable-criteria, roadmap, init, example-governance]
---

# Prompt 033: secret scan for any owner, and a Definition of Done an increment can meet

## ROLE

Act as the template maintainer responsible for what a generated project actually checks.

## CONTEXT

`pr-checks.yml` calls `ci-security.yml` only when the owner is `licorsy`, so that a generated project does not silently depend on workflows another organization controls. A job skipped by `if:` reports success, so other owners merged unscanned pull requests that looked green (issue #116). The seeded Definition of Done also asked every increment for a dependency review that runs only on pull requests into `staging` and `main` (issue #108).

## TASK

1. `.github/workflows/pr-checks.yml`: add `secret-scan`, a local job for owners other than `licorsy`, running the gitleaks CLI pinned by version and checksum.
2. Keep the owner guard on `ci-docs` and `ci-security`: documentation consistency and dependency review stay opt-in outside `licorsy`.
3. Reword the Definition of Done identically in the roadmap, `agents/init.md` and `docs/manuals/examples/governance.md`; state in the roadmap what runs outside `licorsy` and how to tell a skipped scan from a passed one.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No new dependency on a Licorsy-controlled workflow and no license secret.
- Third-party code is pinned so that it cannot change under the same reference.

## FORMAT AND OUTPUT

One pull request into `develop` with the changes above, the `CHANGELOG.md` entry and this prompt's index row.
