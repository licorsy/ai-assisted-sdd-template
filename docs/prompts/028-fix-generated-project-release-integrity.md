---
title: "Prompt 028: generated projects start with a green release-integrity, then cut v1.3.1"
doc_type: prompt
description: "Closes issue #84. A project created from the template inherits the template's dated CHANGELOG sections but none of its tags, so the scheduled release-integrity check fails every day from day one. /template-init resets an inherited CHANGELOG.md to an empty [Unreleased], the README keep/replace table names the changelog, and check-release-integrity.js abstains, legibly, while the repository has no tag at all. Then [Unreleased] is cut as [1.3.1] and promoted develop -> staging -> main with the tag in the same window."
status: archived
version: "1.1"
created: 2026-11-28
updated: 2026-11-28
language: en
id: 028-fix-generated-project-release-integrity
tags: [prompt, release, changelog, release-integrity, template-init, bootstrap]
owner: Alexandre Clemente
related: [027-cut-release-v1-3-0, 011-release-integrity-check, 018-assert-unreleased-empty-at-tag, init]
---

# Prompt 028: generated projects start with a green release-integrity

## ROLE

Act as the template maintainer fixing a defect that sits at the boundary between the template and the projects it generates. Each side passes its own checks; the defect only shows once a project is created.

## CONTEXT

Issue #84, found in block B6 of the Licorsy ecosystem audit (licorsy/strategy#6). "Use this template" copies files, not tags. A generated project therefore gets:

- `CHANGELOG.md` with the template's own dated sections (`[1.2.0]` and older at the time; `[1.3.0]` since 2026-11-28);
- `release-integrity.yml`, scheduled daily, which requires a tag for the topmost dated version.

The project has no tags, so the check fails every day from day one. In one private generated project, 24 of the last 30 runs failed, every day since 2026-11-05. `agents/init.md` only appended a bootstrap line under `[Unreleased]`, and the README keep/replace table said nothing about the changelog. A check that is red from the first day trains people to ignore it.

## TASK

1. `check-release-integrity.js`: add `abstainReason(root)`. When the repository has no tag at all, `main()` prints why it abstained (and writes it to the step summary), then exits 0. `checkReleaseIntegrity()` keeps its contract unchanged. With any tag present, the check enforces as before.
2. Tests: abstain on no tag (inherited changelog, and the reset changelog), no abstain with a tag, and the script failing again on a missing declared tag once any tag exists.
3. `agents/init.md`: the `CHANGELOG.md` row resets a file that still opens with the template's intro line to a header plus an empty `[Unreleased]`, then records the bootstrap. Name it as the one confirmed exception to never-overwrite. Keep it idempotent: the second run finds the template intro gone and skips it.
4. README keep/replace table and the README/QUICKSTART `/template-init` summaries name the changelog reset.
5. `CHANGELOG.md` `[Unreleased]` entry; this prompt's index row; `027` to `archived`, since `v1.3.0` shipped.
6. After the merge to `develop`: cut `[Unreleased]` as `## [1.3.1] - <date>` with a fresh empty `[Unreleased]` above it, then promote `develop -> staging -> main` in one window, tag `v1.3.1` on `main` and publish the GitHub Release.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[CRITICAL]** The `staging` and `main` hops need the maintainer's explicit confirmation at the moment of execution.
- **[HIGH]** Abstain only on "no tag at all". An unrelated tag (for example `v1.1.0`) with the declared tag missing must still fail; that is the drift `011` exists to catch.
- **[HIGH]** Reset only a changelog identified as the template's own. A brownfield project's existing `CHANGELOG.md` is never touched.
- **[MEDIUM]** `v1.3.1` is a PATCH under semver: the change fixes behavior and adds nothing a generated project must adopt.

## FORMAT AND OUTPUT

One pull request to `develop` on `fix/084-changelog-reset-release-abstain`, then the version-cut commit, the two promotion PRs, the `v1.3.1` tag and its GitHub Release.

Verification: `node --test .github/scripts/*.test.js` passes; `node .github/scripts/check-release-integrity.js` reports OK on this repository; `main` carries `[1.3.1]` with an empty `[Unreleased]` and the `v1.3.1` tag at its tip; issue #84 closes.
