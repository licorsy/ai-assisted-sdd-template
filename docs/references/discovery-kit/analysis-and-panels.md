---
title: "Discovery Kit: analysis and panels"
doc_type: product-doc
description: "The four-analysis ladder (descriptive, diagnostic, predictive, prescriptive) with its default stopping point, one panel per stage with a plain-language help on every metric, the descriptive checklist and steps, and the shape of a printable one-page panel for the owner."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: discovery-kit-analysis-and-panels
tags: [reference, discovery, analysis, dashboard, reporting]
owner: Alexandre Clemente
related: [discovery-kit, missing-data-vocabulary]
---

# Analysis and panels

## 1. The ladder

**Descriptive** (what happened), **diagnostic** (why, and how much is lost), **predictive** (what will happen) and **prescriptive** (what to do, by scenario). **Default stopping point for a small business: diagnostic.** Predictive needs enough clean history and a brief that asks for a forecast; the engagement frame (roadmap Activity 1a) says where to stop.

## 2. One panel per stage

Data engineering and safety; cleaning and quality; descriptive; diagnostic; predictive; prescriptive; executive report with the action plan. Each panel answers one question and carries the statistics, the charts and **conclusions in plain language for someone who does not know statistics**.

- **A help ("?") on every metric:** in short; how it was obtained; a rule of thumb; what to do. Also the value read in the period, the confidence in the number (measured, estimated or range), a concrete action in money or units, and a colour band only when there is a citable rule.
- **Two audiences, one standard.** Panels for peers and examiners carry an achievement card: what it is, what happened against a comparison, the probable reason with confidence and n, what to do. The **owner's page** has no statistical term, one sentence per view ("you lost about X in {month} because {item} ran out"), round numbers, actions in units and money, and the confidence in plain words.

## 3. Descriptive analysis

**Checklist:** provenance and scope; quality before analysis; summary measures per numeric variable; distribution; relations between variables, with the caveat that correlation is not cause; time and seasonality; a plain-words reading of each result ("what does this result show?"); limitations and the question that passes to the diagnostic.

**Steps:**

1. Write the question and the cut (period, place, unit of analysis) before opening the data.
2. Reconcile the table against the source's total and stop if it does not match.
3. Run the summary measures per variable and per group the question asks for.
4. Look at the distribution before comparing means; if it is skewed or has two groups, use the median and separate the groups.
5. Cross the variables the question links.
6. For each result, write what it means and what it does not.
7. Build the panel only with what answers the question; the rest stays in the report.

## 4. Printable one-page panel

A one-page decision summary for the owner, printed, not a monitor.

- A **title that says what the panel answers**, with period, cut and extraction date.
- A strip of **three to five key numbers**, each with unit and comparison.
- **Three to six charts**, each titled as a conclusion, not as a variable name.
- Little ink that does not inform: no 3D, no heavy grid.
- A **footer** with the source, what was left out, and what is estimate versus measure.
- **No person's name:** employees appear as codes, signed accounts only as a value.

Format: HTML that prints to PDF; A4 landscape with 10 to 15 mm margins set in `@page`; vector or high-resolution charts; do not rely on colour alone, since the paper copy may be black and white; interactive in the HTML, static in the PDF, and every chart readable without interaction; text contrast of at least 4.5:1.
