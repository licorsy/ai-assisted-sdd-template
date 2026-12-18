---
title: "Prompt 050: agent card, container choice, does and decides, gate order, one fixer"
doc_type: prompt
description: "Applies the parts of issue #129 decided on 2026-12-17: an agent card and the choice between subagent, skill and plugin in the agent-design guide; an AI does, human does, human decides table in Phase 2 Activity 10; a fixed order of review gates in Phase 6; and one fixer for parallel reviewers in the operation manual."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 050-agent-card-and-review-order
tags: [prompt, agent-design, governance, review, phase-2, phase-6]
owner: Alexandre Clemente
related: [agent-design-guide, roadmap, operation-manual]
---

# Prompt 050: agent card, container choice, does and decides, gate order, one fixer

## ROLE

Act as the template maintainer recording agent-design patterns where the template already keeps that kind of rule.

## CONTEXT

Issue #129 compared patterns from a conference case study with the template. Most already exist. Decided on 2026-12-17 to apply four of them now; the per-PR instrumentation check, the coverage threshold and moving `/orchestrator` and `/template-init` to skills stay open in the issue.

## TASK

1. Agent-design guide: a five-question agent card (trigger, input, action, output, handoff to a human, plus what the agent must not do), filled for the agents in `agents/`; and a short rule for the container of each agent (subagent, skill or plugin), stating which one each of the template's agents uses and why.
2. Roadmap Phase 2 Activity 10: a table in `governance.md` with, per outcome, what the agent does, what the human does and what the human decides.
3. Roadmap Phase 6: one fixed order for the review gates on a pull request, security last; operation manual Step 14 cites it.
4. Operation manual Step 16a: reviewers comment, one fixer applies.

## REQUIREMENTS, CONSTRAINTS AND RULES

- The talk's figures state no n and no baseline (Step 18 rule 8); none is quoted.
- The gate order is written once, in Phase 6, and cited elsewhere.
- No file moves between `.claude/commands/` and `.claude/skills/`.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

Part of one pull request into `develop` with prompts 048, 049 and 051, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
