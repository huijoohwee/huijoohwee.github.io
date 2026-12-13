---
title: "PRD, TAD & ADR Guidelines"
doc_type: "Guidelines"
version: "3.5.4"
date: "2026-12-13"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# PRD, TAD & ADR Guidelines — From 0 to 1, 360°

Keep one product record for one buyer outcome. PRD owns product intent, scope, criteria, and VCCs. TAD consumes that revision and maps each criterion to the system. ADR records material decisions, alternatives, consequences, and relevant recovery. MVP demonstrates the slice. GTM tests demand. Route experiments through [Lean Startup](./lean-startup-guidelines.md), source changes through [ADLC](#adlc-execution-seam) and audience decisions through [the venture record](#venture-record-pitch-deck-business-plan--financial-model).
## Scope & Neutrality Contract

| Property | Rule | Finding |
|---|---|---|
| Universal | Any product, domain, language, runtime; no assumed company, path, framework, or vendor | `vendor-coupling` |
| Neutral | Capabilities and roles are named by function; a brand appears only under a heading or block whose own text says "reference implementation"; a brand named outside such a label is a `vendor-coupling` finding regardless of surrounding intent | `vendor-coupling` |
| Agnostic | Requirements derive from content and parsed frontmatter, never from file names, directories, or mirrors; examples use `[...]` | `path-derived-claim` |
| Simple | A rule earns its place by being checkable and load-bearing; Ceremony, Complication, Verbosity, and Clutter are named anti-patterns | `cid-density-violation` |
| Autonomous | A named role completes a directive using only this set's checks, evidence, and grounding; a silent human gate outside the Deploy Boundary or Evaluator is a defect | `human-gate-unstated` |
| Modular | Each `##` section is self-contained and addressable by its anchor | `non-modular-section` |
| Reusable | Extend an existing rule, template, finding, or component before authoring one | `non-modular-section` |
| Interoperable | Every key, Rule ID, Finding Type, and continuity ID is declared once and consumed by exact name | `unresolvable-reference` |
| Portable | A module carries what it needs; no hidden dependency on line numbers, path, or heading order beyond named anchors | `non-modular-section` |
| Coherent | Every role and projection shares one CID/RAO/SVO schema and one finding enumeration | `cid-schema-noncompliant` |
| Enforceable | Every rule is phrased so a check records a typed finding; a statement that cannot fail is labelled guidance | — |

## Module Index

Load by phase. Every file stays under 600 lines.

**Foundations** — `scope--neutrality-contract` · `rule-identity--classification` · `markdown-yaml-frontmatter-enforcement` · `overview` · `directive-grammar-cid` → [CID Guidelines](./cid-guidelines.md#shared-field-contract) · `artifact-continuity-authoring-seam` → [Artifact Continuity](./adlc-artifact-continuity.md); [Codebase Grounding — reference implementation](./prd-tad-adr-mvp-gtm-codebase-grounding.md) · `concurrent-collaboration--work-tree-integrity` → [Cloud-Authoritative Collaboration](./adlc-cloud-collaboration.md), [Scoped Lane Admission](./adlc-scoped-lane-admission.md)

**Capability navigation continuity** — `capability-source-asset-continuity` → [Artifact Continuity Authoring Seam](#capability-and-source-asset-continuity)

**From 0 to 1** — `core-default-and-on-demand-routing` · `solo-dev-ai-native-orientation` · `time-to-value` → [Economics & Time-to-Value](./prd-tad-adr-mvp-gtm-economics.md) · `from-0-to-1-prd--tad-creation-process` · `flow-patterns` → [Process & Flow Patterns](./prd-tad-adr-mvp-gtm-process-flows.md) · `pain-point-to-feature-mapping` · `demo-skeleton` · `ecosystem` · `shared-utilities-and-invocation-reuse` · `roadmap` · `monetization` — product owners; venture operating index and learning loop → [Lean Startup Guidelines](./lean-startup-guidelines.md) · `domain-object-rubric-assessment` → [Agent Experience Maturity](./prd-tad-adr-mvp-gtm-maturity.md)

**Roles and projections** — `core-templates` → [Core Templates](./prd-tad-adr-mvp-gtm-templates.md) · `prd-tad-adr-mvp-gtm-planning-record` → [MVP→GTM Planning Record](./prd-tad-adr-mvp-gtm-planning-record.md) · `platform-specific-selection-criteria--multi-agent-reasoning-pipeline` → [Selection Criteria](./prd-tad-adr-mvp-gtm-selection.md) · `venture-record-pitch-deck-business-plan--financial-model` → [PD-BP-FM](./pd-bp-fm-guidelines.md); [Pitch Deck Guidelines](./pitch-deck-guidelines.md), [Business Plan Guidelines](./business-plan-guidelines.md), [Financial Model Guidelines](./financial-model-guidelines.md) · `prd--tad-integration` · `division-of-work` · `roleactionoutcome`

**Readiness and execution** — `readiness-ladder` · `agent-platform-readiness` · `lane-topology--deploy-boundary` → [Readiness & Lane Topology](./prd-tad-adr-mvp-gtm-readiness.md) · `adlc-execution-seam` → [ADLC Guidelines](./adlc-guidelines.md); [Rapid MVP Sprint](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md); [Production Release Lifecycle](./adlc-production-release-lifecycle.md); [Autonomous Continuation](./adlc-autonomous-continuation.md); [Execution Anti-Pattern Guards](./adlc-anti-pattern-guards.md); [Repository Runtime Readiness](./adlc-repository-runtime-readiness.md)

**Verification** — `autonomous-implementation-verification` · `conformance-findings` · `validation-checklist` → [Verification & Conformance](./prd-tad-adr-mvp-gtm-verification.md) · `cid-directive-matrix` · `anti-pattern-guards` → [CID Directive Matrix](./prd-tad-adr-mvp-gtm-cid-matrix.md) · `architecture-diagram-standards` → [Diagram Guidelines](./prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md), [Canvas-Render Contract](./prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md), [Diagram Templates](./prd-tad-adr-mvp-gtm-diagram-templates.companion.md) · `mantra-application`

This document owns product and technical authoring contracts; [Lean Startup](./lean-startup-guidelines.md) owns the business-facing venture index and learning cadence. ADLC Guidelines own execution. Collaboration companions own concurrency. Diagram companions own their domain. Artifact Continuity owns the CID-to-RAO seam. The conformance vocabulary is the union of their enumerations.

## Rule Identity & Classification

`Rule ID = [owning section anchor] + "#" + [ordinal of the rule within that section, in document order]`.

**Directives**:
- Derive the Rule ID from anchor and ordinal only; forbid file name, line number, or directory; record rule text beside the ID, since inserting a rule re-ordinals those after it
- Classify every rule as **Artifact-bearing** (names a locatable output; unmet → `unimplemented-guideline`) or **Advisory** (preference; unmet → counted, no finding); forbid a third class
- Report coverage as linked artifact-bearing rules over total artifact-bearing rules, with the advisory count beside it

## Markdown YAML Frontmatter Enforcement

Frontmatter is the SSOT for identity, status, version, renderer activation, and reusable metadata.

- Canonical planning artifacts use `prd-tad-adr-mvp-gtm` locators through the [document naming profile](./conventions-and-syntax-guidelines.md#document-locators-and-format) and declare `doc_type: "PRD-TAD-ADR-MVP-GTM"`; PRD, TAD, ADR, MVP, GTM remain distinct section roles; Pitch Deck, Business Plan, and Financial Model are projections joined by `continuity_id@revision`
- Use plain YAML; quote scalars containing `:`; a `{key, type, value}` wrapper belongs only in a parse-fidelity fixture — `malformed-document`
- For reviewed non-executable Markdown template updates, record the exact commit-and-path in existing `source_docs` and follow the [frontmatter maintenance contract](./runtime-frontmatter-guidelines.md#reviewed-markdown-template-maintenance); keep local content outside the managed region
- **Baseline keys**: `title`, `doc_type`, `version` (semantic), `date`, `lang` (missing required baseline or conformance key → `missing-frontmatter-key`). **Conformance keys**:

| Key | Domain | Read by |
|---|---|---|
| `owner` | one accountable function | `duplicate-owner` |
| `local_rung` / `delivered_rung` | one Readiness Ladder rung each, derived from evidence | `status-conflict`, `blended-status`, `unproven-claim` |
| `lane` | `authoring` \| `mirror` \| `delivery` | Lane Topology |
| `universal_scope` | boolean | Scope & Neutrality |
| `worktree_id` / `agent_id` | producing work tree and agent | `worktree-provenance-missing` |
| `continuity_id` | one stable join for every role and projection | `artifact-naming-noncompliant` |

- One `owner` per document; a blended `status` key is `blended-status`; a rung authored ahead of Evidence References is `unproven-claim`

## Overview

**PRD** states WHAT and WHY. **TAD** states HOW. **ADR** records one material choice. **MVP** is the smallest evidenced slice. **GTM** is the payer path and learn loop. **Pitch Deck**, **Business Plan**, and **Financial Model** project the joined artifact. The **ADLC** executes bounded RAO Steps and returns receipts.

### 360° Coverage Map

| Element | Phase | Owner | Must produce | Finding family |
|---|---|---|---|---|
| Pain, WTP, TTV | 0 | Pain-Point Mapping, Time-to-Value | labelled pain, TTV estimate | Product-Market Fit, Economics |
| PRD | 1 | Core Templates, Flow Patterns, Verification | VCCs, TTV row, MoSCoW | Traceability, CID |
| TAD | 2 | Templates, Division of Work, Diagrams, Lanes | owners, applicable flows, budgets, boundaries | Ownership, Topology, Lane |
| ADR | 2 | Selection Criteria | decision, alternatives, consequences, recovery | Platform Selection |
| Alignment | 3 | Conformance, Validation Checklist | zero `blocker` | all |
| START / LAND / END and optional delivery | 4 | ADLC Execution Seam | lane, review, protected revision and any deployment | execution-domain |
| MVP | 4 | Planning Record, Demo Skeleton, Rubric, Readiness | evidenced `Must` slice | Readiness, Demonstration |
| GTM | 5 | Monetization, Roadmap, Planning Record | ranked first-dollar path | Monetization, Roadmap |
| Pitch Deck | 5 | PD-BP-FM, Pitch Deck Guidelines | when needed: bounded Slide Register, Reveal = VCC, Variant Register, Claim Manifest | PD-BP-FM |
| Business Plan | 5 | PD-BP-FM, Business Plan Guidelines | when needed: market, business risks/findings, legal and capital rows | PD-BP-FM |
| Financial Model | 5 | PD-BP-FM, Financial Model Guidelines | when needed: assumptions, unit economics, statements, scenarios, ADLC ledger | PD-BP-FM |

### Core Default and On-Demand Routing

Choose one owner and one measurable outcome. Rank buyer pain and willingness to pay, the closest usable implementation and time to the first collected dollar where relevant. Test the riskiest uncertainty by the cheapest sufficient method. Set the evidence window, threshold, stop or revisit condition and caps on active time, bytes, modules, tokens and spend. Default to $0 and FOSS. Prefer a usable mobile browser, edge, device or offline path. State unknown costs and capabilities.

| What changed? | Update at the owner | Carry forward |
|---|---|---|
| Buyer evidence or a threshold | [Learning loop](./lean-startup-guidelines.md#learning-loop) and the affected PRD or GTM assumption | Decision, observation window and next test |
| Requirement, interface or tradeoff | [Joined plan](#artifact-continuity-authoring-seam) and applicable [flows](./prd-tad-adr-mvp-gtm-process-flows.md) | Changed criterion, owner and affected decisions |
| A capability needs a feature entry, prompt preset, or reusable skill | [Capability continuity](#capability-and-source-asset-continuity) and each named source owner | Stable capability join, native asset IDs, exact owner paths and revisions |
| Accepted work needs code | [ADLC handoff](#adlc-execution-seam) | Exact scope, check and implementation evidence |
| A decision needs a deck, plan or model | [Projection owner](./pd-bp-fm-guidelines.md#projection-contract) | Claim sources and applicable cost receipts |
| A claim needs a verdict | [Verification](./prd-tad-adr-mvp-gtm-verification.md) | Independent result for the exact revision |

Use the existing `continuity_id@revision` and [C01–C16 dispositions](#from-0-to-1-coverage-contract). Classify the five flow types per feature. Render applicable views and explain exclusions. Load only the sections that resolve the next decision. Build code only to answer the question or deliver the accepted slice.

**Artifact-bearing directives**
- Record the bounded decision and each coverage disposition once. Missing decisions or domains raise `unimplemented-guideline`. A second register or controller raises `duplicate-owner`.
- Keep task results and costs in their receipts, including failed work (`adlc-cost-unledgered`). Update the joined record at a material change or handoff. A session ending alone creates no revision.
### From-0-to-1 coverage contract

“360°” means every domain below has a decision and an exact source join. It does not mean every
feature is built, every market is validated, or every projection is ready for an audience. Reuse the
joined artifact; the [Core Templates](./prd-tad-adr-mvp-gtm-templates.md#from-0-to-1-coverage-record)
provide its coverage record. This table owns domain IDs; companions own the requirements it references.

| ID | Domain to cover | Owning role / existing contract | Minimum record |
|---|---|---|---|
| C01 | Purpose, customer and pain | PRD / Pain-Point Mapping | vision, user/buyer/beneficiary, job, current workaround, evidence and exclusions |
| C02 | Market and timing | GTM / Venture Record | segment, geography, why now, TAM/SAM/SOM, two sizing methods and uncertainty |
| C03 | Offer and alternatives | GTM + ADR / Selection Criteria | value proposition, price/package, do-nothing/manual alternatives, differentiation and evidence |
| C04 | Product and experience | PRD / Process & Flow Patterns | journeys, Must stories, accessibility, mobile/browser/offline reach, success metric and VCC |
| C05 | Architecture and data | TAD / Division of Work | existing owners, interfaces, applicable flows (others reasoned not applicable), data lifecycle, interoperability and dependency boundaries |
| C06 | Quality, security and AI | TAD / Verification + Economics | threat/failure cases, privacy, reliability, recovery, AI evaluation/fallback, license and quota limits |
| C07 | Decisions and tradeoffs | ADR / Selection Criteria | alternatives, constraints, chosen option, consequences, reversibility and revisit trigger |
| C08 | Smallest validated slice | MVP / Demo Skeleton + Readiness | scope, prototype/pilot/demo, criterion-to-evidence joins, local/delivered rungs and gaps |
| C09 | Acquisition through retention | GTM / Venture Record | channel, sales cycle, activation, paid conversion, repeat use, support, retention and experiment |
| C10 | Business operations | TAD + GTM / Venture Record | delivery/support process, capacity, suppliers, incidents, continuity and accountable roles |
| C11 | Organization and obligations | TAD + ADR / Venture Record | team gaps, hiring triggers, entity/IP/data/contract obligations, jurisdiction and review owner |
| C12 | Financial viability | GTM + TAD / Venture Record | driver assumptions, unit economics, linked statements, cash timing, scenarios and sensitivities |
| C13 | Capital and milestones | GTM + ADR / Venture Record | bootstrap/funding decision, ask, use of funds, dilution if relevant, milestone and contingency |
| C14 | ADLC execution | ADLC Execution Seam | authorized scope, bounds, checks, exact source/release/deploy/rollback receipts and cost attribution |
| C15 | Audience projections | Venture Record | deck, business plan and financial model joined at the same revision, claim sources and audience decision |
| C16 | Learning and next increment | MVP + GTM / Planning Record | actual vs target, risk register, continue/pivot/stop threshold, owner and successor Context |

**Artifact-bearing directives**:
- Record C01–C16 once each with source section/revision, accountable owner, evidence or explicit gap,
  and next check. Mark `covered`, `deferred`, or `not-applicable` as coverage decisions only, never
  readiness rungs. A deferral needs a reason, dependency, owner and revisit trigger; inapplicability
  needs a rationale and reviewer. Unknown information remains a gap — `unimplemented-guideline`.
- Report both counts: dispositioned domains / 16 and covered applicable domains / applicable domains;
  disclose deferred and not-applicable counts. A linked heading alone proves no VCC — `unproven-claim`.
- Revisit coverage at discovery, baseline, MVP acceptance and audience handoff. Draft market, offer and
  financial assumptions during discovery; Phase 5 publishes their current projections. Do not postpone
  viability research until after building. Only a dependent action waits for missing evidence.
- Declare “0” as grounded opportunity and uncertainty; declare “1” as one stated target outcome with
  scope, user/segment, acceptance check, evidence and observation period. Product delivery, first
  collected dollar and repeat demand each need their own evidence — `blended-status`.

A gate that neither narrows an observed failure nor shortens time-to-first-dollar is a `cid-density-violation`.

**Reference implementation** — non-binding: a solo-operator, AI-native, MCP-/WebMCP-native product run end-to-end on the ADLC, with `/`, `#`, `@` as its three invocable routes in one Invocation Register.

## Solo Dev AI-Native Orientation

The [Economics & Time-to-Value module](./prd-tad-adr-mvp-gtm-economics.md) owns the five lenses, load budget, harness pattern, orchestration topology, ROI template, FOSS-first rule, and deployment-model TCO variants.

**Directives**:
- Evaluate every scope and architecture decision through min-viable-max-value, TCO-zero, token economics, harness-first, and concurrency-safe
- Wrap every AI component in a harness with typed input, typed output, emitted cost log, and stated fallback
- Prefer an MCP- or WebMCP-conformant contract for every agent route, labelled as reference implementation — otherwise `vendor-coupling`
- Bound every agentic loop with a max-iteration count and circuit-breaker — `unbounded-loop` at `blocker`
- Separate deployment-model variants in every TCO comparison — `blended-deployment-tco`
- Weigh every new rule against the pain-point and monetization loops it protects — otherwise `cid-density-violation`

## Directive Grammar (CID)

The [shared field contract](./cid-guidelines.md#shared-field-contract) is the sole schema owner for Context/Intent/Directive, Role/Action/Outcome, and Subject/Verb/Object. Roles name functions; worktree, device, and agent are provenance.

**Directives**:
- Keep every directive resolvable against the shared contract — `cid-schema-noncompliant`
- Cite `context` and `directive` against locatable state or mark `source=unverified` — `cid-context-uncited`
- Verify cited state before consuming it — `cid-grounding-unverified`
- Resolve ambiguity from evidence first; one concise question only for an unresolved semantic decision — `cid-clarification-malformed`
- Keep the three tiers convergent — `cid-composition-divergence`
- Apply Density Rules — `cid-density-violation`
- Decompose independently closable outcomes into bounded task nodes — `cid-decomposition-missing`
- Stay within ADLC budgets on every always-load surface — `cid-budget-exceeded`
- Preserve stable identity and exact revision for persisted messages — `cid-naming-noncompliant`

## Artifact Continuity Authoring Seam

Keep the five roles in one addressable document by default. The [Artifact Continuity Module](./adlc-artifact-continuity.md) owns identifiers and joins. Splits need a reason and exact references (`cid-density-violation`, `artifact-naming-noncompliant`).

1. Give the outcome a stable continuity ID. Bind each criterion to the PRD revision, the TAD element that implements it and any material ADR. Ground non-native inputs before baseline using the [Codebase Grounding Record](./prd-tad-adr-mvp-gtm-codebase-grounding.md). Mark unverified capabilities as gaps (`unproven-claim`).
2. Derive bounded RAO Steps only after PRD-to-TAD coverage, decision joins and independent checks pass and the scope decision is recorded. MVP and GTM consume the same revision. Route new requirements or decisions back to the owner (`duplicate-owner`).
3. When an input changes, link the successor to its predecessor, recheck Directive-to-RAO coverage and reopen affected claims. Preserve unaffected evidence by exact reference. Advance readiness only on current independent results.

### Capability and source-asset continuity

Keep `continuity_id@revision` as the planning spine for one outcome across PRD, TAD, ADR, MVP, and GTM. Connect related navigation and instruction assets through their **native identities**; do not force independent feature, preset, or skill IDs to share the planning continuity ID or invent frontmatter fields outside an owner's schema.

- **Feature view:** Link a represented outcome to its native feature ID and owner source through the [AOS Feature Index](https://github.com/huijoohwee/agentic-os/blob/main/guides/FEATURES.md); use the [action-first capability index](https://github.com/huijoohwee/agentic-os/blob/main/guides/prd-tad-adr-mvp-gtm-single-owner-action-first-capability-index.md) when discovery starts from a task phrase. These are derived navigation views; the joined plan and implementation owner retain requirements, evidence, lifecycle, and readiness authority. Do not invent a feature ID when the owner has none.
- **Prompt preset:** When a preset helps invoke the outcome, reference its native `id` in Gateway's [prompt preset catalog](https://github.com/huijoohwee/agentic-gateway/blob/main/catalog/PROMPT-PRESETS.md), plus the catalog revision and exact runtime-owner path for `runtime_command`. Preserve the distinction between the preset's selection alias (`slash_command`) and executable route (`runtime_command`). A catalog pointer or alias alone does not prove that the runtime route resolves; an unresolved runtime source remains a gap. A prompt or alias is not implementation, execution, approval, or runtime evidence.
- **Skill:** Reference an applicable skill by its native catalog ID and source path. AOS's [runtime skills](https://github.com/huijoohwee/agentic-os/tree/main/skills) are host-registered instruction assets; the [portable skill catalog](https://github.com/huijoohwee/agentic-skills/blob/main/catalog/skills.json) owns reusable shared skill bodies and their declared digests. Keep host discovery, loading, permissions, and product-specific behavior with their owners. A skill is advisory and grants no execution authority.

Record each relationship in the joined plan's existing traceability or source-reference record: related asset ID, owner repository/path, exact source revision, and digest when the owner's catalog declares one. These are links, not copied inventories. One outcome may have zero or several related assets, and a shared preset or skill may serve several outcomes; each relationship must still be explicit. A resolving link proves only location and identity, not implementation, release, delivery, readiness, or demand. Refresh affected references when an owner revision changes; unresolved or stale links remain gaps (`unresolvable-reference`, `unproven-claim`) until rechecked.

## Concurrent Collaboration & Work-Tree Integrity

[Cloud-Authoritative Collaboration](./adlc-cloud-collaboration.md) and [Scoped Lane Admission](./adlc-scoped-lane-admission.md) own coordination.

**Directives**:
- Carry `worktree_id` and `agent_id` when more than one work tree is active — `worktree-provenance-missing`
- Enforce single-writer-per-capability — `duplicate-capability-owner`
- Require idempotent integration by exact candidate and receipt — `merge-non-idempotent`; preserve unintegrated owner work — `merge-lossy`
- Route observed drift through the finding its governing section owns; forbid a parallel drift vocabulary
- Forbid any cross-work-tree lock without timeout and Evaluator escalation — `deadlock-unbounded-wait` at `blocker`
- Apply Receiver Grounding to every cross-origin claim — `cid-grounding-unverified`
- Bound active agents and work trees by declared capacity; unexplained inactive lanes are `work-tree-sprawl` without authorizing deletion
- Route irreconcilable concurrent outcomes to the Evaluator; forbid last-write-wins

## From 0 to 1: PRD & TAD Creation Process

Use [Process & Flow Patterns](./prd-tad-adr-mvp-gtm-process-flows.md) for phase order, the [lifecycle map](./prd-tad-adr-mvp-gtm-process-flows.md#end-to-end-lifecycle-map) for owners and evidence, and [the run instructions](./prd-tad-adr-mvp-gtm-process-flows.md#autonomous-from-0-to-1-run) for stop conditions. Feed observations into the [successor](./adlc-artifact-continuity.md#re-derivation-and-successor-feedback).

Follow dependencies (`gate-order-drift`). Block a dependent action on a failed prerequisite (`gate-sequence-violation`). Phase 3 requires versioned documents and zero blockers. Stop after three alignment cycles or two consecutive cycles without a reduction in blockers.
## Flow Patterns

The [Process & Flow Patterns module](./prd-tad-adr-mvp-gtm-process-flows.md) owns user journey, workflow, data flow, orchestration/harness flow, and topology.

**Directives**:
- Classify all five flow types per feature; detail the types its user, system, data, agent, or deployment boundary needs, and mark unused types not applicable with a reason. An omitted applicable boundary is incompletely specified
- Render each selected flow as its bound diagram class — `missing-required-diagram`
- Anchor every selected data and harness flow to a journey stage; reuse one view when it covers several criteria

## Time-to-Value

The [Economics & Time-to-Value module](./prd-tad-adr-mvp-gtm-economics.md) owns the TTV definition, template, and validation method.

**Directives**:
- Estimate TTV in Phase 0 and state it as a named row in PRD success metrics for every user-facing feature — `missing-economics-metric`
- Validate TTV on a clean environment before Phase 3 sign-off

## Core Templates

The [Core Templates module](./prd-tad-adr-mvp-gtm-templates.md) owns the PRD, TAD, ADR, MVP, GTM, and projection template bodies, plus the component inventory, Diagram Register, and Deploy Boundary Register.

**Directives**:
- Instantiate the templates; a field exists because a rule requires the artifact it names
- Keep every conformance-bearing field — rungs, Evidence References, VCCs, token budget, TCO per deployment model, boundary state, provenance, assumption IDs, Slide Register bounds

## PRD-TAD-ADR-MVP-GTM Planning Record

The [MVP→GTM Planning Record module](./prd-tad-adr-mvp-gtm-planning-record.md) owns the five section roles and the four-column task record `PRD-TAD-ADR-MVP-GTM | CID | RAO | Updated Date`.

**Directives**:
- Treat MVP and GTM as consumers of PRD criteria, TAD elements, and ADR decisions under one `continuity_id@revision` — `duplicate-owner`
- Join every planning record by `continuity_id@revision` — `artifact-naming-noncompliant`

## Platform-Specific Selection Criteria — Multi-Agent Reasoning Pipeline

The [Selection Criteria module](./prd-tad-adr-mvp-gtm-selection.md) owns the **Constraints ↔ Argumentation ↔ Outranking** stage bodies for platform, vendor, provider, channel, price, or funder-instrument choices.

**Directives**:
- Dispose every candidate `pass` or `fail-<named-constraint>` against the project's own requirements before comparing — `constraint-gate-skipped`
- Record an auditable non-compensatory outranking relation and preserve incomparability — `outranking-relation-unstated`, `outranking-incomparability-collapsed`
- Route contested choices to an argument graph judged by an Evaluator holding no argument — `argumentation-graph-missing`, `argumentation-self-graded` at `blocker`
- Bound the pipeline by declared time, token, and iteration limits; record an unresolved decision at the bound rather than inventing a winner
- Name real vendors only under a "reference implementation" label — `vendor-coupling`

## Venture Record: Pitch Deck, Business Plan & Financial Model

[PD-BP-FM](./pd-bp-fm-guidelines.md) owns projection registers and the ADLC Cost Ledger. Use [Lean Startup](./lean-startup-guidelines.md) evidence at the joined revision. Cite the owning input and formula for each derived number. Keep forecasts, recognized revenue and collected cash distinct. A first dollar requires payment evidence.

| Deliverable | Decision and required evidence |
|---|---|
| [Pitch deck](./pitch-deck-guidelines.md) | Show the MVP Demo Skeleton and its VCC. Tie the ask to Roadmap milestones, uses of funds and capitalization for equity. |
| [Business plan](./business-plan-guidelines.md) | Test the segment and operating plan. Reconcile two independent market estimates. |
| [Financial model](./financial-model-guidelines.md) | Register dated assumptions, serving costs and development receipts. A full model links three statements, scenarios and cash-floor runway. Label a partial discovery sketch incomplete. |

Apply the [venture findings](./pd-bp-fm-guidelines.md#conformance-findings) only to the requested scope. Reconcile claims before using a projection.
## Pain-Point-to-Feature Mapping

Owned here. Embed the record in the PRD or reference it exactly.

**Directives**:
- Trace every `Must` feature to one pain point in fixed form — pain point, hook, break, fix, close, min-time-resource-max-value note
- State the note as a reuse-or-build split against Division of Work components
- Keep unevidenced pain `unvalidated`; record quotes, tickets or measured behaviour as scoped problem evidence. Keep pain, offer response, payment and repeat demand distinct; reserve `demand-proven` for paid-customer evidence. A `Must` at baseline needs problem evidence or an explicitly bounded learning hypothesis; an unsupported claim of validated pain is `pain-point-not-validated`
- Rank fixes by proximity to what is built, and pain points by WTP magnitude before build cost — `roadmap-order-unexplained`
- Forbid a hook or close implying a capability the fix lacks

## Demo Skeleton

Owned here.

**Directives**:
- Require a time-boxed beat table — Hook, Probe, Reveal, `[domain action]`, Close — for every `Must` or L3+ feature — `missing-demo-beat`
- Keep the sum of beat bounds within the feature's stated budget
- Anchor the Reveal to the feature's own VCC
- Name `[domain action]` by the product's own interaction; forbid hardcoding a device or channel

## Domain-Object Rubric Assessment

The [Agent Experience Maturity module](./prd-tad-adr-mvp-gtm-maturity.md) owns the four-criterion 1–5 matrix.

**Directives**:
- Identify the product's actual domain object before applying any external rubric
- Report the highest contiguous passing level and the next unpassed as a gap — `overclaimed-rubric-level`
- Name the blocking component for every unclaimed rung — `unresolved-rubric-gap`
- Close a gap by named cross-artifact reuse, never a silent re-implementation

## Ecosystem

Owned here; extend C05, C09–C12 and C16 without adding a second coverage schema. An ecosystem is a set of accountable participants exchanging value through bounded contracts, not a feature count.

**Artifact-bearing directives**:
- Record user, buyer, operator, developer, agent, provider and assurance roles where applicable; map each to its job, value exchanged, owning component, interface, trust boundary, evidence and unresolved dependency — `unimplemented-guideline`.
- Ground each capability in an exact native source revision, inspected symbol/contract and named check; distinguish implemented, proposed and deferred scope from evidence-derived readiness. Inspiration is conceptual input, never native implementation proof — `unproven-claim`.
- Assign one owner per capability and identify the smallest reuse/extension; describe runtime interactions separately from an acyclic build/release dependency order — `duplicate-capability-owner`, `unjustified-storage-duplication`.
- Specify the developer path from discovery and local rehearsal through authenticated invocation, events, reconciliation, support and version retirement. Reuse native API/tool/schema owners; add SDKs, portals or registries only for evidenced integration pain — `component-origin-unstated`.
- Join browser, headless API, tool-protocol surfaces (reference implementation: MCP/WebMCP) and applicable `/`, `#`, `@` surfaces through the existing Invocation Register. State unsupported routes, effect authority, offline limits, device reach and accessibility; tool discovery grants no mutation authority — `orphan-route`, `unproven-claim`.
- For value-moving flows, distinguish intent, authorization, submission, uncertain outcome, verified settlement, fulfillment and reversal. Bind actor, recipient, asset, network, amount precision, fees, expiry and idempotency to confirmation; specify races, replay, reconciliation and immutable evidence — `unimplemented-guideline`.
- Model programmatic assurance as versioned policy inputs, provenance/freshness, decisions, reason codes and auditable evidence. Distinguish authentication, business permission and jurisdiction-specific obligations; missing evidence blocks the dependent effect. A policy fixture or screening result proves no general legal compliance — `unproven-claim`.
- Record cost, license, quota, privacy/retention and exit conditions for each external seam. Under a zero-spend scope, unknown fees, sponsorship, paid infrastructure or proprietary dependencies cannot silently enter the MVP; use an isolated local rehearsal and label its limits — `constraint-gate-skipped`.
- Preserve reference-use restrictions across documents, code, dependencies and release metadata; do not copy assets, prose or implementation. Record only permitted provenance, and stop adoption if required attribution conflicts with the authorized use — `vendor-coupling`.

| Participant / job | Value exchange / payer | Native owner / exact revision | Interface / authority | Current evidence / gap | Cost, privacy and exit |
|---|---|---|---|---|---|
| [role / job] | [benefit and consideration] | [component / source] | [contract / permitted effect] | [check, surface, result / next check] | [budget, retention / recovery] |

An ecosystem expansion earns roadmap scope only when its dependency and buyer outcome are explicit. Coverage is not certification, provider availability, revenue or a production claim.

## Shared Utilities and Invocation Reuse

Owned here; TAD records reuse inside its existing component inventory and Invocation Register. Reuse is a source/dependency relationship, not a claim that all transports or products implement the same behavior.

**Artifact-bearing directives**:
- PRD names the user/integrator pain, consumers and measurable outcome for consolidation; count duplicated behavior or drift from inspected code and label unknown savings. Tie the change to an existing VCC — `component-origin-unstated`, `unproven-claim`.
- TAD records each candidate's exact source/export/revision, current consumers and pins, runtime constraints, contract differences, decision (`reuse`, `extend-owner`, `retain-local`, `defer`), smallest delta and named check. Existing owner before new package; a generic extraction needs two concrete consumers and an ADR — `duplicate-capability-owner`, `unresolvable-reference`.
- Separate pure grammar, encoding and validation from domain rules, storage and transport. Dependencies flow from portable contracts to domain owners to adapters to views; share by declared export or versioned protocol, never sibling source imports. Keep secrets, provider SDKs, filesystem access and effect authority out of browser-safe utilities — `component-origin-unstated`, `unimplemented-guideline`.
- Join browser, HTTP, tool-protocol adapters (reference implementation: MCP, WebMCP), `/` commands, `@` bindings, `#` semantics, skills and command entrypoints to one capability identity and owning schema/handler. Record supported, read-only, prepare-only and unsupported modes individually; skills orchestrate existing commands and never create a second registry or grant authority — `orphan-route`, `ambiguous-route`, `duplicate-owner`.
- ADR compares direct reuse, a contract-only adapter, retaining local semantics and extraction. Before replacing code, prove accepted/rejected inputs, canonical bytes/digests, errors, limits, cancellation and effect/idempotency behavior; preserve intentional differences through explicit policy parameters or versioned negotiation — `constraint-gate-skipped`, `unproven-claim`.
- MVP orders owner contract/checks → compatible export → exact consumer pin/lock → adapter/projection → affected conformance. Remove the superseded implementation with its verified replacement; retain a shim only with callers, retirement trigger and check. Capture rollback pins, persisted-data compatibility and independent effect gates — `roadmap-reuse-unstated`, `unimplemented-guideline`.
- GTM measures integration time, failed/repeated actions and support cost for the same buyer journey before/after reuse. Utility counts, shared imports and passing discovery checks prove neither payment, demand nor revenue — `missing-economics-metric`, `unproven-claim`.

Use the [Core Templates reuse record](./prd-tad-adr-mvp-gtm-templates.md#tad-template) at the same continuity revision; unsupported surfaces need a reason and next check. Existing findings above apply; no parallel registry, lifecycle or finding vocabulary.

## Roadmap

Owned here.

**Directives**:
- State per phase: buyer pain and evidence, target outcome, feature, named reuse, smallest new delta, accountable owner and prerequisite — `roadmap-reuse-unstated`
- Rank validated buyer pain/WTP first, then proximity to built capability and reuse-adjusted cost, then distance to a collected first dollar; label hypotheses and explain deviations. Do not let an inexpensive speculative feature outrank evidenced pain without rationale — `roadmap-order-unexplained`
- Gate later phases on named earlier prerequisites and an observable exit VCC; include a stop/pivot threshold (decisions recorded in the Lean Startup Pivot-or-Persevere Record), evidence owner, rollback and successor trigger — `unimplemented-guideline`
- Mark a known deferred idea `Won't (this increment)` — `roadmap-scope-silently-dropped`
- Declare each increment's active-time ETA, time/byte/module/token/spend caps and lazy-load delta; external waits name dependency, unblock condition and recheck event, not a completion ETA — `missing-economics-metric`
- Keep one product-owned roadmap; shared portfolio views reference its continuity ID and revision. Separate documentation completion, local proof, source release, deployment, first collection and repeat demand — `duplicate-owner`, `blended-status`

| Phase / outcome | Pain evidence / rank | Reuse / new delta / owner | Prerequisite / exit VCC | Bounds / wait condition | Stop, recovery / next check |
|---|---|---|---|---|---|
| [phase / measurable value] | [validated or hypothesis / rationale] | [exact native owner / change] | [dependency / evidence] | [active estimate and caps / recheck] | [threshold / rollback / successor] |

## Monetization

Owned here.

**Directives**:
- Track `mechanism-proven` and `demand-validated` independently; record recognized revenue and collected payment separately before claiming a first dollar — `monetization-demand-unvalidated`
- Select the nearest-term stream by which segment exists now
- Order every viable stream by distance to a real first dollar and state the order
- Require a validation result before `demand-validated`, from an experiment recorded under the [Lean Startup Guidelines](./lean-startup-guidelines.md)
- State any monetization deferral explicitly

## Division of Work

Owned here.

**Directives**:
- Assign exactly one owning component per capability — `duplicate-capability-owner` at `major`
- Record a reuse-or-new decision for every component added — `component-origin-unstated`
- Extend an existing store, function, or ledger before introducing a second — `unjustified-storage-duplication` at `major`
- Permit cross-artifact reuse naming the exact owning artifact and version

## PRD ↔ TAD Integration

PRD stops at acceptance criteria; TAD starts at architectural approach. Forbid implementation detail in PRD and business logic in TAD.

```
PRD-[Epic]-[Story] ↔ TAD-[Component]-[Interface] ↔ VCC [condition] ↔ Evidence Reference [check + result]
```

For appearance or identity scope, bind the [native design contract](design-theme-contract.md#ownership-and-adoption) in the same joined record: existing Settings, tokens, typography (including code), icons/ideograms, illustrations and affected adapters; record source revisions, checks and gaps — `duplicate-owner`, `unresolvable-reference`, `unimplemented-guideline`.

The chain closes in both directions. Refinement is bounded: 3 cycles, circuit-breaker on no `blocker` reduction across two consecutive cycles, then escalate.

## Readiness Ladder

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns what earns each rung. The vocabulary is published here:

```
undocumented  <  spec-complete  <  dev-proven  <  runtime-ready  <  production-verified
```

**Directives**:
- Draw every status from this ladder — `unknown-status`
- Derive every rung from Evidence References only — `unproven-claim` at `blocker`
- Report local and delivered readiness separately — `blended-status`

## Agent-Platform Readiness

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns the dimensions, tiers, Invocation Surface Contract, gap matrix, and follow-on template.

**Directives**:
- Name which dimensions are in scope
- Keep every discovery and read route at zero token cost — `paid-read-path`
- Declare every `/`, `#`, `@`, and tool-identity route in exactly one Invocation Register — `orphan-route`, `ambiguous-route`
- Federate agent routes through a standard tool-federation gateway where available (reference implementation: MCP/WebMCP) — `unfederated-tool`

## Lane Topology & Deploy Boundary

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns the lane sequence, the four boundary parts, and the closed-by-default rule.

**Directives**:
- Document all three lanes and every boundary before the first promotion — `missing-lane` at `blocker`
- Keep every Deploy Boundary `closed` absent a referenced operator instruction — `ungated-promotion`
- Forbid any authoring-lane command that mutates a mirror or delivery surface — `deploy-boundary-breach` at `blocker`

## ADLC Execution Seam

[ADLC](./adlc-guidelines.md) owns execution. Hand off the accepted criterion and its evidence links in the existing record. The [Rapid MVP Sprint](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md) may combine steps while preserving their obligations.

| Boundary | Give the next owner | Record the result |
|---|---|---|
| START | Baselined `continuity_id@revision`, current grounding, no open blockers, scoped paths and VCCs as bounded RAO Steps | Repository, protected base, lane, writer and next check |
| LAND for review | Exact candidate, diff, named checks and remaining risk | Review identity, verdict and gaps |
| END for source release | Reviewed head, green required checks and current merge authority | Integration Receipt, protected revision, canonical sync and cleanup outcome |
| DEPLOY when requested | Protected revision, product controller, target, explicit authority and recovery target | Deployment receipt and verified live identity |
| ROLLBACK when required | Observed regression, authorized recovery revision and target | Rollback receipt and fresh runtime readback |

Keep task budgets within the feature's token, iteration and time limits (`unbounded-loop`). Name human gates, required evidence and recovery in TAD (`human-gate-unstated`). Missing decomposition blocks the dependent task (`cid-decomposition-missing`). Only runtime evidence advances a runtime claim (`unproven-claim`). Source integration alone grants no promotion or rollback (`gate-order-drift`, `deploy-boundary-breach`).

For a change spanning repositories, keep one criterion. Link each owner's reviewed revision and each consumer's exact pin, local check and receipt. Hold only dependent work when a join is stale. The [verification strategy](./adlc-guidelines.md#verification-strategy) governs reuse. Change source-control tooling only when repeated measurements exceed a budget and an ADR justifies the cost.

At a material decision or handoff, link the diff, outcomes (including failures), [costs](./pd-bp-fm-guidelines.md#adlc-cost-ledger), open risks and next owner, action and trigger. If a safe update is blocked, preserve the recovery locator privately and keep the checkpoint open. Change immutable publications through an authorized successor.
## Autonomous Implementation Verification

The [Verification & Conformance module](./prd-tad-adr-mvp-gtm-verification.md) owns the VCC primitive, criterion-to-condition pipeline, Evaluator independence, Evidence Reference, traceability extension, and closure rules.

**Directives**:
- Express every acceptance criterion as a VCC with one measurable end state, a stated check, and constraints
- Attach an Evidence Reference — named invocable check, recorded result, surface — to every satisfied VCC
- Keep the Evaluator a distinct mechanism from the implementer and from every work tree or agent it judges

## Architecture Diagram Standards

| Module | Owns |
|---|---|
| [Diagram Guidelines](./prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md) | identity, class selection, notation, labelling, complexity, render reach, versioning, drift |
| [Canvas-Render Contract](./prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md) | render target, ingest, graph elements, convertibility, projection, canvas findings |
| [Diagram Templates](./prd-tad-adr-mvp-gtm-diagram-templates.companion.md) | copy-ready portable template bodies |
| Diagram identity, class, notation, and canvas projection rules | The companion modules above are the owning source |

**Directives**:
- Keep diagram source present in the mandated notation
- A diagram-bearing task must emit a projection check named by the authoring set's canvas-render contract
- Apply the companion gates beside this set's Alignment Gate; the vocabulary is the union

## CID Directive Matrix

The [CID Directive Matrix module](./prd-tad-adr-mvp-gtm-cid-matrix.md) owns the A→Z Context/Intent/Directive lookup.

**Directives**:
- Use the matrix as the lookup surface; it summarizes obligations owned elsewhere and adds none

## Anti-Pattern Guards

The [Anti-Pattern Guards module](./prd-tad-adr-mvp-gtm-cid-matrix.md) owns the paired prohibited patterns and corrections.

**Directives**:
- Read each guard as the prose form of a typed finding; a guard without a Finding Type cannot be recorded

## Conformance Findings

The [Conformance Findings module](./prd-tad-adr-mvp-gtm-verification.md) owns the recording contract, severity assignment, enumeration, and determinism rules.

**Directives**:
- Record every finding with all six fields anchored to a Rule ID
- Treat the module's enumeration as the single source of truth for authoring-domain names; extend it by adding the row first, then the rule
- Report zero counts for types with no finding; keep results deterministic, additive, bounded, comparable

## Validation Checklist

The [Verification & Conformance module](./prd-tad-adr-mvp-gtm-verification.md) owns the pre-implementation, post-documentation, and alignment-gate checklists.

**Directives**:
- Require current artifact continuity before baseline sign-off: grounding records, CID-to-RAO coverage, companion joins, artifact revisions, independent evidence, demonstration and successor references
- Require work-tree integrity before baseline sign-off whenever more than one work tree contributed
- Require venture projections at the baselined revision before any audience action that depends on them
- Discharge the alignment gate: zero `blocker` is the exit; `major` and `minor` resolved or tracked with an owner
- Compare the finding set against the prior run on every baselined change; a new `blocker` is a regression

## Role—Action—Outcome

Each entry is the document-scope `role`/`action`/`outcome` envelope. A role may be one human, one LLM, or several agents across work trees.

- **Product Manager** → problems, journeys, stories, VCCs, MoSCoW, success metrics → user-centric PRD
- **System Architect** → interactions, flows, interfaces, ADRs, quality attributes, deployment → implementable TAD
- **Solo Founder / AI Orchestrator** → grounds pain and WTP, ranks reusable solutions, states bounds, tracks observed TCO, keeps collaboration within capacity → verified outcomes without duplicate agents or lanes
- **Financial Modeler** → sourced assumptions, unit economics with serving-token cost as COGS, three linked statements, ADLC Cost Ledger from receipts, scenarios → a model whose every headline row traces to evidence
- **Evaluator** *(a mechanism, never a person; never collapses into any role or work tree it judges)* → judges VCCs, records Evidence References, derives rungs, resolves concurrent claims, renders selection verdicts from a graph it holds no argument in → verdicts no participant can self-grade
- **UX Designer** → personas, journeys, usability → user-centred design
- **Engineering Lead** → feasibility, patterns, risks → implementable approach
- **QA Engineer** → testability, plans from PRD, automation → verifiable requirements
- **Technical Writer** → structure, templates, versions, traceability → aligned documentation
- **Stakeholder** → context, problem validation, scope approval → alignment with objectives

## Mantra Application

A seller needs to explain a daily total offline. Define the criterion once. After a reload, the seller can trace the total to confirmed entries. Link the storage decision and demo to that criterion. Test willingness to pay separately.
