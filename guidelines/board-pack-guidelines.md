---
title: "Board Pack Guidelines"
doc_type: "Guidelines Module"
version: "0.1.0"
date: "2026-12-19"
lang: "en-US"
frontmatter_contract: "required"
owner: "Periodic board and investor update pack contract"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
---

# Board Pack Guidelines

A board pack is the periodic update an operator sends to a board or investors. It is a view over one
`continuity_id@revision` of the [Venture Record](./pd-bp-fm-guidelines.md#scope--ownership), in the
same family as the [pitch deck](./pitch-deck-guidelines.md#scope--ownership) and the
[business plan](./business-plan-guidelines.md#scope--ownership). It is not the task kanban board.
It adds no claim, number or record the Venture Record lacks. This module fixes only the choices
no existing tool makes. Everything else is a link to its owner.

## What This Module Owns

| Choice | Rule |
|---|---|
| Period and cut-off | One pack per period per `continuity_id@revision`. State the period, the cut-off date and the prior pack's revision. The frozen forecast is that Git revision, never a copy. |
| KPI selection | Fix a short KPI set before the period starts. Name each by its HL-id or E-id. A KPI added later carries a recorded reason. |
| Materiality | State the variance threshold before the period. Variances under it are not narrated. Variances over it cite a driver or an E-id. |
| Asks and decisions | Each ask states the decision, its owner, the decide-by date and the default if nobody decides. Use the fields of [The Ask](./pitch-deck-guidelines.md#the-ask). |
| Decisions log | A view. Each row points to a [Pivot-or-Persevere Record](./lean-startup-guidelines.md#pivot-or-persevere-record) entry or an ADR, and adds only the board's status (approved, deferred, declined) and its date. |
| Send authorization | Follow step 4 of the [Projection Contract](./pd-bp-fm-guidelines.md#projection-contract). Record what happened in the [Delivery & Outcome Log](./pitch-deck-guidelines.md#delivery--outcome-log). |

## What This Module Links

Each pack section cites the owner below. Every number in a pack cites an HL-id or E-id.

| Pack section | Owner |
|---|---|
| Cover row | [Venture Snapshot](./prd-tad-adr-mvp-gtm-templates.md#venture-snapshot) |
| KPIs, actual against target | [Operating Plan Use](./business-plan-guidelines.md#operating-plan-use), [Metrics That Decide](./lean-startup-guidelines.md#metrics-that-decide), [Innovation Accounting](./lean-startup-guidelines.md#innovation-accounting) |
| Variance against plan | [Actuals, Variance and Re-forecast](./financial-model-guidelines.md#actuals-variance-and-re-forecast) |
| Headline numbers and runway | [Headline Register](./financial-model-guidelines.md#headline-register), [Statements](./pd-bp-fm-guidelines.md#statements) |
| Scenarios | [Scenario Set](./pd-bp-fm-guidelines.md#scenario-set) |
| Learning and pivots | [Hypothesis Register](./lean-startup-guidelines.md#hypothesis-register), [Pivot-or-Persevere Record](./lean-startup-guidelines.md#pivot-or-persevere-record) |
| Risks | [Risk Presentation](./business-plan-guidelines.md#risk-presentation) |
| Spend and ADLC cost | [ADLC Cost Ledger](./pd-bp-fm-guidelines.md#adlc-cost-ledger) |
| Delivery and outcome of the send | [Delivery & Outcome Log](./pitch-deck-guidelines.md#delivery--outcome-log) |
| Board cycles | [PAG-065](./prd-tad-adr-mvp-gtm-guidelines.md#roadmap) |

## Safeguards by Reference

This module restates none of these. A pack that cannot meet one is not sent.

- Spending caps and evidence before spending: [Experiment Design](./lean-startup-guidelines.md#experiment-design),
  [Free-core and cost classification](./pd-bp-fm-guidelines.md#free-core-and-cost-classification) and the
  [Mantra](./lean-startup-guidelines.md#mantra-application) on what proves a first dollar.
- Spend caps and other controls enforced by the tools that own them and verified there:
  [PAG-090](./prd-tad-adr-mvp-gtm-guidelines.md#agent-harness--git-seam).
- Independent evaluation, [PAG-095](./prd-tad-adr-mvp-gtm-guidelines.md#autonomous-implementation-verification), and checks
  that rerun on the reviewed head, [PAG-089](./prd-tad-adr-mvp-gtm-guidelines.md#agent-harness--git-seam).
- A recorded operator decision before any send, naming the exact audience and effect per step 4 of the
  [Projection Contract](./pd-bp-fm-guidelines.md#projection-contract) and
  [PAG-083](./prd-tad-adr-mvp-gtm-guidelines.md#lane-topology--deploy-boundary).

## Must Not

Add a finding type, a frontmatter key, a KPI catalog, statement templates, a cost definition, a second
runway definition, or a record id with its own prefix.
