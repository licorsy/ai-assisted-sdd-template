---
title: "Prompt 030: trim the roadmap's generated artifacts"
doc_type: prompt
description: "Closes issue #72. Phases 0-3 listed about 26 documents before any code, heavy for the solo-operator audience of ADR-0002, and several restated each other or Spec Kit's per-feature artifacts. The roadmap keeps one document per purpose: README.md replaces the handbook, the Phase 1 references become sections of prd.md, user stories live only in Spec Kit's spec.md, market.md becomes conditional, docs/plan.md becomes docs/delivery-plan.md, the backlog and the defect log become GitHub Issues, data-model.md and integration-points.md give way to Spec Kit's per-feature ones plus docs/architecture.md (C4), docs/task.md goes, telemetry becomes opt-in, Phase 7 names the tag, release notes, deployment record and rollback steps, and Phase 8 gains the incident postmortem. Every Generated-artifacts bullet is marked required, conditional (trigger) or optional, and verify-gate.js reads the marker."
status: archived
version: "1.1"
created: 2026-11-28
updated: 2026-11-29
language: en
id: 030-trim-roadmap-artifacts
tags: [prompt, roadmap, artifacts, spec-kit, verify-gate]
owner: Alexandre Clemente
related: [roadmap, documentation-metadata-standard, gate-verification-template, init]
---

# Prompt 030: trim the roadmap's generated artifacts

## ROLE

Act as the template maintainer reducing the documents a generated project must write, without losing any decision the documents carried.

## CONTEXT

Issue #72, from a review of Phases 0-8 on 2026-11-12. The rule applied: documents in `docs/` are project-level management (product, delivery, governance); Spec Kit's `specs/NNN-feature/` holds each feature's spec, plan, data model, contracts and tasks. Where two artifacts overlap exactly, only Spec Kit's stays. Several Phase 1 documents were defined as "feeding the PRD", which in practice meant copying their content into it.

## TASK

1. `docs/strategy/roadmap.md`, per phase:
   - Phase 0: `README.md` replaces `docs/handbook.md` as the entry point; telemetry is optional.
   - Phase 1: `prd.md` holds the problem statement, alternatives, requirements, MVP scope, value proposition and feature list as sections; `brainstorm.md`, `tree-of-thought-brainstorm.md` and `user-stories.md` go; `market.md` is conditional on a commercial product.
   - Phase 2: `docs/plan.md` becomes `docs/delivery-plan.md`, with one sentence separating it from Spec Kit's per-feature `plan.md`; `docs/references/backlog.md` goes, the backlog is GitHub Issues and Milestones, and the release-cycle index moves to `status.md`.
   - Phase 3: `data-model.md` and `integration-points.md` go for Spec Kit's per-feature `data-model.md` and `contracts/`; `docs/architecture.md` holds the C4 context and container diagrams; Activity 7a's threat model is a `## Threat model` section of the feature's `plan.md`, by STRIDE.
   - Phase 4: only `specs/[NNN-feature-name]/tasks.md`; Activity 3 asks `/speckit-tasks` for a test task per acceptance scenario.
   - Phases 6-8: defects are `bug` Issues; Phase 7 lists the version tag and release notes, the deployment record and the rollback steps; Phase 8 adds the conditional incident postmortem under `docs/references/incidents/`.
   - Every Generated-artifacts bullet is marked `required`, `conditional (trigger)` or `optional`; Section 10's tree follows.
2. `verify-gate.js` reads the marker: `conditional` and `optional` bullets are never existence-checked, and only the subject before the marker is read for the path. Its README explains the rule.
3. Propagate: `agents/init.md` (no handbook stub, README rewrite as a human action, telemetry opt-in with skip recommended), `agents/orchestrator.md`, the metadata standard's Section 7 table, the glossary, the role guide, the prompt-engineering guide (P4, P8), the operation manual, the visual overview, the telemetry template README, the tool catalog, README, QUICKSTART, the `/template-init` command wrapper and `.docgov.config.js`.
4. `CHANGELOG.md` `[Unreleased]` entry and this prompt's index row.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[HIGH]** No decision is lost: what a dropped document recorded has a named home (a PRD section, an ADR, an Issue, `status.md`, a Spec Kit file).
- **[HIGH]** Historical records (archived prompts, CHANGELOG, reports) keep the old names; the docgov allowlist keeps the old targets they cite.
- **[MEDIUM]** Worked examples under `docs/manuals/examples/` describe the template's own example project and change only where they would contradict the roadmap.

## FORMAT AND OUTPUT

One pull request to `develop` on `feat/072-trim-roadmap-artifacts`.

Verification: `verify-gate.js --phase=N` classifies every phase's bullets as intended (conditional and optional ones under not-machine-checkable); `docgov check` adds no finding; the sweep for the dropped paths finds them only in historical records; issue #72 closes when the change reaches `main`.
