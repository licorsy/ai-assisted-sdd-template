---
title: "Prompt 044: template sync and harvest"
doc_type: prompt
description: "Closes issue #139: the boundary between template-owned, project-owned and shared files as data, one documented way to pull a template change down, the template version recorded in docs/status.md, and a sanitized way to send a lesson up."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 044-template-sync-and-harvest
tags: [prompt, template, sync, governance]
owner: Alexandre Clemente
related: [template-sync, init, operation-manual]
---

# Prompt 044: template sync and harvest

## ROLE

Act as the template maintainer making a generated project and the template stay connected without overwriting either side.

## CONTEXT

Issue #139: a project made with "Use this template" has unrelated history, so fixes never reach it, and a lesson from a project has no path back. The candidates were a merged remote and copier or cruft; this prompt compares them and tests the chosen one.

## TASK

1. `.template-ownership.json`: template-owned, project-owned and shared paths, with a merge rule per shared file.
2. `docs/references/template-sync.md`: the options compared, the chosen path-scoped checkout (tested on a scratch repository), the version awareness and the harvest checklist.
3. `/template-init` records the template version in `docs/status.md`; README and QUICKSTART point to the sync reference.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or case figure anywhere in the change; the diff is scanned for client terms and run through `check-public-sanitization.js`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).
- Project-owned files are never overwritten; nothing client-specific goes up.
- Out of scope: automating the sync with a script or CI job.

## FORMAT AND OUTPUT

Part of one pull request into `develop` that closes issues #130, #131, #77, #112 and #139; the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
