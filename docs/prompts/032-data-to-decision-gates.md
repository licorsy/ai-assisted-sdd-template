---
title: "Prompt 032: data to decision at gates, metric definition in the DoR, measured result in the DoD"
doc_type: prompt
description: "Closes issue #110. Prompt 031 made every Done bullet checkable, but nothing governed how that evidence reaches the human who decides: the phase-exit report validates criteria in prose, a measured result needs no comparison, sample size or confidence, and the Phase 1 success metric has no definition. The live pilot (business-tech-agency) shows the cost: a confident zero over deleted evidence, a decision panel showing closed history, and phase boundaries mined from prose that broke nine times. This prompt adds the finding card (Step 18 rule 8), the gate summary and gate log at every phase exit, the metric definition card in the Definition of Ready, and the measured-result item in the seeded Definition of Done."
status: archived
version: "1.0"
created: 2026-11-30
updated: 2026-11-30
language: en
id: 032-data-to-decision-gates
tags: [prompt, roadmap, gate, definition-of-done, definition-of-ready, metrics, telemetry]
owner: Alexandre Clemente
related: [031-dod-dor-checkable-criteria, roadmap, orchestrator, operation-manual, init, glossary, role-operating-guide, missing-data-vocabulary]
---

# Prompt 032: data to decision at gates, metric definition in the DoR, measured result in the DoD

## ROLE

Act as the template maintainer making the evidence at each gate readable as a decision: what was measured, against what, how sure, and what to do.

## CONTEXT

Issue #110. Prompt 031 (issue #73) made every Done bullet name something checkable. What was still missing is the presentation contract:

- the orchestrator's phase-exit report says "validate the phase acceptance criteria" with no shape, so the human reads prose and works out which criterion failed;
- operation manual Step 18 governs the form of questions, not of measured results, so a number arrives without a comparison, a sample size or a confidence level;
- the Phase 1 success metric has a baseline and a target but no definition (unit, source, bands), and Phase 8 reads production signals with nothing to judge them against.

The live pilot of this template, `business-tech-agency`, measured the cost of the gap: its dashboard rendered a confident `0` over deleted evidence, its decision panel showed a closed increment's history until a removability rule was written down, and its phase boundaries were mined from a prose marker that broke nine times while phase entry was never recorded at all (its gap G11). The market standard is Gartner's four analytics levels (descriptive, diagnostic, predictive, prescriptive), GQM (Goal → Question → Metric), input vs output metrics, and the SRE rule that every alert is actionable. Issue #65 (show, then decide) is the same idea for visual decisions; issue #77 (data and ML track) will rely on this contract.

## TASK

1. `docs/manuals/operation-manual.md` Step 18: rule 8, **measured results come as finding cards** (what it is, what happened against a comparison, likely cause with confidence and n, if nothing changes, one action with its success check), with the removability test that keeps history out of the cards.
2. `agents/orchestrator.md` Step 2: both phase-exit formats validate the criteria as a **gate summary** (one line per criterion with its Step 3 determination as a symbol and its evidence link, then at most 3 finding cards); the six-field brief's Metrics and Attention fields follow rule 8; every phase exit and entry appends a **gate log** line to `/docs/status.md` in a fixed grammar.
3. `docs/strategy/roadmap.md`: Section 7 records the gate log entry; the Phase 0 Definition of Done seed gains the measured-result item; the Phase 1 success metric and the Phase 4 Definition of Ready require a **metric definition card**; Phase 8 reads production signals against their cards' bands.
4. `agents/init.md`: the `governance.md` seed carries the new Definition of Done item; the `status.md` stub carries an empty `## Gate log` section.
5. `docs/references/gate-verification-template/`: `check-gate-log.js` validates the gate log grammar positively (every line must match; a `CLOSED` needs an earlier `ENTERED` of the same phase; dates never go backwards), with a test file the Governance scripts tests workflow runs, and a README section.
6. Glossary (new section "Evidence at a gate"), role guide Section 11, `CHANGELOG.md` `[Unreleased]` and this prompt's index row.

## REQUIREMENTS, CONSTRAINTS AND RULES

- **[HIGH]** Each rule has one owner: the finding card in Step 18, the gate summary and gate log grammar in the orchestrator, the metric definition card in the glossary, the Definition of Done in `governance.md`. Other documents point to them.
- **[HIGH]** No new mandatory artifact: the gate log is a section of `status.md`, and the check script is a reference implementation a project adopts, like `verify-gate.js`.
- **[HIGH]** An absent value uses `docs/references/missing-data-vocabulary.md`; nothing is estimated to fill a card.
- **[MEDIUM]** The data-track items of issue #77 and the dependency-review issue #108 stay out of scope.

## FORMAT AND OUTPUT

One pull request to `develop` on `feat/110-data-to-decision-gates`.

Verification: `node --test .github/scripts/*.test.js docs/references/gate-verification-template/*.test.js` passes (the Governance scripts tests workflow now runs both); `docgov check` adds no finding; the step-reference and adapter checks stay green; issue #110 closes when the change reaches `main`.
