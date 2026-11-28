---
title: "Prompt 027: cut v1.3.0 and promote main past three and a half months of fixes"
doc_type: prompt
description: "Converts CHANGELOG.md's [Unreleased] section into a dated [1.3.0] release section and opens a fresh empty [Unreleased] above it, then promotes develop -> staging -> main and tags v1.3.0 on main in the same window. main last moved on 2026-08-07 and has sat past v1.2.0 since then, so every repository created from the template since 11/11 missed the Spec Kit, bootstrap and ci-security fixes (issue #82)."
status: archived
version: "1.1"
created: 2026-11-28
updated: 2026-11-28
language: en
id: 027-cut-release-v1-3-0
tags: [prompt, release, changelog, versioning, promotion]
owner: Alexandre Clemente
related: [010-cut-release-v1-2-0]
---

# Prompt 027: cut v1.3.0

## ROLE

Act as the maintainer repeating the release cut that prompt `010` documented, now that `main` has fallen months behind `develop`.

## CONTEXT

`main` is the default branch and the one "Use this template" copies. It last moved on 2026-08-07, and since then it has sat past the `v1.2.0` tag (`main` at `32df2d3`, `v1.2.0` at `d19af45`). `develop` is 10 non-merge commits ahead. A project generated today gets:

- a bootstrap command with Spec Kit's removed `--ai` flag (`387e085`);
- Spec Kit artifacts documented under the wrong directory (`104c574`);
- an unpinned Spec Kit install, the old `/speckit.` syntax and no converge step (`2b51799`, issue #71);
- a `ci-security` job that fails `secret-scanning` on every PR of a private project (`bde750e`);
- none of the 2026-11-19 and 2026-11-28 consistency-audit fixes (including the ADR numbering decision, issue #60).

The release is also needed so `check-release-integrity.js` stays meaningful: once `main` moves, the declared version's tag must match `main`, and `[Unreleased]` must be empty at the tagged commit.

**Version number.** `v1.3.0`, MINOR under semver, matching the precedent of prompt `010`. The content adds documentation and checks (a converge step, a release-integrity assertion, restored root files) and fixes bootstrap defects. It removes nothing a generated project references. Exact tag only, no floating major tag, for the reason prompt `010` records.

## TASK

1. Rename `## [Unreleased]` to `## [1.3.0] - 2026-11-28` and insert a fresh, empty `## [Unreleased]` above it. Do not re-sort, re-word or re-group the existing entries.
2. Add this prompt's row to `docs/prompts/PROMPT-INDEX.md`.
3. After the merge to `develop`, promote `develop -> staging -> main` in one window (`git-governance`'s `/promote-window`), with the maintainer's explicit confirmation against the shown commit range, and tag `v1.3.0` on `main` in the same execution. Publish the GitHub Release.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[CRITICAL]** The `staging` and `main` hops need explicit confirmation at the moment of execution.
- **[CRITICAL]** The version-cut commit lands on `develop` first, through this work branch and a pull request.
- **[HIGH]** Cut only `v1.3.0`.
- **[MEDIUM]** The non-merge commits on `staging`/`main` from the 2026-07-31 squash promotions are a known, accepted artifact (`licorsy/.github` known gap 23). Report them, do not reconcile them.

## FORMAT AND OUTPUT

An edit to `CHANGELOG.md`, this prompt and its index row, on branch `chore/027-cut-release-v1-3-0`, merged to `develop`; then the two promotion PRs, the `v1.3.0` tag and its GitHub Release.

Verification: `docgov check` exits 0; `git ls-remote --tags origin` shows `v1.3.0` at `main`'s tip; `CHANGELOG.md` on `main` carries a dated `[1.3.0]` section and an empty `[Unreleased]`; `node .github/scripts/check-release-integrity.js` reports no problem.
