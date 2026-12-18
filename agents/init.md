---
title: "Template Init Prompt"
doc_type: instruction
description: "Idempotent project bootstrap for a repository created from this template: detect greenfield vs. brownfield and confirm with the human, scaffold only the missing Phase 0 artifacts (status, ADR template, risk register, governance stub, optional telemetry ledger, optional raw-input and data folders, changelog reset) with valid frontmatter, verify Spec Kit presence without installing anything, offer the GitHub tracking issue and Project board, brief the Git-governance setup (develop branch, hooks, merge settings, branch protection or behavioral-only) without applying it, and end with a created/skipped/human-actions report. Running it twice must make the second run a pure no-op report."
status: active
version: "1.28"
created: 2026-07-13
updated: 2026-12-18
language: en
id: init
tags: [bootstrap, scaffold, idempotency, phase-0, template-init]
owner: Alexandre Clemente
related: [operation-manual, orchestrator, documentation-metadata-standard, role-operating-guide]
---

# Template Init Prompt

Changelog of this document:

- v1.28: the report carries the template-behind notice on every run, a re-run included, read from the local `template` remote without fetching (issue #139, prompt 053).
- v1.27: the ADR scaffold has an "AI or deterministic code?" section, answered for a component that calls an LLM and skipped in one line otherwise (issue #137, prompt 051).
- v1.26: `/docs/status.md` records the template version the project was generated from, and a new `docs/handoff.md` is created for the `session-close` skill (issues #139 and #112).
- v1.25: two opt-in choices create `docs/context/` and the untracked `data/` and `secrets/` folders, the second after checking that `.gitignore` ignores them (prompt 039, issue #138).
- Older entries: see `git log --follow` on this file (retention per `docs/manuals/documentation-metadata-standard.md` Section 2.1, prompt-033, archived private-repo sequence).

---

## Purpose

Turn "I just created a repository from this template" into a working Phase 0 starting state with one command, safely re-runnable on any repository state. This automates the manual setup in `docs/manuals/operation-manual.md` Steps 1-3 without weakening any rule: the human still confirms before anything is written, and Spec Kit installation stays a human action.

## The idempotency contract (read first)

1. **Never overwrite.** An artifact that already exists is skipped and reported with the reason. One named exception: a `CHANGELOG.md` that still carries this template's own history is reset (see the `CHANGELOG.md` row in step 3), because that history describes the template, not the project, and only after the human confirms it in step 2. If comparing would help the human (for example, an existing `docs/status.md` with a different shape), write `<name>.generated.md` beside it and report the pair - never replace the original.
2. **Second run is a no-op.** Running this procedure twice in a row must make the second run produce only the report, with every item listed as "skipped - already exists".
3. **No installs, no git operations, no network.** Read-only inspection (does a file or a local branch exist?) is allowed; anything that changes state is not. Verify and report; the human executes anything with side effects beyond creating the files listed below.

## Procedure

### 1. Detect the starting condition

Inspect the repository: source code, package manifests (`package.json`, `pyproject.toml`, `go.mod`, ...), existing CI beyond this template's own workflows, or a populated `.specify/` suggest **brownfield**; a docs-only tree matching this template's shipped layout suggests **greenfield**. State the inference and the evidence, then **ask the human to confirm** (per the human-interaction protocol, operation-manual Step 18: multiple-choice, with the inferred condition as the recommended option). Do not proceed on an unconfirmed guess.

### 2. Confirm the plan (Step 10 gate)

List exactly which of the artifacts below are missing and would be created. Wait for the go-ahead.

### 3. Scaffold only what is missing

Each artifact carries valid frontmatter per `docs/manuals/documentation-metadata-standard.md`, with `status: draft` (they are the project's artifacts to fill in) and today's date:

| Artifact | Content |
| --- | --- |
| `/docs/status.md` | `doc_type: status-artifact`. Records: what is being brought (unset until the orchestrator's Step 0 asks), starting condition (from step 1), roadmap path (unset until the orchestrator's Step 0 asks), interaction level (unset, default full-gate), phase-exit brief format (unset, default free-prose), telemetry-ledger adoption (unset until the `docs/telemetry/` row below is answered, asked in the `docs/manuals/operation-manual.md` Step 18 human-interaction format; default: skip), GitHub tracking-issue and Project-board URLs (unset until item 4a below records them), Git governance (unset until item 4b below records it: `enforced`, `behavioral only` or `pending`), template version it was generated from (in a repository created from this template, the git tag matching the newest released section of its `CHANGELOG.md`, for example `v1.8.0`, read before the changelog reset below; in a brownfield repository whose `CHANGELOG.md` is the project's own, `unknown` unless the human supplies the tag; the template-behind notice in step 5 is how a later run reports a newer template), current phase: `Phase 0 - Foundation`, blockers: none, next step: run the orchestrator. Ends with an empty `## Gate log` section, one line per phase entry and exit in the grammar of `agents/orchestrator.md` Step 2. |
| `/docs/adr/0000-adr-template.md` | `doc_type: adr`, `status: draft`. A blank ADR scaffold (Context / Decision / Status / Consequences / AI or deterministic code?) for the project's future decisions. The last section is answered when the decision involves calling an LLM: why a rule or plain code cannot do the job (the rule of `docs/references/data-and-ml-track.md`, section 6), what happens when the LLM is wrong, and who checks the output. When the decision involves no LLM, one line says so. Never overwrite or renumber ADRs already present in `docs/adr/` (this template ships `0002`-`0005` as its own decisions; a generated project deletes them, per the keep/replace table in `README.md`, and numbers its first ADR `0001`); the worked-example ADR in `docs/manuals/examples/` stays untouched. |
| `/docs/risks.md` | `doc_type: governance`, `status: draft`. An empty risk-register scaffold (risk / likelihood / impact / mitigation / owner table) - roadmap Phase 0 requires an initial risk register and the flattened `/docs/risks.md` is its canonical location. |
| `/docs/governance.md` | `doc_type: governance`, `status: draft`. A document-ownership/decision-rights stub - roadmap Phase 0 Activity 8 and Phase 0's Generated-artifacts list both name it - plus the versioning conventions (Semantic Versioning, Keep a Changelog, Conventional Commits) and a `## Definition of Done` section seeded with the roadmap's default list: CI green on the pull request, including a secret scan that ran and passed (a skipped job does not count); dependency review green on the promotion pull request into `staging` or `main` where it runs (`ci-security` gives it to `licorsy`-owned projects; any other owner has none until it re-points `ci-security`, and a private repository without GitHub Advanced Security cannot run it), with this file recording which case applies; review approved; a test for every acceptance scenario in the slice; `CHANGELOG.md` and `status.md` updated; zero CRITICAL findings from `/speckit-analyze`; `/speckit-converge` reports `Converged`; every measured result the increment reports states its comparison, its n and its confidence; for a feature that handles personal data, uses a model or has an LLM component, the matching items of `docs/references/data-and-ml-track.md`, section 8 (roadmap, Phase 0 - Artifacts instructions). |
| `docs/handoff.md` | `doc_type: status-artifact`, `status: active`. Four empty sections, `Done`, `Pending`, `Read first` and `Next action`, and a first line saying the file is overwritten, never appended, by the `session-close` skill (`.claude/skills/session-close/SKILL.md`) at the end of each session. |
| `docs/telemetry/` | README + empty `sessions.jsonl` + `session-entry.schema.json`, copied from [`docs/references/telemetry-template/`](../docs/references/telemetry-template/). Opt-in - first ask a Step 18 choice, "A) Skip for now - recommended; adopt later from the template when session metrics are wanted" / "B) Scaffold `docs/telemetry/` now", and record the answer in `/docs/status.md` so the decision stays traceable. |
| `docs/context/` | `README.md` only, with the metadata standard's frontmatter: the rule of the folder ("raw inputs the client supplied, kept as received, versioned, no personal data, read by Phase 1 and never rewritten; link checks skip it"). Opt-in - ask a Step 18 choice, "A) Skip - there are no raw inputs" / "B) Create `docs/context/`", and record the answer in `/docs/status.md`; `README.md` is the only file in it that carries frontmatter. |
| `data/raw/`, `data/interim/`, `data/processed/`, `secrets/` | Empty folders, only when the human says the project handles real client data: a separate Step 18 choice, "A) Skip - no real client data" / "B) Create `data/` and `secrets/`", recorded in `/docs/status.md`. Before creating them, check that `.gitignore` ignores `/data/` and `/secrets/`; if it does not (for example a brownfield repository), create nothing and list adding those two entries as a blocking **human action needed**. When it does, init edits nothing; list in **human actions needed** the copy of the real files into them, which is always the human's, never the agent's. Method: [`docs/references/discovery-kit/`](../docs/references/discovery-kit/). |
| `CHANGELOG.md` reset + entry | If `CHANGELOG.md` still opens with this template's intro line ("All notable changes to this template"), replace the whole file with `# Changelog`, a one-line intro naming the project, the Keep a Changelog format line, and an empty `## [Unreleased]`: the template's released sections describe the template, and a project that keeps them fails `release-integrity` once it has tags (issue #84). Any other `CHANGELOG.md` is the project's own and is never reset. Then append an `### Added` line recording the bootstrap under `[Unreleased]` - only if no bootstrap entry already exists. A second run finds the template intro gone and the bootstrap line present, so it skips both. `release-integrity.yml` abstains while the repository has no tag, and starts enforcing with the project's first tag. |

`README.md` is not in the table: init never overwrites it, and the template's README describes the template. List "rewrite `README.md` as the project's entry point - what, why, how to run it, where the status is, how to contribute (roadmap Phase 0)" under **human actions needed**, unless the README no longer opens with the template's own title.

### 4. Verify Spec Kit - report, don't install

If `.specify/` is absent, report the exact commands from `docs/manuals/operation-manual.md` Steps 1-2 as a briefed human task (why + numbered steps + what to report back), for example: 1. Open the terminal; 2. Run the pinned `uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@<tag>` command exactly as the manual's Step 1 gives it (that step owns the tag; check for a newer release first); 3. Run `specify init --here --integration claude --script sh`; 4. Report back the output of `specify version`. If present, report the detected agent adapters and the output of `specify version` (or "`specify` not on PATH" when the CLI is absent). Init only reports it: the human installs Spec Kit after init has finished, and a second init run is a no-op, so the human records the reported version in `/docs/status.md`.

### 4a. Offer the GitHub tracking-issue + Project board setup

If `/docs/status.md` already records this choice, skip the question entirely and report it under **skipped** ("already recorded"), per the idempotency contract's second-run-is-a-no-op rule.

Otherwise: setting this up requires the GitHub API, which this procedure never touches directly - per the idempotency contract's "no installs, no git operations, no network," it is always a briefed human task, the same pattern item 4 above ("Verify Spec Kit - report, don't install") already uses. Ask a Step 18-style choice: "A) I'll walk you through setting up the GitHub tracking issue + Project board now - recommended" / "B) Skip - use `/docs/status.md` only." On (A), brief the numbered steps from `docs/manuals/role-operating-guide.md` Sections 14-15 (create the tracking Issue, paste the Section 17 checklist, create the Project, add the `Phase` custom field, and ask whether they want the optional `Role` field instead of assuming it) and what to report back - report back explicitly includes the tracking-issue and Project-board URLs, so they can be recorded in `/docs/status.md` as clickable links (this is what makes `agents/orchestrator.md` Step 2's tracking-link rule satisfiable). Record the choice - and, on (B), the stated reason - in `/docs/status.md`.

### 4b. Brief the Git-governance setup - report, don't apply

If `/docs/status.md` already records Git governance as `enforced` or `behavioral only`, skip this item and report it under **skipped** ("already recorded").

Otherwise, inspect read-only and report what is missing: whether a local `develop` branch exists, and whether `.git/hooks/pre-commit` and `.git/hooks/commit-msg` exist. A repository created from this template starts with `main` only, no hooks installed, and GitHub's default merge settings, none of which match the state the `git-governance` plugin expects.

Then brief it as a human task, the same pattern items 4 and 4a use, because every fix changes state (`.git/hooks`, a pushed branch, remote GitHub settings):

1. In Claude Code, run `/git-governance:git-check` (the plugin is enabled in `.claude/settings.json`). It audits the branch, the hooks, the merge settings and the branch protection, and offers each fix only after an explicit yes. It owns the expected state, so this procedure does not restate it.
2. Without the plugin, the same fixes by hand: `git switch -c develop main && git push -u origin develop`; `pre-commit install && pre-commit install --hook-type commit-msg`; and `setup-branch-protection.sh <owner>/<repo>` from [licorsy/git-governance](https://github.com/licorsy/git-governance), which applies the rulesets and the merge settings.
3. Report back whether the protection step succeeded.

Two findings are expected and not defects:

- **Private repository on a Free plan.** GitHub answers the rulesets API with HTTP 403, so protection cannot be enforced server-side. Protection is then **behavioral only**: every change goes through a pull request, and the local hooks are the only mechanical check. `git-check` reports this one gap, and it stays open until the plan changes or the repository goes public.
- **Full `CLAUDE.md` with no `@AGENTS.md` import.** `git-check` flags this shape. In this template it is intended: `CLAUDE.md` and `AGENTS.md` are two thin, sync-enforced adapters, one per tool, by ADR-0003 principle 2 (`docs/adr/0003-document-architecture.md`). Do not replace `CLAUDE.md` with an import.

Record the result in `/docs/status.md`: `enforced` (rulesets applied), `behavioral only` (the plan does not allow rulesets; name the reason), or `pending` (the human has not run it yet, which leaves it in **human actions needed**).

### 5. Report and hand off

End with three lists: **created** (path + one-line purpose), **skipped** (path + reason), **human actions needed** (briefed per Step 18). State on its own line whether branch protection is enforced, behavioral only, or still pending (item 4b). On its own line too, give the template-behind notice defined in `docs/references/template-sync.md` section 4 (read-only, from the local `template` remote, no fetch; silent when the recorded version is `unknown` or there is no remote). A re-run produces it as well: it is the one line that can differ between two otherwise identical runs. Then hand off: in Claude Code, tell the human to run `/orchestrator`; in other tools, to load `agents/orchestrator.md` - its Step 0 records the startup choices this bootstrap left unset.

## Scope boundaries

- This procedure creates the artifacts listed above and nothing else. GitHub infrastructure (branch protection, release automation) is a separate, optional step: see `docs/references/infra-templates/`.
- It never edits this template's own manuals, agents, or prompts.
- Brownfield repositories get the same fill-gaps-only behavior; nothing existing is restructured.
