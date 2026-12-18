---
title: "Business Software Development Roadmap"
doc_type: instruction
description: "Guide the creation and evolution of any software product or platform, or the non-software answer a discovery recommends, as a generic and reusable AI multi-agent software development system with human-in-the-loop control, living documentation, persistent memory, path selection, and phase-by-phase execution."
status: active
version: "3.50"
created: 2024-07-04
updated: 2026-12-18
language: en
id: roadmap
tags: [roadmap, lifecycle, greenfield, brownfield, phase-gates]
owner: Alexandre Clemente
related: [operation-manual, orchestrator, phase-reviewer, go-to-market]
---

# Business Software Development Roadmap

Changelog of this document:

- v3.50: Phase 1 Activity 10c, a conditional compliance check recorded in the PRD, with a not-applicable verdict that names its reopening condition, carried through Phases 2, 3, 6 and 7 (issue #64, prompt 048); Phase 5 Activity 3a checks that a suggested package exists before installing it, and Phase 6 Activity 5 runs the P4 checklist (issue #117, prompt 049); Phase 2 Activity 10 fills an AI does, human does, human decides table, and Phase 6 fixes the order of the review gates, security last (issue #129, prompt 050); Activity 10's ladder asks "AI or deterministic code?" on the B and C rungs, and Phase 3 Activity 3a chooses an LLM gateway and per-call observability through a spike card (issue #137, prompt 051).
- v3.49: every phase Input names an artifact an earlier phase produces (two declared exceptions: the template's `infra-templates/` and the previous cycle's `retrospective.md`), checked by `.github/scripts/check-phase-io.js`; same-level duplications removed (Phase 4 Activities 5-7, Phase 5 Activity 5 and Done, Phase 7 changelog, Phase 8 Done, per-phase sign-offs); Phase 6 Activity 4 is increment-level; Phase 7 separates one-time setup from per-release steps; sections 3, 4.3, 5 and 10 corrected, sections 8, 9 and 11 point to their owners; Phase 8 owns the follow-up of verdicts D, E and F (Activity 6a); the approval of an exit is one record, section 7 item 7; `/speckit-checklist` decided (issue #148, prompt 047).
- v3.48: a project level and a feature level in one table; Phase 3 separates what runs once per project from what runs per feature, adds the human review of `spec.md` before the plan (11b) and an optional `/speckit-checklist` (12a); Phase 2 breaks scope into epics or features; Phase 4 re-runs `/speckit-plan` only when the spec changed; Phase 1 orders the value proposition and the verdict before the detailed requirements; Phase 8 says a new cycle re-enters Phase 3 at Activity 11 (issue #148, prompt 047).
- Older entries: see `git log --follow` on this file (retention per `docs/manuals/documentation-metadata-standard.md` Section 2.1, prompt-033, archived private-repo sequence).

---

## 1. Purpose

This roadmap exists to receive an initial problem, idea, existing codebase, or desired solution and transform it, step by step, into documentation, planning, specifications, code, tests, deployment artifacts, and operational knowledge using AI with mandatory human oversight.

The system must remain generic, reusable, and process-oriented so it can be applied to any software product, internal initiative, or existing system, regardless of business domain. It is also solution-agnostic: software is one possible answer of Phase 1, not the assumed one (Activity 10, verdicts D to F).

---

**What this model is called.** Phases 0-8, each ending in a human-approved transition that can send the work back rather than only forward, is a **Stage-Gate** model — Robert G. Cooper's, the established name for exactly this shape. Naming it costs nothing and buys recognition: an engineer, PM, or director meeting this repository sees a methodology they already know rather than an apparently bespoke scheme they have to be taught. Nothing about the phases changes by saying so, and no dependency on Cooper's wider framework is taken on; this names an existing practice, the same way `agents/orchestrator.md` names the reverse-the-conversation-direction pattern it was already following. The agile equivalents of each stage, and this model's other vocabulary, are in `docs/manuals/glossary.md`.

---

## 2. Operating principles

1. Human-in-the-loop is mandatory for meaningful decisions.
2. Never skip discovery, planning, architecture, decomposition, implementation validation, or maintenance updates without an explicit, recorded path decision (section 4).
3. Every phase must produce artifacts that feed the next phase.
4. Every important decision must be recorded in a durable document.
5. Execute one phase and one task at a time.
6. Validate acceptance criteria before progressing; escalate to independent review where each phase's Validation note below requires it (see `docs/manuals/operation-manual.md`, Step 14).
7. Documents are living memory and must be versioned with the repository.
8. When information is missing or uncertain, record it and block progression until clarified.
9. Prefer proven tools, libraries, and workflows over custom development unless a documented gap justifies building from scratch.
10. Keep the project auditable: if it cannot be explained later from the artifacts, it is not complete.

---

## 3. Starting condition: Greenfield or Brownfield

Before Phase 0 begins, the orchestrator confirms which starting condition applies (see `agents/orchestrator.md`, Step 0). This choice changes the inputs and activities of Phase 0 and Phase 1, and Phase 3 takes the existing architecture and its constraints as one more input (its Inputs list); from Phase 2 onward the other phases do not change with the starting condition.

### Greenfield

The project starts from an idea, problem, or desired solution, with no existing code of record.

- Phase 0 builds the documentation and governance structure from a blank slate.
- Phase 1 discovers the problem, requirements, and market context from scratch.

### Brownfield

The project starts from a codebase that already exists, and may already be in production.

- Phase 0 additionally requires:
  1. An inventory of the existing codebase: languages, frameworks, deployment targets, and known technical debt.
  2. A gap analysis between what documentation already exists (READMEs, wikis, tickets) and what this operating model requires.
  3. A decision, recorded as an ADR, on how much of the existing undocumented behavior must be reverse-engineered into `docs/references/` before Phase 1 can rely on it.
- Phase 1 additionally requires:
  1. Treating the existing system's actual behavior as a primary input, alongside stakeholder intent.
  2. Distinguishing "how it works today" (fact, discoverable from code and logs) from "how it should work" (hypothesis, to be validated) in the requirements section of `/docs/prd.md`.
  3. Recording known constraints imposed by the existing system (data formats, integrations, SLAs already committed to users) as hard constraints, not aspirational requirements.

Both conditions converge at Phase 2: once a PRD exists, planning, architecture, decomposition, development, testing, deployment, and maintenance follow the same phases whether or not code already existed at the start, with the one Phase 3 input above.

---

## 4. Roadmap paths

The roadmap supports three paths. The choice is recorded in `/docs/status.md` and can change at any session (see `agents/orchestrator.md`, Step 0).

### 4.1 Full roadmap

Every phase runs in order, Phase 0 through Phase 8. Use this when requirements are unclear, stakes are high, or the team wants the strongest audit trail. This is the default and the safest option.

### 4.2 Short path (explicit phase skipping)

One or more phases are deliberately skipped, not merely abbreviated. This is appropriate when a phase's goal is already satisfied by prior work outside this system (for example, a PRD already exists and is approved elsewhere).

Rules for the short path:

1. A phase may only be skipped if the human explicitly names it and states why its goal is already met.
2. The decision to skip a phase, and the justification, is recorded as an ADR.
3. A skipped phase's artifacts are marked as "inherited" in `/docs/status.md`, with a pointer to where the equivalent information actually lives.
4. When software is built, Phase 3 (Designing) and Phase 5 (Development) cannot be skipped; they can only be shortened. Architecture and implementation always need at least a minimal pass through this system's guardrails. When the Phase 1 verdict is D, E or F (nothing is built), the cycle closes after Phase 1 as Activity 10 describes, and that closure needs no ADR to skip Phases 2 to 7.
5. If a skipped phase's absence later causes a blocker, the orchestrator reopens it rather than improvising around the gap.

### 4.3 Fast-track path (solution-first, prototype, then back-fill)

The project starts from a solution idea or a working prototype instead of a problem statement, moves quickly into a throwaway or exploratory build, and only afterward back-fills the discovery and planning artifacts that the full roadmap would have produced first.

Sequence:

1. Capture the solution idea or prototype as-is in the problem-statement section of `/docs/prd.md`, explicitly labeled as "solution-first, discovery pending."
2. Run a lightweight version of Phase 3 (Designing) and Phase 5 (Development) to produce a working prototype, using the constitution's minimum guardrails only.
3. Once the prototype demonstrates the idea, pause and run Phase 1 (Discovery) and Phase 2 (Planning) retroactively, validating or correcting the assumptions the prototype was built on.
4. Reconcile the prototype's architecture against the now-validated requirements; expect and budget for rework.
5. Re-run Phase 3 Activities 11 to 12a (and 7a, when its security trigger fires) on the real feature now that Phases 1 and 2 are back-filled, so its `spec.md` and `plan.md` rest on validated requirements and not on the prototype; then continue with Phase 4 onward as normal.

Use the fast-track path only for exploration, spikes, or when the cost of being wrong is low and reversible. Do not use it for the first production-bound implementation of a system with real users, real data, or compliance exposure; use the full roadmap or, at minimum, the short path for those.

### 4.4 Choosing between paths

| Situation | Recommended path |
| --- | --- |
| Requirements are unclear, or the outcome is hard to reverse | Full roadmap |
| A specific phase's output already exists and is approved | Short path, with that phase explicitly skipped |
| The goal is to test technical feasibility or de-risk an idea cheaply | Fast-track |
| Regulatory, safety, or financial exposure is non-trivial | Full roadmap, regardless of how confident the team feels |

---

## 5. Macro project flow

Main flow:
Idea, Problem, or Existing Codebase -> Foundation (Phase 0) -> Discovery -> PRD -> Planning -> Architecture and Constitution -> Specification -> Tasks -> Implementation -> Testing -> Delivery -> Maintenance and Continuous Learning

Exit after discovery: when the Phase 1 verdict is D, E or F, nothing is built; the cycle closes after Phase 1 (section 4.2 rule 4) and Phase 8 follows up the outcome. Loop: Maintenance names the phase the next release cycle re-enters (Phase 8 Activity 6).

---

## 6. Official phases

### Two levels: project and feature

Spec Kit creates a constitution once per project and repeats the remaining steps for each feature. This roadmap works at both levels, and each project-level document has a feature-level counterpart with a different purpose:

| Question | Project level (roadmap, `docs/`) | Feature level (Spec Kit, `specs/[NNN-feature-name]/`) |
| --- | --- | --- |
| What and why | `prd.md` | `spec.md`: user stories (P1, P2, P3), each independently testable, with acceptance scenarios |
| When and in what order | `delivery-plan.md` (milestones, sequence) and the backlog (epics or features as GitHub Issues) | `tasks.md`: task order and dependencies inside one feature |
| How it is built | `architecture.md` (C4, whole system) and the ADRs | `plan.md`, `data-model.md`, `contracts/` |
| Quality bar | the Definition of Done in `governance.md` and the constitution | the acceptance scenarios in `spec.md`; the Definition of Ready per task |

- A finding is a duplication only when the same information sits twice at the same level. A counterpart on the other level stays.
- The names stay apart: `delivery-plan.md` is the project's plan, `plan.md` is Spec Kit's per-feature technical plan, and "plan" alone is never used for either. The feature's specification is always `spec.md`.
- Stories are born in `spec.md`. The PRD and the backlog hold features and epics, one `specs/[NNN-feature-name]/` directory each.
- Once per project: Phase 3 Activities 1-10 (stack, architecture, ADRs, Spec Kit setup, constitution), revisited by ADR when a decision changes. Per feature: Phase 3 Activities 11 to 12a and 7a (the threat model of that feature's `plan.md`), then Phases 4 and 5, starting from the next feature of the current milestone. Per increment or release: Phases 6 and 7, which test and deploy the features of the round together.

### Phase 0 - Foundation

#### Phase 0 - Goal

Create the minimum documentation, governance, and memory structure before starting discovery.

#### Phase 0 - Inputs

- Initial vision for the project
- Decisions already made in conversation
- Base roadmap
- Need for living documentation
- Starting condition (section 3) and roadmap path (section 4)
- If brownfield: the existing codebase and any existing documentation

#### Phase 0 - Activities

1. Confirm the Step 0 startup choices.
2. Create the documentation folder structure.
3. Write the project's `README.md` as its entry point.
4. Create the initial status document, recording the Step 0 startup choices.
5. Create the changelog.
6. Create the initial risk register.
7. Create the ADR template and first ADR if needed.
8. Define the document ownership model.
9. If brownfield: complete the codebase inventory and documentation gap analysis (section 3).

#### Phase 0 - Generated artifacts

Each artifact is marked `required`, `conditional (trigger)` or `optional`; the same marking applies in every phase below.

- `README.md` - required (the project entry point; replaces the template's own README, per its keep/replace table)
- `/docs/status.md` - required
- `/docs/risks.md` - required
- `/docs/governance.md` - required
- `/docs/adr/0000-adr-template.md` - required (the blank ADR scaffold Activity 7 requires; created by `agents/init.md` on every bootstrap)
- `/docs/adr/0001-documentation-and-governance-model.md` - conditional (a first ADR is needed, Activity 7)
- `docs/telemetry/sessions.jsonl` - optional (scaffolded by `agents/init.md` only when the human opts in)
- `CHANGELOG.md` - required
- `/docs/handoff.md` - required (created by `agents/init.md`; the `session-close` skill overwrites it at the end of each session)
- `/docs/references/existing-system-inventory.md` - conditional (brownfield)
- `/docs/context/` - conditional (the sponsor or client supplied raw inputs before the project started: transcripts, forms, notes, earlier analyses). Versioned, kept as received, free of personal data, read as input by Phase 1, never rewritten. Created by `agents/init.md` on request.
- `/data/raw/`, `/data/interim/`, `/data/processed/`, `/secrets/` - conditional (the engagement handles real client data). Untracked: `agents/init.md` creates the empty folders on request; the template's `.gitignore` already ignores `/data/` and `/secrets/`, and init does not edit `.gitignore`. Method: `docs/references/discovery-kit/`.

#### Phase 0 - Artifacts instructions

- `README.md` is the project entry point: what the project is, why it exists, how to run it, where its status is, and how to contribute. A separate handbook would restate it.
- `status.md` shows the current phase, blockers, the Step 0 startup choices, and next step - including which release cycle is in progress (the outer loop, Phase 8 re-entering Phases 1-7) alongside the current phase/step (the inner loop), since a single "current phase" field can't show both (`docs/manuals/operation-manual.md`, Step 14).
- `/docs/risks.md` is consulted during discovery and planning.
- ADRs record architectural, operational, and tooling decisions.
- `governance.md` holds the project's single **Definition of Done**: the one quality bar every increment meets before it counts as done (Scrum Guide 2020). What varies per story is its acceptance criteria, written as Given/When/Then scenarios in Spec Kit's `spec.md`, not a definition of done per task. `agents/init.md` seeds it with: CI green on the pull request, including a secret scan that ran and passed (a skipped job does not count); dependency review green on the promotion pull request into `staging` or `main` where it runs (`ci-security` gives it to `licorsy`-owned projects; any other owner has none until it re-points `ci-security`, and a private repository without GitHub Advanced Security cannot run it), with this file recording which case applies; review approved; a test for every acceptance scenario in the slice; `CHANGELOG.md` and `status.md` updated; zero CRITICAL findings from `/speckit-analyze`; `/speckit-converge` reports `Converged`; every measured result the increment reports (a metric, a benchmark, a pass rate) states its comparison, its n and its confidence, per `docs/manuals/operation-manual.md` Step 18 rule 8. For a feature that handles personal data, uses a model or has an LLM component, the list gains the items of `docs/references/data-and-ml-track.md` (section 8). The project may add to it, and records the change like any other governance decision.
- The constitution (`.specify/memory/constitution.md`, produced in Phase 3) will define permanent guardrails for future work; Phase 0 only establishes the documentation and governance structure it lands in.

#### Phase 0 - Acceptance criteria / Done

- Every Phase 0 `required` artifact exists, even if simple (`verify-gate.js --phase=0` reports `GATE PASS` where the project adopted it).
- `governance.md` names the versioning and update conventions - Semantic Versioning, Keep a Changelog, Conventional Commits - and holds the project's Definition of Done.
- The Step 0 startup choices are recorded in `status.md`.
- If brownfield: the codebase inventory exists and names each gap.
- Cold read: someone who has not worked on the project reads only `README.md` and answers five fixed questions - what it is, why it exists, how to run it, where the status is, how to contribute. Each question left unanswered is a defect in the README, not in the reader.

#### Phase 0 - Expected result

Operational foundation ready to start discovery without losing memory.

#### Phase 0 - Validation

Self-check only, unless the brownfield inventory reveals material undocumented risk, in which case run an independent review before proceeding.

---

### Phase 1 - Discovery

#### Phase 1 - Goal

Transform a raw problem, or an existing system's actual behavior, into a validatable understanding of context, alternatives, requirements, opportunity, constraints, and available tooling or prior art.

#### Phase 1 - Inputs

- Initial problem, idea, or challenge
- If brownfield: `/docs/references/existing-system-inventory.md` (Phase 0)
- User and stakeholder context
- Known constraints, and `/docs/risks.md` (Phase 0)
- Initial hypotheses
- The Step 0 startup choices in `/docs/status.md` (Phase 0)
- Raw inputs in `/docs/context/`, if Phase 0 created it

#### Phase 1 - Activities

The activities are listed in the order they run. The numbers are stable references that other documents cite, so Activity 12 comes before Activity 5.

1\. Reformulate the problem to remove ambiguity.

1a\. Conditional: if the work is an engagement for someone else (a client or an internal sponsor), write the **engagement frame** in the PRD before gathering anything: the question the discovery answers; who decides and who operates the result; the time-box and the stop criteria (stop new gathering when any one holds, adapted to the engagement: two consecutive evidence passes, whether interviews, observations or data cuts, add no new cause; more precision would not change which option wins; a candidate intervention is cheap and reversible enough to test live instead of researching; or 80% of the time-box is spent, which reserves the last 20% for synthesis and the verdict); the data access that exists; what is out of scope; and the outcomes that are allowed, including the non-software ones of Activity 10. The method kit for client engagements is `docs/references/discovery-kit/`. For a project with no one else to answer to, record the skip in one line.

2\. Brainstorm 3 to 5 approaches. When the problem resembles a well-served commodity category (calendars, CRM, payments, scheduling, and similar), one of the brainstormed approaches must be "adopt an existing product or service, build nothing custom" - not mandatory when the problem is genuinely novel or the product itself is the differentiator; record a one-line note either way (included, or explicitly excluded and why). For every problem, not only commodity categories, one brainstormed approach is a non-software intervention (process, roles, training, an incentive, or only a report); record a one-line note when it is excluded and why.

3\. Perform a Tree of Thought analysis to compare alternatives and expose gaps, risks, and opportunities (see `docs/manuals/operation-manual.md`, Step 17).

4\. Refine the strongest approach or combine compatible ideas. If the outcome is a surface - a page, a report, a view, a CLI output shape - whose "taste" or whose information design must be resolved, spike disposable variants first (P9, `docs/manuals/prompt-engineering-guide.md`, Section 12), on a spike card (P11), and have the human react to one before continuing.

12\. Define the initial value proposition with the method in `docs/references/value-proposition-method.md`: the minimum viable segment, the four Us (unworkable, unavoidable, urgent, underserved) each with its evidence, before and after with gain divided by adoption effort, and the whole product. The result lives in the PRD's value-proposition section; no new artifact. It can end the discovery: a pain that is not unworkable, unavoidable, urgent or underserved for anyone is a reason for verdict F (Activity 10).

9\. Research market and competitors. If the problem/market/prior-art isn't yet validated, or needs deeper research capability than the agent itself has, use the guided external deep-research handoff pattern (P8, `docs/manuals/prompt-engineering-guide.md`, Section 12).

10\. Compare existing solutions and identify gaps, then close with an explicit verdict - one of A to F below - before Phase 1 can end, surfaced via the human-interaction protocol (`docs/manuals/operation-manual.md`, Step 18): "A) Adopt an existing product/service as-is - recommended when gaps are minor or non-differentiating" / "B) Adopt an existing product plus a thin custom integration - recommended when one gap is real but small" / "C) Build custom software - recommended when gaps are substantial or the product itself is the differentiator" / "D) Change process, roles, training or incentives, and build nothing - recommended when the evidence points to routine, ownership or skills rather than a missing tool" / "E) Deliver a lightweight artifact only (a report, a piece of research, a static dashboard, a landing page) - recommended when the need is to know or to show, not to operate" / "F) Do nothing - recommended when the cost of acting exceeds the expected gain." Treat the six options as an **intervention ladder**: screen the non-software options (F, D, E) and adoption as-is (A) early, during Activities 2 to 4, comparing total cost, adoption effort and reversibility rather than assuming a fixed order among them, and escalate to B or C only when the simpler rungs fail to address the bottleneck the evidence shows. If building software is the engagement's explicit premise, record that in one line. On the B and C rungs, ask the same question one level down for each part that would call an LLM: AI or deterministic code? An LLM fits where the input is free text or ambiguous; numbers and business rules stay in code (`docs/references/data-and-ml-track.md`, section 6), and the answer becomes the "AI or deterministic code?" section of that component's ADR (Phase 3). Each verdict states the expected gain, the cost to build and run it, and the adoption effort (who has to change their routine). A project whose verdict is D, E or F closes after Phase 1 without Phases 2 to 7, and the closure is recorded in `build-vs-buy.md` and `docs/status.md`. F closes with the decision and its reasoning. D closes once the recommendation report carries an actionable handoff: the owner, the change, its duration and the check of success. E closes after the artifact is delivered and the human has verified it (a secret scan and a reproducibility check when code or data are involved). The follow-up after a client is served belongs to Phase 8 (Activity 6a). This is a human decision, not one the orchestrator makes unilaterally; record the comparison in `market.md` (or, for a non-commercial product, the PRD's alternatives section) and the verdict plus one-line reasoning in `build-vs-buy.md`.

10a\. Conditional: if any candidate scope depends on a data source, verify the source before the scope is committed to, not after. Confirm that it (a) exists, (b) holds real data rather than fixtures or seed rows, and (c) will still hold real data by the time the feature ships. A feature scoped against a source that turns out to be empty or fabricated renders either blank or invented, and the cost of finding that out in Phase 5 is a rebuild. State the verification and its result in `market.md` or `build-vs-buy.md` alongside the verdict above; if no candidate scope is data-dependent, record the skip in one line. This is a scoping check about *inputs*, and is not the same discipline as this repository's existing rules against fabricated claims, dates, and citations - those govern what a document asserts.

10b\. Conditional, with 10a: when a candidate scope depends on a data source, record its inventory, coverage, granularity, quality and personal data next to the 10a result (`docs/references/data-and-ml-track.md`, section 1); with no data dependency, record the skip in one line.

10c\. Conditional compliance check, for every verdict except F: it fires when the outcome collects or processes personal data (forms, cookies, analytics, trackers, logs), works in a regulated domain (health, finance, advertising by regulated professions and similar), has minors as users, or transfers data across borders. When it fires, list the applicable rules as constraints in the PRD's compliance section, each with its source; when 10b ran, its record is the data inventory; otherwise the compliance section lists the personal data the outcome collects. Personal data that reaches a model goes through the privacy step of `docs/references/data-and-ml-track.md`, section 4. When it does not fire, the same section records "not applicable", the reason and the reopening condition (for example, "reopen if analytics or any form is added"), so the verdict can be audited instead of forgotten. With verdict B or C, Phases 2, 3, 6 and 7 carry what this activity found. With verdict D or E, which close after Phase 1, the closure record says how what is delivered meets each applicable rule; with verdict A, the verdict line in `build-vs-buy.md` says how the adopted product meets them.

Activities 9, 10 and 12 are **product discovery, not commerce, and belong to this roadmap.** Knowing what you are competing against, whether to build or adopt, and what value the thing delivers is work required to build the product at all — independent of whether anyone ever sells it. A commercial-lifecycle roadmap (positioning, pricing, launch, marketing, sales, retention) is a separate concern with different actors and a different cadence; it *builds on* this phase's output and does not re-derive it, and `market.md` plus `build-vs-buy.md` remain owned here. Stated at this altitude on purpose: the boundary has to hold whether or not any particular commercial-roadmap document exists alongside it.

Activities 5 to 8 define what is built, so they run only when the verdict of Activity 10 is B or C (A adopts as it is; D, E and F build nothing).

5\. Gather functional requirements in two passes: (a) interview the human operator one question at a time, walking the decision tree, with a recommended answer for each question, and look facts up in the repository instead of asking for them; (b) turn the gaps only an external stakeholder can fill into a questionnaire they answer asynchronously, or record in one line that there are none. Write each requirement as one statement with a measurable acceptance criterion; the EARS pattern ("When <trigger>, the system shall <response>") is a suggested form. The method depends on no tool; optional aids are cataloged in `docs/manuals/tool-library-catalog.md`.

6\. Gather non-functional requirements with the same two passes.

7\. If brownfield: separate "how it works today" from "how it should work" explicitly (section 3).

8\. Define MVP scope versus future scope.

11\. Perform tooling and prior-art research:

a. Identify validated frameworks and libraries that may cover the software's needed capabilities (run `agents/tool-discovery.md` in Mode B — in Claude Code, the `tool-hunter` subagent; findings feed 11c's `build-vs-buy.md`). This is distinct from discovering Claude-ecosystem tools (Agents/Skills/Hooks) that help produce roadmap artifacts more generally — for that, see `docs/manuals/tool-library-catalog.md` and `docs/manuals/operation-manual.md`, Step 15.

b. Confirm Spec Kit as the Spec-Driven Development tooling: the template fixes it (`docs/manuals/operation-manual.md`, Steps 1-2), so this is a confirmation. Record a deviation, and its rationale, only when the project uses something else.

c. Record findings in `/docs/references/build-vs-buy.md`, explicitly separating reuse from build.

d. Record the tooling decision as an ADR only for a deviation from the template's choices (Spec Kit) or an added tool; when Spec Kit is confirmed, one line in `build-vs-buy.md` is the record.

13\. Record open questions.

14\. Validate the chosen direction before moving on.

#### Phase 1 - Generated artifacts

- `/docs/prd.md` - required (the single product document, sections listed below)
- `/docs/references/build-vs-buy.md` - required
- `/docs/business/market.md` - conditional (a commercial product)
- ADRs for structural and tooling decisions - conditional (software is built and there is a structural decision, an added tool or a deviation from Spec Kit; Activity 11d)
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required

#### Phase 1 - Artifacts instructions

- `prd.md` is what and why, in one place. Its sections follow the order of the activities: engagement frame (Activity 1a, client engagements only), problem statement, alternatives considered (Activities 2-4: the options and why one won), value proposition (Activity 12), the verdict (Activity 10), compliance (Activity 10c), then functional and non-functional requirements, MVP versus future scope and the feature list, and open questions (requirements, MVP scope and the feature list are omitted with a one-line note when Phase 1 closes on verdict A, D, E or F). A fact obtained from a person enters the PRD with its source and date. These were separate documents that "fed the PRD", which meant copying their content into it; now they are its sections.
- The brainstorm and the Tree of Thought are process, not artifacts. Their durable part, the alternatives and why one won, goes in the PRD's alternatives section or in the ADR of that decision.
- The PRD lists features only. User stories, with priority and Given/When/Then acceptance scenarios, live once, in Spec Kit's `specs/[NNN-feature-name]/spec.md` (Phase 3; see the table of two levels in section 6).
- `market.md` supports business justification and differentiation. When the product is not commercial (an internal tool, research), skip it and say so in one line of the PRD; Activity 10's comparison then goes in the PRD's alternatives section.
- `build-vs-buy.md` prevents redundant custom development later.
- `prd.md` becomes the official input for Phase 2.

#### Phase 1 - Acceptance criteria / Done

- The PRD's problem statement names who has the problem, the pain, the evidence for it, and its impact, with at least one measurable success metric (baseline and target) that has a metric definition card (`docs/manuals/glossary.md`, Evidence at a gate).
- The PRD's alternatives section compares at least 3 options on stated criteria, with a dated source for each claim that rests on one.
- Each fact obtained from a person carries its source and date. When the verdict is B or C, each functional requirement has a measurable acceptance criterion.
- When the verdict is B or C, functional and non-functional requirements are separated. Each non-functional requirement sits under an ISO/IEC 25010 quality characteristic (performance efficiency, reliability, security, usability, maintainability, compatibility, portability, functional suitability) with a measurable target, so Phase 6 can verify it.
- If brownfield: current-state and desired-state requirements separated.
- When the verdict is B or C: MVP versus future scope is named in the PRD.
- If commercial: `market.md` compares at least 3 existing solutions, with dated sources.
- When the verdict is B or C: existing skills, agents, and libraries researched and recorded in `/docs/references/build-vs-buy.md`.
- Verdict (A to F) recorded in `/docs/references/build-vs-buy.md` (Activity 10).
- Every U that the PRD's value-proposition section claims cites evidence (an interview, a measurement or a dated source), not opinion; a U without evidence is marked open (Activity 12).
- When 10b applies: each data source has its five-point record (`docs/references/data-and-ml-track.md`).
- Unless the verdict is F, the PRD's compliance section lists the applicable rules with their sources, or records "not applicable" with the reason and the reopening condition (Activity 10c).
- When the verdict is B or C: Spec Kit confirmed in one line of `build-vs-buy.md`, or the deviation recorded as an ADR. With D, E or F, the closure is recorded instead (Activity 10).
- The human approved the PRD, and the approval record of section 7 (item 7) names its version.

#### Phase 1 - Expected result

The project stops being a loose idea, or an undocumented system, and gains a validatable direction informed by market research and available tooling, avoiding unnecessary custom build effort.

#### Phase 1 - Validation

Self-check, plus human approval of the PRD. Run independent review if the tooling or build-vs-buy decision commits significant future cost.

---

### Phase 2 - Planning

#### Phase 2 - Goal

Transform the PRD into an executable plan with risks, dependencies, milestones, delivery order, and governance expectations.

#### Phase 2 - Inputs

- The approved `/docs/prd.md` (Phase 1)
- Known risks in `/docs/risks.md`
- `/docs/references/build-vs-buy.md`: what is reused and what is built (Phase 1)
- Time, cost, and capacity constraints
- Initial technical hypotheses

#### Phase 2 - Activities

1. Analyze technical and operational feasibility.
2. Update the risk register.
3. Break scope into epics or features, each one a future `specs/[NNN-feature-name]/` directory. When the compliance check of Phase 1 (Activity 10c) found applicable rules, each epic or feature they touch names them in its backlog Issue, so its `spec.md` turns them into acceptance scenarios (Phase 3, Activity 11).
4. Estimate effort.
5. Map dependencies.
6. Define delivery sequence.
7. Define milestones.
8. Define work cadence, such as Kanban or sprints (see `docs/manuals/role-operating-guide.md`).
9. Update project status.
10. Confirm who approves what and when, in a table of `/docs/governance.md`: for each outcome (an activity's artifact, a merge, a release), what the agent does, what the human does (context, judgment), what the human decides (approve, reject, escalate), and the person who decides it. Keeping "does" apart from "decides" keeps the accountability with a person.

#### Phase 2 - Generated artifacts

- `/docs/delivery-plan.md` - required
- `/docs/risks.md` updated - required
- `/docs/governance.md` updated - required (decision rights and review checkpoints; created in Phase 0)
- The backlog as GitHub Issues and Milestones - required (`docs/manuals/role-operating-guide.md`, Section 6)
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required (including the release-cycle index below)

#### Phase 2 - Artifacts instructions

- `delivery-plan.md` is when and in what order the product ships: milestones, sequence, dependencies and cadence, project-wide. `specs/[NNN-feature-name]/plan.md` is how one feature is built: stack, structure and Constitution Check, technical and per feature. The two never restate each other. The delivery plan becomes the basis for architecture.
- The backlog is GitHub Issues grouped by Milestone, one Issue per epic or feature; it holds no stories, which are born in `spec.md` (section 6, two levels), and it guides future task decomposition. `/docs/status.md` keeps a small release-cycle index - release cycle | status (`candidate / decided / in-progress / delivered`) | link to the retrospective entry that recorded the decision - so next-cycle decisions stay scannable instead of existing only in retrospective prose. An index, not a duplicate: update it when a decision happens (Phase 8, activity 6), not a new table per release cycle.
- `/docs/risks.md` influences architectural decisions.
- `/docs/governance.md` defines decision rights and review checkpoints; its "does / decides" table (Activity 10) is where an agent's limits are read.

#### Phase 2 - Acceptance criteria / Done

- `delivery-plan.md` lists the milestones in order and names the first one's scope and target date.
- Every risk rated high in likelihood or impact in `risks.md` has a mitigation and an owner.
- `delivery-plan.md` lists each critical dependency with what it blocks.
- The initial backlog exists as GitHub Issues, with the first milestone's Issues assigned to it.
- `governance.md` has the "does / decides" table, with a person named for every decision (Activity 10).
- The human approved the first milestone, and the approval record of section 7 (item 7) names the `delivery-plan.md` version.

#### Phase 2 - Expected result

Executable plan ready for architectural design.

#### Phase 2 - Validation

Self-check, plus human approval. Run independent review if the plan carries significant schedule, cost, or dependency risk.

---

### Phase 3 - Designing

#### Phase 3 - Goal

Define how the system will be built before implementation starts.

#### Phase 3 - Inputs

- `/docs/delivery-plan.md` (Phase 2), and the backlog Issue for the next feature of the current milestone
- Prioritized risks in `/docs/risks.md`
- The functional and non-functional requirements of `/docs/prd.md`, and its compliance section (Phase 1, Activity 10c)
- `/docs/references/build-vs-buy.md`: the components to reuse (Phase 1)
- `/docs/governance.md`: decision rights and the Definition of Done (Phases 0 and 2)
- Technological and operational constraints
- If brownfield: `/docs/references/existing-system-inventory.md` for the existing architecture and its known constraints

#### Phase 3 - Activities

Activities 1 to 10 run once per project and are revisited by ADR when a decision changes. Activities 11 to 12a run per feature, starting from the next feature of the current milestone in `delivery-plan.md`. Activity 7a also runs per feature, because its output is a section of that feature's `plan.md`.

1. Choose the stack.
2. Define the architectural pattern, and map the design patterns and module boundaries the implementation should follow.
3. Design main components and data flow.
3a. Conditional: if the project calls an LLM, choose the single place that calls LLMs (a gateway: a library, a hosted gateway or a thin in-house wrapper) and what each call records, through a spike card (P11, `docs/manuals/prompt-engineering-guide.md`, Section 12). The gateway covers timeout, retry, fallback model, a daily cost ceiling, a call log, and the removal of personal data before the request leaves (`docs/references/data-and-ml-track.md`, section 4); each call records model, tokens, cost, latency, prompt version and evaluation result, on top of the P6 baseline. The conclusion is an ADR. Otherwise record the skip in one line.
4. Define the context and memory strategy, recorded in the `Project memory` section of `AGENTS.md`: which kind of fact lives where, and who curates it.
5. Define the living documentation strategy, recorded in `/docs/governance.md` (ownership and update conventions); no separate document.
6. Define human-in-the-loop rules, recorded in `/docs/governance.md` (decision rights and review checkpoints).
7. Define code, test, and review conventions.
7a. Conditional: if the design is security-relevant - it touches authentication/authorization, input handling, secrets, payments, file or OS access, externally sourced data, or cryptography (the security surfaces of P4's trigger, `docs/manuals/prompt-engineering-guide.md` Section 12) - write the threat model as a `## Threat model` section of the feature's `specs/[NNN-feature-name]/plan.md` (once Activity 12 has produced it), by STRIDE category (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege) for each of those surfaces, with the mitigation each design decision provides, so the adversarial merit review can attack it. Otherwise record the skip in one line.
8. Record decisions in ADRs. When the compliance check of Phase 1 (Activity 10c) fired, one ADR records how the design meets the applicable rules and, when personal data is involved, the privacy-by-design choices: what is collected and why, minimization, retention, and the privacy step applied.
9. Verify Spec Kit was already initialized during bootstrap (`docs/manuals/operation-manual.md` Steps 1-2). If it was skipped, or this is a brownfield adoption where it never ran, install the Specify CLI pinned to a release tag and run `specify init --here --integration <agent> --script sh` here as a recovery step (Steps 1-2 hold the pinned command) — this is not the primary/expected first appearance of that command.
10. Run `/speckit-constitution` to generate `.specify/memory/constitution.md`.
11. Per feature: run `/speckit-specify` to generate `specs/[NNN-feature-name]/spec.md` (Spec Kit numbers each feature directory, e.g. `specs/001-checkout/`). When the feature's backlog Issue names compliance rules (Phase 2, Activity 3), the spec has an acceptance scenario for each.
11a. Run `/speckit-clarify` on the spec, before any plan: it scans for ambiguity and asks the human at most five questions, writing the answers into the spec's `## Clarifications` section (Spec Kit expects this to be completed before `/speckit-plan`). `/speckit-specify` has already resolved its own `[NEEDS CLARIFICATION]` markers with the human, at most three; the clarify scan is a separate, wider pass. When the scan has nothing to ask, record that in one line.
11b. Human review of `spec.md`, with its clarifications, before any plan (`docs/manuals/operation-manual.md`, Step 5a rule 1): the human approves it or sends it back. `/speckit-plan` does not run before the approval; the approval is recorded as section 7, item 7 says (who, date, `spec.md` version), outside the `## Gate log` lines.
12. Run `/speckit-plan` to generate the feature's technical plan (`specs/[NNN-feature-name]/plan.md`), without breaking it into tasks yet.
12a. Optional: run `/speckit-checklist` after the plan when Activity 7a's trigger fired or the feature handles data or has a model (`docs/references/data-and-ml-track.md`): it writes a requirements-quality checklist for the feature under `specs/[NNN-feature-name]/checklists/`, and `/speckit-implement` reads that folder before it starts. Otherwise record in one line that it was not run.

#### Phase 3 - Generated artifacts

- `.specify/init-options.json` and `.specify/integration.json` - required (Spec Kit's core configuration, written by `specify init`)
- `.specify/memory/constitution.md` - required
- `specs/[NNN-feature-name]/spec.md` - required
- `## Clarifications` section of `specs/[NNN-feature-name]/spec.md` - conditional (`/speckit-clarify` writes the answers into the spec itself; absent when its scan had nothing to ask)
- `specs/[NNN-feature-name]/plan.md` - required (Phase 4 re-runs `/speckit-plan` on this same file only when the spec changed)
- `specs/[NNN-feature-name]/data-model.md` and `contracts/` - conditional (the feature has entities or external interfaces; written by `/speckit-plan`; for a data feature it also holds the layers, the data dictionary, the lineage and the synthetic marking of `docs/references/data-and-ml-track.md`, section 2)
- `## Threat model` section of `plan.md` - conditional (Activity 7a's security trigger)
- `specs/[NNN-feature-name]/checklists/` - optional (Activity 12a)
- `AGENTS.md` (`Project memory` section) and `/docs/governance.md` updated - required (Activities 4 to 6)
- `/docs/architecture.md` - required (C4 context and container diagrams in Mermaid)
- `/docs/adr/*.md` - required
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required

#### Phase 3 - Artifacts instructions

- `.specify/memory/constitution.md` becomes the mandatory guardrail for future generation.
- `specs/[NNN-feature-name]/spec.md` becomes the source of truth for task decomposition.
- Two levels, two folders (the table in section 6): `docs/` holds the project-level documents, and `specs/` holds Spec Kit's per-feature files. `.specify/` holds only Spec Kit's own memory (the constitution), templates and scripts, never feature artifacts.
- ADRs explain why choices were made.
- `architecture.md` is the one whole-system view Spec Kit does not produce: a C4 context diagram (the system in its environment: users, external systems, boundaries) and a C4 container diagram (the deployable parts and how they talk), both in text-based Mermaid (operation-manual Step 15). It helps onboard new participants.

#### Phase 3 - Acceptance criteria / Done

- `docs/architecture.md` has a C4 context diagram and a C4 container diagram.
- Code, test, and review conventions are written in the constitution (Activity 7).
- The stack and the architectural pattern each have an ADR, as does any other decision that would be expensive to reverse.
- Zero `[NEEDS CLARIFICATION]` markers remain in `spec.md` (`/speckit-specify` resolves them with the human before it finishes), and `/speckit-clarify` was completed before the plan, so Phase 4 can decompose the spec without inventing scope.
- The human approved `spec.md` before `/speckit-plan` ran (Activity 11b), and the approval record of section 7 (item 7) carries the approver and the spec version, next to the `## Gate log`.
- Phase 3 does not generate the tasks: `/speckit-tasks` runs in Phase 4.
- The Constitution Check in `plan.md` passes, and any violation is justified in its Complexity Tracking table.
- If Activity 7a's trigger fired: `plan.md` has its `## Threat model` section.
- If Activity 3a's trigger fired: an ADR records the LLM gateway and the per-call fields. If Phase 1 Activity 10c fired: an ADR records how the design meets the applicable rules (Activity 8).

#### Phase 3 - Expected result

System ready for controlled decomposition into executable work.

#### Phase 3 - Validation

An adversarial merit review via `agents/adversarial.md` is recommended before closing this phase - and strongly recommended if the design touches security, payments, persistent data, external contracts, or new dependencies - so fragile assumptions surface while they are still cheap to fix. Independent review via `agents/phase-reviewer.md` is required before this phase is considered closed; architectural mistakes are among the most expensive to reverse later.

---

### Phase 4 - Decomposition

#### Phase 4 - Goal

Turn the feature's `spec.md` and `plan.md` into small, clear, traceable tasks.

#### Phase 4 - Inputs

- The approved `specs/[NNN-feature-name]/spec.md` and its `specs/[NNN-feature-name]/plan.md` (Phase 3)
- `.specify/memory/constitution.md` (Phase 3)
- Relevant ADRs in `/docs/adr/`
- `/docs/delivery-plan.md` and the backlog: the current milestone's Issues (Phase 2)

#### Phase 4 - Activities

1. Re-run `/speckit-clarify` only when decomposing the feature (or the Phase 3 review) exposed a new ambiguity in `spec.md`; otherwise record the skip in one line. The first run belongs to Phase 3 (Activity 11a).
2. Re-run `/speckit-plan` only when `spec.md` changed since Phase 3 (for example after Activity 1); otherwise record in one line that the Phase 3 plan stands.
3. Run `/speckit-tasks` to generate atomic tasks, and tell it to include a test task for every acceptance scenario: Spec Kit's tasks template marks tests optional ("only if tests requested"), while Phase 5 is test-first by default.
4. Run `/speckit-analyze` to check the spec, plan, and tasks against each other for gaps, conflicts, and constitution violations before any code is written (mandatory; see `docs/manuals/operation-manual.md`, Step 5a rule 2).
5. Check the priority order `/speckit-tasks` took from the spec's story priorities (P1 first). To change a priority, change it in `spec.md` and regenerate; never in `tasks.md` by hand.
6. Check the dependencies and the `[P]` parallel markers it wrote inside the feature.
7. Confirm the feature's position in `delivery-plan.md`: the only ordering that spans features lives there, never in `tasks.md`.
8. Separate human and AI tasks.
9. Prepare the minimum implementation context.
10. Scope the first execution round as a walking skeleton: a minimal end-to-end vertical slice of the system, never the whole system. Everything else stays in the backlog as recorded, unimplemented scope.

#### Phase 4 - Generated artifacts

- `specs/[NNN-feature-name]/plan.md` (re-run only when the spec changed) - conditional
- `specs/[NNN-feature-name]/tasks.md` - required
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required

#### Phase 4 - Artifacts instructions

- `specs/[NNN-feature-name]/tasks.md` becomes the implementation base. There is no project-level task file: it would restate Spec Kit's.
- The current task slice or sprint backlog defines what enters the current round.
- Acceptance criteria are used in review and testing.
- The **Definition of Ready** is the entry bar for Phase 5, the counterpart of the Definition of Done in `governance.md`: a task without an ID, a story link, exact file paths and a named test is not picked up, it goes back to decomposition. A task that collects or displays a metric also links that metric's definition card (`docs/manuals/glossary.md`, Evidence at a gate), so nothing is measured before someone has said which decision it serves and what counts as good.
- For a visual, filterable view of tasks (not just the flat-file artifact) - one Issue per task, a Project board grouped by phase for execution, a table view for filtering - see `docs/manuals/role-operating-guide.md`, Section 6 and Part III.

#### Phase 4 - Acceptance criteria / Done

- Every task in `tasks.md` follows Spec Kit's format: an ID, the `[P]` marker where it can run in parallel, its story label, and an exact file path.
- Definition of Ready: every task entering Phase 5 has an ID, a link to its story, exact file paths, and a named test (for a task whose output is not executable code, a named validation); a task that collects or displays a metric links its metric definition card.
- Every functional requirement (`FR-###`) in `spec.md` maps to at least one task, and every acceptance scenario to a test task.
- `/speckit-analyze` reports zero CRITICAL findings.
- The current round's scope is the set of tasks assigned to the current milestone.
- If this is the project's first round: its scope is a walking skeleton (minimal vertical slice), not the entire system.

#### Phase 4 - Expected result

Work ready for execution without excessive improvisation.

#### Phase 4 - Validation

Self-check, plus human approval of the task list before execution begins.

---

### Phase 5 - Development

#### Phase 5 - Goal

Execute tasks one by one with mandatory human validation.

During sprint execution, actual system assets are generated.

#### Phase 5 - Inputs

- The approved `specs/[NNN-feature-name]/tasks.md` (Phase 4)
- `specs/[NNN-feature-name]/spec.md` and `specs/[NNN-feature-name]/plan.md`, and `specs/[NNN-feature-name]/checklists/` when Phase 3 Activity 12a ran
- `.specify/memory/constitution.md`
- Relevant ADRs in `/docs/adr/`
- Existing code context

#### Phase 5 - Activities

1. Select one task at a time.
2. Prepare context.
3. Run `/speckit-implement` to generate source code and tests step by step. For a task that produces executable code, the default is a test-first cycle within this step: write a failing test, confirm it fails for the expected reason, then implement until it passes (red-green-refactor). This default does not apply verbatim to a task whose output is not executable code (documentation, configuration-only, research spikes) — those still need meaningful validation, just not a literal failing-test-first step. When the task integrates an unfamiliar or complex external API/dependency, use the external-dependency research-spike pattern (P10, `docs/manuals/prompt-engineering-guide.md`, Section 12) to cache exploration findings in a short-lived scratch doc, after filling the spike card (P11).
3a. Before installing a dependency an agent suggested, confirm that the package exists in the ecosystem's official registry under that exact name, and check its provenance: publisher, age, download count and source repository. An LLM can invent a package name that an attacker later registers (slopsquatting, item 8 of the P4 checklist, `docs/manuals/prompt-engineering-guide.md`). A name that fails the check is not installed.
4. Validate against `spec.md`.
5. Check that every acceptance scenario of the task's story has a test, written in step 3 by `/speckit-implement`; add one by hand only for a gap.
6. Run local validations.
7. Submit to human checkpoint.
8. Approve, correct, or reject.
8a. Once per feature, after every one of its tasks has passed steps 1-8 (not per task), run `/speckit-converge`: it compares the code against the spec, plan, and tasks and appends any unbuilt work as new tasks. Implement those and repeat until it reports `Converged`.
9. Record learnings.

#### Phase 5 - Generated artifacts

- `docs/references/test-report.md` - optional here (may be authored here or in Phase 6, whichever is where the results actually land; `docs/manuals/documentation-metadata-standard.md` records it as Phase 5 / 6 for the same reason. Phase 6 is where it is consumed and required)
- Source code (`src/`) - required
- Tests - required
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required
- New ADR - conditional (a relevant change occurs)

#### Phase 5 - Artifacts instructions

- Code and tests move into system validation.
- Changelog records incremental evolution.
- Status shows progress and blockers.
- PRs and ADRs preserve traceability.

#### Phase 5 - Acceptance criteria / Done

- The increment meets the Definition of Done in `governance.md`.
- CI is green on the pull request: lint, type-check where the stack has one, and tests.
- The secret scan passed on the pull request, and dependency review passes on the promotion pull request into `staging` or `main`. In `pr-checks.yml`, a project owned by `licorsy` gets both from `ci-security.yml`; any other owner gets the secret scan from the local `secret-scan` job and no dependency review until it re-points or un-guards `ci-security`. A private repository without GitHub Advanced Security cannot run dependency review: its `governance.md` records that. Check the job list of the run: one scan job shows as passed and the other as skipped, and two skipped jobs are not a pass.
- The code follows the constitution; a deviation is justified in `plan.md`'s Complexity Tracking table, not left silent.
- `/speckit-converge` reports `Converged` for the feature (no unbuilt work left in `tasks.md`).
- The pull request approval is the recorded human checkpoint: approver and date are on the pull request.
- `CHANGELOG.md` `[Unreleased]` and `status.md` are updated.
- If this is the project's first release cycle: it is a working walking skeleton (minimal end-to-end vertical slice), not a big-bang implementation.

#### Phase 5 - Expected result

Real, traceable product increment.

#### Phase 5 - Validation

Automated checks (lint, type-check, tests) plus human checkpoint per task. Independent review is optional per-task but recommended for any task touching security, payments, authentication, or data integrity.

---

### Phase 6 - Testing

#### Phase 6 - Goal

Ensure the increment behaves as expected before moving on.

#### Phase 6 - Inputs

- Implemented code (`src/`, Phase 5) and its tests
- The acceptance scenarios of `specs/[NNN-feature-name]/spec.md`
- The non-functional targets of `/docs/prd.md`, and its compliance section (Phase 1, Activity 10c)

#### Phase 6 - Activities

When several review gates run on one pull request, they run in this order: tests, accessibility (when the project checks it), performance (when it has targets), code review, then security last, so the security pass sees every change the other gates caused. A fix made after the security pass sends the pull request back to it. `docs/manuals/operation-manual.md` Step 14 cites this order; it is not restated elsewhere.

1. Validate the happy path.
2. Validate main edge cases.
3. Review errors and logs.
4. Confirm the integrated features together meet the PRD's non-functional targets and the increment's intent. Per-feature adherence to `spec.md` is Phase 5 (step 4 and `/speckit-converge`).
5. Conditional: if the increment is security-relevant - it touches authentication/authorization, input handling, secrets, payments, file or OS access, externally sourced data, or cryptography (runtime trigger defined in `docs/manuals/prompt-engineering-guide.md`, Section 12) - run the P4 security-audit pattern, with its checklist for AI-generated code, and open each confirmed finding (concrete exploit example required) as a GitHub Issue with the `bug` label. Otherwise record the skip in one line of the test evidence. If unsure whether it is security-relevant, it is. When the increment touches a rule from Phase 1 Activity 10c, P4 runs even if no security surface changed: each acceptance scenario tied to the rule has a test, the rule is an extra item of the audit, and a finding cites the breached rule and its source instead of an exploit example.
6. Fix defects.
7. Revalidate.
8. Record results.

#### Phase 6 - Generated artifacts

- Defects as GitHub Issues with the `bug` label - conditional (a defect is found); there is no separate defect-log document
- `docs/references/test-report.md` updated - required
- `CHANGELOG.md` updated - required
- `/docs/status.md` updated - required

#### Phase 6 - Artifacts instructions

- `test-report.md` supports go/no-go decisions.
- `bug` Issues are already backlog entries, so nothing is copied from a log into the backlog.
- Status reflects project health.

#### Phase 6 - Acceptance criteria / Done

- `test-report.md` shows pass or fail for every acceptance scenario in the slice, and the measured value against each non-functional target checked this cycle.
- No `bug` Issue marked critical remains open for the slice.
- The human approved integration or delivery, and the approval record of section 7 (item 7) names who and when.

#### Phase 6 - Expected result

Validated increment reliable enough to move forward.

#### Phase 6 - Validation

Automated test suite plus self-check against the checklist in this section. Independent review before any release with external or paying users.

---

### Phase 7 - Deployment

#### Phase 7 - Goal

Integrate the increment into the main project flow safely.

#### Phase 7 - Inputs

- Validated increment
- `/docs/references/test-report.md` (Phases 5 and 6)
- `specs/[NNN-feature-name]/tasks.md`, to reconcile (Phase 4)
- `/docs/references/infra-templates/`, the template's deploy and release templates (not produced by a phase)
- The compliance section of `/docs/prd.md` (Phase 1, Activity 10c)
- Human approval

#### Phase 7 - Activities

The numbers are stable references, so the activities are listed in the order they run, not in numeric order.

**One-time setup (once per project, before the first release; revisited when the mechanism changes):**

7\. Run the deploy from the CI/CD pipeline, triggered by the merge or tag - never by hand. First-time setup: start from the templates in `/docs/references/infra-templates/deploy/`.

8\. Describe environments as versioned Infrastructure as Code (Terraform/OpenTofu, containers, or the platform's native IaC); choose the tool per project and record it in an ADR.

11\. Conditional: on the first production deploy of a service, or when adding a new deployable service (runtime trigger defined in `docs/manuals/prompt-engineering-guide.md`, Section 12), establish the observability baseline via the P6 pattern - structured logs, error tracking (chosen service recorded in an ADR), a health-check endpoint wired to the pipeline's smoke test, request-ID correlation. Otherwise record the skip in one line.

**Per release, in order:**

1\. Final review.

2\. Controlled merge.

3\. Do not write the version's `CHANGELOG.md` section or the release notes by hand: release-please writes them from the Conventional Commits when its release pull request merges.

9\. Promote through environments: staging deploys automatically.

5\. Perform post-integration verification.

10\. Exercise the rollback path - restoring the previously deployed version must be tested, not assumed.

10a\. Pre-launch compliance check, before production: re-read the PRD's compliance section. When rules apply, confirm what each one asks of the release (for example a privacy notice, and a consent banner when trackers exist). When it says "not applicable", check its reopening condition against this release; if the condition now holds (a form, analytics or trackers were added), reopen Phase 1 Activity 10c before promoting.

9a\. Production promotion requires explicit human approval (for example a GitHub Environment with required reviewers).

4\. Update `README.md` or status if needed.

6\. Record pending items and next steps. Reconcile the cycle's `specs/[NNN-feature-name]/tasks.md` (Phase 4) before doing so: every task is either checked, or disclosed here as unchecked with its reason. An unchecked box on work that actually shipped is the common case and the reason this is worth a minute - the record then disagrees with reality in the direction nobody notices, because the work is done and nothing is broken. This one is written guidance on purpose: `docs/references/gate-verification-template/verify-gate.js` deliberately never reads "Acceptance criteria / Done" bullets at all.

#### Phase 7 - Generated artifacts

- Version tag and release notes - required (release-please produces both, and writes the version's section of `CHANGELOG.md`; `docs/references/infra-templates/`)
- Deployment record - required (the pipeline run and the version deployed in each environment, linked from `/docs/status.md`)
- Rollback steps - required (how to restore the previous version, written in `README.md`'s operations section and exercised per Activity 10)
- `CHANGELOG.md` updated - required (by release-please)
- `/docs/status.md` updated - required
- `README.md` updated - conditional (what it says about running or operating the project changed)

#### Phase 7 - Artifacts instructions

- Status and changelog feed communication and memory.
- `README.md` keeps a current high-level view.
- Pending items return to the backlog as GitHub Issues.

#### Phase 7 - Acceptance criteria / Done

- Post-integration verification (Activity 5) passed: the pipeline's smoke test is green on the deployed version.
- `CHANGELOG.md` has the version's section, its release notes are published, and `status.md` records the deployed version.
- `status.md` lists the next steps, and every unchecked task in `tasks.md` is disclosed there with its reason (Activity 6).
- The deploy ran from the pipeline, not by hand; environment definitions live as versioned IaC (tool recorded in an ADR).
- Production promotion was human-approved; a tested rollback path to the previous version exists.
- The pre-launch compliance check ran (Activity 10a): each applicable rule is met in the release, or the "not applicable" record still holds against its reopening condition.
- If the P6 observability trigger fired, the deployed service exposes the health endpoint its pipeline smoke test checks; if it did not, the skip is recorded in one line.

#### Phase 7 - Expected result

Delivery completed with memory preserved.

#### Phase 7 - Validation

Human approval is mandatory; this phase is never automated end-to-end - automation carries the deploy to staging, a human approves the promotion to production. Post-integration verification is the minimum required check.

---

### Phase 8 - Maintenance

#### Phase 8 - Goal

Keep the project understandable, auditable, and evolvable over time.

#### Phase 8 - Inputs

- `/docs/status.md`: the `## Gate log` and the release-cycle index (Phases 0 and 2)
- `/docs/references/retrospective.md` of the previous cycle, and `/docs/references/test-report.md` (Phases 5 and 6)
- If Phase 1 closed on verdict D, E or F: the verdict and its expected gain in `/docs/references/build-vs-buy.md`
- Human feedback
- Production signals - usage metrics, error-tracking trends, support feedback (from the P6 observability baseline, where it exists), each read against the bands of its metric definition card
- Scope changes
- New risks and learnings

#### Phase 8 - Activities

1. Review `README.md` periodically.
2. Update status on a regular cadence.
3. Update risks and ADRs.
4. Consolidate learnings into `docs/references/retrospective.md`.
4a. Conditional: when a production incident occurred - users or data were affected (runtime trigger in `docs/manuals/prompt-engineering-guide.md`, Section 12) - produce the P7 one-page blameless incident postmortem in `docs/references/incidents/YYYY-MM-DD-<slug>.md` and open every action item as a GitHub Issue. A bug caught before production is not an incident; no note needed.
4b. Recommended: run `agents/doc-consistency.md` once per cycle close to audit the whole living-document set for cross-document inconsistency, broken traceability, redundancy, and ambiguity, before replanning the next cycle — in Claude Code, this is the `doc-consistency-reviewer` subagent (`.claude/agents/doc-consistency-reviewer.md`). This runs once per cycle here, not once per phase - most phases only touch a narrow slice of the document set (see `docs/manuals/operation-manual.md`, Step 14, layer 7).
4c. Recommended: run this after activity 4b's consistency audit, so the audit sees the full narrative before it is pruned. Once the retrospective (activity 4) is written, prune that cycle's step-by-step narrative out of `status.md`, leaving a short pointer to `CHANGELOG.md` and the relevant `docs/references/retrospective.md` section. `status.md` is a current-state record, not an archive (`docs/manuals/role-operating-guide.md`, Section 16) - a single overgrown living document has been observed to hit a platform's own read ceiling on its own. A project whose living-document body keeps growing past what a pruned `status.md` can hold may eventually need to split `status.md` by release cycle; this is a note for that point, not a rule to apply pre-emptively.
4d. Recommended: keep the "Unreleased" section of `CHANGELOG.md` bounded to a modest number of recent entries, rolling older ones into their own dated version block once released - the same retention spirit as `docs/manuals/documentation-metadata-standard.md` Section 2.1's 3-entry cap for this template's own documents, though not identical and not CI-enforced for a generated project's own `CHANGELOG.md`.
5. Review the process itself and record a decision to keep, change, or retire a practice, even if the decision is "no change." This stays human-gated like every other phase transition (see the summarize-and-confirm rule and the validation strategy's human-approval layer in `docs/manuals/operation-manual.md`) — there is no autonomous, approval-free self-modification of the process.
6. Replan the next cycle by explicitly naming which phase it re-enters: Phase 1 if the next release cycle needs fresh discovery, or Phase 2 if the problem is already understood and only planning is needed. Prioritize using the production signals named in this phase's inputs (usage, error trends, support feedback), not intuition alone. A cycle that starts at Phase 1 or Phase 2 re-enters Phase 3 at Activity 11 (and 7a, when its security trigger fires), for the next feature of the milestone; Activities 1 to 10 are revisited only by ADR when a decision changes. This is the same roadmap looping again for the next release cycle, not a separate mechanism. Record the decision in `status.md`'s release-cycle index (Phase 2 - Artifacts instructions) so which release cycles are candidate/decided/in-progress/delivered stays scannable without reading every retrospective's prose.
6a. Conditional: when Phase 1 closed on verdict D, E or F and the client is followed up, compare the observed outcome and adoption with the verdict's expected gain (Phase 1 Activity 10), record the comparison in `docs/status.md`, and decide whether to keep, adjust or reopen Phase 1.

#### Phase 8 - Generated artifacts

- `README.md` updated - required (reviewed each cycle)
- `/docs/status.md` updated - required
- `/docs/risks.md` updated - required
- Additional ADRs - conditional (a decision was made)
- Backlog refined in GitHub Issues and Milestones - required
- `docs/references/retrospective.md` - required (updated each cycle with consolidated learnings and the process-review decision)
- `docs/references/incidents/YYYY-MM-DD-<slug>.md` - conditional (a production incident, Activity 4a)

#### Phase 8 - Acceptance criteria / Done

- The Phase 0 cold read, repeated against the current `README.md`, still answers its five questions.
- Every decision of the cycle is in an ADR, the PRD, or a GitHub Issue.
- `status.md`'s release-cycle index names the next cycle and its starting phase.
- The process review produced at least one recorded decision.

#### Phase 8 - Expected result

Living memory and sustainable operation.

#### Phase 8 - Validation

Periodic self-check; escalate to independent review if drift between documented and actual state is suspected.

---

## 7. Transition rules between phases

Do not move forward without:

1. validating the current phase acceptance criteria,
2. confirming required artifacts were generated,
3. recording remaining decisions and open questions,
4. updating project status,
5. running independent review where the phase's Validation notes call for it,
6. explicitly asking: "Can we move to the next phase?", with the criteria shown as the gate summary of `agents/orchestrator.md` Step 2,
7. recording the exit, and the next phase's entry, in the `## Gate log` of `/docs/status.md` (grammar in `agents/orchestrator.md` Step 2). The approval itself (who approved, the date, and the version of each artifact approved) is recorded once, in a dated line of `/docs/status.md` next to the `## Gate log` and outside it, so the log's grammar stays as it is; a phase's Done list points here and asks for no second record.

If the answer is no:

- register the blocker,
- clarify the question,
- revise the affected artifact,
- repeat validation.

## 8. Beginning a phase

The question asked on entering a phase, and what is shown with it, belong to `agents/orchestrator.md` (Step 2, session protocol, and Step 3, readiness checklist). This roadmap owns the content that question shows: each phase's goal, inputs, artifacts and Done in section 6.

## 9. Phase-by-phase execution

How the orchestrator executes, one phase at a time, belongs to `agents/orchestrator.md` (Operating rules, which cover using the living documents as memory and blocking on uncertainty; Step 1, summarize-and-confirm; Step 2, session protocol and phase exit; Phase handoff behavior) and to `docs/manuals/operation-manual.md`, Step 10. The transition rules are section 7 above.

## 10. Folder structure

```
├── .specify/
│   ├── memory/
│   │   └── constitution.md
│   ├── templates/
│   └── scripts/
├── specs/
│   └── [NNN-feature-name]/
│       ├── spec.md
│       ├── plan.md
│       ├── data-model.md
│       ├── contracts/
│       └── tasks.md
├── docs/
│   ├── status.md
│   ├── handoff.md
│   ├── prd.md
│   ├── delivery-plan.md
│   ├── architecture.md
│   ├── risks.md
│   ├── governance.md
│   ├── adr/
│   │   ├── 0000-adr-template.md
│   │   └── 0001-documentation-and-governance-model.md
│   ├── business/
│   │   └── market.md
│   ├── context/            (conditional: raw inputs supplied by the client, versioned)
│   ├── telemetry/          (optional)
│   │   └── sessions.jsonl
│   └── references/
│       ├── build-vs-buy.md
│       ├── existing-system-inventory.md
│       ├── retrospective.md
│       └── test-report.md
├── data/                   (conditional, untracked: raw/, interim/, processed/)
├── secrets/                (conditional, untracked)
├── src/
│   └── [Your application layers]
├── CHANGELOG.md
└── README.md
```

`docs/telemetry/` is optional and the folders marked conditional follow the trigger in Phase 0's Generated artifacts. Illustrative, not exhaustive: each phase's own "Generated artifacts" list is canonical for what actually gets created; `docs/references/incidents/` is omitted here for brevity; `docs/business/market.md` applies to commercial products only.

`existing-system-inventory.md` only applies to brownfield projects (section 3).

## 11. Order of execution

The order is Phase 0 to Phase 8 as section 6 lists them. The short path (section 4.2) replaces a skipped phase with the ADR that justifies the skip. The fast-track path (section 4.3) follows its own sequence for the first cycle, then rejoins the order at Phase 4.
