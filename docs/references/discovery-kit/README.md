---
title: "Discovery Kit for client engagements"
doc_type: product-doc
description: "Method kit for a Phase 1 discovery done for someone else: the principles, the five files that hold the reusable artifacts (interview and visit, consent and data handling, data pipeline pattern, analysis and panels, records), and how each connects to the roadmap. Business-agnostic; copy and adapt, nothing here is client data."
status: active
version: "1.1"
created: 2026-12-17
updated: 2026-12-18
language: en
id: discovery-kit
tags: [reference, discovery, client-engagement, method]
owner: Alexandre Clemente
related: [operation-manual, missing-data-vocabulary]
---

# Discovery Kit for client engagements

Used when Phase 1 serves a client or sponsor (roadmap Activity 1a). It collects what a first engagement taught, stripped of everything client-specific. Nothing here replaces the roadmap: the roadmap says *what* each phase must produce, the kit gives the shape of the artifacts that are easy to get wrong.

## Principles

1. **The owner decides.** The consultant gives options, trade-offs and what-if scenarios.
2. **Start from the problem, not the solution.** "Missing software", "dishonest staff" and "weak team" are not assumed before the flows are observed.
3. **Software is not a premise.** Test first whether a routine, a physical standard or a decision rule solves it. The answer can be training, an incentive, a bought tool, only a report, or nothing (roadmap Activity 10, verdicts D to F).
4. **Every number carries a label:** **MEASURED** (from a system or counted on site), **ESTIMATED** (a range given by the owner or a sample, with premise and error margin) or **ASSUMED** (only to simulate a scenario). No number is invented.
5. **Cross three sources:** the system data, the observation and the owner's view. Where they disagree is the finding.
6. **Raw data and keys stay out of the AI's reach, and data is pseudonymized before any AI sees derived inputs.** Reported figures are computed by reproducible scripts, never by the model's own arithmetic.
7. **Decide the scope of on-site measuring before the first visit.** Counting, timing and physical checks are consulting work; state whether the engagement does them.
8. **Every visit and every spike has a time limit declared beforehand.** When it is exceeded, stop and decide with what exists.

## The files

| File | What it holds | Phase |
| --- | --- | --- |
| [interview-and-visit.md](interview-and-visit.md) | data request list, interview protocol, visit minutes, field guide for the flows, third-party questionnaire | 1 |
| [consent-and-data-handling.md](consent-and-data-handling.md) | consent form model (commercial variant), addendum, the folders for real data, pseudonymization rule | 0 and 1 |
| [data-pipeline-pattern.md](data-pipeline-pattern.md) | how to read, clean, validate and load a client's exports reproducibly | 1 (discovery evidence), 4 to 6 |
| [analysis-and-panels.md](analysis-and-panels.md) | the four-analysis ladder, one panel per stage, the descriptive checklist, the printable one-page panel | 1, 5 to 7 |
| [records.md](records.md) | discovery diary, event log, decision log, candidate-losses map, scoring ruler | all |

The spike card is not here: it is the template's own format (prompt-engineering guide, P11, cited from roadmap Activity 4 and Phase 5). The value-proposition method and the data and ML track are in `docs/references/` (`value-proposition-method.md`, `data-and-ml-track.md`).
