---
title: "Prompt 035: Project board setup"
doc_type: prompt
description: "Closes issue #58: the Role board field becomes optional and the setup steps follow the current GitHub Projects UI."
status: archived
version: "1.1"
created: 2026-12-10
updated: 2026-12-14
language: en
id: 035-project-board-setup
tags: [prompt, project-board]
owner: Alexandre Clemente
related: [role-operating-guide, init]
---

# Prompt 035: Project board setup

## ROLE

Act as the template maintainer fixing a setup procedure that failed on first use.

## CONTEXT

Issue #58. Bootstrapping a single-operator project showed that the `Role` field filters nothing for one person, and that the click path in Section 15 no longer matched GitHub.

## TASK

1. Role operating guide, Section 15: `Role` optional; the current click path for importing items and creating the `Phase` field. Section 6: same optionality.
2. `agents/init.md` item 4a: ask about `Role` instead of assuming it.

## REQUIREMENTS, CONSTRAINTS AND RULES

- The click path is the one the issue reports from real use; it was not re-observed while making this change.
- `Phase` stays recommended.

## FORMAT AND OUTPUT

One pull request into `develop`, shared with prompt 036.
