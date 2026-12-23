---
title: "AGENTS.md"
doc_type: instruction
description: "Tool-neutral agent entry point for this repository, equivalent to CLAUDE.md, for coding tools that read AGENTS.md by convention: the always-on confirmation rule, the documentation metadata rule, and pointers to the documents that own the full text of each."
status: active
version: "1.0.10"
created: 2026-07-30
updated: 2026-12-18
language: en
id: agents-adapter
owner: Alexandre Clemente
tags: [instructions, adapter, agents, sdd]
related: [claude-adapter, operation-manual, documentation-metadata-standard]
---

# AGENTS.md

This repository is a living instance of the AI-assisted SDD template operating model. See the Document map at the top of `docs/manuals/operation-manual.md` for the full document map. This file is a tool-neutral adapter, equivalent to `CLAUDE.md`, for coding tools that read `AGENTS.md` by convention.

## Always-on rule

<!-- sync:always-on-rule source=docs/manuals/operation-manual.md anchor="## Step 10" -->
Before executing any non-trivial instruction (creating or materially changing an artifact, entering a roadmap phase, or running a Spec Kit command), state what will be done and which artifacts will change, and wait for confirmation. After executing it, summarize what changed and ask before continuing. This is the full rule defined in `docs/manuals/operation-manual.md`, Step 10; it applies regardless of task size, subject only to that step's trivial-action carve-out and the session's interaction level.
<!-- /sync:always-on-rule -->

## Documentation metadata rule

<!-- sync:documentation-metadata-rule source=docs/manuals/operation-manual.md anchor="## Step 9" -->
Every Markdown documentation file or roadmap-generated artifact — `agents/` and every category directory under `docs/` enumerated in `docs/manuals/documentation-metadata-standard.md` Section 1, plus any artifact the roadmap generates under `specs/` or `.specify/` (best-effort there: Spec Kit tooling may regenerate those files and strip custom frontmatter, so apply it but don't treat its survival as guaranteed) — must carry the YAML frontmatter schema defined in `docs/manuals/documentation-metadata-standard.md`; apply it, alongside the version header and — for a guidance change, not a mechanical-only edit (see Section 2.1's distinction) — the changelog, whenever such a file is created or materially updated. This is the full rule defined in `docs/manuals/operation-manual.md`, Step 9; it applies regardless of task size.
<!-- /sync:documentation-metadata-rule -->

## Change-as-prompt rule

<!-- sync:change-as-prompt-rule source=docs/manuals/operation-manual.md anchor="## Step 12" -->
Every non-trivial change, update, upgrade, or refactor to **this template repository itself** (its own docs, governance, prompts, tooling — not a project generated from this template) must first be captured as its own `docs/prompts/NNN-<slug>.md`, following `docs/prompts/basic-prompt-template.md`'s structure with a scenario-specific ROLE, TASK, and `## REQUIREMENTS, CONSTRAINTS AND RULES` section (`docs/prompts/001-restart-prompt-archive-and-source-of-truth.md` is the worked example of this shape) before execution begins. A named batch of small, related, individually-minor fixes may share one prompt document that lists every item explicitly (Step 12, rule 9); structural changes still get their own. This is the full rule defined in `docs/manuals/operation-manual.md`, Step 12; it applies regardless of task size.
<!-- /sync:change-as-prompt-rule -->

## Driving the roadmap

At the start of a session, load `agents/orchestrator.md` directly as the controlling context; it establishes or reconfirms the Step 0 startup choices (what is being brought, starting condition, roadmap path, interaction level, phase-exit brief format) before anything else happens.

Before closing a significant phase, load `agents/phase-reviewer.md` directly for an independent check against the phase's own Acceptance Criteria / Done, Expected Result, and Generated Artifacts, instead of asking the same conversation that did the work to grade itself.

## Project memory

A fact lives where its kind says, and each place has one curator; do not copy between them. Semantic facts about the project (what it is, who it serves, its limits) live in `docs/prd.md`; raw client inputs in `docs/context/` are read, never rewritten. Episodic records (what happened and why) live in the ADRs in `docs/adr/`, the gate log in `docs/status.md`, `docs/handoff.md` for the last session, and git history. Procedural rules (how to work) live in `agents/`, the skills in `.claude/skills/` and the governance document. At session close, follow `.claude/skills/session-close/SKILL.md` (in Claude Code, the `session-close` skill): it overwrites `docs/handoff.md` and proposes memory updates for the human to accept. Git and Markdown are the only memory store. The full map, with each curator, is in [docs/references/memory-map.md](docs/references/memory-map.md).

## Git operations

Before creating a branch, naming it, or proposing a merge — and always before any operation that touches `staging` or `main` — apply the branch-naming taxonomy and permission matrix published at [licorsy/git-governance](https://github.com/licorsy/git-governance) (autonomous up to and including opening a PR into `staging`/`main`; explicit human permission required to merge one) instead of restating it here; in Claude Code, this is the `git-governance-advisor` subagent installed via the `git-governance` plugin. This repository's actual GitHub-side enforcement — no direct push, force-push, or deletion on `develop`, `staging`, or `main` — is configured via the same plugin's `setup-branch-protection.sh` script where the owner's GitHub plan supports it. A private repository on a Free plan gets HTTP 403 from the rulesets API; there, protection is behavioral only (every change through a pull request, with the local pre-commit hooks as the only mechanical check), and `/template-init` records which of the two applies in `/docs/status.md` (`agents/init.md`, item 4b). The adoption was recorded as `101-prompt-git-governance-adoption.md`, archived private-repo sequence, not a citable path in this repository, per `docs/manuals/operation-manual.md` Step 12 rule 3.

## Canonical documents

Do not duplicate instructions here. The canonical process documents live in `agents/`, `docs/manuals/`, `docs/strategy/`, `docs/adr/`, and `docs/visuals/` (the directories `.github/CODEOWNERS` gates); `docs/prompts/` holds this repository's change-as-prompt records. This file only points to them and states the rules that should apply to every session regardless of task size.
