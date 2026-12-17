---
title: "Discovery Kit: consent and data handling"
doc_type: product-doc
description: "Model of the consent form for a client engagement (eight clauses, commercial variant), the addendum pattern, the folders for real data kept outside git, and the rule that data is pseudonymized before any AI sees it. A model to adapt with counsel, not legal advice."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: discovery-kit-consent-and-data-handling
tags: [reference, discovery, consent, privacy, data-protection]
owner: Alexandre Clemente
related: [discovery-kit, operation-manual]
---

# Consent and data handling

Not legal advice: have the form reviewed against the data-protection law in force where the client operates before the first use.

## 1. Consent form: eight clauses, in this order

1. **What the work is** and what the client receives (a report, at no cost or under the contract).
2. **Authorized data:** exports from the client's systems, and information given in conversation, which enters the work as the consultant's **estimates**, not as exact company figures. **Not included:** customers' data, invoices, bank statements, payroll and personal documents of anyone.
3. **Purpose:** the engagement itself and the deliverables. For a commercial engagement, add the consultant's right to reuse the method, never the data.
4. **Protection:** employee names replaced by a code on first read; no individual ranking, results by person only in aggregate; the business is not identifiable in anything published; files kept on the consultant's machine only and not passed to third parties; AI tools only over data already pseudonymized; the data-protection law in force cited by name.
5. **The client's rights:** see results before any publication and ask to withdraw sensitive information; revoke at any time by message (what was already delivered stays); receive a copy of the final report.
6. **Options (checkboxes):** use of the data for the stated purposes; use of AI tools as in clause 4; use of the case, **not identified**, as an example in professional presentations; audio recording of the conversation; identification of the business by name (unchecked means not identified).
7. **The consultant's commitments:** use only for the stated purposes, secrecy about company information that is not a result of the work, no transfer to third parties, retention for a stated number of years, deletion at the end or on request.
8. **Contact.**

**Commercial variant.** The academic clauses (a course, a thesis, publications) are replaced by confidentiality and ownership of the deliverable; clauses 4 and 5 stay as they are. Keep the signed copy outside git, indexed by an ID in whatever register the consultancy uses.

## 2. Addendum

A new category of data later (for example, a third party's monthly totals) needs an **addendum**, not a new form. It cites the original form, lists what changes, keeps the exclusions that are not lifted, and is signed **before** the data arrives.

## 3. Folders for real data

Real client data never reaches git: not a spreadsheet, not a database, not field material. The template's `.gitignore` already ignores `/data/` and `/secrets/`; `/template-init` creates the folders on request.

| Folder | Holds |
| --- | --- |
| `data/raw/` | the client's exports exactly as they came, never written by a script; field material (recordings, photos, transcripts) under `data/raw/field/` |
| `data/interim/` | intermediate tables a script can regenerate |
| `data/processed/` | clean, pseudonymized tables the analysis reads |
| `secrets/` | the pseudonymization key; also kept in a backup outside the repository |

The agent never moves real data between folders: the owner copies the files in.

`docs/context/` is different: it is versioned and holds raw **inputs** that are safe to commit (a signed-form summary, interview notes without names, earlier analyses). Keep it free of personal data.

## 4. Pseudonymization before AI

Person names become codes in the same function that reads the file; the real names exist only in memory. A final check scans every output for the known names. The model sees codes only, writes code and prose from numbers already computed, and never computes a number (see [data-pipeline-pattern.md](data-pipeline-pattern.md)).
