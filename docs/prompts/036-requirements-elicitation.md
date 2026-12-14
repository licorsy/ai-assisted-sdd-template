---
title: "Prompt 036: Phase 1 requirements elicitation"
doc_type: prompt
description: "Closes issue #63: Phase 1 Activities 5 and 6 gain a two-pass elicitation method and a requirement format."
status: archived
version: "1.1"
created: 2026-12-10
updated: 2026-12-14
language: en
id: 036-requirements-elicitation
tags: [prompt, requirements]
owner: Alexandre Clemente
related: [roadmap, tool-library-catalog]
---

# Prompt 036: Phase 1 requirements elicitation

## ROLE

Act as the template maintainer giving a roadmap activity a method.

## CONTEXT

Issue #63. "Gather functional requirements" gave no method, output format or acceptance rule, and nothing covered a stakeholder who cannot join a live interview.

## TASK

1. Roadmap Phase 1, Activities 5 and 6: operator interview, then an asynchronous stakeholder questionnaire; one measurable acceptance criterion per functional requirement; matching artifact instruction and Done item.
2. Tool catalog: map `grilling` to Phase 1 and catalog `to-questionnaire` after vetting.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No activity or agent depends on a specific tool.
- The issue offered EARS or user stories. EARS is suggested here because user stories already live once, in Spec Kit's `spec.md` (Phase 3), per the Phase 1 artifact instructions.
- Non-functional requirements keep the existing ISO/IEC 25010 rule.

## FORMAT AND OUTPUT

One pull request into `develop`, shared with prompt 035.
