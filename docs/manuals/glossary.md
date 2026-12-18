---
title: "Glossary"
doc_type: manual
description: "This operating model's vocabulary, stated in market-standard terms wherever one exists: the release cycle versus the Scrum Increment, the phase model named as Stage-Gate with each stage's agile equivalent, and the four delivery surfaces (Roadmap, Board, Backlog, Reports) mapped onto this repository's real artifacts. Exists so a reader who already knows Scrum, Kanban, or Stage-Gate does not have to learn a bespoke dialect first."
status: active
version: "1.9"
created: 2026-08-03
updated: 2026-12-14
language: en
id: glossary
tags: [glossary, vocabulary, stage-gate, scrum, delivery-surfaces, onboarding]
owner: Alexandre Clemente
related: [roadmap, operation-manual, role-operating-guide]
---

# Glossary

Changelog of this document:

- v1.9: one map of scope units (epic, feature, story, task) and of the words for a unit of work or time: round, slice, sprint, milestone, release cycle, increment and iteration (roadmap v3.49, issue #148).
- v1.7: new section "Evidence at a gate": finding card, gate summary, gate log, metric definition card, input and output metric (roadmap v3.39, issue #110).
- v1.6: the Definition of Done is one project-level bar in `governance.md`, acceptance criteria stay per story in `spec.md`, and the Definition of Ready is named (roadmap v3.38, issue #73).
- Older entries: see `git log --follow` on this file (retention per `docs/manuals/documentation-metadata-standard.md` Section 2.1, prompt-033, archived private-repo sequence).

---

Roughly four fifths of this model's vocabulary is already the market's — `Epic`, `Story`, `Task`, `Milestone`, `sprint`, `Kanban`, `backlog`, `definition of done`, `acceptance criteria`. This file covers the rest: the two terms that were genuinely ambiguous, the name of the phase model itself, and the mapping onto the four views every delivery tool has converged on.

Diagrams orient and this glossary names; the roadmap and the operation manual govern.

## Release cycle vs. Increment

These were the same word until 2026-08-03, in adjacent bullets of the same file, which is why they now are not.

| Term | Means | Where you see it |
| --- | --- | --- |
| **Release cycle** | One bounded traversal of the phases that ships something. The *process instance* — "the third release cycle re-entered at Phase 2." | `status.md`'s current-position line, `status.md`'s release-cycle index, Phase 8's replanning activity, the outer loop |
| **Increment** | The working, usable capability a release cycle delivers. The *thing*, not the traversal. This is the Scrum Increment and was already correct. | Phase 5's expected result, Phase 6's acceptance criteria and expected result, Phase 7's goal and inputs |

Two places name the delivered capability where the sentence alone leaves it open, and are settled deliberately: Phase 6's goal ("ensure the increment behaves as expected") and the security trigger ("if the increment is security-relevant"). Both mean the shipped change — what gets tested, and what touches an authentication surface, is the capability, not the traversal. The identical trigger wording in `docs/manuals/prompt-engineering-guide.md`'s P4, `docs/manuals/operation-manual.md`'s `/security-review` row, and the visual overview's decision flowchart resolves the same way.

`docs/strategy/go-to-market.md` kept the pre-split `increment` spelling in its cadence and gate rows while it was slated to leave this repository; since that plan was dropped (2026-11-28, `docs/prompts/026-fix-doc-audit-2026-11-28.md`), those rows say `release cycle` like the rest of the set.

## Scope units, and the words for a unit of work or time

Scope units, from the largest to the smallest. Each sits at one level (roadmap section 6, "Two levels"), so none is held twice.

| Scope unit | Level | Where it lives |
| --- | --- | --- |
| **Epic** or **feature** | Project | A GitHub Issue in the backlog; the feature list of `prd.md`. Each one becomes a `specs/[NNN-feature-name]/` directory in Phase 3. |
| **User story** | Feature | `spec.md`, with its priority (P1, P2, P3) and Given/When/Then acceptance scenarios. Never in the PRD or the backlog. |
| **Task** | Feature | `tasks.md`, derived by `/speckit-tasks`. |

The other words, which name a unit of work or of time rather than of scope:

| Term | Means here | Not to be confused with |
| --- | --- | --- |
| **Round** | One pass of Phases 4 to 7 over the tasks assigned to the current milestone ("the current round's scope"). | A release cycle, which is the whole traversal. |
| **Slice** | A vertical, end-to-end part of the system built in a round; the first round's slice is the walking skeleton. Also "the slice" in the Definition of Done: the scope of the round. | A story, which is a unit of scope, not of building. |
| **Sprint** | Scrum's fixed timebox, used only when the project chooses sprints as its work cadence (Phase 2, Activity 8). Nothing in the roadmap requires one. | A round or a phase, neither of which has a fixed length. |
| **Milestone** | A GitHub Milestone: the group of Issues delivered together, and a row of `delivery-plan.md`. | A release cycle: a milestone is planned scope, a release cycle is the traversal that delivers it. |
| **Release cycle** | See above: the process instance. | An increment, the thing delivered. |
| **Increment** | See above: the delivered capability. | A round, the work done to get there. |
| **Iteration** | Not a term of this model. Read it as a round, or as a release cycle when it means a full pass; use those words in new text. | |

## The phase model is Stage-Gate

Phases 0-8, each ending in a human-approved transition that can return work rather than only advance it, is **Stage-Gate** (Robert G. Cooper). The phase-transition approval points are **stage gates**.

Saying so takes on no dependency on Cooper's wider framework and changes no phase. It is here so the model reads as something recognizable rather than something bespoke.

| Phase | Stage-Gate role | Nearest agile equivalent |
| --- | --- | --- |
| 0 - Foundation | Scoping | Project inception / sprint zero |
| 1 - Discovery | Build the business case | Product discovery |
| 2 - Planning | Development plan | Release planning |
| 3 - Designing | Development (design) | Architecture spike, spec sign-off |
| 4 - Decomposition | Development (breakdown) | Backlog refinement, sprint planning |
| 5 - Development | Development (build) | Sprint execution |
| 6 - Testing | Testing and validation | Sprint review, acceptance |
| 7 - Deployment | Launch | Release |
| 8 - Maintenance | Post-launch review | Retrospective, then next-cycle planning |

The equivalences are approximate on purpose. A phase here is a gate with recorded artifacts, not a timebox; Phase 5 is not literally a sprint, and nothing about the roadmap assumes a fixed cadence.

## The four delivery surfaces

Jira, Monday, and Asana all converged on the same four views. This model produces all four — in Markdown rather than rendered, which is why they can be hard to see.

| Surface | Question it answers | This model's artifact |
| --- | --- | --- |
| **Roadmap / Timeline** | What comes when, by epic | `/docs/delivery-plan.md` (Phase 2) |
| **Board** | What is in flight now | `specs/[NNN-feature-name]/tasks.md` (Phase 4) |
| **Backlog** | What has not started, ordered | GitHub Issues grouped by Milestone; the release-cycle index lives in `/docs/status.md` |
| **Reports / Insights** | How the process is going | `/docs/status.md`, `docs/references/retrospective.md`, `docs/references/test-report.md`, and `docs/telemetry/sessions.jsonl` where a project adopted it |

Two false friends worth naming, because both have been mistaken for the Reports surface:

- **`docs/reports/`** holds *external improvement reports* about this template and their proposal-tracking index. It has nothing to do with delivery reporting.
- **Observability**, in this repository, means the P6 runtime baseline — structured logs, error tracking, a health endpoint. It is production instrumentation, not a document set.

## Evidence at a gate

How a measured fact reaches the human who decides. The market frame is Gartner's four analytics levels - descriptive (what happened), diagnostic (why), predictive (what comes next), prescriptive (what to do) - and GQM (Goal → Question → Metric): a metric exists to answer a question that serves a decision.

| Term | Meaning | Owner |
| --- | --- | --- |
| **Finding card** | One measured fact that needs a decision, in five lines: what it is, what happened against a comparison, likely cause with confidence and n, if nothing changes, one action with its success check. Only a fact an action can remove becomes a card (the removability test); history is context | `docs/manuals/operation-manual.md`, Step 18 rule 8 |
| **Gate summary** | The phase's acceptance criteria, one line each with ✅ / ➖ / ❌ / ❓ and its evidence, then at most three finding cards, then the recommendation | `agents/orchestrator.md`, Step 2 |
| **Gate log** | The `## Gate log` section of `/docs/status.md`: one fixed-grammar line per phase entry and exit, the boundary record tools read without mining prose | `agents/orchestrator.md`, Step 2 |
| **Metric definition card** | What a metric is before it is collected: the decision it serves, the question, the metric, its unit, its source, its bands (good / watch / act), its owner, and how an absent value is shown (`docs/references/missing-data-vocabulary.md`). Required by the Phase 1 success metric and the Definition of Ready | This table |
| **Input and output metric** | An input metric is one the team controls directly (reviews done, questions asked); an output metric is the result it is meant to move (defects, revenue). Also called leading and lagging indicators. A card's action targets an input | This table |

## Deliberately unchanged

Recorded so a future reader does not re-propose renaming them:

- **`Acceptance criteria / Done`** stays the *phase*-level heading. The `Definition of Done` is one *project*-level quality bar, in `/docs/governance.md`, that every increment meets (Scrum Guide 2020); what varies per story is its acceptance criteria, written as Given/When/Then scenarios in Spec Kit's `spec.md`. There is no definition of done per task. The `Definition of Ready` is the matching entry bar for a task entering Phase 5 (roadmap, Phase 4). These are different scopes, and collapsing them into one term would lose the distinction. `docs/references/gate-verification-template/verify-gate.js` also parses sibling headings in that file.
- **`Epic`, `Story`, `Task`, `Milestone`, `sprint`, `Kanban`, `WIP`** are already the market's words and are used as such.
- **No estimation scale** is defined anywhere in this model — not story points, not t-shirt sizes. Phase 2 says "estimate effort" and leaves the unit to the project. A generated project that wants story points adds them; nothing here needs renaming for it to.
