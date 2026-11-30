---
title: "Gate Verification Template - how to apply"
doc_type: product-doc
description: "Ready-to-apply, opt-in phase-gate artifact check (verify-gate.js) for projects generated from this template: checks a phase's roadmap.md Generated-artifacts bullets for file existence, only when a bullet is a single unambiguous path. This template repository does not adopt the check for itself."
status: active
version: "1.9"
created: 2026-07-27
updated: 2026-11-30
language: en
id: gate-verification-template
tags: [phase-gate, verification, tooling, reference-template, how-to]
owner: Alexandre Clemente
related: [orchestrator, operation-manual, roadmap, report-proposal-tracking, telemetry-template, infra-templates]
diataxis: how-to
---

# Gate Verification Template - how to apply

Ready-to-apply phase-gate artifact check for a **project generated from this template** (this template repository deliberately does not run this on itself - the same boundary [`docs/references/telemetry-template/README.md`](../telemetry-template/README.md) and [`docs/references/infra-templates/README.md`](../infra-templates/README.md) already state for their own scope).

## What this is

`verify-gate.js` reads a generated project's own `docs/strategy/roadmap.md`, finds the `#### Phase N - Generated artifacts` section for the phase you ask about, and checks file existence for the bullets that are unambiguous. It answers one narrow question - "are the artifacts this phase said it would produce actually present on disk?" - as a supplementary, mechanical check alongside the orchestrator's existing Step 3 readiness checklist.

It resolves `R008-2.1` from `docs/reports/PROPOSAL-TRACKING.md`, previously deferred on the assumption that a new machine-readable phase→artifact manifest would be needed. That assumption turned out to be too pessimistic: `docs/strategy/roadmap.md`'s existing "Generated artifacts" bullets are already mostly clean, single, backtick-delimited file paths - what was missing was not a manifest, but a parser honest about the bullets that aren't clean.

## What this is not

- **Not an Acceptance-criteria checker.** Each phase's separate "Acceptance criteria / Done" section is checked by a reviewer, not a parser (for example, Phase 0's five-question cold read of `README.md`), and is never read by this script. `GATE PASS` means "no missing unambiguous artifacts" - it does not mean "phase is done." Independent review (`docs/manuals/operation-manual.md`, Step 14) still applies in full.
- **Not a new source of truth.** There is no sidecar manifest file to keep in sync - the script parses `docs/strategy/roadmap.md` directly, so the roadmap stays the only place phase artifacts are defined (consistent with `ADR-0003`'s pointer-over-copy principle).
- **Not automatic.** Not scaffolded by `/template-init`, not wired into CI. A human runs it by hand at a phase-exit moment, same spirit as any other manual pre-merge check.

## Prerequisites

None beyond the template itself and Node.js. No new dependency.

## How to apply

1. Copy [`verify-gate.js`](verify-gate.js) into the generated project's `scripts/` directory (or any path convenient to the project - the script only assumes it is run from the project root, where `docs/strategy/roadmap.md` lives).
2. Run it at a phase-exit moment, alongside `agents/orchestrator.md`'s Step 3 readiness checklist:

   ```bash
   node scripts/verify-gate.js --phase=1
   ```

3. Read the output. It always prints three buckets:
   - **CHECKED (exists)** - artifacts confirmed present.
   - **MISSING** - artifacts the phase's roadmap section names but that aren't on disk yet.
   - **NOT MACHINE-CHECKABLE (verify manually)** - bullets the script deliberately declines to guess at: "X or Y" alternatives, Spec-Kit-generated `[feature-name]` placeholders, wildcard globs, bullets marked `conditional (trigger)` or `optional` (Phase 0's brownfield inventory, for example), or a subject that is not a file path (for example, "Backlog refined in GitHub Issues and Milestones"). Check these by hand.
4. `GATE PASS` (exit code 0) means the `MISSING` bucket is empty. `GATE FAIL: [...]` (exit code 1) lists what's missing. Either way, the not-machine-checkable bucket and the Acceptance-criteria section still need a human look before the phase actually closes.

## Why some bullets aren't checked

Every Generated-artifacts bullet in `docs/strategy/roadmap.md` has the shape `<subject> - required | conditional (trigger) | optional (...)`, so the condition is stated in one fixed place instead of anywhere in the prose. A bullet is checkable only when it is marked `required` and its subject (the text before the marker) is exactly one inline-code file path, with no `" or "` alternative and no `[` or `*` inside the path. A code span inside the trailing parenthetical is commentary and is never checked. This is deliberately conservative: the lists mix clean paths (`` `/docs/prd.md` - required ``) with Spec-Kit-generated dynamic names (`` `specs/[NNN-feature-name]/spec.md` ``), wildcard globs (`` `/docs/adr/*.md` ``), two paths in one subject (`.specify/init-options.json` and `.specify/integration.json`), artifacts that only exist when a trigger fires (`` `/docs/references/existing-system-inventory.md` - conditional (brownfield) ``), and subjects that are not files at all ("Version tag and release notes", "Deployment record"). Guessing at any of these - picking one side of an "or", assuming a placeholder was filled in, globbing a wildcard, or assuming a trigger fired - would risk a false `GATE PASS` or `GATE FAIL`. Reporting them as not-machine-checkable, by name, keeps the tool honest about what it actually verified. The `NOT MACHINE-CHECKABLE` bucket is this tool's instance of the convention in `docs/references/missing-data-vocabulary.md`: a thing the tool cannot determine is named as undetermined, never folded into a pass or a fail.

Before the marker existed (roadmap v3.37, issue #72), the check looked only at a bullet's leading "If"/"Optional" word, and a mid-sentence condition such as Phase 7's old "`/docs/handbook.md` updated if needed" was existence-checked as if guaranteed. The marker removes that case: the condition is never mid-sentence any more.

A checkable bullet is also only ever an *existence* check, not a content or freshness check. Bullets whose own prose says "updated" rather than "created" (for example, `` `CHANGELOG.md` updated ``) still only confirm the file exists, not that this phase actually touched it - `GATE PASS` never implies the phase's own changes landed there.

## The gate log check (`check-gate-log.js`)

[`check-gate-log.js`](check-gate-log.js) validates the `## Gate log` section of the generated project's `docs/status.md`, whose grammar is owned by `agents/orchestrator.md`, Step 2 (one line per phase entry and exit). It validates **positively**: every non-blank line in the section must match the grammar, a `CLOSED` line needs an earlier `ENTERED` line for the same phase, and dates never go backwards. An off-grammar line fails loudly instead of being skipped, because a boundary record that silently drops a line is the failure this log exists to prevent: the template's live pilot mined phase boundaries from prose, and the marker broke nine times without a single error.

Copy it next to `verify-gate.js` and run it from the project root at each phase exit:

```bash
node scripts/check-gate-log.js
```

`GATE LOG PASS` (exit code 0) or `GATE LOG FAIL` (exit code 1) with each offending line. Its tests ([`check-gate-log.test.js`](check-gate-log.test.js)) run in this template's Governance scripts tests workflow. Like `verify-gate.js`, it is opt-in and never scaffolded by `/template-init`; the `## Gate log` section itself is, as an empty section of the `status.md` stub.

## Non-goals (deferred, not forgotten)

A structured, hand-maintained phase→artifact manifest that could resolve the "or"/placeholder/wildcard cases more precisely was considered and rejected for this pass - it would create a second source of truth that could drift from `docs/strategy/roadmap.md` itself. Revisit only if `docs/strategy/roadmap.md`'s own artifact-list format changes to something more structured across the board; formalizing around today's genuinely mixed prose is not worth the maintenance burden it would add.
