---
title: "Prompt Engineering Guide"
doc_type: manual
description: "Authoring-quality guide for the individual prompts written during roadmap work - specification anatomy, example-driven specs, labeled context blocks, priority tags, staged multi-step prompting, chain-of-thought scaffolds, targeted refinement, comment-driven development - plus a versioned starter library of reusable prompt patterns including a security-audit checklist, each with a runtime trigger mapping it to its roadmap phase."
status: active
version: "1.16"
created: 2026-07-14
updated: 2026-12-18
language: en
id: prompt-engineering-guide
tags: [prompt-engineering, prompt-patterns, authoring-quality, code-generation, security-audit, runtime-triggers]
owner: Alexandre Clemente
related: [operation-manual, roadmap]
---

# Prompt Engineering Guide

Changelog of this document:

- v1.16: P4 (now v1.2) gets a checklist for AI-generated code, eight items each with its OWASP category and how it is verified (issue #117, prompt 049); compliance rules join the P4 audit from the PRD's compliance section, not as "item 12" (issue #64, prompt 048); P11 (now v1.1) also fires when a project calls an LLM, to choose the gateway and per-call observability (issue #137, prompt 051).
- v1.15: P11, the spike card and the spike-or-build trigger; P9 (now v1.2) and P10 (now v1.1) point to it (issue #131).
- v1.13: P8's findings feed the PRD's alternatives section, not `brainstorm.md`; P4's confirmed findings become `bug` Issues, not a defect log (roadmap v3.37, issue #72).
- Older entries: see `git log --follow` on this file (retention per `docs/manuals/documentation-metadata-standard.md` Section 2.1, prompt-033, archived private-repo sequence).

---

## 1. Purpose and scope

This guide covers **how to write a high-quality individual prompt** during roadmap work - a spec request, a code-generation ask, a debugging session, a review. It deliberately does not cover the three neighboring concerns, which stay where they are:

- Prompt **document** structure (ROLE/CONTEXT/TASK/...) - [operation-manual.md](operation-manual.md) Step 12 and [basic-prompt-template.md](../prompts/basic-prompt-template.md).
- Which reasoning **technique fits which phase** (ToT/CoT/checklist/retrieval) - [operation-manual.md](operation-manual.md) Step 17.
- How agent **output is formatted** for the human - [operation-manual.md](operation-manual.md) Step 18.

Everything here is guidance, not mandate: apply judgment about how much structure a given ask deserves.

## 2. Core principles

1. **Climb the specificity ladder.** A prompt is a contract between intent and execution; ambiguity makes the output a coin flip. Contrast: *"Write a function to process data"* versus *"Write a Python function that takes a list of integers and returns the average of the positive values, ignoring zero and negatives."* Every section below is a way of adding rungs to that ladder.
2. **Context sufficient but focused.** Include the business rules, environment, and existing code the task actually depends on; leave out everything else. Too little context produces generic output; too much buries the signal.
3. **Prompts are versioned artifacts ("golden prompts").** When a prompt produces a high-quality, accepted result on a recurring kind of task, don't let it evaporate in a chat log - lift it into the pattern library (Section 9) so it compounds.

## 3. Specification anatomy for code-generation prompts

A code-generation prompt is complete when it answers all eight. Skip the checklist for trivial asks (a one-liner, a rename) - full anatomy on a trivial ask is pure ceremony.

| # | Element | Answers |
| --- | --- | --- |
| 1 | Name & signature | What is it called, what are the parameters and return type? |
| 2 | Inputs | Types, formats, valid ranges |
| 3 | Outputs | Exact shape and formatting of the result |
| 4 | Processing logic / business rules | The rules the implementation must encode, including *why* when non-obvious |
| 5 | Validation | What must be checked before processing |
| 6 | Edge cases | Empty, zero, duplicates, boundaries, oversized input |
| 7 | Error handling | Which failures raise/return what, with which messages |
| 8 | Tests & docs | How many test cases (valid, invalid, edge) and what documentation style |

## 4. Example-driven specification

Whenever behavior is easier to show than describe, give **2-3 INPUT→OUTPUT pairs, at least one of them a failure or edge case**. Examples are the cheapest disambiguation available - they pin down formatting, rounding, and error behavior that prose leaves open, and double as ready-made test cases.

```text
INPUT → OUTPUT EXAMPLES:
"1234567890"  → "(123) 456-7890"
"12345"       → ValueError: "Input must be exactly 10 digits"
"123456789a"  → ValueError: "Input must contain only digits"
```

The optional `## EXAMPLES` section of [basic-prompt-template.md](../prompts/basic-prompt-template.md) exists for exactly this.

## 5. Labeled context blocks and priority tags

**Context blocks.** For a prompt that needs substantial context, separate it into labeled blocks instead of one prose paragraph - the model (and the next human reading the prompt) can then weigh each kind of information correctly:

```text
=== PROJECT CONTEXT ===       what the system is and who it serves
=== TECHNICAL ENVIRONMENT === language, framework, database, versions
=== DOMAIN KNOWLEDGE ===      compliance, business invariants, vocabulary
=== TASK ===                  the specific ask
=== OUTPUT SPECIFICATIONS === shape, style, and extras of the deliverable
```

**Priority tags.** When requirements compete for attention, tag them `[CRITICAL]`, `[HIGH]`, `[MEDIUM]`, `[LOW]`. Tags tell the model what must never be traded away versus what is nice-to-have, and tell a reviewer what to check first:

```text
[CRITICAL] OUTPUT: return { isValid: boolean, cardType: string }
[HIGH]     VALIDATION: strip spaces/dashes; check length by card type
[MEDIUM]   STYLE: ES6 syntax, JSDoc comments
[LOW]      BACKGROUND: used in a checkout form
```

## 6. Staged multi-step prompting

Large asks fail as single prompts - they exceed what one generation can hold coherently. Decompose into stages, each consuming the previous stage's output:

1. **Design spec only** - "create the design specification, do not write code": signature, validation rules, error strategy, example I/O.
2. **Implement exactly to the spec** - paste the spec back; "follow it precisely."
3. **Generate tests** - happy path, edge cases, error cases, boundaries, against the implementation.
4. **Harden** - add error handling and bad-input tolerance; "preserve all existing behavior."
5. **Optimize / extend** - only now, and only if needed; "preserve all error handling."

Two rules make the chain work: **ask for a simple working version first - explicitly say "do not optimize yet"** - and never combine stages 1 and 2 in one prompt for anything non-trivial. This is the prompt-level fractal of the roadmap's own Phase 3 → 5 → 6 flow and its walking-skeleton rule ([roadmap.md](../strategy/roadmap.md), Phases 4-5): end-to-end and minimal first, layered afterward.

Two boundaries apply when the work runs inside a Spec Kit-managed phase. Feature-level staging belongs to the `/speckit-specify → plan → tasks` pipeline ([operation-manual.md](operation-manual.md) Step 15) - this chain operates *inside* one implementation task, not instead of the pipeline. And under the roadmap's Phase 5 test-first default, stages 2-3 swap: derive failing tests from the Stage 1 spec first, then implement until they pass.

## 7. Chain-of-thought scaffolds

Step 17 recommends CoT for ordered procedures; these two scaffolds make it concrete. Give the model the steps to reason through *before* it produces the answer.

**Debugging scaffold** - paste the failing code plus:

```text
Debug using step-by-step reasoning:
1. Trace execution on the failing input
2. Identify where behavior diverges from intent
3. Explain the root cause
4. Fix the code
5. Verify the fix against the original failing case and edge cases
```

**Decision scaffold** - for choosing between competing options:

```text
Use structured reasoning:
1. Requirements analysis
2. Options with strengths and weaknesses
3. Trade-offs against the requirements
4. Recommendation with justification
```

## 8. Targeted refinement and comment-driven development

**Targeted refinement over regeneration.** When iterating on something that mostly works, name the exact change and freeze the rest: *"Change the header background to #1E293B and add an Export CSV button top-right. **Keep everything else unchanged.**"* Regenerating from scratch discards accumulated fixes and re-rolls the dice on everything that was already right. For a series of related UI prompts, define a **design-system prefix** once (colors, font, radius, spacing, responsiveness) and prepend it to every prompt in the series - consistency comes from the shared prefix, not from hoping.

**Comment-driven development.** For well-understood logic, write the docstring or numbered pseudocode first and ask the model to fill in the implementation. The comments carry the full spec - parameters, business rules, examples - and the intent survives in the code as its documentation. This beats a prose prompt when the contract is crisp but the implementation is mechanical.

## 9. Starter pattern library

Reusable prompt patterns. Placeholders are `[BRACKETED]`; fill every one or delete the line. Each pattern records when it earns its keep and where it goes wrong.

### P1 - Code-generation spec (v1.0)

- **Use when:** asking for a new function/class/module of real behavior. **Not when:** the ask is trivial.
- **Pitfalls:** skipping edge cases or example I/O - the two highest-leverage lines.

```text
Create a [LANGUAGE] [function|class] named [NAME] that [PURPOSE].

INPUT: [PARAMETERS WITH TYPES AND VALID RANGES]
OUTPUT: [RETURN TYPE AND EXACT FORMAT]
BUSINESS RULES: [THE RULES THE IMPLEMENTATION MUST ENCODE]
VALIDATION: [WHAT TO CHECK, AND THE ERROR RAISED/RETURNED WHEN IT FAILS]
EDGE CASES: [EMPTY / ZERO / DUPLICATES / BOUNDARIES]

INPUT → OUTPUT EXAMPLES:
[VALID INPUT] → [OUTPUT]
[INVALID INPUT] → [ERROR]

Include [DOCSTRING STYLE] documentation and [N] test cases: [VALID / INVALID / EDGE MIX].
```

### P2 - Staged feature build (v1.1)

- **Use when:** a build is too large for one prompt but fits inside a single implementation task (one `/speckit-implement` task, or work outside the Spec Kit-managed phases). **Not when:** one function would do - use P1 - or the ask is genuinely feature-level: feature decomposition belongs to `/speckit-specify → plan → tasks` ([operation-manual.md](operation-manual.md) Step 15), not to a hand-rolled chain.
- **Pitfalls:** letting a stage silently drop earlier constraints - repeat "preserve all [error handling|behavior]" at every stage after the first. In Phase 5, run Stage 3 before Stage 2 (test-first default; see Section 6).

```text
Stage 1: Create the design specification ONLY (no code) for [FEATURE]:
         signature(s), validation rules, error-handling strategy, example inputs/outputs.
Stage 2: Here is the design specification: [PASTE]. Implement it exactly. Simple working
         version first - do not optimize yet.
Stage 3: Here is the implementation: [PASTE]. Generate comprehensive tests: happy path,
         edge cases, error cases, boundaries.
Stage 4: Add comprehensive error handling for [FAILURE MODES]. Preserve all existing behavior.
Stage 5 (optional): Optimize for [CONSTRAINT]. Preserve all error handling.
```

### P3 - Debugging chain-of-thought (v1.0)

- **Use when:** code misbehaves and the cause is not obvious. **Not when:** the fix is known - just state it.
- **Pitfalls:** omitting the failing input, which invites a plausible-sounding guess instead of a trace.

```text
This [FUNCTION/MODULE] should [INTENDED BEHAVIOR] but [ACTUAL BEHAVIOR].

Failing case: [INPUT] → expected [EXPECTED], got [ACTUAL].

Debug using step-by-step reasoning: trace execution on the failing input, identify where
behavior diverges, explain the root cause, fix the code, verify against the failing case
and edge cases.
```

### P4 - Security-audit checklist (v1.2)

- **Use when:** reviewing code before it ships (Phase 6 - Testing, or any pre-merge review of security-relevant code). **Not when:** auditing a spec's design merit - that is the adversarial review gate (Step 14 layer 2).
- **Pitfalls:** accepting findings without exploit examples - demand the concrete attack, or the finding is unverifiable.

**Checklist for AI-generated code.** Eight failures recur in applications written with AI. Each item names its OWASP category and how a reviewer or a script verifies it. The web list is cited by its Top 10:2025 id; the Top 10 for LLM Applications (its 2025 and 2026 editions number the same risks differently) and the ASVS are cited by name, so a new edition does not break the mapping.

| # | Item | OWASP | How it is verified |
| --- | --- | --- | --- |
| 1 | Cross-site scripting (XSS) | A05:2025 Injection; ASVS output encoding and sanitization | A test sends a script payload through each user-controlled field and asserts it renders escaped; a search for raw-HTML sinks (`innerHTML`, `dangerouslySetInnerHTML`, `v-html`, a template's "safe" filter) finds none without a written reason |
| 2 | Broken object-level authorization (IDOR) | A01:2025 Broken Access Control; ASVS authorization | A test where user A requests user B's object by its id gets a denial; every handler that reads an id from the request checks ownership |
| 3 | Hardcoded or committed API keys | A07:2025 Authentication Failures (CWE-798); ASVS secret management | The secret scan of the Definition of Done ran and passed; keys come from the environment or a secret store, and `.env` files are ignored by git |
| 4 | Database access rules off (for example, row-level security) | A01:2025 Broken Access Control; ASVS authorization | A test with an anonymous or other-tenant client reads a protected table and gets nothing; every table the client can reach has an access rule, listed by a script or the platform's own advisor |
| 5 | SQL injection | A05:2025 Injection; ASVS injection prevention | A search finds no query built by string concatenation or interpolation; a test sends a quote-based payload and the query stays parameterized |
| 6 | No rate limiting on authentication or on routes that call paid APIs | A07:2025 Authentication Failures; LLM Top 10 "Unbounded Consumption"; ASVS anti-automation | A test sends one request more than the limit inside the window and gets HTTP 429 |
| 7 | Prompt injection, when the product reads untrusted content with an LLM | LLM Top 10 "Prompt Injection" and "Improper Output Handling" | An evaluation set of inputs carrying injected instructions shows the model's actions and output stay in the allowed set; the output is treated as untrusted input downstream |
| 8 | Invented packages (slopsquatting) | A03:2025 Software Supply Chain Failures; LLM Top 10 "Supply Chain" | Every dependency the diff adds exists in the official registry under that exact name, with a publisher and a source repository that match (the check of roadmap Phase 5 Activity 3a, repeated on the diff); the lockfile is committed and dependency review runs where it can |

```text
Perform a comprehensive security audit on [SCOPE]. Check for:
1. Cross-site scripting (XSS)
2. Broken object-level authorization (IDOR)
3. Hardcoded or committed secrets
4. Database access rules off (for example, row-level security)
5. SQL injection
6. No rate limiting on authentication or on routes that call paid APIs
7. Prompt injection, when an LLM reads untrusted content
8. Invented or unverified packages
9. Authentication and function-level authorization (a user reaching an admin route)
10. Insecure cryptography
11. Path traversal
12. Command injection
13. Insecure deserialization
14. Missing input validation
15. Information disclosure
16. Security headers & CORS misconfiguration
[DOMAIN RULES from the PRD's compliance section, when it lists any]

For each finding provide: file and line, severity (Critical/High/Medium/Low),
a concrete exploit example, and the secure fix.
```

### P5 - Targeted refinement (v1.0)

- **Use when:** iterating on output that mostly works. **Not when:** the foundation is wrong - regenerate from a better spec instead.
- **Pitfalls:** forgetting the freeze line and getting an unwanted rewrite of everything else.

```text
In [FILE/COMPONENT], change: [EXACT CHANGES, ONE PER LINE].
Keep everything else unchanged.
```

### P6 - Observability baseline (v1.0)

- **Use when:** deploying a service to production for the first time, or adding a new deployable service (Phase 7 - Deployment). **Not when:** the service already has the baseline - add the missing piece with a P5-style targeted refinement instead.
- **Pitfalls:** logging secrets or PII - scrub before shipping logs anywhere; a health check that only proves the process is up - it should verify the service can do its job (e.g. reach its database).

```text
Add an observability baseline to [SERVICE]:

- Structured, centralized logging ([FORMAT, e.g. JSON] to [DESTINATION]), levels used consistently
- Error-handling middleware: uncaught failures are logged with context and reported, never swallowed
- Health-check endpoint at [PATH] verifying [CRITICAL DEPENDENCIES, e.g. database connectivity],
  suitable for the deploy pipeline's smoke test
- Request-ID correlation: generate/propagate [HEADER, e.g. X-Request-ID] and include it in every log line
- Integration with [ERROR-TRACKING SERVICE] (record the chosen service in an ADR)

Do not log secrets, tokens, or personal data.
```

### P7 - Incident RCA (v1.0)

- **Use when:** a production incident occurred - users or data were affected. **Not when:** the bug was caught before production - debug it with P3; no incident note needed.
- **Pitfalls:** naming people instead of causes - the note is blameless, it exists to fix the system, not to assign fault; action items that never reach the backlog - an RCA without follow-through is theater.

```text
Write a one-page blameless incident note for [INCIDENT]:

WHAT HAPPENED: [ONE-PARAGRAPH FACTUAL SUMMARY]
IMPACT: [WHO/WHAT WAS AFFECTED, FOR HOW LONG]
TIMELINE: [DETECTION → RESPONSE → RESOLUTION, WITH TIMES]
ROOT CAUSE: [USE THE P3 DEBUGGING SCAFFOLD FOR THE TECHNICAL TRACE]
ACTION ITEMS: [PREVENTION/DETECTION IMPROVEMENTS - EACH ONE ROUTED TO THE BACKLOG]

Blameless: describe causes and conditions, never individual fault.
```

### P8 - Guided external deep-research handoff (v1.0)

- **Use when:** the idea's problem, market, or prior art isn't yet validated, or genuinely needs live-web/deep-research capability the agent itself lacks (Phase 1 - Discovery). **Not when:** the agent's own knowledge is sufficient, or the idea is a narrow internal refactor with no market/prior-art dimension.
- **Pitfalls:** skipping straight to a build-vs-buy comparison without first validating the problem is real - a build-vs-buy verdict with no research behind it is a coin flip dressed as a decision.

```text
Draft a deep-research prompt for [IDEA], to hand off to
[EXTERNAL DEEP-RESEARCH TOOL, e.g. Gemini or Perplexity - the human's choice]:

RESEARCH QUESTION: [IS THIS A VALIDATED PROBLEM/MARKET GAP? WHAT ALREADY EXISTS?]
CONTEXT: [WHAT THE IDEA IS, WHO IT'S FOR, KNOWN CONSTRAINTS]
LOOK FOR: [COMPETING SOLUTIONS, INDUSTRY APPROACHES, KNOWN PITFALLS]

Brief the human (Step 18 rule 4): why this research matters now, the prompt above to
paste into their tool of choice, and what to report back - findings feed
the alternatives section of docs/prd.md, docs/business/market.md (commercial
products only), and docs/references/build-vs-buy.md.
```

### P9 - Throwaway surface prototype (v1.2)

- **Use when:** the outcome is a **surface** - a page, a report, a view, a CLI output shape - and either its *taste* (which visual or interaction treatment wins) or its *information design* (which facts belong on it, in what decomposition, at what altitude) must be resolved before committing to an approach (Phase 1 - Discovery, before PRD/architecture lock-in; also usable during Phase 3 design exploration and on the fast-track path's exploratory build, `docs/strategy/roadmap.md` Section 4.3). The information-design half matters because a surface whose taste is already settled can still be wrong about *what it shows*, and that defect is invisible in prose: reacting to a rendered artifact surfaces it in a paragraph, where finding it in Phase 5 costs a rebuild. **Not when:** the work is purely backend/architectural with no user-facing surface.
- **Card:** fill the spike card (P11) first, with type "prototype".
- **Pitfalls:** polishing a variant before the question is even resolved - these are disposable by design; treating the losing variants as wasted effort instead of the point of the exercise; and letting a plausible invented number into the prototype, which is how a throwaway gets screenshotted and believed (`docs/manuals/operation-manual.md`, Step 9).

```text
Spike 2-3 disposable variants of [SURFACE] to resolve [THE TASTE OR INFORMATION-DESIGN QUESTION].
Each variant should be quick and rough - do not polish any of them yet.

Every number shown must either come from the real system or be visibly a placeholder -
never a plausible invented value.

Iterate with the human in the loop until one variant is clearly preferred.
Commit only the winning variant to the codebase, as a reference for later implementation -
discard the rest.
```

### P10 - External-dependency research spike (v1.1)

- **Use when:** implementing a task that integrates an unfamiliar or complex external API/dependency (Phase 5 - Development, extends `docs/strategy/roadmap.md` Phase 5 Activity 3's existing "research spikes" task-type mention). **Not when:** the dependency is already well-understood or thoroughly documented - skip straight to implementation.
- **Card:** fill the spike card (P11) first, with type "study" or "proof of concept"; the conclusion goes where the card says.
- **Pitfalls:** letting the scratch doc calcify into a permanent reference - it is expected to go stale and be discarded once the current release cycle or task slice closes; confusing it with `build-vs-buy.md`, which is a durable decision record, not exploration notes.

```text
Create a short-lived scratch doc caching exploration findings for [EXTERNAL API/DEPENDENCY]:
what it actually does, quirks/gotchas found, example calls that worked, open questions.

This doc is scoped to the current release cycle or task slice and expected to go stale - do not
treat it as a durable reference; discard it once that slice closes, distinct from
docs/references/build-vs-buy.md's durable decision record.
```

### P11 - Spike card and trigger (v1.1)

- **Use when:** before any spike (P9, P10, a throwaway prototype, a tool trial) and the answer is not known: two or more options with no evidence to choose between, a tool, language or API never used before, a build-versus-buy question, or a high cost of being wrong. Also when a project calls an LLM: the gateway and what each call records are chosen on a spike card (roadmap Phase 3 Activity 3a). **Not when:** the answer is known and the mistake is cheap to undo - build now.
- **Pitfalls:** letting the agent write the hypothesis and the quit criterion (the judgment is delegated, so it can only confirm itself); a timebox with no number of hours and tokens; keeping the exploration notes as if they were the decision.

```text
SPIKE CARD (fill before any research starts; the human writes lines 3 and 4)
1. Question: [the single question]
2. Decision it unlocks: [build, adopt, adopt plus thin integration, change the process, or stop]
3. Hypothesis: [what I expect]
4. I quit if: [the result that ends the spike]
5. Type: [study | proof of concept | prototype | experiment]
6. Timebox: [hours] and [tokens]
7. Deliverable: [what exists at the end]
Conclusion goes to: [docs/references/build-vs-buy.md | an ADR | the PRD's alternatives section]
```

The exploration notes are disposable (P10's rule); the conclusion is durable and lands in one of the three places above, which answers "why not tool X?" later. No new document type.

For the LLM gateway spike, what the gateway must cover and what each call records are listed once, in roadmap Phase 3 Activity 3a. Candidates the template has not evaluated: a library such as LiteLLM, a hosted gateway such as Portkey, OpenRouter or Cloudflare AI Gateway, or a thin in-house wrapper; for the call record, the OpenTelemetry semantic conventions for generative AI or Langfuse. The conclusion is an ADR.

## 10. Pattern extraction and versioning

To lift a golden prompt into the library: replace the scenario-specific details with `[BRACKETED]` placeholders, record use-when / not-when / pitfalls, and add it above at v1.0. Improving an existing pattern bumps its version in place (v1.0 → v1.1) with the change noted in this document's changelog. Patterns live inline here; they graduate to their own folder only if this section outgrows the guide.

## 11. Context-file freshness

A stale context file produces **coherent but misaligned** output - the most expensive failure mode, because it looks right. When architecture, conventions, or scope shift, review `CLAUDE.md`, `AGENTS.md`, and the living documents they point to in the same change; do not let them describe the repository as it used to be.

## 12. Runtime triggers - which pattern, which phase

The library stays fast because **skip is the default**: a pattern runs only when its trigger holds at the moment of use, and a skipped trigger costs at most one line of evidence. Nothing here re-routes work the `/speckit-*` pipeline owns ([operation-manual.md](operation-manual.md) Step 15) - patterns operate inside one of its tasks, in phases outside the pipeline, or in non-Spec-Kit work.

| Pattern | Phase / step | Run when (decide at run time) | Skip when |
| --- | --- | --- | --- |
| P1 code-generation spec | Phase 5, inside one `/speckit-implement` task | The task creates a new function/class/module of non-trivial behavior | The ask is trivial (one-liner, rename) |
| P2 staged build | Phase 5 (sub-task granularity) or non-Spec-Kit work | The build exceeds one prompt but fits one implementation task | One function would do (P1), or the ask is feature-level (Spec Kit owns it) |
| P3 debugging CoT | Any phase | Behavior diverges from intent and the cause is not obvious | The fix is already known - just state it |
| P4 security audit | Phase 6 - Testing, or any pre-merge review | The increment touches authentication/authorization, input handling, secrets, payments, file or OS access, externally sourced data, or cryptography, or a rule in the PRD's compliance section | None of those surfaces or rules changed - record the skip in one line of the test evidence |
| P5 targeted refinement | Any phase | Iterating on output that mostly works | The foundation is wrong - regenerate from a better spec |
| P6 observability baseline | Phase 7 - Deployment | First production deploy of a service, or a new deployable service | The baseline already exists - record the skip in one line, and add missing pieces via P5 |
| P7 incident RCA | Phase 8 - Maintenance / operations | A production incident occurred - users or data were affected | The bug was caught before production - use P3 |
| P8 guided external deep-research handoff | Phase 1 - Discovery | The idea's problem/market/prior-art isn't yet validated, or needs live-web/deep-research capability the agent lacks | The agent's own knowledge is sufficient, or the idea has no market/prior-art dimension |
| P9 throwaway surface prototype | Phase 1 - Discovery (also Phase 3 design exploration; fast-track exploratory build, roadmap.md §4.3) | The outcome is a surface (page, report, view, CLI output shape) whose taste **or** information design must be resolved | The work is purely backend/architectural with no user-facing surface |
| P10 external-dependency research spike | Phase 5 - Development | The task integrates an unfamiliar or complex external API/dependency | The dependency is already well-understood or thoroughly documented |
| P11 spike card and trigger | Any phase, before a spike (P9, P10 or a tool trial); Phase 3 Activity 3a | Two or more options with no evidence, a tool or language never used, a build-versus-buy question, a high cost of being wrong, or a project that calls an LLM and has not chosen its gateway and per-call record | The answer is known and the mistake is cheap to undo - build now |

**P4 is the trigger with teeth.** The roadmap makes it a conditional Phase 6 activity ([roadmap.md](../strategy/roadmap.md), Phase 6): when the trigger fires, run the audit and open each confirmed finding - concrete exploit example required - as a `bug` Issue; when it does not, one skip line in the test evidence and move on. Rule of thumb: **if unsure whether the increment is security-relevant, it is.** Compliance-sensitive domains (personal data, financial records, regulated industries) add their domain rules to the P4 audit as extra items, taken from the PRD's compliance section (roadmap Phase 1 Activity 10c), rather than as a separate pattern. An increment that touches one of those rules fires P4 even when none of the security surfaces changed, and a compliance finding cites the breached rule and its source instead of an exploit example.
