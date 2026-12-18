---
title: "Agent Design Guide"
doc_type: manual
description: "Decision-oriented guide for choosing between a deterministic workflow and an autonomous agent, a design checklist for building agents (single responsibility, minimal context, few tools, retries, loop guards), and the three testing dimensions - accuracy, execution cost, reliability - that tell whether an agent actually works. Consulted when designing or adopting an agent or automation; adds no phase activity or gate."
status: active
version: "1.7"
created: 2026-07-17
updated: 2026-12-18
language: en
id: agent-design-guide
tags: [agent-design, workflows-vs-agents, agent-testing, llm-as-a-judge, automation]
owner: Alexandre Clemente
related: [operation-manual, prompt-engineering-guide, tool-library-catalog]
---

# Agent Design Guide

Changelog of this document:

- v1.7: Section 2.2 chooses the container of an agent (subagent, skill or plugin) and states the one each of the template's agents uses; Section 3.1 adds the agent card, filled for the agents in `agents/` (issue #129, prompt 050).
- v1.4: Dropped the `related:` entry pointing at `056-prompt-local-note-tips-distillation` - `docs/prompts/` is deliberately absent from this public-mirror repository (ADR-0010), so the reference no longer resolves.
- v1.3: doc-consistency-reviewer batch fix: Section 3's worked-example list corrected - `template-init` is a slash command, not a subagent, and `orchestrator` (the largest file in `agents/`) was missing entirely (prompt-087).
- Older entries: see `git log --follow` on this file (retention per `docs/manuals/documentation-metadata-standard.md` Section 2.1, prompt-033, archived private-repo sequence).

---

## 1. Purpose and scope

This guide answers three questions that come up whenever this repository - or a project generated from it - considers building or adopting an LLM-powered automation:

1. Should this be a **workflow** (a fixed, deterministic sequence) or an **agent** (a model deciding its own next step)?
2. If an agent: what design rules keep it reliable?
3. How do you test that it works?

It is reference material, consulted at need; it adds no roadmap activity and no gate. Neighboring concerns stay where they are: *which model tier* runs a task is [operation-manual.md](operation-manual.md) Step 16; *when to delegate to subagents and parallelize* is Step 16a; *how to write the individual prompt* is [prompt-engineering-guide.md](prompt-engineering-guide.md); *whether a vetted tool already exists* is the tool-hunter flow ([tool-library-catalog.md](tool-library-catalog.md)).

## 2. Workflow or agent - the decision

Default to the simplest thing that works: a plain script beats a workflow, a workflow beats an agent. Escalate to an agent only when the task genuinely needs runtime judgment.

| Choose a **workflow** when you need | Choose an **agent** when you need |
| --- | --- |
| Predictability in execution | Open-ended scenarios with no fixed procedure |
| A controlled, ordered sequence of steps | Flexibility in decision-making at run time |
| Consistent, reproducible results | Adaptability to situations not defined in advance |
| Deterministic output at each step | Dynamic behavior driven by intermediate results |
| Predictable data flows between steps | Open flow between the user and the agent (interactive back-and-forth) |
| Reliable, pre-plannable error management | Open flow between two or more agents |
| Rule-based automation ("if X then Y") | Autonomous action toward a goal, not a script |
| Complex but *fixed* orchestration of multiple agents | - |

Two clarifications the table compresses:

- **Multi-agent is not automatically "agentic."** A pipeline that always runs researcher → writer → reviewer in that order is a workflow whose steps happen to be agents - and it inherits a workflow's testability. Reserve open agent-to-agent flow for problems where the routing itself must be decided at run time.
- **Hybrids are the common case.** This repository is one: the roadmap's phase gates, checkers, and Spec Kit pipeline are the workflow spine; judgment-heavy activities inside a phase (research, review, design) run as agents. Put determinism at the boundaries and autonomy inside them.

### 2.1 An even lighter tier: declarative opt-in extensions

Below "workflow" sits a tier lighter still: a declarative `*.opt-in.md` file naming a behavior to turn on (for example `security-baseline.opt-in.md`, `property-based-testing.opt-in.md`) with no executable logic of its own - the consuming agent or workflow reads the file's presence as a flag, not as instructions to interpret at runtime. Reach for this instead of a workflow or agent when the "automation" is really just a toggle a simpler project wants available without writing either. This repository does not currently ship any `*.opt-in.md` extension; the convention is documented here as an available pattern for when one is needed, not built speculatively ahead of a real use case.

### 2.2 Which container: subagent, skill or plugin

Once the job is an agent or a procedure, choose where it runs. For the template's tool-neutral agents, the text that says what they do stays in `agents/` and the container is a thin Claude Code wrapper over it; a Claude Code-only procedure, such as `session-close`, lives directly in `.claude/skills/`.

| Use a | When the job | Example in this template |
| --- | --- | --- |
| **Subagent** (`.claude/agents/`) | needs a fresh context, so the reasoning that made an artifact is not the one that grades it or a long search stays out of the main context, or must run with read-only tools | `orchestrator-reviewer`, `adversarial-reviewer` and `doc-consistency-reviewer` (independent and read-only); `tool-hunter` (long searches kept out of the main context) |
| **Skill** (`.claude/skills/`) | is a procedure or a standard applied in the main context, loaded only when it is needed | `session-close`; `/orchestrator` and `/template-init` are commands in `.claude/commands/`, the older form of the same thing, because they drive the conversation the human is in |
| **Plugin** | must reach many repositories as the same version, without copies that drift | none shipped here; the `licorsy` governance plugins (Git governance, document governance) are the model |

A project that needs the same reviewer in several repositories packages it as a plugin instead of copying the file.

## 3. Agent design checklist

When an agent is warranted, these rules keep it debuggable and cheap. The repository's own subagents (`agents/`, `.claude/agents/` - orchestrator-reviewer, adversarial-reviewer, tool-hunter, doc-consistency-reviewer - plus the orchestrator and template-init procedures in `agents/`) are worked examples of the first three rules.

1. **Single responsibility (micro-agents).** One agent, one job, stated in one sentence. An agent that reviews *and* fixes *and* deploys is three agents wearing a trenchcoat - split it. Small agents compose into workflows; large ones only accumulate failure modes.
2. **Minimal context.** Give the agent only the context its job needs. Extra context is not free: it costs tokens, dilutes attention, and widens the blast radius of a misreading.
3. **Few tools, distributed among specialists.** There is no golden number, but the recommendation is to keep the count low; when the list grows, split the toolset across specialist agents instead of widening one generalist. Tool choice is the agent's main failure surface - every added tool multiplies the ways a step can go wrong.
4. **Retries on error.** Wrap fallible calls (APIs, tools, parsing) in bounded retries with backoff - implemented in the harness via callbacks/hooks around the call, not by asking the model to "please try again" in the prompt.
5. **Guard against task loops.** An agent retrying the same failing action, or two agents handing the same item back and forth, burns budget without progress. Bound iterations, detect repeated states, and define what happens at the bound: escalate to a human or fail explicitly - never loop silently.
6. **Reserve reasoning capacity for complex agents.** Extended reasoning / reasoning-tier models earn their cost on judgment-heavy agents (review, design, diagnosis) and waste it on mechanical ones - this is Step 16's tiering logic applied to agents, and the same escalate-only-when-hard rule applies.

### 3.1 Agent card

Before building an agent, fill five questions and one limit. A question that has no answer yet means the agent is not ready to build.

1. **Trigger:** what starts it (a command, a phase exit, a hook).
2. **Input:** what it reads, and nothing more (rule 2).
3. **Action:** the one job, in one sentence (rule 1).
4. **Output:** what it produces, and where.
5. **Handoff:** which person receives the output, and what that person decides.
6. **Must not:** what it never does, even when asked.

The template's agents, filled as the worked example (the file in `agents/`, then its Claude Code wrapper):

| Agent | Trigger | Input | Action | Output | Handoff | Must not |
| --- | --- | --- | --- | --- | --- | --- |
| `orchestrator` (`/orchestrator`) | The human starts a session (`/orchestrator`) | `docs/status.md`, `docs/handoff.md`, the roadmap | Runs the current phase's activities in order | Phase artifacts and a gate brief | The human approves each phase transition | Cross a gate without the approval |
| `init` (`/template-init`) | `/template-init` in a new or adopted repository | The repository's files | Scaffolds only the missing Phase 0 artifacts | Files and a created, skipped and human-actions report | The human confirms the starting condition and the plan | Overwrite a file, install anything, fetch from a remote or apply the Git-governance setup |
| `phase-reviewer` (`orchestrator-reviewer`) | Before closing a phase whose Validation note requires it | The roadmap and the phase's artifacts | Checks the artifacts against the phase's own bar | A findings report | The human decides the gate | Edit a file |
| `adversarial` (`adversarial-reviewer`) | Before a design locks in (Phase 3) | One spec or plan | Attacks its assumptions | Findings with proposed before and after edits | The human applies or rejects each edit | Apply an edit |
| `doc-consistency` (`doc-consistency-reviewer`) | On demand, or once per cycle close | The living-document set, by directed search | Finds drift between documents | A findings report | The human chooses the fixes | Edit a file |
| `tool-discovery` (`tool-hunter`) | A concrete, current need for a tool or a library | The need and the catalog or `build-vs-buy.md` | Searches for vetted options | Catalog or `build-vs-buy.md` entries | The human chooses what to adopt | Claim freshness or a rating it has not checked |

## 4. Testing an agent

An agent that "seems to work" has been demoed, not tested. Exercise it on a fixed scenario set - happy paths, edge cases, and failure injections (a tool erroring, an API refusing) - and check three dimensions:

| Dimension | Question | How to check |
| --- | --- | --- |
| **Accuracy** | Does the agent produce the expected response? | Compare against expected outputs; for open-ended outputs, use an LLM-as-a-judge with an explicit rubric (the checklist technique of [operation-manual.md](operation-manual.md) Step 17) - and spot-check the judge itself against human judgment before trusting it |
| **Execution** | What does a run cost? | Measure time, tokens, and memory per scenario; watch the trend across versions - cost regressions are regressions |
| **Reliability** | Does the agent behave correctly along the way? | Assert on the trace, not just the result: were the expected tools called (and unexpected ones not)? Are injected errors handled per checklist rule 4? Are API rate limits respected? |

Reliability is the dimension teams skip and the one that bites in production: a right answer reached by calling the wrong tool, swallowing an error, or hammering an API is a failure that accuracy testing cannot see.

For this repository's own subagents, the independent-review and adversarial gates ([operation-manual.md](operation-manual.md) Step 14) already provide the accuracy check at the artifact level; this section matters most when a generated project ships agents of its own.
