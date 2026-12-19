---
title: "Lean Startup Guidelines"
doc_type: "Guidelines Module"
version: "1.3.0"
date: "2026-12-19"
lang: "en-US"
frontmatter_contract: "required"
owner: "Venture operating and validated-learning index"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
parent: "PRD, TAD & ADR Guidelines"
parent_version: "3.6.0"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Lean Startup Guidelines

This is the business-facing entry point for starting and running a venture. It routes the recurring
work of finding a customer problem, making an offer, delivering value, collecting payment where the
model calls for it, serving and retaining customers, managing cash and choosing what to do next. Its
learning loop answers the riskiest
business question with the least time, spend and code: hypotheses, experiments, the MVP as a learning
vehicle, innovation accounting and the pivot-or-persevere decision. It owns business cadence and
navigation; specialized records, product contracts and execution remain with their named owners. The
labels that evidence earns stay with their owners in the
[PRD-TAD-ADR-MVP-GTM Guidelines](./prd-tad-adr-mvp-gtm-guidelines.md).

---

## Scope & Ownership

| Concern | Owner | This module |
|---|---|---|
| Pain labels `unvalidated`, `demand-proven` | [Pain-Point Mapping](./prd-tad-adr-mvp-gtm-guidelines.md#pain-point-to-feature-mapping) | supplies the quote, ticket, behaviour or payment evidence a label needs |
| `mechanism-proven`, `demand-validated`, first dollar | [Monetization](./prd-tad-adr-mvp-gtm-guidelines.md#monetization) | supplies the validation result the owner requires |
| Phase order and gates | [Process & Flow Patterns](./prd-tad-adr-mvp-gtm-process-flows.md#phase-0--problem-discovery) | runs through discovery, GTM and ongoing operation; adds no phase |
| Stop, pivot thresholds and exit VCCs | [Roadmap](./prd-tad-adr-mvp-gtm-guidelines.md#roadmap) | records each decision against them |
| Coverage domains C01–C16, especially C16 | [From-0-to-1 coverage contract](./prd-tad-adr-mvp-gtm-guidelines.md#from-0-to-1-coverage-contract) | updates evidence and gaps; never re-decides a disposition |
| Current venture snapshot shape | [Core Templates — Venture Snapshot](./prd-tad-adr-mvp-gtm-templates.md#venture-snapshot) | supplies current business values and decision links; the template owns the shape |
| Offer, delivery, service and operating outcome | [GTM, PRD and TAD roles](./prd-tad-adr-mvp-gtm-guidelines.md#overview) | routes the business question; the joined artifact keeps one current decision and source links |
| Business-plan operations, cash and model values | [PD-BP-FM](./pd-bp-fm-guidelines.md) | consumes operating evidence; owns projection rows, formulas, actuals and variance |
| Business obligations and recurring controls | Accountable business owner and local authority | records an owner and review trigger; creates no legal, tax or accounting rules |
| Experiment record fields | this module ([Experiment Design](#experiment-design)) | owns fields, order, design and decision; the Business Plan consumes them |
| Assumption values and dispositions | [Assumption Register](./pd-bp-fm-guidelines.md#assumption-register) | proposes successor values from results; never edits the accepted row |
| Readiness rungs | [Readiness Ladder](./prd-tad-adr-mvp-gtm-guidelines.md#readiness-ladder) | never raises a rung; learning is not delivery |
| Build execution | [ADLC Execution Seam](./prd-tad-adr-mvp-gtm-guidelines.md#adlc-execution-seam) | routes a decision-relevant build through exact source integration and owner-controlled delivery; observed delivery, cost and repeat-use outcomes return to the next learning decision |
| Finding names and severities | [Finding Enumeration](./prd-tad-adr-mvp-gtm-verification.md#finding-enumeration) | raises existing types only |

It inherits the parent's [Scope & Neutrality Contract](./prd-tad-adr-mvp-gtm-guidelines.md#scope--neutrality-contract),
[Rule Identity](./prd-tad-adr-mvp-gtm-guidelines.md#rule-identity--classification),
[frontmatter contract](./prd-tad-adr-mvp-gtm-guidelines.md#markdown-yaml-frontmatter-enforcement), the
[shared CID/RAO/SVO field contract](./cid-guidelines.md#shared-field-contract) and the
[recording contract](./prd-tad-adr-mvp-gtm-verification.md#recording-contract). Directive lists are
labelled artifact-bearing or advisory per Rule Identity. Records live in the joined artifact at one
`continuity_id@revision`; this module adds no document of its own. It is the business-facing route to the
[End-to-End Lifecycle Map](./prd-tad-adr-mvp-gtm-process-flows.md#end-to-end-lifecycle-map) rows *0 Discovery*, *Operate* and *Learn*.
**Terms**: *validated-learning loop* names this module's loop; a *lean sprint* is the ADLC run time limit and proves no
learning; planning periods are board cycles ([PRD PAG-065](./prd-tad-adr-mvp-gtm-guidelines.md#roadmap)); R-ids name Roadmap phases.
Experiment tasks live on the board (the `.workspace` kanban: triage status and cycles) and should cite their H-id and E-id in `context_refs`.

---

## Venture Operating Index

Run this loop before launch and throughout operation. Use the existing joined artifact's [Venture
Snapshot](./prd-tad-adr-mvp-gtm-templates.md#venture-snapshot) as the concise current view;
keep detailed evidence, financial rows and delivery records with their owners.

| Loop stage | Business question | Minimum decision output | Route when needed |
|---|---|---|---|
| Find | Which user, buyer or payer has an evidenced problem? | ranked pain and riskiest open assumption | Pain-Point Mapping, market evidence |
| Offer | What offer, price and channel can reach a real buyer? | testable offer and demand threshold; intent stays separate from payment | Monetization, GTM stream, experiment |
| Deliver | Can we provide the promised outcome and collect correctly? | manual or built path, service owner, quality and delivery cost | PRD/TAD for product; ADLC only for a required build; local obligations when applicable |
| Operate | Do customers receive value at sustainable cost and cash timing? | cohort outcome, support/fulfillment load, collected cash, contribution and retention where relevant | PD-BP-FM operations and financial records |
| Allocate | What is the next bounded use of time and money? | continue, improve, grow, finance, pivot or stop against a stated trigger | Roadmap, ADR, successor Context; PD-BP-FM if a funding decision needs a model |

**Artifact-bearing directives**:
- Keep one current venture snapshot per joined revision; link to detailed owner records instead of copying their ledgers — `duplicate-owner`
- At each operating review, name an owner and next trigger for receivables/payables, support/fulfillment, security/continuity and local registration, tax, contract or employment duties; link existing records and leave jurisdiction-specific conclusions to the local authority — `unimplemented-guideline`

Use retention, renewal, repeat purchase or referral measures only when they fit the offer.

---

## Learning Loop

```text
Hypothesis Register → riskiest first → Experiment Design → smallest artifact → Run → Measure
  → Learn → Pivot-or-Persevere Record → successor Context → next hypothesis
```

| Step | Consumes | Produces | Next step blocked without it |
|---|---|---|---|
| Hypothesize | pain rows, GTM streams, model assumptions | Hypothesis Register rows | Rank |
| Rank | register rows | one riskiest open hypothesis | Design |
| Design | hypothesis, experiment record fields | pre-registered experiment | Build |
| Build | experiment, smallest artifact type | the artifact, or an ADLC lane when code is needed | Run |
| Run | authorized experiment | raw evidence under its privacy class | Measure |
| Measure | raw evidence, metric definition | result against threshold | Learn |
| Learn | result, prior results | updated evidence status and assumption proposal | Decide |
| Decide | learning, Roadmap threshold, delivery/cash evidence where relevant | Pivot-or-Persevere Record and next business decision: continue, improve, grow, pivot or stop | successor Context or operating review |

| Parent phase | Loop use |
|---|---|
| Phase 0 — discovery | problem, payer and channel hypotheses; no code unless the hypothesis is about feasibility |
| Phases 1–3 — PRD, TAD, ADR | results cited as pain, WTP and TTV evidence; unresolved hypotheses stay labelled |
| Phase 4 — MVP | the built slice is the experiment's artifact; its VCC and the experiment's threshold are separate |
| Phase 5 — GTM and ongoing operation | offer, price, delivery, channel, cash and retention experiments; operating outcomes enter the successor Context |

**Artifact-bearing directives**:
- Run the steps in order per experiment; a decision recorded without a pre-registered threshold or a measured result is `gate-sequence-violation`
- Keep one loop per hypothesis and bound it by time and spend with a circuit-breaker — `unbounded-loop` at `blocker`
- Join every completed, inconclusive, stopped or abandoned experiment outcome to the experiment record when its decision is reached or a phase closes — `unimplemented-guideline`

**Advisory**: a loop measured in days beats one measured in months. When a hypothesis can be tested
without building, do not build.

---

## Hypothesis Register

```markdown
| H-id | Type | Falsifiable statement | Drives | Impact | Uncertainty | Rank | Evidence status | Owner | Next experiment |
|---|---|---|---|---|---|---|---|---|---|
| H1 | problem \| payer \| value \| growth \| channel \| price \| feasibility \| viability \| obligation | [segment] will [observable behaviour] at [threshold] within [window] because [P-id] | [P-id / A-id / R-id] | high \| medium \| low | high \| medium \| low | [n] | [owner label] | [role] | [E-id] |
```

**Artifact-bearing directives**:
- Write every hypothesis so an observation can refute it, naming segment, behaviour, threshold and window; an unfalsifiable hypothesis cannot back a `Must` and remains `pain-point-not-validated`
- Join each hypothesis to the pain row, GTM stream, model assumption or Roadmap phase it drives; an orphan hypothesis is `unresolvable-reference`
- Rank by impact on viability times uncertainty, then by cost to test; test the riskiest open hypothesis first and record the reason for any other order — `roadmap-order-unexplained`
- Separate value hypotheses (users get the promised outcome) from growth hypotheses (new users arrive and pay through a channel); a growth claim argued from value evidence alone is `monetization-demand-unvalidated`
- Carry each assumption behind a `Must`, a price or a headline model row as a hypothesis until evidence confirms it; a register that omits one is `financial-assumption-unsourced`

---

## Experiment Design

This module owns the experiment fields: hypothesis, segment, offer or price, bounded sample, time and spend,
pass/fail threshold, evidence location and decision. This section fixes how they are designed.

```markdown
| E-id | H-id | Method (type) | Metric: definition · denominator · window | Pass / fail threshold | Minimum sample or stated uncertainty | Bounds: time · spend | Consent / privacy class | Authorizing role | Evidence location | Result | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|
```

**Artifact-bearing directives**:
- Register the metric, threshold and sample before the first observation; a threshold set or moved after seeing data turns the result into `unproven-claim`
- Define every metric with its denominator, window and cohort; a ratio without a denominator or a window chosen after the fact is `pitch-claim-unsourced` wherever it is projected
- State the minimum sample or the uncertainty a small sample leaves; a pass on a sample below its stated minimum stays inconclusive, never `demand-validated` — `monetization-demand-unvalidated`
- Keep spend within declared bounds; verify the provider's hard cap, or reserve quota race-safely across all shared-account consumers before each spend; unknown cost or headroom blocks, per [PAG-090](./prd-tad-adr-mvp-gtm-guidelines.md#agent-harness--git-seam) and [free-core classification](./pd-bp-fm-guidelines.md#free-core-and-cost-classification) — `constraint-gate-skipped`
- Record consent, data class and retention for any contact with real people; people's data stays with its existing owner, linked not copied — `unimplemented-guideline`
- Publication, real-person contact, recruitment and charges need a recorded operator decision for the exact audience and effect per [ADLC Tool Permission & Blast Radius](./adlc-guidelines.md#tool-permission--blast-radius), never inside an execution task — `human-gate-unstated`, `deploy-boundary-breach`
- Keep negative, inconclusive and stopped results with the same prominence as passes; dropping them is `roadmap-scope-silently-dropped`

---

## The MVP as a Learning Vehicle

An MVP here is the smallest artifact that produces the evidence a hypothesis needs. The parent's MVP
role is the smallest evidenced product slice; the two coincide only when the hypothesis needs a working
product.

| Method (by function) | Tests | Strongest evidence it can support | Cannot support |
|---|---|---|---|
| Interview or observation | problem, current workaround, who pays | scoped problem evidence with quotes, count and date; problem frequency | paid demand, accepted price, retention |
| Artifact review (tickets, logs, spend records) | problem size and frequency | measured behaviour behind a pain row | demand for this solution |
| Offer or landing test | stated intent to a specific offer and price | intent rate with denominator | payment, retention |
| Manual delivery | value, when a person performs the service by hand | outcome achieved per user; delivery cost | scalability, automation feasibility |
| Simulated automation | value and behaviour, when a person operates behind an automated interface | outcome and usage per user, disclosed as simulated where the audience's terms require | technical feasibility, serving cost |
| Prototype or recorded demo | usability, comprehension | task success and TTV on the prototype, labelled `concept` | delivered capability |
| Pre-sale, deposit or paid pilot | willingness to pay at a price | collected payment, the only method that supports a first dollar | repeat demand from one payment |
| Single-feature product slice built through the ADLC | value, feasibility, retention | a VCC holding with its Evidence Reference, then cohort usage | segment-wide demand from one cohort |

**Artifact-bearing directives**:
- Choose the cheapest method whose strongest evidence reaches the label the decision needs; a build chosen when a non-build method would answer the hypothesis is `cid-density-violation`
- Claim no more than the method's strongest evidence; intent, sign-ups, letters of intent and unpaid orders never become `demand-validated` or revenue — `monetization-demand-unvalidated`, `revenue-recognized-unpaid`
- Label prototypes, recorded demos and simulated automation as such in every projection; a simulated capability shown as built is `unproven-claim`
- Build a product slice only through the [ADLC Execution Seam](./prd-tad-adr-mvp-gtm-guidelines.md#adlc-execution-seam) with its own PRD VCC and [Demo Skeleton](./prd-tad-adr-mvp-gtm-guidelines.md#demo-skeleton); exposing it to real users crosses a named [Deploy Boundary](./prd-tad-adr-mvp-gtm-readiness.md#lane-topology--deploy-boundary) — `ungated-promotion`
- Keep the experiment threshold and the product VCC distinct; a VCC holding proves the build, not the hypothesis — `blended-status`

---

## Metrics That Decide

A metric earns a place in the loop when it is actionable (it changes a decision), accessible (its owner
can read it without special effort) and auditable (it traces to raw evidence).

**Artifact-bearing directives**:
- Measure per cohort, per user or per account with denominator and window; report cumulative totals, page views, downloads and follower counts only labelled as not evidence of value or demand — `pitch-claim-unsourced`
- Join a decision metric to its existing PRD/GTM experiment target, and to a model driver or assumption ID when it drives a model; a discovery test does not require a full model — `financial-assumption-unsourced`
- Keep problem observations, offer responses, activation, payment, delivered outcomes, repeat use and retention separate, with method, segment, denominator/window and uncertainty in the existing evidence fields; a blended "traction" figure is `blended-status`
- Measure delivered outcomes, fulfillment/support effort, direct contribution and cash timing when they can change the next operating decision; distinguish observed actuals from forecasts — `unproven-claim`
- Keep raw evidence retrievable at its privacy class and cite it by Evidence Reference; a summary with no retrievable source is `unresolvable-reference`
- Measure TTV on the real user path against the [TTV row](./prd-tad-adr-mvp-gtm-guidelines.md#time-to-value); a TTV measured only in a prepared environment is labelled so — `missing-economics-metric`

---

## Innovation Accounting

Innovation accounting measures progress against pre-stated decision targets. Load it when a sequence
of results informs a driver or operating decision; a single discovery test can use its experiment row.

```markdown
| Driver (A-id) | Baseline (first measured) | Target (owning PRD/GTM or Base scenario) | Current | Cohorts observed | Trend | Experiments (E-ids) | Proposed successor value | Decision |
|---|---|---|---|---|---|---|---|---|
```

1. **Baseline** — measure the real current value of each driver the riskiest hypotheses touch, even when it is poor.
2. **Tune** — run experiments against the owning target; use the model's Base value for a model-linked driver.
3. **Decide** — at each learning milestone, compare the trend to the Roadmap threshold and record pivot or persevere.

**Artifact-bearing directives**:
- Start from a measured baseline, not the forecast; a driver with no baseline cannot show progress — `financial-assumption-unsourced`
- Name a leading indicator and check date for each driver whose downside would trigger a pivot — `unproven-claim`
- Report progress as driver movement across cohorts; effort, features shipped or experiments run are not progress — `unproven-claim`

---

## Pivot-or-Persevere Record

```markdown
| Date | Milestone | Hypotheses and E-ids | Evidence vs threshold | Decision | Pivot type | Records needing successors | Coverage domains to revisit | Owner | Next check |
|---|---|---|---|---|---|---|---|---|---|
| [YYYY-MM-DD] | [R-id / learning milestone] | [H-ids / E-ids] | [measured / threshold] | persevere \| pivot \| stop \| defer | [type or n/a] | [PRD / TAD / ADR / GTM / model] | [C-ids] | [role] | [date / trigger] |
```

| Pivot type (by function) | What changes | Records needing successors |
|---|---|---|
| Segment | who the customer is | PRD pain rows, GTM segment, market sizing |
| Problem | which pain is solved | PRD pain rows, `Must` set, Demo Skeleton |
| Scope narrow | one feature becomes the product | PRD scope, MVP slice, Roadmap |
| Scope widen | the product becomes one feature of a larger offer | PRD scope, TAD components, Roadmap |
| Payer or value capture | who pays and how | GTM streams, pricing, model revenue drivers |
| Channel | how customers are reached | GTM channel, CAC assumptions |
| Platform or architecture | how the value is delivered | TAD, ADR, TCO rows |

**Artifact-bearing directives**:
- Record a decision at every learning milestone and when an experiment bound is reached; a milestone passing with no record is `unimplemented-guideline`
- Decide against the Roadmap's stop or pivot threshold stated before the run; a decision with no threshold, or a threshold changed to fit the result, is `unproven-claim`
- Carry a pivot into a successor Context: new PRD, TAD, ADR, GTM and model revisions as the type requires, re-dispositioned coverage domains, and regenerated projections — `stale-evidence` blocks audience actions on the old revision
- Record an ADR for a pivot that changes a material choice, with the alternatives considered and the evidence — `constraint-gate-skipped`
- Record `stop` with the evidence and the salvageable assets; a quiet abandonment is `roadmap-scope-silently-dropped`
- A spend decision, including `defer`, states its expected metric, trigger and review date; at that date record actual against expected, judging the decision apart from luck — `unimplemented-guideline`

**Advisory**: persevere is a decision too; record it with the same evidence.

---

## Agent-Run Learning

An agent may draft hypotheses, design experiments, analyse results and propose decisions inside the
[AI-native harness pattern](./prd-tad-adr-mvp-gtm-economics.md#ai-native-harness-pattern).

**Artifact-bearing directives**:
- Treat model-generated personas, simulated interviews and synthetic usage as `concept` input for designing experiments; they never validate a pain, a price or demand — `unproven-claim`
- Keep the Evaluator that judges a result against its threshold distinct from the agent that designed or ran the experiment — `unproven-claim`

---

## Conformance Findings

This module introduces no new finding type. It raises the parent's existing types: `pitch-claim-unsourced`,
`financial-assumption-unsourced`, `revenue-recognized-unpaid`, `gate-sequence-violation`, `unbounded-loop`,
`unimplemented-guideline`, `pain-point-not-validated`, `unresolvable-reference`, `roadmap-order-unexplained`,
`monetization-demand-unvalidated`, `unproven-claim`, `constraint-gate-skipped`, `human-gate-unstated`,
`roadmap-scope-silently-dropped`, `cid-density-violation`, `ungated-promotion`, `deploy-boundary-breach`,
`blended-status`, `missing-economics-metric`, `duplicate-owner`, `stale-evidence`.
Severity follows the Finding Enumeration unless a rule states it inline.

---

## Reference Implementation

Non-binding per Scope & Neutrality. A solo operator keeps the Hypothesis Register, experiment table,
innovation-accounting table and Pivot-or-Persevere Record as sections of the joined artifact. Discovery
runs interviews and an offer test before any code; the first built slice goes through one ADLC lane;
a paid pilot is the first method allowed to support a first-dollar claim. One payment supports one
transaction; repeat demand needs its own observations. An agent drafts designs and analyses, an independent
check compares each result to its threshold, and the operator authorizes each contact with real people.

---

## Validation Checklist

- [ ] Hypotheses falsifiable, joined to what they drive, ranked; riskiest tested first or the order explained
- [ ] Metric, threshold and sample registered before the first observation; cheapest sufficient method chosen
- [ ] Time and spend bounds declared; consent, privacy class and operator authorization recorded for real-person contact
- [ ] Negative, inconclusive and stopped results retained; unknown values remain unknown
- [ ] Baselines measured; decisions recorded at every milestone against a pre-stated threshold; pivots carried into successor Contexts
- [ ] Synthetic or simulated inputs labelled `concept`; results judged by an independent Evaluator

---

## Mantra Application

**"Riskiest assumption first · Falsifiable or it is not a hypothesis · Threshold before data · Cheapest method that can answer · Claim only what the method can prove · Only payment proves a first dollar · Progress is a moving driver · Every milestone ends in a decision · Pivots are successors, never rewrites"**
