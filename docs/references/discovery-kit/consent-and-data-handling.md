---
title: "Discovery Kit: consent and data handling"
doc_type: product-doc
description: "Model of the consent form for a client engagement (eight clauses), the addendum pattern, the folders for real data kept outside git, and the rule that data is pseudonymized before any AI sees it. A model to adapt with counsel, not legal advice."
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

1. **Scope and deliverables:** what the work covers and what the client receives under the engagement agreement.
2. **Authorized data:** exports from the client's systems, and information given in conversation, which enters the work as the consultant's **estimates**, not as exact company figures. **Not included, unless an addendum adds them:** customers' personal data, individual invoices, bank statements, individual payroll records and personal identity documents.
3. **Purpose:** the engagement itself and its deliverables. The consultant may reuse the method, never the data.
4. **Protection:** employee names replaced by a code on first read; no individual ranking, results by person only in aggregate; the business is not identifiable in anything published; raw files kept on the consultant's machine only and never passed to third parties; hosted AI tools, if the client authorizes them in clause 6, receive only pseudonymized data under the provider's stated processor terms; the data-protection law in force cited by name.
5. **The client's rights:** review the results before any external sharing and ask to withdraw sensitive information; revoke at any time by message (what was already delivered stays); receive the agreed deliverables.
6. **Options (checkboxes):** use of the data for the stated purposes; use of AI tools as in clause 4; use of the case, **not identified**, as an example in professional presentations; audio recording of the conversation; identification of the business by name (unchecked means not identified).
7. **The consultant's commitments:** use only for the stated purposes, secrecy about company information that is not a result of the work, no transfer to third parties, retention for a stated number of years, deletion at the end or on request.
8. **Contact.**

Keep the signed copy outside git, indexed by an ID in whatever register the consultancy uses.

## 2. Addendum

A new category of data later (for example, a third party's monthly totals, or the invoices clause 2 excludes) needs an **addendum**, not a new form. It cites the original form, lists what changes, keeps the exclusions that are not lifted, and is signed **before** the data arrives.

## 3. Folders for real data

Real client data never reaches git: not a spreadsheet, not a database, not field material. The template's `.gitignore` already ignores `/data/` and `/secrets/`; `/template-init` creates the folders on request.

| Folder | Holds |
| --- | --- |
| `data/raw/` | the client's exports exactly as they came, never written by a script; field material (recordings, photos, transcripts) under `data/raw/field/` |
| `data/interim/` | intermediate tables a script can regenerate |
| `data/processed/` | clean, pseudonymized tables the analysis reads |
| `secrets/` | the pseudonymization key; also kept in a backup outside the repository |

The agent never moves real data between folders: the owner copies the files in. Configure the coding agent so it cannot read `data/raw/` and `secrets/` (for example with a deny rule in its settings): `.gitignore` keeps files out of git, it does not keep them out of an agent's reach.

`docs/context/` is different: it is versioned and holds raw **inputs** that are safe to commit (a signed-form summary, interview notes without names, earlier analyses). Keep it free of personal data.

## 4. Pseudonymization before AI

Person names become codes in the same function that reads the file and are never written to derived tables, logs or outputs. A final check scans every output against the list of known names. The model sees codes only, writes code and prose from figures a script already computed, and does not do arithmetic itself (see [data-pipeline-pattern.md](data-pipeline-pattern.md)).
