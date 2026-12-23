---
title: "Prompt 053: close the gaps left in the template sync (issue #139)"
doc_type: prompt
description: "Closes what prompt 044 left open in issue #139: a project told when its template is behind, a check that the README boundary table and .template-ownership.json agree, the sync documented in the operation manual, and a harvest gate that works now that check-public-sanitization.js is retired."
status: archived
version: "1.1"
created: 2026-12-18
updated: 2026-12-18
language: en
id: 053-template-sync-gaps
tags: [prompt, template, sync, governance]
owner: Alexandre Clemente
related: [044-template-sync-and-harvest, template-sync]
---

# Prompt 053: close the gaps left in the template sync

## ROLE

Act as the template maintainer who makes a generated project notice, without network access, that its template has moved on.

## CONTEXT

Prompt 044 shipped `.template-ownership.json`, `docs/references/template-sync.md` v1.0 and the recorded template version. An audit of issue #139 against that reference found four gaps:

- Nothing tells a project it is behind. `/template-init` reports the newest local `template` tag only when it first generates `docs/status.md` (`agents/init.md`, `docs/status.md` row); `agents/orchestrator.md` never mentions it.
- The boundary exists twice. The README table "What's template material vs. what's yours to replace" is prose; nothing reads `.template-ownership.json`, so the two can diverge unseen (acceptance criterion 2 of the issue).
- `docs/manuals/operation-manual.md` does not mention the sync, although the issue asked for it there.
- `template-sync.md` §4 step 3 tells the author to run `.github/scripts/check-public-sanitization.js`, which is retired, so the harvest gate is only a manual search.

## TASK

1. **Behind-the-template notice.** In the orchestrator's Step 0 and in a re-run of `/template-init`, compare the version recorded in `docs/status.md` with the newest local tag of a `template` remote, and report "behind" with the pointer to `template-sync.md`. No fetch, no network; with no remote or no tag, say nothing new.
2. **One boundary.** Add `.github/scripts/check-ownership-consistency.js` (with a test) that fails when a path in the README boundary table or in `template-sync.md` is missing from `.template-ownership.json`, or when a listed path does not exist in the template. Wire it into CI like the other `check-*` scripts.
3. **Operation manual.** One short entry in `docs/manuals/operation-manual.md` pointing to `template-sync.md`.
4. **Harvest gate.** Replace §4 step 3 of `template-sync.md` with a gate that works: either a small, tested sanitization check for the diff of a proposal, or an explicit manual checklist with the client's own terms searched by hand. Pick one and say which.
5. Bump `template-sync.md` to 1.1 and the other edited versioned documents, with changelog entries (retention of three).

## REQUIREMENTS, CONSTRAINTS AND RULES

- No client name, value or case figure anywhere in the change.
- A project-owned file is never touched by the notice; it only reads.
- The context budget check still passes (`AGENTS.md`, `CLAUDE.md` do not grow).
- Git and Markdown stay the only store; no template engine is introduced.
- Not measured and said so: the merge and copier rows of §3 stay "reasoned" unless measured here.

## FORMAT AND OUTPUT

One pull request into `develop`; a `CHANGELOG.md` entry under `[Unreleased]` and this prompt's row in `PROMPT-INDEX.md`. Closes the open parts of issue #139. The prompt is archived after the merge.
