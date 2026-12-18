---
title: "Data and ML track"
doc_type: product-doc
description: "What the roadmap adds when a project depends on data or a model: a data-understanding activity in Phase 1, instructions for data-model.md in Phase 3, a privacy step before any LLM, a model acceptance bar against the baseline the business already uses, an evaluation set for each LLM component, and a note on leakage. Reading, cleaning and loading are in the discovery kit's pipeline pattern."
status: active
version: "1.1"
created: 2026-12-18
updated: 2026-12-18
language: en
id: data-and-ml-track
tags: [reference, data, ml, privacy, evaluation, llm]
owner: Alexandre Clemente
related: [roadmap, discovery-kit-data-pipeline-pattern, discovery-kit-consent-and-data-handling, missing-data-vocabulary]
---

# Data and ML track

The roadmap is software-first. This file adds the points where a project that depends on data, a forecast or an LLM needs more than the default path. Reading, cleaning, validating and loading exports is already written in [data-pipeline-pattern.md](discovery-kit/data-pipeline-pattern.md); this file does not repeat it. It applies when a candidate scope depends on a data source (Phase 1 Activity 10a), sends personal data to a model, trains a predictive model or includes an LLM component.

## 1. Data understanding (Phase 1, Activity 10b)

Next to the 10a check that the source exists and holds real data, record five things per source, in `docs/references/build-vs-buy.md` beside the verdict:

1. **Inventory:** what the source is, who owns it, how it is obtained.
2. **Coverage:** period, entities and what is missing at the edges.
3. **Granularity:** one row is what (a sale, a line, a day)?
4. **Quality:** missing, duplicated, implausible and sentinel values, labelled with the [missing-data vocabulary](missing-data-vocabulary.md).
5. **Personal data:** which columns identify a person, and the rule that applies (section 4).

If no scope depends on data, one line records the skip.

## 2. `data-model.md` (Phase 3)

`/speckit-plan` writes one `data-model.md` per feature. For a data feature it holds:

- **Layers:** raw (as received, read-only), structured (typed and cleaned), model series (what a model reads), synthetic (generated, never mixed with real data).
- **Data dictionary:** per field, the meaning, type, unit, source and personal-data class.
- **Lineage:** per derived table, its source tables, the transformation and the code that produces it.
- **Synthetic marking:** every synthetic row carries `is_synthetic = true`, so a figure can never be read as real.

## 3. Data-quality contract

Say how ingestion is verified before any analysis. When the source system prints its own totals (a report, a subtotal), those are the expected result: reconcile against them and stop if they do not match.

## 4. Privacy step before any LLM

Before personal data reaches a model, a deterministic step removes or replaces the identifying fields, and an automated check fails if a known name or a detectable identifier (document numbers, emails, phones) is left over. The model sees codes, not people. The step is code, run on every load, never a prompt. Free-text columns stay out by default; when the task needs them, record the redaction step and the privacy risk that remains, because no check can promise that prose holds no name.

- **Anonymization** removes the link to the person for good. Under many privacy laws (the GDPR and the Brazilian LGPD, for example), data that cannot reasonably be traced back to a person falls outside personal data, with local exceptions such as profiling; check the law that applies.
- **Pseudonymization** replaces the identifier with a code and keeps the key apart. The data is still personal data; the key lives outside version control (`secrets/`).

Choose which one applies per source and record it in the data dictionary. Whether a privacy law or a sector rule applies at all, and what reopens the question when it does not, is the compliance check of roadmap Phase 1 Activity 10c, recorded in the PRD; this step is how personal data is anonymized or pseudonymized before it reaches a model, whatever that check found.

## 5. Model acceptance

A model is accepted only against a baseline: the one the business already uses (for example, "the same weekday last week"), or a simple heuristic when there is none. It is evaluated on data it never saw: for time-ordered data the test period comes after the training period, never shuffled in; for other data a separate split with no entity in both parts. An optional pre-registered forecast is committed and tagged before the period it predicts, so the result cannot be adjusted afterwards. Report the metric, the baseline's metric, n and the interval.

## 6. Evaluation set for an LLM component

When an LLM generates code or text, its output needs a deterministic check: a golden set of inputs with known answers, or a property the data itself verifies (a total that must match). One rule holds throughout: **the LLM never computes a number.** A script computes it, and the model describes it.

## 7. Leakage means two things

In machine learning, leakage is test information reaching training. In privacy, leakage is personal data reaching a place it must not. Use the words apart.

## 8. Definition of Done for a data feature

On top of the seeded list in `governance.md`, each item that matches the feature: when personal data reaches a model, the privacy step ran and its check passed first; each LLM component has an evaluation set scored by a deterministic check; each predictive model reports its metric against the baseline.
