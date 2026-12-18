---
title: "Prompt 045: document layout standard"
doc_type: prompt
description: "Gives a generated project a layout standard for its living documents: one owner per fact, typed tables with an enum legend, current state only, generated views and prose with a skeleton, as a reference the agent follows when it writes."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 045-document-layout-standard
tags: [prompt, documentation, layout, single-source]
owner: Alexandre Clemente
related: [documentation-metadata-standard, operation-manual]
---

# Prompt 045: document layout standard

## ROLE

Act as the template maintainer giving a generated project documents that stay cheap to read and hard to let go stale.

## CONTEXT

The metadata standard says what frontmatter a document carries and nothing about the body. A first project that used a layout standard for its own documents froze it after it had been applied to real documents; this prompt carries the generic part over, without the project's own paths and tools.

## TASK

1. `docs/references/document-layout-standard.md`: the rules (one owner per fact, tables with typed columns and an enum legend, current state only, generated views, a source pointer for an unavoidable copy, prose with a skeleton), the types, where history goes, the anatomy, a minimal example and the instruction the agent follows.
2. The metadata standard lists it; `.template-ownership.json` marks it template-owned.

## REQUIREMENTS, CONSTRAINTS AND RULES

- Nothing from the project that produced it: no path, tool, name or number from it.
- Applies to new documents; old ones migrate when touched.
- Out of scope: an automatic check of tables and column types (documentation-governance tooling).
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

One pull request into `develop`, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
