---
title: "Governance — Project"
doc_type: governance
description: "Defines decision rights, review cadence, and phase-transition checkpoints for the project. Ships as this template's own worked example; replace with the consuming project's actual governance decisions."
status: active
version: "1.6"
created: 2026-07-04
updated: 2026-12-15
language: en
id: example-governance
tags: [governance, decision-rights, review-cadence, example-content]
owner: Alexandre Clemente
related: [example-risks, operation-manual]
---

# Governance — Project

> **Template example — replace before relying on this file.** The decision
> rights, cadence, and checkpoints below (including "Alexandre = sole
> decision-maker") are this template's own worked example. A project generated
> from this template should overwrite this file with its own actual governance
> decisions before treating it as authoritative.

## Decision rights

- Alexandre: sole decision-maker for the project (technical and process decisions).
- Operation Manual + Business Software Development Roadmap: define WHEN a phase can advance (process governance).
- Constitution (create with .specify/memory/): defines HOW code/specs must be built.

## Cadence

- Status review: weekly (status.md), or after each significant phase transition.
- ADR creation: whenever a significant architectural or tooling decision is made.
- Changelog update: after every artifact-producing session.

## Definition of Done

One quality bar every increment meets before it counts as done (roadmap, Phase 0 - Artifacts instructions); per-story acceptance criteria live in each feature's `spec.md`.

- CI green on the pull request, including a secret scan that ran and passed (a skipped job does not count); dependency review green on the promotion pull request into `staging` or `main` where it runs (it does not outside `licorsy`, and not in a private repository without GitHub Advanced Security); record here which case applies to this project.
- Review approved.
- A test for every acceptance scenario in the slice.
- `CHANGELOG.md` and `status.md` updated.
- Zero CRITICAL findings from `/speckit-analyze`.
- `/speckit-converge` reports `Converged`.
- Every measured result the increment reports states its comparison, its n and its confidence.

## Versioning conventions

Semantic Versioning, Keep a Changelog, Conventional Commits.

## Review checkpoints

- End of each roadmap phase: validate acceptance criteria before moving to next phase
  (see `docs/strategy/roadmap.md`, Section 7 — Transition rules).
