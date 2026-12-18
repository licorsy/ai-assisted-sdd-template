---
title: "Discovery Kit: interview and visit"
doc_type: product-doc
description: "Reusable shapes for the field work of a client discovery: the data request list, the interview protocol (by episode, five blocks), the visit minutes with the field-actions series and the After Action Review, the field guide for the flows, and the third-party questionnaire. Business-agnostic."
status: active
version: "1.0"
created: 2026-12-17
updated: 2026-12-17
language: en
id: discovery-kit-interview-and-visit
tags: [reference, discovery, interview, field-work]
owner: Alexandre Clemente
related: [discovery-kit, operation-manual]
---

# Interview and visit

## 1. Data request list

Ask the client in one message, with format and period, so the same list serves the next client:

1. the core transaction log, by day, hour and item or case, for the longest period the system gives;
2. exceptions and reversals (cancellations, discounts, write-offs), if the system separates them;
3. activity by person or role (the person becomes a code before any analysis);
4. cost totals by main category for the period, from summary reports or accounting exports (raw invoices only if the consent form or an addendum covers them);
5. the calendar of special events or peak periods, with date, volume and what was sold;
6. the price list and the unit cost or bill of materials of the main items.

Check live in the client's system: whether reports come per item and not only as a day total; whether tables or orders have open and close times; whether inventory, cost or payables modules exist even if unused; the export formats and whether there is an API; who the vendor is.

## 2. Interview protocol

About 40 minutes. Ask by episode ("the last time that..."), never by opinion ("do you think..."). Ask only what has not been answered yet: read the earlier answers first.

- **A. Business and revenue.** What each line of business contributes to revenue and profit; which days and hours carry the revenue and which only pay the bills; what changes on a special day and what goes out of control; the single problem to solve in 60 days.
- **B. Costs, purchases and margin** (everything ESTIMATED from the owner's memory). Spend per week or month on inputs; the most expensive or critical inputs and how quantity and timing are decided; which items give most profit and which sell well with little margin; where money is lost (waste, rework, reversals, discounts, emergency purchases, surplus).
- **C. Routine, culture and adoption.** Which tasks only work with the owner present; what was tried and abandoned and why; what would make the owner or the team **not** adopt a simple weekly count or a standard; how much time and money per week can go to improvements.
- **D. Cost of the pain and the test.** Time per week spent on the recurring task; what the owner estimates is lost; whether they would try a suggested routine for 2 to 4 weeks and record what actually happened.
- **E. Authorization.** Whether data may be used without the business or the people being named, with the consent form (see [consent-and-data-handling.md](consent-and-data-handling.md)).

## 3. Visit minutes

Filled in **the same day**, outside git, because it holds business data. People appear only by role. It is the evidence of the collection.

```markdown
# Visit minutes - YYYY-MM-DD

- Duration: __ min · Present: the owner and the consultant (+ role of anyone else)
- Consent signed: yes/no · Options checked: ___
- Recording: yes/no · Audio deleted on: YYYY-MM-DD

## Before (written the day before)
- 3 questions about past facts ("the last time X ran out, what did you do?", not "do you think...")
- 1 measurement to ask for (weigh or count a sample of one item):
- If the answer is vague or "not now", then: ___

## Opening (open answers, in the owner's words)

## Answers
| No. | Option | "Other", in the owner's words | Note |

## What changes in the analysis
| Answer | Effect (hypothesis, spec or parameter) |

## Contradictions with what was already known

## Checks in the system
| Item | Done? | Exported file (name and period) |

## Field actions
| Questions asked | Measurements requested | Measurements done | Refused or postponed |

## AAR (After Action Review)
- Expected:
- What happened:
- Why the difference:
- What changes next visit:

## Next steps
```

Keep the **field-actions row as a series**, one line per visit. There is no target at the start; the series shows whether the field posture is rising. A visit with 0 measurements requested is the signal to revise the "Before" of the next one.

## 4. Field guide for the flows

Decompose the business into flows and, in each, observe what happens, not what is said. Compare an ordinary day with a peak day, and what the owner intends with what happens.

| Column | Content |
| --- | --- |
| Flow | the flow's name (the list depends on the sector; the columns do not) |
| What to observe | who starts it, how it is checked, who departs from the rule, peak versus ordinary day, **hand-offs between people and waiting times** |
| Evidence | documents of the week, a sample count or measurement, timestamps of delays |
| Loss signals | duplicate purchase, emergency purchase at a premium price, variation between people doing the same task, reversal after delivery, a difference between counted and recorded values that nobody investigates |

A measurement is a **sample** with an estimated or example value, labelled as such. A one-page SIPOC (suppliers, inputs, process, outputs, customers) with the owner, about 30 minutes, defines a flow's boundary before anything deeper; draw a service blueprint only for the flow that breaks.

## 5. Third-party questionnaire

When the owner's figures come from memory, a third party (accountant, bookkeeper) can give real monthly totals. Conditions: the owner authorizes the contact, preferably in the owner's own message; an addendum to the consent form covers the data category.

Ask for **monthly totals by category, never the document and never an individual's pay**: the tax rate actually paid and the regime it falls in; payment-processing fees and settlement terms; fixed expenses by category (for example rent, utilities, staff total, services, loans); the total purchased per category; whether an income statement or trial balance exists. For each question, state beforehand which estimate its answer replaces.
