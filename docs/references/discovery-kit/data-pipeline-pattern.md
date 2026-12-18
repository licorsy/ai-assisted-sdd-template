---
title: "Discovery Kit: data pipeline pattern"
doc_type: product-doc
description: "Pattern for reading, cleaning, validating and loading a client's exports so the result is reproducible and no real name leaks: raw read-only, derived regenerable, one configuration entry per source, pseudonymization on read, a notebook skeleton, validation against the system's own report, and a cross-validation notebook. A pattern, not code."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: discovery-kit-data-pipeline-pattern
tags: [reference, discovery, data-pipeline, reproducibility]
owner: Alexandre Clemente
related: [discovery-kit, missing-data-vocabulary]
---

# Data pipeline pattern

1. **Raw is the source of truth and read-only.** One folder of raw exports (`data/raw/`), never written by the scripts. Everything the scripts write is derived and regenerable: delete the derived folder, rerun, get the same result.
2. **Reproducible by construction.** The result depends only on (a) the raw files, whose SHA-256 is recorded in a manifest, (b) the source configuration, (c) the code and (d) the pseudonymization key, kept out of version control (`secrets/`, ignored by git; ideally also backed up outside the workspace). Each run appends one line to an execution log.
3. **One configuration entry per source:** file name, read mode, columns that hold person names, free-text columns, numeric columns in local format, date columns and format. A new spreadsheet adds an entry; no code line changes.
4. **Pseudonymize on read.** Person names become codes in the same function that reads the file and are never written to derived tables, logs or outputs. A final leak check scans every output against the list of known names, read from `secrets/`.
5. **Notebook skeleton, one per source:**
   1. Requirements; provenance; safety rules.
   2. **Extract.**
   3. **Diagnose:** measure only, correct nothing (types, missing values, duplicates, plausibility, category spelling, one code one name, dates, sentinel candidates), ending in a **table of decisions**.
   4. **Transform:** one rule per subsection.
   5. **Validate:** the system's own report is the answer key; reconcile against its subtotals and stop if they do not match.
   6. **Outliers and missing:** mark, never delete (labels as in the [missing-data vocabulary](../missing-data-vocabulary.md)).
   7. **Load:** save, manifest, execution log, leak check.
   8. **Pipeline as functions** plus an idempotency test (running twice gives the same output).
   9. First look, conclusion and limitations; references.
6. **Duplicates are consolidated or marked, not erased.**
7. **A cross-validation notebook** joins the tables: the main log against the settlement or payment data by day; exceptions against the main log (referential integrity); a claim about a shortage against whether the item moved the same day; the price list against the log for coverage.
8. **A codebook** defines each term the client uses, written with the owner, plus the domain rules the owner gave.

Notebooks are committed **without outputs** (an output-stripping pre-commit hook such as `nbstripout`), because outputs carry data.
