---
title: "Prompt 049: security checklist for AI-generated code and a package check"
doc_type: prompt
description: "Closes issue #117: the eight failures common in AI-generated applications become the P4 checklist, each with its OWASP category and how a reviewer or a script verifies it, and Phase 5 checks that a suggested package exists before it is installed."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 049-security-checklist-and-package-check
tags: [prompt, security, owasp, p4, phase-5, phase-6, supply-chain]
owner: Alexandre Clemente
related: [roadmap, prompt-engineering-guide]
---

# Prompt 049: security checklist for AI-generated code and a package check

## ROLE

Act as the template maintainer turning a list of known failures into a checklist a reviewer can run.

## CONTEXT

The template has the STRIDE threat model (Activity 7a), the adversarial reviewer, dependency review and secret scanning. P4 lists eleven checks with no OWASP mapping and no way to verify each one. Applications written with AI repeat a few failures: XSS, broken object-level authorization, committed keys, database access rules left off, SQL injection, no rate limiting, prompt injection, and packages that do not exist (slopsquatting: a name an LLM invented, later registered by an attacker).

OWASP categories, read at the source on 2026-12-18: the Top 10:2025 (A01 Broken Access Control to A10 Mishandling of Exceptional Conditions) and the Top 10 for LLM Applications, whose 2025 and 2026 editions number the same risks differently. The checklist cites the web list by its 2025 id and the LLM list and ASVS by name, so an edition change does not break it.

## TASK

1. Prompt guide P4 (v1.1 to v1.2): the eight items become its checklist, in a table of item, OWASP category and how it is verified; the P4 prompt text keeps the remaining checks of v1.1.
2. Roadmap Phase 5: Activity 3a, before installing a dependency an agent suggested, confirm in the official registry that it exists and check its provenance.
3. Roadmap Phase 6 Activity 5 names the checklist.

## REQUIREMENTS, CONSTRAINTS AND RULES

- Map to OWASP; no new taxonomy. No ASVS requirement id is cited, only the area.
- The P4 trigger and its one-line skip do not change.
- Activity numbers do not shift: the new activity is 3a.
- Every edited versioned document gets a version bump and a changelog entry (retention of three).

## FORMAT AND OUTPUT

Part of one pull request into `develop` with prompts 048, 050 and 051, the `CHANGELOG.md` entry and this prompt's index row. The prompt is archived after the merge.
