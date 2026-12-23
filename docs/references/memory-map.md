---
title: "Memory map - where each kind of project memory lives"
doc_type: product-doc
description: "One table from memory type and horizon to the file that holds it, who curates it and which harness group it belongs to (guides, context, tools, sensors), so a generated project knows where a fact goes and what checks it."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: memory-map
tags: [memory, harness, context, handoff]
owner: Alexandre Clemente
related: [token-economy, agent-design-guide, orchestrator]
diataxis: reference
---

# Memory map - where each kind of project memory lives

Changelog:

- v1.0 (2026-12-18): created by prompt 052 (map of project memory, step AIE-5 of the maintainer's infrastructure plan).

The short rule lives in `AGENTS.md` ("Project memory"): a fact lives where its kind says, each place has one curator, nothing is copied between them, and Git and Markdown are the only store. This page is the full table behind that rule.

The last column places each piece in one of the four groups of an agent harness: **guide** (what the agent follows), **context** (what it reads), **tool** (what it can run) and **sensor** (how its work is checked).

| Kind and horizon | Where it lives | Curator | Harness group |
|---|---|---|---|
| Working, the current session | The conversation; a checkpoint written by an optional `PreCompact` hook | The hook writes it; the session-close skill consolidates | Context |
| Episodic, days and weeks | `docs/handoff.md` (last session, overwritten), `docs/status.md` (gate log), git history | The `session-close` skill; its check confirms the handoff exists, is committed and is pushed | Context and sensor |
| Episodic, decisions and their reasons | ADRs in `docs/adr/` | The human who owns the decision | Guide |
| Semantic, what is true now | `docs/prd.md`; raw client inputs in `docs/context/` are read, never rewritten | The human, at each phase exit | Guide |
| Procedural, how the work is done | `agents/`, `.claude/skills/`, the governance document | The maintainer; the session-close skill proposes, the human accepts | Guide and tool |
| Checks on the memory itself | The scripts in `.github/scripts/` (sanitization, context budget, scope, step references) | Deterministic: no one edits a result | Sensor |
| The assistant's own memory, long term | Kept by the tool outside the repository (for Claude Code, under `~/.claude/projects/`) | **No one, unless the project decides it.** Record the decision in an ADR: either it stays out of the project, or its useful facts are promoted to one of the places above | Context |

Two limits apply to every row. First, a decision made in conversation and written in no file is lost when the context is cleared, so close the session before clearing. Second, the context budget (`check-context-budget.js`) caps what is loaded every session: a row that grows past a few lines moves to this page or to its own document and leaves a link behind.
