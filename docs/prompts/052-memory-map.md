---
title: "Prompt 052: map of project memory"
doc_type: prompt
description: "Adds docs/references/memory-map.md, the table from memory type and horizon to file, curator and harness group, and links it from the Project memory section of AGENTS.md and CLAUDE.md without growing them."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 052-memory-map
tags: [prompt, memory, harness, references]
owner: Alexandre Clemente
related: [043-project-memory-and-session-handoff, token-economy]
---

# Prompt 052: map of project memory

## ROLE

Act as the template maintainer who tells a generated project where each kind of memory lives and what checks it.

## CONTEXT

Prompt 043 shipped the handoff, the `session-close` skill and a short "Project memory" section. It names the places but not the curator of each, nor which harness group a piece belongs to, and it says nothing about the assistant's own memory kept outside the repository. The maintainer's own repository published the same map in its documentation; this is the generic version.

## TASK

1. `docs/references/memory-map.md`: one table, kind and horizon to file, curator and harness group, with the assistant's own memory as the row that has no curator by default.
2. One link to it at the end of the "Project memory" section of `AGENTS.md` and `CLAUDE.md`, without adding lines.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value or case figure; the diff passes `check-public-sanitization.js`.
- Each edited versioned document gets a version bump and a changelog entry (retention of three).
- Git and Markdown stay the only memory store.
- The context budget check still passes.

## FORMAT AND OUTPUT

One pull request into `develop`; a `CHANGELOG.md` entry under `[Unreleased]` and this prompt's row in `PROMPT-INDEX.md`. The prompt is archived after the merge.
