---
name: session-close
description: Closes a working session in a generated project - overwrites docs/handoff.md (done, pending, files to read first, the next action), proposes 0 to 3 project-memory updates for the human to accept, and runs a deterministic check that the handoff exists and was pushed. Use when the human says to close, end or hand off the session, or before clearing the context.
---

# Session close

Run this when a session ends or before the context is cleared. The next session starts by reading `docs/handoff.md` (`agents/orchestrator.md`, its source-of-truth list), so what is written here is what the next session knows.

## Steps

1. **Overwrite `docs/handoff.md`.** Never append; the file describes only the state right now. Keep it under one screen:
   - `Done`: what now works and how to check it, one line each.
   - `Pending`: what is open and who must act (the human or the agent).
   - `Read first`: at most 5 paths, in reading order.
   - `Next action`: one action. A pending decision is a lettered list inside it.
2. **Propose 0 to 3 project-memory updates.** A fact that will matter beyond this session goes to its home (see `AGENTS.md`, "Project memory"): a decision to an ADR, a rule to the governance document, a fact about the project to the PRD or `docs/context/`. List each proposal with its target file and wait for the human's yes; write nothing unasked. Zero is a normal answer.
3. **Commit and push the handoff** on the working branch, with a Conventional Commits message.
4. **Run the check** and report its result:

```text
test -s docs/handoff.md && echo "handoff: exists" || echo "handoff: MISSING"
git diff --quiet HEAD -- docs/handoff.md && echo "handoff: committed" || echo "handoff: UNCOMMITTED"
git status -sb | head -1
```

   The first line of `git status -sb` must not contain `ahead`. A missing or uncommitted handoff, or an unpushed branch, is reported as a failure, not as done.

## Optional: save decisions before the context is compacted

A `PreCompact` hook can remind the agent to run this skill before Claude Code compacts the context. It is not enabled by default; add it to `.claude/settings.json` only if sessions run long enough to compact:

```text
"hooks": { "PreCompact": [ { "hooks": [ { "type": "command", "command": "echo 'Before compaction: run the session-close skill and save decisions to docs/handoff.md.'" } ] } ] }
```

Git and Markdown stay the single source of truth: no vector database and no external memory server.
