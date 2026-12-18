---
title: "Value-proposition method"
doc_type: product-doc
description: "How to test, in Phase 1 Activity 12, whether a pain is strong enough to make someone adopt a product: the minimum viable segment, the four Us with evidence, before and after with gain divided by adoption effort, and the whole product. The result lives in the PRD's value-proposition section; no new artifact."
status: active
version: "1.0"
created: 2026-12-18
updated: 2026-12-18
language: en
id: value-proposition-method
tags: [reference, discovery, value-proposition, adoption]
owner: Alexandre Clemente
related: [roadmap, go-to-market, discovery-kit]
---

# Value-proposition method

Phase 1 Activity 12 asks for the initial value proposition. This is how to produce one that survives contact with a buyer. The lecture's claim is that products fail mostly because the problem is not painful enough to beat the customer's habit, not because the build was poor (Michael Skok, Harvard Innovation Labs value-proposition lecture, known here through a human-made summary, not watched by the agent). The result goes into the PRD's value-proposition section. `docs/strategy/go-to-market.md` later sharpens it into a positioning statement and assumes this work was done.

## 1. Minimum viable segment

Name the smallest group that shares the same need, and start with it. When the user and the payer differ, start with the user: they decide whether the product is used.

## 2. Qualify the pain with the four Us

One line per U, each with its evidence (an interview, a measurement, a dated source). An opinion is not evidence.

| U | Test | Ask |
| --- | --- | --- |
| Unworkable | The current way causes serious loss | What does it cost when it goes wrong? |
| Unavoidable | Law, regulation or the market forces a solution | What happens if nothing changes? |
| Urgent | It is at the top of the list now | "What is your number-one priority tomorrow morning?" |
| Underserved | Few solutions, or none that fit | What do you use today, and why is it not enough? |

A U without evidence is an open question for the next interview, not a finding.

## 3. Before and after, gain divided by adoption effort

Write the situation before and after in one sentence each. Then compare the gain with the effort to adopt. Effort is not only price: it includes finding the product, trying it, buying, integrating, training and the perceived risk of switching. A ratio of about 10 to 1 in favour of the gain is a rule of thumb for business-to-business products. It is a rule of thumb, not a measured threshold. Interview question: "what are all the reasons you would NOT adopt this?"

## 4. Whole product

List what the value needs from outside the product (a payment terminal, invoicing, connectivity, a person who does a step by hand). Keep the list in the PRD's value-proposition section and link to it from the Activity 10 verdict in `build-vs-buy.md`: a missing external dependency can make an otherwise sound verdict useless.

## What this changes in the template

- Phase 1 Activity 12 points here.
- Phase 1's Done criteria require every U the PRD claims to cite evidence; a U without evidence is marked open, not claimed.
- The PRD's value-proposition section holds the result, and `go-to-market.md` cites this file.
