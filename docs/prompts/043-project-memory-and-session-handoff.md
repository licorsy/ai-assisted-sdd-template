---
title: "Prompt 043: project memory and session handoff"
doc_type: prompt
description: "Closes issue #112: a handoff file overwritten at each session close, an end-of-session skill with a deterministic check, a short project-memory section in the generated AGENTS.md and CLAUDE.md, and an optional pre-compaction hook."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 043-project-memory-and-session-handoff
tags: [prompt, memory, handoff, skills]
owner: Alexandre Clemente
related: [orchestrator, init, session-close]
---

# Prompt 043: project memory and session handoff

## ROLE

Act as the template maintainer giving a generated project continuity between agent sessions.

## CONTEXT

Issue #112: each session starts from the orchestrator and re-derives where the project stands. The context budget part of the issue shipped earlier (#123).

## TASK

1. `docs/handoff.md`, created by `/template-init`, read first by the orchestrator.
2. `.claude/skills/session-close/SKILL.md`: writes the handoff, proposes 0 to 3 memory updates, runs the check, documents the optional `PreCompact` hook.
3. A "Project memory" section in `AGENTS.md` and `CLAUDE.md`, within the context budget.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value, sector detail or case figure anywhere in the change; the diff is scanned for client terms and run through `check-public-sanitization.js`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).
- Git and Markdown stay the single memory store; no vector database or external memory server.
- The `PreCompact` hook is documented, not enabled.

## FORMAT AND OUTPUT

Part of one pull request into `develop` that closes issues #130, #131, #77, #112 and #139; the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
