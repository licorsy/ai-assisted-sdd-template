---
title: "Discovery Kit: records"
doc_type: product-doc
description: "The records a client discovery keeps: the discovery diary, the event log, the decision log, the candidate-losses map (ranked by order of magnitude before choosing a focus) and the five-question scoring ruler for choosing among candidate clients."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: discovery-kit-records
tags: [reference, discovery, records, decision-log]
owner: Alexandre Clemente
related: [discovery-kit, operation-manual]
---

# Records

- **Discovery diary.** One entry per event: what happened, the decision, the evidence (a link) and a **seed**, the sentence that can open a post or an interview answer. People appear only by role; a literal quote in anything public needs the person's consent; the solution is documented before any post.
- **Event log.** One line per event in a fixed format a tool can read, written the same day as the diary entry: date, event, object, result. Events: GATE, CONTACT, ANSWER, DISCARD, RULE, VISIT, INTERVIEW, CHOICE, QUESTION, IDEA. A line rebuilt after the fact is marked as such.
- **Decision log.** Each decision in one place: the template's ADRs. The official documents state only the current state; the history stays in the diary and in git.
- **Answers already given.** Keep them as a table so the next conversation does not ask them again.

## Candidate-losses map

After the first data and the owner's answers, rank the candidate losses and opportunities by **order of magnitude** before choosing a focus. One row each:

| Candidate | Order of magnitude (with its label) | What is already in hand | What is missing to decide |
| --- | --- | --- | --- |

The loss the owner names first is rarely the biggest. Ranking before choosing is what lets the question change when the data arrive.

## Scoring ruler for choosing a case

When several candidate clients compete, each contact answers the same five questions, 0 to 2 each; the highest sum wins, provided the case has a place for the AI component the work needs:

1. Which decision is made every week and is wrong or late?
2. What does it cost per month, in money or hours?
3. Where is the record, and for how many months?
4. May the data be used (authorization or open licence), without personal data?
5. Would someone test a version within a month?
