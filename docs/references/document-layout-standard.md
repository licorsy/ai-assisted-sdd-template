---
title: "Document layout standard"
doc_type: product-doc
description: "How to lay out the living documents of a generated project so each fact has one owner and an agent can read and edit them cheaply: one table per domain with typed columns and an enum legend, current state only, history in the changelog or an ADR, generated views, and prose with a skeleton. Applies to new documents; old ones migrate when touched."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: document-layout-standard
tags: [reference, layout, documentation, single-source]
owner: Alexandre Clemente
related: [documentation-metadata-standard, operation-manual]
---

# Document layout standard

Applies to a **new** living document in a generated project. An existing document migrates only when it is next edited, and only the part being edited. A closed document (a dated report, an ADR) keeps the format it was born in. The metadata standard says what frontmatter a document carries; this file says how its body is laid out.

## 1. Rules

| id | rule | why |
| --- | --- | --- |
| L-01 | Each fact that changes has **one owner file**. Other files cite its id or link, without repeating the value | copies in prose are the main cause of stale data |
| L-02 | Data that is looked up goes in a **table**, one per domain; prose only explains why | fewer tokens and one place to edit |
| L-03 | Each row has a **stable id** that is never reused | other documents point to it |
| L-04 | Each column has **one type**: text, date, enum or integer | a script can check it |
| L-05 | Every enum has a **legend** in the same document | the value is read without guessing |
| L-06 | A cell is one short sentence at most; more becomes a note under the table or its own document | long cells cost more than the format saves |
| L-07 | Tables are **not aligned with spaces** | padding adds tokens and no information |
| L-08 | A living document shows the **current state only**: no `~~strikethrough~~`, no "changed on" in the body | history has its own place (section 3) |
| L-09 | A **view is generated** by a script, with a do-not-edit notice and a check that it has not drifted. Never two hand-kept copies | a hand-kept copy goes stale |
| L-10 | A larger format (CSV, a derived database) only above about 200 rows, or when a small script cannot do the join | a rule of thumb, not a measurement |
| L-11 | When the same information **must** appear elsewhere, the copy is one line with `source: <link>`: only the source holds the full value, and the copy never repeats a value that changes. There is **no central index** of repeated information (it would be a second source and would go stale) | find the owner in one click and update in one place |
| L-12 | **Prose has a skeleton** too: topics, indentation, a numbered list for steps in sequence, bullets for parallel items; never a long unbroken paragraph. For an action, a decision or a proposal, answer only the 5W2H questions that apply (what, why, who, where, when, how, how much). A question with no answer is left out, not filled with `-` | quick reading and a visible gap check |

## 2. Types

| type | how to write | empty |
| --- | --- | --- |
| text | one short sentence, no line break; `\|` for a vertical bar | `-` |
| date | `YYYY-MM-DD` | `-` |
| enum | only the values of the legend, in lower case | not allowed |
| integer | digits only; the unit goes in the column name | `-` |

Two dates that mean different things are two columns (`due` and `delivered on`).

## 3. Where history goes

| what | where |
| --- | --- |
| the current value | the table cell |
| why it changed, when it is a decision | an ADR, or the decision table of the plan |
| how it was before | git |

## 4. Anatomy of a document

1. Frontmatter from the [metadata standard](../manuals/documentation-metadata-standard.md), with `version`.
2. Title and a changelog with the three newest entries.
3. One sentence: what this document owns.
4. Rules for recording, if any.
5. The legend of the enums.
6. The table.
7. Notes.

## 5. Minimal example

Legend: `state` is `open`, `done` or `dropped`; `due` is a date.

| id | task | state | due |
| --- | --- | --- | --- |
| T-01 | Check the backup | done | 2026-12-18 |
| T-02 | Review the plan | open | - |

Note: `-` is an unknown value, never a guess.

## 6. How to write (instruction for the agent)

1. Before writing a fact, look for its owner. If it exists, edit it there and cite its id elsewhere.
2. If it has no owner, pick the document responsible for the subject and say which one in the reply.
3. A repeatable fact becomes a row; an explanation becomes short prose outside the table.
4. An unknown value is `-`, never a guess.
5. When a value changes, replace the cell; do not strike it through or add "updated on".
6. When touching an old document, migrate only the part being edited.
7. If the information already exists in another document, decide who owns it, keep the value only there and put `source:` on the copy (L-11).
8. Prose follows the skeleton of L-12.

## 7. Out of scope

An automatic check of tables and column types is a separate proposal in the documentation-governance tooling; until it exists the rules are followed by review.
