---
title: "Prompt 034: documentation drift after v1.4.0-v1.5.1"
doc_type: prompt
description: "Named batch closing issue #109 (Step 12 rule 9): small, individually minor fixes from the 2026-11-29 and 2026-12-05 documentation reviews, plus the record of the 1.5.0 batch that shipped without a prompt."
status: archived
version: "1.1"
created: 2026-12-10
updated: 2026-12-14
language: en
id: 034-fix-doc-drift-after-1-5
tags: [prompt, documentation, consistency]
owner: Alexandre Clemente
related: [033-secret-scan-any-owner, roadmap, init, documentation-metadata-standard]
---

# Prompt 034: documentation drift after v1.4.0-v1.5.1

## ROLE

Act as the template maintainer closing a documentation-consistency audit.

## CONTEXT

Issue #109. The 1.5.0 batch (`.github/dependabot.yml`, SHA-pinned actions, `extraKnownMarketplaces`; issues #74 and #75) shipped without its own prompt; this line is its record, and the change-as-prompt rule stays as written.

## TASK

1. Prefix the ids of the worked examples `docs/manuals/examples/governance.md`, `docs/manuals/examples/risks.md` and `docs/manuals/examples/spec-prfaq-template.md` with `example-`, and update the `related:` lists.
2. Add the measured-result item to the example Definition of Done.
3. `README.md`: name all released `CHANGELOG.md` sections instead of a version.
4. `CLAUDE.md` and `AGENTS.md`: state the always-on rule's carve-out.
5. `/template-init` wrapper: items 4a and 4b, and the `CHANGELOG.md` reset exception.
6. Roadmap: the omitted-files sentence, the independent-review pointer, the gate summary and gate log in the master prompt.
7. ADR 0002: date the agent count. `CHANGELOG.md`: remove a blank line inside a list.
8. Metadata standard: the in-scope root files, an unresolved "TBD", `docs/business/`.
9. Pull request template: where the version bump is enforced.

## REQUIREMENTS, CONSTRAINTS AND RULES

- No new rule and no behavior change.
- The Phase 3 versus `/speckit-clarify` ordering in the roadmap needs a decision and is not part of this batch.

## FORMAT AND OUTPUT

One pull request into `develop`.
