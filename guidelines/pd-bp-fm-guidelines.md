---
title: "Pitch Deck, Business Plan & Financial Model Module"
doc_type: "Guidelines Module"
version: "2.3.0"
date: "2026-12-31"
lang: "en-US"
frontmatter_contract: "required"
owner: "Projection and ADLC cost ledger contract"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
parent: "PRD, TAD & ADR Guidelines"
parent_version: "3.6.0"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Pitch Deck, Business Plan & Financial Model Module

## Scope & Ownership

Start with the decision and its audience. Use the smallest view that answers it. A first payment calls for a delivery, contribution and cash review. Prepare a full deck, plan or model only when the decision needs one.

The [five section roles](./prd-tad-adr-mvp-gtm-planning-record.md#unified-artifact-composition) own requirements, decisions and inputs. This module owns audience views and the [cost ledger](#adlc-cost-ledger). Use the parent's labels, Rule IDs and findings. [ADLC](./adlc-guidelines.md) owns execution facts.
## Projection Contract

| Projection | Consumes | Adds | Never adds |
|---|---|---|---|
| Pitch Deck | PRD pain, MVP Demo Skeleton, GTM path, rungs, model headlines, Roadmap, RAO team | Ordering, time bounds, the ask | A capability, metric, or number absent from the artifact |
| Business Plan | All five roles, ADR records, Roadmap, Lane Topology, RAO, open findings | Arrangement of sourced market, acquisition, legal/IP and capital records | A requirement or decision first stated here |
| Financial Model | GTM streams, TAD budgets and TCO, Roadmap, ADLC receipts, WTP evidence | Computed statements, scenarios, runway and sensitivity from owned assumptions | Unlabelled forecasts or cash receipts presented as recognized revenue |

Use the existing [coverage record](./prd-tad-adr-mvp-gtm-guidelines.md#from-0-to-1-coverage-contract) and [lifecycle map](./prd-tad-adr-mvp-gtm-process-flows.md#end-to-end-lifecycle-map).

1. Bind each view to `continuity_id@revision` in frontmatter. Cite each claim, input and formula. Label assumptions and forecasts. Correct missing inputs at their owner (`artifact-naming-noncompliant`, `pitch-claim-unsourced`).
2. When the revision changes, reconcile inputs before use. Regenerate the requested view and recheck changed claims. Keep other views marked stale until reconciled. Only dependent decisions wait (`stale-evidence`).
3. Keep views separately loadable within the parent's budget (`cid-density-violation`). For agent work use the [existing harness](./prd-tad-adr-mvp-gtm-economics.md#ai-native-harness-pattern), time, token and iteration limits, independent checks and cost receipts (`unbounded-loop`, `adlc-cost-unledgered`).
4. Record approval for the exact audience and effect. Sending, presenting, uploading or publishing crosses a boundary and goes only through a named [Deploy Boundary](./prd-tad-adr-mvp-gtm-readiness.md#lane-topology--deploy-boundary) (`deploy-boundary-breach`, `ungated-promotion`). Contact, recruitment and charges are irreversible commitments under [ADLC permissions](./adlc-guidelines.md#tool-permission--blast-radius) (`human-gate-unstated`).

---
## Pitch Deck

A pitch deck is the Demo Skeleton's beat table extended to an audience with a decision to make.
This section owns what a deck covers; the [Pitch Deck Guidelines](./pitch-deck-guidelines.md) own how
it is ordered, timed, composed, rendered, delivered and learned from.

### Slide Register

```markdown
| # | Slide role | Projects | Evidence status | Bound |
|---|---|---|---|---|
| 1 | Problem | PRD Pain-Point Mapping `[P-id]` | `unvalidated` \| `demand-proven` | [s] |
| 2 | Who pays | GTM payer segment, WTP evidence | `unvalidated` \| `demand-validated` | [s] |
| 3 | Market | Business Plan sizing (two methods, reconciled) | cited | [s] |
| 4 | Solution | MVP slice, Domain-Object Rubric current level | derived rung | [s] |
| 5 | Reveal | Demo Skeleton Reveal beat, VCC `[id]` | Evidence Reference | [s] |
| 6 | Why now | ADR selection record, Roadmap trigger | recorded decision | [s] |
| 7 | Why us / team | Division of Work reuse, Role—Action—Outcome | recorded | [s] |
| 8 | Competition | GTM buyer alternatives and differentiation | dated comparison evidence | [s] |
| 9 | Traction | Collected cash, recognized revenue, cohort retention; mechanism / demand labels | dated evidence, period and denominator | [s] |
| 10 | Economics | Model headlines: price, margin, LTV:CAC, payback, runway | assumption register | [s] |
| 11 | Roadmap | Board cycles ([PAG-065](./prd-tad-adr-mvp-gtm-guidelines.md)) with prerequisites | recorded | [s] |
| 12 | Ask | Instrument, amount, use-of-funds, capitalization if equity | stated | [s] |
```

**Directives**:
- Carry a Slide Register with one row per slide, each naming what it projects, its evidence status, and a bound; a slide with no row or bound is `missing-demo-beat`
- Bound total speaking time; forbid a deck whose bounds sum past the stated budget
- Anchor the Reveal slide to the MVP Demo Skeleton's Reveal beat and its VCC — `pitch-claim-unsourced`
- Present traction with cohort, period, denominator and actual/forecast labels. Separate users, pilots, signed orders, recognized revenue and collected cash — `revenue-recognized-unpaid`
- State one ask tied to named board cycles, use-of-funds rows, and capitalization when the instrument is equity — `pitch-claim-unsourced`
- Keep contextual competitor, platform or vendor observations under a "reference implementation" label with scope, date and source; universal requirements stay functional and imply no provider preference — `vendor-coupling`
- Declare audience, decision sought, deck revision and presentation time; a customer ask can be a paid pilot or next meeting, and a bootstrapped plan can state no external funding is sought.
- The twelve roles are coverage obligations, not a fixed slide count: combine roles for a short deck, keeping every role in the Slide Register; put supporting calculations and risks in a cited appendix.

---

## Business Plan

A business plan is the joined artifact read as an operating system for one segment.
This section owns what a plan covers; the [Business Plan Guidelines](./business-plan-guidelines.md) own how
it is scoped, ordered, written, reconciled, reviewed, delivered and operated.

### Section Contract

| Section | Projects | Module-specific obligation |
|---|---|---|
| Executive summary | Overview, GTM stream, model headlines | One page; every sentence cites a later section |
| Segment & problem | PRD Pain-Point Mapping | One primary segment; others `Won't (this increment)` |
| Offer & MVP | MVP slice, Domain-Object Rubric | Current rung from Evidence References only |
| Market sizing | GTM payer segment | Two independent methods, both cited |
| Competition & positioning | GTM buyer alternatives; ADR technical choices | Current workaround, direct/indirect substitutes, switching costs, dated evidence; separate technical ranking |
| Go-to-market & acquisition | GTM ranking, Roadmap | Streams in time-to-first-dollar order; named channels |
| Operations | TAD service model, Lane Topology, ADLC budgets | Fulfilment, support, capacity, suppliers, incidents, continuity and authorized boundaries |
| Team & hiring | Role—Action—Outcome, headcount plan | Roles by function; Evaluator is a mechanism, never a person |
| Legal, IP, regulatory | TAD constraints, ADRs | Jurisdiction, entity, IP/license, privacy/data, contracts, tax and sector duties; evidence or review owner |
| Capitalization | Financial Model cap rows | Instrument, outstanding claims, dilution of the ask |
| Risks | Business risks, open findings, unresolved rubric gaps, `unverified` grounding | Each risk cites evidence and owner; finding type when applicable |
| Milestones & KPIs | Roadmap, Readiness Ladder, success metrics | A milestone claims a rung only with its Evidence Reference |

**Market sizing method**:

```markdown
| Method | Population source | Filter chain | Result | Cited |
|---|---|---|---|---|
| Top-down | [named external source, date] | [segment filters] | [n units / currency] | [ref] |
| Bottom-up | [observed reachable accounts or channel capacity] | [conversion assumptions from register] | [n units / currency] | [ref] |
| Reconciliation | — | ratio and stated explanation of the gap | — | — |
```

**Directives**:
- Size the market by at least two independent methods, each with a cited population source and its date, and reconcile the gap. A range, average or consensus across published estimates is one method; name any estimate it leaves out and why — `market-size-single-method`
- Include the open finding set in the broader business risk register; cite evidence and owner for each risk, and its finding type when applicable. A known open `blocker` omitted from risks is `roadmap-scope-silently-dropped`
- State every milestone's rung from Evidence References — `unproven-claim`
- Bind delivery/support operations to TAD capacity, the recorded lane topology and ADLC budgets — `gate-order-drift`
- Compare buyer alternatives in GTM and implementation alternatives in ADR; preserve the parent's reference-implementation label for named examples — `pitch-claim-unsourced`
- State applicable legal, IP and regulatory obligations, owner and review evidence; unknown applicability remains unresolved. Use `not-applicable` only with rationale and reviewer; a roadmap deferral cannot waive an obligation.
- State capitalization whenever an equity ask exists; otherwise `financial-assumption-unsourced`

### Market, acquisition and operating detail

- Define TAM (total addressable), SAM (serviceable under the chosen scope) and SOM (obtainable within
  the stated horizon). Keep geography, year, currency, customer count and spend unit consistent.
  Bottom-up SOM is constrained by reachable prospects, conversion, sales cycle and delivery capacity;
  a chosen market-share percentage is an assumption, not proof. Label unavailable research explicitly.
- For each channel, state source audience → qualified lead → offer → paid conversion → activation →
  retained cohort, with denominator, window, owner and cost. Include onboarding, distribution,
  partnerships, sales motion and support/refund handling as applicable.
- Experiment fields, order and decision record live in the [Experiment Design](./lean-startup-guidelines.md#experiment-design). Small samples remain uncertain; paid conversion and repeat use remain separate observations.
- Link delivery capacity, operator time and hiring triggers to model volumes. Cover data retention,
  export/deletion, access, incidents, backup/restore and supplier exit through the existing TAD owners.
- Expand risks beyond open findings: demand, concentration, channel, capacity, cash, security, legal
  and dependency risks each have likelihood/impact, trigger, mitigation, contingency and owner. These
  business risks need no fabricated conformance violation; map actual violations to the finding set.

---

## Financial Model

A financial model is the artifact's numbers under stated assumptions. Inputs are an evidence record;
outputs are statements and scenarios. The ADLC Cost Ledger makes the operating cost of an agent-run
pipeline visible rather than assumed. This section owns what a model contains; the
[Financial Model Guidelines](./financial-model-guidelines.md) own how it is structured, built, checked,
published and operated against actuals.

### Measurement basis and horizon

Declare country, currency, FX date if used, financial-year end, business time zone, period cadence, opening
balances, model horizon, accounting basis, actuals cut-off and source revision. Resolve quarters and
year-to-date from the declared financial-year end, and assign each transaction to a date in the business
time zone. Show monthly cash for at least the first 12 months; extend through
the next funding/viability milestone and justify the later cadence. This is a planning model, not a
jurisdiction-independent accounting policy.

When a dated payment such as payroll is at risk, add a 90-day view beside the monthly plan: the opening
balance and its date, receipts and payments by due date, and the lowest balance reached. Keep its low
figure at or below the expected one, also when net cash is negative. It does not replace the Downside scenario.

Keep **bookings**, **billings**, **recognized revenue**, **collected cash**, **refunds** and **taxes
collected for others** on distinct rows. Forecasts never become actuals because a scenario was accepted.
State the recognition policy and delivery/performance evidence; prepaid cash may remain a liability,
and earned invoiced revenue may be receivable. First-dollar validation requires actual net customer
payment evidence, excluding financing, internal transfers and test payments. Preserve the existing
`revenue-recognized-unpaid` finding name for unsupported revenue/cash or traction claims; it does not
prohibit a properly supported accrual receivable.

### Operating Evidence Intake

Quotes, payments, ledgers, sales pipelines, ad accounts and periodic business reports supply evidence for
this record. Enter each item once, in the row it supports.

| Item received | Record as | Never as |
|---|---|---|
| Accepted quote or signed order | Signed order (booking) | Recognized revenue or collected cash |
| Deposit or prepayment received | Collected cash and a customer advance until delivery | Revenue without delivery evidence |
| Quote won or lost, with its price and reason | Willingness-to-pay evidence in GTM, with count and period | Proven demand from one result |
| Payout or settlement total | Collected cash, with fees, refunds and taxes collected for others on their own rows | Recognized revenue |
| Unpaid invoices by age | Receivables, and an observed input for collection lag | Collected cash |
| Open pipeline value | Forecast input, `unverified` | Signed orders |
| Revenue claimed by an ad account | The account's claim, `unverified` | Collected cash, or proof that the spend paid back |
| Status colour or default threshold | A prompt to review | Evidence of viability |

**Directives**:
- Record the source, period, cut-off and currency of every figure. Take each total from one named source, so a sale seen in a shop, a processor and a ledger counts once — `financial-assumption-unsourced`
- Label partial periods, shortened lists and figures a source could not supply. They stay unknown under [Input Provenance](./financial-model-guidelines.md#input-provenance) — `financial-assumption-unsourced`
- Divide only by a base the numerator can affect. Compare ad spend with sales from the channel it reached, and judge the result on contribution, not revenue: three of revenue per one of spend loses money at a 25% margin — `financial-assumption-unsourced`
- Treat a periodic owner report as an internal view. A version for a board or investor follows the [Board Pack Guidelines](./board-pack-guidelines.md) and step 4 of the [Projection Contract](#projection-contract) — `ungated-promotion`
- Keep customer names, quotes and ledgers in private storage outside any published repository, and cite them by Evidence Reference under [Metrics That Decide](./lean-startup-guidelines.md#metrics-that-decide) — `deploy-boundary-breach`

### Assumption Register

```markdown
| ID | Assumption | Value | Unit | Source | Disposition | Dated | Drives |
|---|---|---|---|---|---|---|---|
| A1 | [price per unit] | [n] | [currency/unit] | [GTM stream, WTP evidence] | confirmed \| unverified | YYYY-MM-DD | revenue |
| A2 | [token cost per served unit] | [n] | [currency/unit] | [harness cost log, TAD token budget] | confirmed \| unverified | YYYY-MM-DD | COGS |
| A3 | [conversion at first-dollar step] | [n] | ratio | [GTM learn-loop] | confirmed \| unverified | YYYY-MM-DD | volume |
| A4 | [gross retention / churn] | [n] | ratio | [observed or unverified] | confirmed \| unverified | YYYY-MM-DD | LTV |
```

For each input also record owner, applicable segment/cohort, actual vs forecast, low/base/high values,
refresh trigger and dependent formula IDs. Tag each Source as `observed`, `quoted` or `estimated`. `confirmed` means supported for that scope and date; it does
not convert a forecast into an observed outcome. Missing inputs stay unknown, never silently zero.
Recompute any derived figure received from outside (a quote, grant budget or term sheet) from its base inputs; record `source says X, recomputed Y` and use Y.

### Driver schedule

Carry cohort, demand-to-delivery, revenue-to-cash, cost-and-capacity and working-capital schedules. Each bridge reconciles (opening active + new + reactivated − churned = closing active; units × net price under the stated recognition, plus collection lag, receivables, prepayments and refunds, = cash).

### Unit Economics

```markdown
| Row | Formula | Source assumptions |
|---|---|---|
| Price per unit | A1 | A1 |
| COGS per unit | attributable serving infra + serving tokens + settlement + variable fulfilment/support | A2, allocated cost rows |
| Gross margin | (price − COGS) / price | A1, allocated serving costs |
| Contribution per unit | net price − all variable costs, each allocated once | selling + serving + fulfilment costs |
| CAC | attributable acquisition spend / new paying customers in the matching cohort/window | A3, GTM channel |
| LTV | cohort contribution over a stated horizon; steady-state shortcut only with supported retention | A1, A2, A4 |
| LTV:CAC | LTV / CAC | |
| Payback (months) | first month cumulative cohort contribution covers CAC; constant-cost shortcut only when justified | cohort schedule |
| Contribution after allocated ADLC cost | contribution − ADLC cost not already included above | ADLC allocation, no double count |
```

### Statements

```markdown
## Income statement (period [YYYY-MM])
| Line | Value | Source |
|---|---|---|
| Recognized revenue (actual / forecast separate) | | recognition policy + delivered units / assumptions |
| COGS (incl. token cost) | | A2, TCO |
| Gross profit | | |
| Operating expense (people, tools, ADLC ledger) | | headcount, TCO, ledger |
| Operating result | | gross profit − operating expense |
| Net result | | operating result + other income − interest − tax |

## Cash flow (period [YYYY-MM])
| Line | Value | Source |
|---|---|---|
| Operating cash | | customer collections − operating payments − taxes; reconcile net result + noncash + working capital |
| Investing cash | | capitalized spend |
| Financing cash | | capitalization / ask |
| Net change | | |
| Ending cash | | opening cash + net change |
| Runway (months) | name both: cash / net burn when burn is positive, and the first forecast period below the stated cash floor | scenario cash schedule |

## Balance sheet
| Line | Value | Source |
|---|---|---|
| Assets | | cash + receivables + inventory + net fixed assets, as applicable |
| Liabilities | | payables + deferred revenue + debt + taxes due, as applicable |
| Equity | | opening equity + contributions + net result − distributions |
| Balance check | 0 | assets − liabilities − equity |

A discovery sketch may defer statements with an owner and trigger, but cannot claim a complete financial
model. Pre-revenue status alone does not remove opening cash, founder capital or other balances.
```

Net burn is operating burn plus capital spend, before financing. The first runway form is the one computed in agentic-commerce-os `public/local-first/planning-model.js`; the second is the stricter bound when a floor is set. A runway figure from any other source names its formula before use.

### Use of funds and capitalization

```markdown
| Use | Amount | Board cycle | Check |
|---|---|---|---|
| [named work] | [currency] | [cycle] | [named check] |

| Claim | Instrument | Outstanding | Dilution of this ask |
|---|---|---|---|
| [holder function] | [equity / debt / grant / none] | [n] | [ratio or n/a] |
```

Roadmap phases are board cycles (PRD PAG-065). Record each spend decision with its expected metric, a review date and, when postponed, `defer` with a trigger date and owner. At the review date compare expected with actual, judging the decision apart from the outcome.

### Valuation

Add a valuation only when a named decision needs one, such as an equity ask, a purchase or a sale. Treat it as a scenario calculation from registered assumptions.

- Register the discount rate, the growth after the horizon and the end value with A-ids, sources and low, base and high values — `financial-assumption-unsourced`
- State the discount rate and its period beside every present value, and the share of the total that comes from the end value — `financial-assumption-unsourced`
- Show the range across the Scenario Set, never one figure alone — `scenario-set-incomplete`
- Name the reviewer before it reaches an audience. It is a calculation, not a price, an offer or advice — `human-gate-unstated`

### ADLC Cost Ledger

**Status:** specified; receipts are not yet linked and development cost is unmetered for pilot rows (agentic-os `guides/COSTS.md:33-40`). Treat every ledger figure as `unknown` until a receipt supports it.

Record each incurred event once, including discovery, failed attempts, abandoned work, maintenance and recovery. Use the receipt or event ID, repository, revision, task, attempt, period, cost class, unit, actual or estimate and allocation. A missing measurement stays unknown. A zero cash charge can still consume time and quota.

| Measure | Source | Counting rule |
|---|---|---|
| Active minutes | Operator and task records | Include recovery once. Separate elapsed wait and imputed labor. |
| Tokens | Harness usage | Include instruction load. Attribute development and customer serving separately. |
| CI minutes | Run, job and attempt | Count execution once per job attempt. Separate queue and approval waits. |
| Cash fees | Provider receipts and TCO inputs | Keep deployment models separate. Reconcile bills. |
| Avoidable delay | Blocked verdict and recovery record | Label estimates. Exclude overlapping recovery from additive totals. |

Shared cost allocations must sum to the original amount.
### Scenario Set

```markdown
| Scenario | Changed assumptions | Revenue / collected cash | Monthly burn | Runway (months) | Break-even month |
|---|---|---|---|---|---|
| Base | none | | | | |
| Downside | [A-ids and values] | | | | |
| Upside | [A-ids and values] | | | | |
```

**Directives**:
- Register every model input with value, unit, source, disposition, and date — `financial-assumption-unsourced`; an `unverified` input driving a headline row is labelled on that row
- Separate actuals, forecasts, recognized revenue and collected cash, with reconciliation and payment evidence for first-dollar claims — `revenue-recognized-unpaid`
- Carry serving-token costs in COGS; classify development/research tokens by the stated accounting policy, without charging them again as serving costs — `missing-economics-metric`
- Carry TCO per deployment model as separate rows — `blended-deployment-tco`
- Produce linked income, cash-flow and balance-sheet statements with reconciled periods and opening balances; mark discovery deferrals incomplete — `scenario-set-incomplete`
- Include LTV and LTV:CAC rows when CAC is stated; label insufficient retention data `unverified` and zero-denominator results undefined rather than inventing ratios — `financial-assumption-unsourced`
- Ledger ADLC operating cost from execution receipts and observations; omitting the ledger, or filling it from estimates when receipts exist, is `adlc-cost-unledgered`
- Provide Base, Downside, and Upside with identical row structure, each stating runway and break-even month; name a leading indicator and check date for each Downside driver — `scenario-set-incomplete`
- Run sensitivity on the three assumptions with the largest effect on runway and state them by ID
- Tie use-of-funds rows to named board cycles; an equity ask without capitalization rows is `financial-assumption-unsourced`
- Derive every headline row the Pitch Deck projects from this model at the same revision — `pitch-claim-unsourced`

### Reconciliation and edge-case checks

Record named checks and results at the model revision, including:

1. Every formula resolves to assumption/schedule IDs; no hidden constants, mixed currencies or stale periods. All three scenarios share formulas and periods; only declared driver values change.
2. Assets − liabilities − equity = 0; closing cash agrees between cash flow and balance sheet; each opening balance equals the prior close; retained earnings reconcile to net result and distributions.
3. Revenue, receivables, customer advances, collections and refunds reconcile under the declared policy; bookings, financing and taxes collected for others cannot inflate customer revenue.
4. Cost allocations sum to each source receipt exactly once; model and deck headline values agree.
5. Test zero customers, zero price, zero CAC, missing churn, prepaid sales, refunds and delayed receipts.
   Undefined margin/CAC/LTV/payback remains labelled; non-positive burn is `no depletion within horizon`
   only when the forecast supports it. A cash deficit in an earlier month cannot be hidden by later funds.
6. Define break-even (operating, contribution or cash) and report `not reached within horizon` when
   appropriate. Report burn multiple (net burn / net new recurring revenue) and forecast against actual growth. Rank sensitivities by impact, include downside combined-driver stress, and tie cash-floor
   breach to a dated contingency, owner and next decision.
7. In a workbook, name the currency and state how percentages are stored, such as 0.25 for 25%. Every
   calculated cell is a formula, and overwriting a figure must make a check fail. After an edit, reopen the
   file and compare its headline values with the model.

These checks discharge the existing assumption, scenario and evidence findings. They are obligations
for instantiated models; this guideline's structural checker does not validate a venture's spreadsheet.

### Free-core and cost classification

For a $0 scope verify the license and that the provider enforces a hard cap or denial at exhaustion, with the cap enabled and verified as in [PAG-090](./prd-tad-adr-mvp-gtm-guidelines.md). A cap cannot protect consumers that share one account, so reserve quota race-safely before the effect and stop before any paid fallback. Unknown cost or headroom blocks the effect. Record limits, reset conditions and an offline or local fallback. Usage snapshots, alerts, forecasts and funding requests grant no spending authority (`constraint-gate-skipped`).

## ADLC Seam

Link [execution receipts](./prd-tad-adr-mvp-gtm-guidelines.md#adlc-execution-seam) by exact identity (`duplicate-owner`). Use the same period and allocations in the deck, plan and model (`status-conflict`).

Use the [handoff-chain form](./prompt-guidelines.md#handoff-chain-form) for transfers that need explicit limits or recipients, bound to the same `continuity_id@revision`. Route a failed check or missing source to the owning record and keep affected claims unknown. The chain grants no spending, audience, integration or deployment authority.

Record actual effort for every task outcome, link check and integration results once, attribute each authorized deploy or rollback attempt and its readback separately, and include cleanup, retained workspace and incident costs. Reusing evidence adds no execution charge, and cleanup or a source revert proves no runtime recovery. Flag missing attribution as `adlc-cost-unledgered`.

---
## Conformance Findings

This module raises the six `Venture Record` types enumerated by the
[verification module](./prd-tad-adr-mvp-gtm-verification.md#finding-enumeration) —
`pitch-claim-unsourced`, `market-size-single-method`, `financial-assumption-unsourced`,
`revenue-recognized-unpaid`, `scenario-set-incomplete`, `adlc-cost-unledgered` — and records against
the parent's existing types where an existing type already names the violation:
`artifact-naming-noncompliant`, `stale-evidence`, `missing-demo-beat`, `vendor-coupling`,
`constraint-gate-skipped`, `roadmap-scope-silently-dropped`, `unproven-claim`, `gate-order-drift`,
`missing-economics-metric`, `blended-deployment-tco`, `duplicate-owner`, `status-conflict`,
`cid-density-violation`, `deploy-boundary-breach`, `ungated-promotion`, `human-gate-unstated`,
`unbounded-loop`.

For full models, `scenario-set-incomplete` covers a missing Base, Downside or Upside scenario, a missing runway or break-even,
a missing income statement, a missing cash-flow statement, and a balance sheet omitted without reason.

---

## Reference Implementation

For a first payment, join the payment receipt to the offer revision. Reconcile cash, delivery status and serving cost in the model. Update an audience claim only when its source changes and the audience needs the revised view.

---
## Validation Checklist

Apply relevant rows to the requested decision. State what an incomplete sketch leaves open.

- [ ] Every view used for the decision carries the current `continuity_id@revision` and reconciled claims
- [ ] Every slide, plan section, and model row cites the artifact section or Evidence Reference it projects
- [ ] Slide Register bounds sum within the stated speaking budget; Reveal anchors to the MVP VCC
- [ ] Market sized by two cited methods and reconciled
- [ ] Risk register includes business risks and open findings; every open `blocker` present
- [ ] Legal/IP/regulatory applicability, owner and review evidence stated; unknowns remain open
- [ ] Operating evidence entered once, in its own row, with source, period, cut-off and currency
- [ ] Assumption register complete: value, unit, source, disposition, date, driver
- [ ] Actuals, forecasts, recognized revenue and collected cash separated and reconciled; unsupported ratios labelled
- [ ] Three linked statements reconcile; reduced discovery sketches explicitly incomplete
- [ ] Use of funds tied to board cycles; capitalization present for an equity ask
- [ ] Any valuation shown as a range, with its discount rate, end-value share and reviewer
- [ ] ADLC Cost Ledger filled from receipts for the stated period
- [ ] Base, Downside, Upside present with runway and break-even; top three drivers named by ID

---

## Mantra Application

For the same offline daily total, cite the reload check for the product claim and the payment receipt for collected cash. Link shared development costs once. Use the applicable accounting basis for revenue.
