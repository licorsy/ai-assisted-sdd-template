---
title: "Template sync: how improvements flow between the template and a generated project"
doc_type: product-doc
description: "A project made with Use this template shares no history with it. This is the one documented way to pull a template change down (template-owned paths only), the shared-file rules, the version a project records, and the sanitized way to send a lesson back up."
status: active
version: "1.1"
created: 2026-12-18
updated: 2026-12-18
language: en
id: template-sync
tags: [reference, template, sync, governance]
owner: Alexandre Clemente
related: [operation-manual, documentation-metadata-standard]
---

# Template sync

A project created with GitHub's "Use this template" starts with a history unrelated to the template's, so nothing connects the two after the first day. Two rules hold in both directions: nothing the project owns is overwritten coming down, and nothing client-specific goes up (the template is public).

## 1. The boundary, as data

[`.template-ownership.json`](../../.template-ownership.json) is the single list. It has `template_owned` paths (updated from the template), `project_owned` paths (never touched) and `shared` files, each with a merge rule. The most specific path wins. The README table "What's template material vs. what's yours to replace" explains the idea; this file is what a script reads.

## 2. The version a project knows

`/template-init` records in `docs/status.md` the template version it was generated from (the newest released section of the template's `CHANGELOG.md` at that moment) and, after each sync, the sync updates it. This is how a project tells what it is missing.

## 3. Pulling a change down

Chosen: **a `template` remote and a path-scoped checkout of the template-owned paths.** Compared with the two alternatives:

| Option | Effort per update | Conflict noise | What the template must change |
| --- | --- | --- | --- |
| Merge the template remote (needs `--allow-unrelated-histories` the first time) | Low after the first merge | High: every project-owned and shared file conflicts on first contact | Nothing |
| copier or cruft | Low | Low | Becomes a template engine: `copier.yml`, Jinja placeholders in a working repository, a second source of truth |
| **Path-scoped checkout (chosen)** | Low | None on project-owned paths; shared files by hand | Nothing: one JSON file |

Tested on a scratch repository against this template's final list: the loop copied every template-owned path of the list at that time (22), and a project-owned `docs/status.md` stayed unchanged. The merge and copier rows are reasoned from how each tool works, not measured.

1. Add the remote once: `git remote add template <template repository URL>`
2. `git fetch template --tags`
3. Read the recorded version in `docs/status.md` (a tag such as `v1.8.0`; the file may say `unknown`, then compare with the project's own copy) and see what changed: `git diff --name-status <recorded version tag> template/main`, looking only at template-owned paths.
4. On a branch, copy the template-owned paths that exist at the new ref. The list is read from the template's copy of the file, so a project that predates it, or a path added later, still comes through:

```text
git show template/main:.template-ownership.json | python3 -c "import json,sys;print('\n'.join(json.load(sys.stdin)['template_owned']))" |
while read -r p; do git cat-file -e "template/main:${p%/}" 2>/dev/null && git checkout template/main -- "$p"; done
```

5. Files the template deleted stay in the project: list them with the `git diff` of step 3 (status `D`) and remove them by hand.
6. Take the `shared` files one by one by the rule written next to each, comparing with `git diff template/main -- <file>`.
7. Update the recorded version in `docs/status.md`, run the project's checks, open a pull request.

## 4. The notice that a project is behind

One definition, used by `/template-init` (every run, including a re-run) and by the orchestrator (Step 0, each session). Nothing here fetches.

1. The recorded version is the template version in `docs/status.md`. If it is `unknown` or unset, say nothing.
2. The latest version is the first released section (`## [x.y.z]`) of the template's `CHANGELOG.md` as the local `template` remote already holds it: `git show template/main:CHANGELOG.md`. If there is no `template` remote or the ref is not local, say nothing.
3. If the latest is newer than the recorded one, say one line: "Template is behind: recorded X, latest local Y. Pull it as in `docs/references/template-sync.md` section 3."
4. The notice only reads. It never changes a file, and only the human decides to pull.

A project sees a newer version only after its own `git fetch template`. Run that fetch (step 2 of section 3) when you start a session and want the notice to be current.

## 5. Sending a lesson up

A lesson learned in an engagement reaches the template only through an issue or a pull request, never by copying a file.

1. **Use first.** Harvest after the lesson has been used, not generalized from one case in advance.
2. **Sanitize.** The proposal contains no client, person, business or place names, no figures, dates or screenshots from the case, no data and no sector detail. A person who does not know the case must read it without learning who it is about.
3. **Run the checklist by hand.** The template has no working sanitization script (`.github/scripts/check-public-sanitization.js` is retired), so this step is manual and is the gate. On the diff of the proposal, search for each of these and remove or generalize every hit: the client's and its people's names, its own terms and product names, every number and date from the case, place names, e-mail addresses and URLs, and any screenshot or data file. Then read the proposal once as someone who does not know the case.
4. **Follow the template's rule.** An issue first, then a `docs/prompts/NNN` (Change-as-prompt) before the change.
