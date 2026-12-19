---
title: "PRD, TAD & ADR Guidelines"
doc_type: "Guidelines"
version: "3.6.0"
date: "2026-12-18"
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

Load by phase. Every file in this authoring set stays under 600 lines and 64 KiB (65,536 UTF-8 bytes).

**Foundations** — `scope--neutrality-contract` · `rule-identity--classification` · `markdown-yaml-frontmatter-enforcement` · `overview` · `directive-grammar-cid` → [CID Guidelines](./cid-guidelines.md#shared-field-contract) · `artifact-continuity-authoring-seam` → [Artifact Continuity](./adlc-artifact-continuity.md); [Codebase Grounding — reference implementation](./prd-tad-adr-mvp-gtm-codebase-grounding.md) · `concurrent-collaboration--work-tree-integrity` → [Cloud-Authoritative Collaboration](./adlc-cloud-collaboration.md), [Scoped Lane Admission](./adlc-scoped-lane-admission.md)

**Capability navigation continuity** — `capability-and-source-asset-continuity` → [Capability, Ecosystem & Shared Utilities](./prd-tad-adr-mvp-gtm-harness-git-continuity.companion.md#capability-and-source-asset-continuity)

**From 0 to 1** — `core-default-and-on-demand-routing` · `solo-dev-ai-native-orientation` · `time-to-value` → [Economics & Time-to-Value](./prd-tad-adr-mvp-gtm-economics.md) · `from-0-to-1-prd--tad-creation-process` · `flow-patterns` → [Process & Flow Patterns](./prd-tad-adr-mvp-gtm-process-flows.md) · `pain-point-to-feature-mapping` · `demo-skeleton` · [Capability, Ecosystem & Shared Utilities](./prd-tad-adr-mvp-gtm-harness-git-continuity.companion.md) · `roadmap` · `monetization` — product owners; venture operating index and learning loop → [Lean Startup Guidelines](./lean-startup-guidelines.md) · `domain-object-rubric-assessment` → [Agent Experience Maturity](./prd-tad-adr-mvp-gtm-maturity.md)

**Roles and projections** — `core-templates` → [Core Templates](./prd-tad-adr-mvp-gtm-templates.md) · `prd-tad-adr-mvp-gtm-planning-record` → [MVP→GTM Planning Record](./prd-tad-adr-mvp-gtm-planning-record.md) · `active-and-archive-output-pair` · `platform-specific-selection-criteria--multi-agent-reasoning-pipeline` → [Selection Criteria](./prd-tad-adr-mvp-gtm-selection.md) · `venture-record-pitch-deck-business-plan--financial-model` → [PD-BP-FM](./pd-bp-fm-guidelines.md); [Pitch Deck Guidelines](./pitch-deck-guidelines.md), [Business Plan Guidelines](./business-plan-guidelines.md), [Financial Model Guidelines](./financial-model-guidelines.md) · `prd--tad-integration` · `division-of-work` · `roleactionoutcome`

**Readiness and execution** — `readiness-ladder` · `agent-platform-readiness` · `lane-topology--deploy-boundary` → [Readiness & Lane Topology](./prd-tad-adr-mvp-gtm-readiness.md) · `adlc-execution-seam` → [ADLC Guidelines](./adlc-guidelines.md); [Rapid MVP Sprint](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md); [Production Release Lifecycle](./adlc-production-release-lifecycle.md); [Autonomous Continuation](./adlc-autonomous-continuation.md); [Execution Anti-Pattern Guards](./adlc-anti-pattern-guards.md); [Repository Runtime Readiness](./adlc-repository-runtime-readiness.md)

**Agent harness and Git** — `agent-harness--git-seam` → [Agent Harness & Git Seam](#agent-harness--git-seam)

**Verification** — `autonomous-implementation-verification` · `conformance-findings` · `validation-checklist` → [Verification & Conformance](./prd-tad-adr-mvp-gtm-verification.md) · `cid-directive-matrix` · `anti-pattern-guards` → [CID Directive Matrix](./prd-tad-adr-mvp-gtm-cid-matrix.md) · `architecture-diagram-standards` → [Diagram Guidelines](./prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md), [Canvas-Render Contract](./prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md), [Diagram Templates](./prd-tad-adr-mvp-gtm-diagram-templates.companion.md) · `mantra-application`

This document owns product and technical authoring contracts; [Lean Startup](./lean-startup-guidelines.md) owns the business-facing venture index and learning cadence. ADLC Guidelines own execution. Collaboration companions own concurrency. Diagram companions own their domain. Artifact Continuity owns the CID-to-RAO seam. The conformance vocabulary is the union of their enumerations.

## Rule Identity & Classification

Every artifact-bearing directive in this index and its extracted companion carries a written, stable `PAG-NNN` ID. Assign the next unused value and preserve it when a rule moves or text changes; never reuse a retired ID. Do not derive these IDs from an owning section anchor plus `"#"` and the ordinal of the rule within that section, in document order; line and path positions are not IDs. The separate execution Git `Rule_ID` contract retains that positional form. Findings retain the exact rule text beside its ID.

**Artifact-bearing directives**:
- **PAG-001** — Assign and preserve a stable Rule ID for each rule cited by a finding — `unresolvable-reference`
- **PAG-002** — Classify every rule as **Artifact-bearing** (names a locatable output; unmet → `unimplemented-guideline`) or **Advisory** (preference; unmet → counted, no finding); forbid a third class — `unimplemented-guideline`
- **PAG-003** — Report linked artifact-bearing rules over total artifact-bearing rules, with the advisory count — `unimplemented-guideline`

## Markdown YAML Frontmatter Enforcement

Frontmatter is the SSOT for identity, status, version, renderer activation, and reusable metadata.

- Canonical planning artifacts use `prd-tad-adr-mvp-gtm` locators through the [document naming profile](./conventions-and-syntax-guidelines.md#document-locators-and-format) and declare `doc_type: "PRD-TAD-ADR-MVP-GTM"`; the archive type and suffix in the [proposed output pair](#active-and-archive-output-pair) require adoption by the owning schema and validators before use; PRD, TAD, ADR, MVP, GTM remain distinct section roles; Pitch Deck, Business Plan, and Financial Model are projections joined by `continuity_id@revision`
- Use plain YAML; quote scalars containing `:`; a `{key, type, value}` wrapper belongs only in a parse-fidelity fixture — `malformed-document`
- For reviewed non-executable Markdown template updates, record the exact commit-and-path in existing `source_docs` and follow the [frontmatter maintenance contract](./runtime-frontmatter-guidelines.md#reviewed-markdown-template-maintenance); keep local content outside the managed region
- **Baseline keys**: `title`, `doc_type`, `version` (semantic), `date`, `lang` (missing required baseline or conformance key → `missing-frontmatter-key`). **Conformance keys**:

| Key | Required when | Domain | Read by |
|---|---|---|---|
| `owner` | Every governed document | one accountable function | `duplicate-owner` |
| `local_rung` / `delivered_rung` | The document reports readiness; both remain separate | one Readiness Ladder rung each, derived from evidence | `status-conflict`, `blended-status`, `unproven-claim` |
| `lane` | The artifact participates in a repository lifecycle | `authoring` \| `mirror` \| `delivery` | Lane Topology |
| `universal_scope` | A guideline or artifact claims universal scope | boolean | Scope & Neutrality |
| `worktree_id` / `agent_id` | Parallel worktrees or agents contribute to the same artifact; a single-writer artifact omits both | producing work tree and agent | `worktree-provenance-missing` |
| `continuity_id` | Joined PRD/TAD/ADR/MVP/GTM records and their projections; standalone guidelines omit it | one stable join across the joined record | `artifact-naming-noncompliant` |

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
| Proposed active page and archive | 3–4 | Active and Archive Output Pair | for adopters: short active page; at a trigger, one archive of the full record | Density, Naming |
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
| A capability needs a feature entry, prompt preset, or reusable skill | [Capability continuity](./prd-tad-adr-mvp-gtm-harness-git-continuity.companion.md#capability-and-source-asset-continuity) and each named source owner | Stable capability join, native asset IDs, exact owner paths and revisions |
| Accepted work needs code | [ADLC handoff](#adlc-execution-seam) | Exact scope, check and implementation evidence |
| A decision needs a deck, plan or model | [Projection owner](./pd-bp-fm-guidelines.md#projection-contract) | Claim sources and applicable cost receipts |
| A claim needs a verdict | [Verification](./prd-tad-adr-mvp-gtm-verification.md) | Independent result for the exact revision |

Use the existing `continuity_id@revision` and [C01–C16 dispositions](#from-0-to-1-coverage-contract). Classify the five flow types per feature. Render applicable views and explain exclusions. Load only the sections that resolve the next decision. Build code only to answer the question or deliver the accepted slice.

**Artifact-bearing directives**:
- **PAG-004** — Record the bounded decision and each coverage disposition once. Missing decisions or domains raise `unimplemented-guideline`. A second register or controller raises `duplicate-owner`. — `unimplemented-guideline`
- **PAG-005** — Keep task results and costs in their receipts, including failed work (`adlc-cost-unledgered`). Update the joined record at a material change or handoff. A session ending alone creates no revision. — `unimplemented-guideline`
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
- **PAG-006** — Record C01–C16 once each with source section/revision, accountable owner, evidence or explicit gap,
  and next check. Mark `covered`, `deferred`, or `not-applicable` as coverage decisions only, never
  readiness rungs. A deferral needs a reason, dependency, owner and revisit trigger; inapplicability
  needs a rationale and reviewer. Unknown information remains a gap — `unimplemented-guideline`.
- **PAG-007** — Report both counts: dispositioned domains / 16 and covered applicable domains / applicable domains;
  disclose deferred and not-applicable counts. A linked heading alone proves no VCC — `unproven-claim`.
- **PAG-008** — Revisit coverage at discovery, baseline, MVP acceptance and audience handoff. Draft market, offer and
  financial assumptions during discovery; Phase 5 publishes their current projections. Do not postpone
  viability research until after building. Only a dependent action waits for missing evidence. — `unimplemented-guideline`
- **PAG-009** — Declare “0” as grounded opportunity and uncertainty; declare “1” as one stated target outcome with
  scope, user/segment, acceptance check, evidence and observation period. Product delivery, first
  collected dollar and repeat demand each need their own evidence — `blended-status`.

A gate that neither narrows an observed failure nor shortens time-to-first-dollar is a `cid-density-violation`.

**Reference implementation** — non-binding: a solo-operator, AI-native, MCP-/WebMCP-native product run end-to-end on the ADLC, with `/`, `#`, `@` as its three invocable routes in one Invocation Register.

## Solo Dev AI-Native Orientation

The [Economics & Time-to-Value module](./prd-tad-adr-mvp-gtm-economics.md) owns the five lenses, load budget, harness pattern, orchestration topology, ROI template, FOSS-first rule, and deployment-model TCO variants.

**Artifact-bearing directives**:
- **PAG-010** — Evaluate every scope and architecture decision through min-viable-max-value, TCO-zero, token economics, harness-first, and concurrency-safe — `unimplemented-guideline`
- **PAG-011** — Wrap every AI component in a harness with typed input, typed output, emitted cost log, and stated fallback — `unimplemented-guideline`
- **PAG-012** — Prefer an MCP- or WebMCP-conformant contract for every agent route, labelled as reference implementation — otherwise `vendor-coupling`
- **PAG-013** — Bound every agentic loop with a max-iteration count and circuit-breaker — `unbounded-loop` at `blocker`
- **PAG-014** — Separate deployment-model variants in every TCO comparison — `blended-deployment-tco`
- **PAG-015** — Weigh every new rule against the pain-point and monetization loops it protects — otherwise `cid-density-violation`

## Directive Grammar (CID)

The [shared field contract](./cid-guidelines.md#shared-field-contract) is the sole schema owner for Context/Intent/Directive, Role/Action/Outcome, and Subject/Verb/Object. Roles name functions; worktree, device, and agent are provenance.

**Artifact-bearing directives**:
- **PAG-016** — Keep every directive resolvable against the shared contract — `cid-schema-noncompliant`
- **PAG-017** — Cite `context` and `directive` against locatable state or mark `source=unverified` — `cid-context-uncited`
- **PAG-018** — Verify cited state before consuming it — `cid-grounding-unverified`
- **PAG-019** — Resolve ambiguity from evidence first; one concise question only for an unresolved semantic decision — `cid-clarification-malformed`
- **PAG-020** — Keep the three tiers convergent — `cid-composition-divergence`
- **PAG-021** — Apply Density Rules — `cid-density-violation`
- **PAG-022** — Decompose independently closable outcomes into bounded task nodes — `cid-decomposition-missing`
- **PAG-023** — Stay within ADLC budgets on every always-load surface — `cid-budget-exceeded`
- **PAG-024** — Preserve stable identity and exact revision for persisted messages — `cid-naming-noncompliant`

## Artifact Continuity Authoring Seam

Keep the five roles in one addressable document by default. The [Artifact Continuity Module](./adlc-artifact-continuity.md) owns identifiers and joins. Splits need a reason and exact references (`cid-density-violation`, `artifact-naming-noncompliant`). One proposed detail-level split is an [active page and archive](#active-and-archive-output-pair), where the record owner adopts that policy; it does not split by role.

1. Give the outcome a stable continuity ID. Bind each criterion to the PRD revision, the TAD element that implements it and any material ADR. Ground non-native inputs before baseline using the [Codebase Grounding Record](./prd-tad-adr-mvp-gtm-codebase-grounding.md). Mark unverified capabilities as gaps (`unproven-claim`).
2. Derive bounded RAO Steps only after PRD-to-TAD coverage, decision joins and independent checks pass and the scope decision is recorded. MVP and GTM consume the same revision. Route new requirements or decisions back to the owner (`duplicate-owner`).
3. When an input changes, link the successor to its predecessor, recheck Directive-to-RAO coverage and reopen affected claims. Preserve unaffected evidence by exact reference. Advance readiness only on current independent results.

When a criterion crosses an owner boundary, express its transfer in the canonical
[handoff-chain form](./prompt-guidelines.md#handoff-chain-form). Bind the input and delivered RAO
artifacts to `continuity_id@revision`, `within` to the stated bounds, `via` to the owning mechanism,
and `to` to the receiving role. Name the independent result at `checked by`; make `on failure` cover
any failed hop, including a failed check. This readable line supplements the shared CID/RAO/SVO
contract and does not grant authority.

## Concurrent Collaboration & Work-Tree Integrity

[Cloud-Authoritative Collaboration](./adlc-cloud-collaboration.md) and [Scoped Lane Admission](./adlc-scoped-lane-admission.md) own coordination.

**Artifact-bearing directives**:
- **PAG-025** — Carry `worktree_id` and `agent_id` when more than one work tree is active — `worktree-provenance-missing`
- **PAG-026** — Enforce single-writer-per-capability — `duplicate-capability-owner`
- **PAG-027** — Require idempotent integration by exact candidate and receipt — `merge-non-idempotent`; preserve unintegrated owner work — `merge-lossy`
- **PAG-028** — Route observed drift through the finding its governing section owns; forbid a parallel drift vocabulary — `unimplemented-guideline`
- **PAG-029** — Forbid any cross-work-tree lock without timeout and Evaluator escalation — `deadlock-unbounded-wait` at `blocker`
- **PAG-030** — Apply Receiver Grounding to every cross-origin claim — `cid-grounding-unverified`
- **PAG-031** — Bound active agents and work trees by declared capacity; unexplained inactive lanes are `work-tree-sprawl` without authorizing deletion — `unimplemented-guideline`
- **PAG-032** — Route irreconcilable concurrent outcomes to the Evaluator; forbid last-write-wins — `unimplemented-guideline`

## From 0 to 1: PRD & TAD Creation Process

Use [Process & Flow Patterns](./prd-tad-adr-mvp-gtm-process-flows.md) for phase order, the [lifecycle map](./prd-tad-adr-mvp-gtm-process-flows.md#end-to-end-lifecycle-map) for owners and evidence, and [the run instructions](./prd-tad-adr-mvp-gtm-process-flows.md#autonomous-from-0-to-1-run) for stop conditions. Feed observations into the [successor](./adlc-artifact-continuity.md#re-derivation-and-successor-feedback).

Follow dependencies (`gate-order-drift`). Block a dependent action on a failed prerequisite (`gate-sequence-violation`). Phase 3 requires versioned documents and zero blockers. Stop after three alignment cycles or two consecutive cycles without a reduction in blockers.
## Flow Patterns

The [Process & Flow Patterns module](./prd-tad-adr-mvp-gtm-process-flows.md) owns user journey, workflow, data flow, orchestration/harness flow, and topology.

**Artifact-bearing directives**:
- **PAG-033** — Classify all five flow types per feature; detail the types its user, system, data, agent, or deployment boundary needs, and mark unused types not applicable with a reason. An omitted applicable boundary is incompletely specified — `unimplemented-guideline`
- **PAG-034** — Render each selected flow as its bound diagram class — `missing-required-diagram`
- **PAG-035** — Anchor every selected data and harness flow to a journey stage; reuse one view when it covers several criteria — `unimplemented-guideline`

## Time-to-Value

The [Economics & Time-to-Value module](./prd-tad-adr-mvp-gtm-economics.md) owns the TTV definition, template, and validation method.

**Artifact-bearing directives**:
- **PAG-036** — Estimate TTV in Phase 0 and state it as a named row in PRD success metrics for every user-facing feature — `missing-economics-metric`
- **PAG-037** — Validate TTV on a clean environment before Phase 3 sign-off — `unimplemented-guideline`

## Core Templates

The [Core Templates module](./prd-tad-adr-mvp-gtm-templates.md) owns the PRD, TAD, ADR, MVP, GTM, and projection template bodies, plus the component inventory, Diagram Register, and Deploy Boundary Register.

**Artifact-bearing directives**:
- **PAG-038** — Instantiate the templates; a field exists because a rule requires the artifact it names. Where the record owner adopts [PAG-108](#active-and-archive-output-pair), keep the full instantiation in the archive and limit the active page to what PAG-109 lists — `unimplemented-guideline`
- **PAG-039** — Keep every conformance-bearing field — rungs, Evidence References, VCCs, token budget, TCO per deployment model, boundary state, provenance, assumption IDs, Slide Register bounds — `unimplemented-guideline`

## PRD-TAD-ADR-MVP-GTM Planning Record

The [MVP→GTM Planning Record module](./prd-tad-adr-mvp-gtm-planning-record.md) owns the five section roles and the four-column task record `PRD-TAD-ADR-MVP-GTM | CID | RAO | Updated Date`.

**Artifact-bearing directives**:
- **PAG-040** — Treat MVP and GTM as consumers of PRD criteria, TAD elements, and ADR decisions under one `continuity_id@revision` — `duplicate-owner`
- **PAG-041** — Join every planning record by `continuity_id@revision` — `artifact-naming-noncompliant`

## Active and Archive Output Pair

This is a proposed authoring convention, not a claim that a repository currently generates or validates a pair. When an owner adopts it, keep an **active page** for decisions between baselines and create a full **archive** only at a named trigger. Load the active page to decide the next step; load the archive on demand. The intended economy is to avoid maintaining and repeatedly loading full sections that no current decision, check or named reader consumes. Measure that benefit in the adopting workflow rather than treating it as established savings.

| Output | Locator form | `doc_type` | `lifecycle_status` | Holds | Edited |
|---|---|---|---|---|---|
| Active page | `prd-tad-adr-mvp-gtm-[slug].md` | `PRD-TAD-ADR-MVP-GTM` | current status | Current decision record with stop condition, criteria with VCCs, one-line decisions, roadmap, open questions, baselines, risks, C01–C16 counts, link to the latest archive | In place, at every material change |
| Archive | `prd-tad-adr-mvp-gtm-[slug]-[x.y.z].archive.md` | `PRD-TAD-ADR-MVP-GTM-Archive` | `archived` | Everything the active page omits: personas, pain-point mapping, stories, C01–C16 records, flows and diagrams, full ADRs, GTM and projection tables, market observations, planning record | Never; a change goes to a successor |

`[x.y.z]` is the `version` the archive freezes. The [document naming profile](./conventions-and-syntax-guidelines.md#document-locators-and-format) owns shared locator grammar. The archive suffix above is proposed for this pair and does not extend that grammar until its owner accepts the change. Locators are conventions only: files in this authoring set also begin `prd-tad-adr-mvp-gtm-`, so a role is decided by validated `doc_type`, `lifecycle_status` and `continuity_id`, never by a glob.

**Pair maintenance procedure after owner adoption.**
1. Author the active page from the [Core Templates](./prd-tad-adr-mvp-gtm-templates.md), in template order, leaving out sections that fail PAG-115.
2. At a trigger (baseline sign-off, audience handoff, or a material decision that needs an ADR), instantiate the full templates into the archive at the same `continuity_id` and `version`.
3. Move each fact to exactly one file; replace it in the other with an anchor link.
4. Record the archive's exact commit-and-path in the active page's `source_docs`, and run the pair checks below.

For adopters, a change sized as a one-sentence diff (PAG-086) creates no archive and no new version.

**Proposed artifact-bearing directives (applicable after owner adoption)**:
- **PAG-108** — For records whose owner adopts this pair, maintain an active page and create one full archive only at a named trigger; decide each file's role from validated frontmatter and never from its file name — `artifact-naming-noncompliant`, `path-derived-claim`
- **PAG-109** — Keep the active page to the decision record with a stop condition, criteria with VCCs, one-line decisions, roadmap, open questions, baselines, risks, C01–C16 counts (PAG-007) and the archive link, within 150 lines and 16 KiB (16,384 UTF-8 bytes) — `cid-density-violation`
- **PAG-110** — Give the archive the same `continuity_id` and `version` as the active page at the trigger, `doc_type: "PRD-TAD-ADR-MVP-GTM-Archive"`, `lifecycle_status: "archived"`, `load_policy: "on-demand"`, and a filename version equal to its frontmatter version; keep it within the authoring-set cap and put overflow in companions joined by `continuity_id@revision` — `artifact-naming-noncompliant`
- **PAG-111** — Own each decision, VCC and number in exactly one file of the pair and link it from the other by anchor; where the two differ the active page governs, and the archive is not edited to match — `duplicate-owner`, `status-conflict`
- **PAG-112** — Treat a published archive as immutable: revise the active page and emit a successor archive at the next trigger; never edit an archive in place — `unproven-claim`
- **PAG-113** — Join the pair by exact reference: the active page lists the archive's commit-and-path in `source_docs`, and neither file loads at startup or enters an always-load surface — `unresolvable-reference`, `cid-budget-exceeded`
- **PAG-114** — Emit no archive for a change sized as a one-sentence diff or for a revision that changes no section the active page omits; archive a version once and never re-archive it, and reference earlier archives by exact commit — `cid-density-violation`
- **PAG-115** — Keep a section only if a check, a decision or a named reader consumes it; record a deferred or not-applicable domain as one coverage row in the archive, never as a section — `cid-density-violation`

**Pair checks after owner adoption** (each records the finding named by its directive): both files parse; the archive filename version equals its frontmatter version; the active `source_docs` entry resolves to the archive; the active page is within PAG-109; no fact is owned by both files; the archive's coverage counts equal the active page's counts. These checks require manual owner review until a named validator implements them. Existing document-policy checks do not prove pair integrity, automatic generation, immutability or resource savings.

## Platform-Specific Selection Criteria — Multi-Agent Reasoning Pipeline

The [Selection Criteria module](./prd-tad-adr-mvp-gtm-selection.md) owns the **Constraints ↔ Argumentation ↔ Outranking** stage bodies for platform, vendor, provider, channel, price, or funder-instrument choices.

**Artifact-bearing directives**:
- **PAG-042** — Dispose every candidate `pass` or `fail-<named-constraint>` against the project's own requirements before comparing — `constraint-gate-skipped`
- **PAG-043** — Record an auditable non-compensatory outranking relation and preserve incomparability — `outranking-relation-unstated`, `outranking-incomparability-collapsed`
- **PAG-044** — Route contested choices to an argument graph judged by an Evaluator holding no argument — `argumentation-graph-missing`, `argumentation-self-graded` at `blocker`
- **PAG-045** — Bound the pipeline by declared time, token, and iteration limits; record an unresolved decision at the bound rather than inventing a winner — `unimplemented-guideline`
- **PAG-046** — Name real vendors only under a "reference implementation" label — `vendor-coupling`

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

**Artifact-bearing directives**:
- **PAG-047** — Trace every `Must` feature to one pain point in fixed form — pain point, hook, break, fix, close, min-time-resource-max-value note — `unimplemented-guideline`
- **PAG-048** — State the note as a reuse-or-build split against Division of Work components — `unimplemented-guideline`
- **PAG-049** — Keep unevidenced pain `unvalidated`; record quotes, tickets or measured behaviour as scoped problem evidence. Keep pain, offer response, payment and repeat demand distinct; reserve `demand-proven` for paid-customer evidence. A `Must` at baseline needs problem evidence or an explicitly bounded learning hypothesis; an unsupported claim of validated pain is `pain-point-not-validated` — `unimplemented-guideline`
- **PAG-050** — Rank fixes by proximity to what is built, and pain points by WTP magnitude before build cost — `roadmap-order-unexplained`
- **PAG-051** — Forbid a hook or close implying a capability the fix lacks — `unimplemented-guideline`

## Demo Skeleton

Owned here.

**Artifact-bearing directives**:
- **PAG-052** — Require a time-boxed beat table — Hook, Probe, Reveal, `[domain action]`, Close — for every `Must` or L3+ feature — `missing-demo-beat`
- **PAG-053** — Keep the sum of beat bounds within the feature's stated budget — `unimplemented-guideline`
- **PAG-054** — Anchor the Reveal to the feature's own VCC — `unimplemented-guideline`
- **PAG-055** — Name `[domain action]` by the product's own interaction; forbid hardcoding a device or channel — `unimplemented-guideline`

## Domain-Object Rubric Assessment

The [Agent Experience Maturity module](./prd-tad-adr-mvp-gtm-maturity.md) owns the four-criterion 1–5 matrix.

**Artifact-bearing directives**:
- **PAG-056** — Identify the product's actual domain object before applying any external rubric — `unimplemented-guideline`
- **PAG-057** — Report the highest contiguous passing level and the next unpassed as a gap — `overclaimed-rubric-level`
- **PAG-058** — Name the blocking component for every unclaimed rung — `unresolved-rubric-gap`
- **PAG-059** — Close a gap by named cross-artifact reuse, never a silent re-implementation — `unimplemented-guideline`

## Roadmap

Owned here.

**Artifact-bearing directives**:
- **PAG-060** — State per phase: buyer pain and evidence, target outcome, feature, named reuse, smallest new delta, accountable owner and prerequisite — `roadmap-reuse-unstated`
- **PAG-061** — Rank validated buyer pain/WTP first, then proximity to built capability and reuse-adjusted cost, then distance to a collected first dollar; label hypotheses and explain deviations. Do not let an inexpensive speculative feature outrank evidenced pain without rationale — `roadmap-order-unexplained`
- **PAG-062** — Gate later phases on named prerequisites and an observable exit VCC; include stop/pivot threshold (recorded in Lean Startup Pivot-or-Persevere Record), evidence owner, rollback and successor trigger — `unimplemented-guideline`
- **PAG-063** — Mark a known deferred idea `Won't (this increment)` — `roadmap-scope-silently-dropped`
- **PAG-064** — Declare each increment's active-time ETA, time/byte/module/token/spend caps and lazy-load delta; external waits name dependency, unblock condition and recheck event, not a completion ETA — `missing-economics-metric`
- **PAG-065** — Keep one product-owned roadmap (board cycles); portfolio views reference its continuity ID and revision. Reference implementation: agentic-os `catalog/feature-roadmap.json` (feature register: identity, owner, lifecycle, next action; the board cycle is the only date range, none declared yet; register id `feature-roadmap.json#<feature-id>`, found from a record by `plan.path` plus `plan.continuityId`, never `continuity_id` alone (two entries share one); a record with no entry carries none (none is minted); a reverse link is prose in its traceability or source-reference section (PAG-128); board rows cite it in `context_refs` (0 of 4 ids there, reference-policy acceptance unmeasured) and an ADLC run inherits it through the board row its Task ID names); agentic-skills `build-prd-core`/`build-prd-product` (PRD authoring). Separate documentation completion, local proof, source release, deployment, first collection and repeat demand — `duplicate-owner`, `blended-status`

| Phase / outcome | Pain evidence / rank | Reuse / new delta / owner | Prerequisite / exit VCC | Bounds / wait condition | Stop, recovery / next check |
|---|---|---|---|---|---|
| [phase / value] | [validated or hypothesis] | [exact native owner / change] | [dependency / evidence] | [ETA, caps / recheck] | [threshold / rollback / successor] |

## Monetization

Owned here.

**Artifact-bearing directives**:
- **PAG-066** — Track `mechanism-proven` and `demand-validated` independently; record recognized revenue and collected payment separately before claiming a first dollar — `monetization-demand-unvalidated`
- **PAG-067** — Select the nearest-term stream by which segment exists now — `unimplemented-guideline`
- **PAG-068** — Order every viable stream by distance to a real first dollar and state the order — `unimplemented-guideline`
- **PAG-069** — Require a validation result before `demand-validated`, from an experiment recorded under the [Lean Startup Guidelines](./lean-startup-guidelines.md) — `unimplemented-guideline`
- **PAG-070** — State any monetization deferral explicitly — `unimplemented-guideline`

## Division of Work

Owned here.

**Artifact-bearing directives**:
- **PAG-071** — Assign exactly one owning component per capability — `duplicate-capability-owner` at `major`
- **PAG-072** — Record a reuse-or-new decision for every component added — `component-origin-unstated`
- **PAG-073** — Extend an existing store, function, or ledger before introducing a second — `unjustified-storage-duplication` at `major`
- **PAG-074** — Permit cross-artifact reuse naming the exact owning artifact and version — `unimplemented-guideline`

## PRD ↔ TAD Integration

PRD stops at acceptance criteria; TAD starts at architectural approach. Forbid implementation detail in PRD and business logic in TAD.

```
PRD-[Epic]-[Story] ↔ TAD-[Component]-[Interface] ↔ VCC [condition] ↔ Evidence Reference [check + result]
```

For appearance or identity scope, bind the [native design contract](design-theme-contract.md#ownership-and-adoption) in the same joined record: existing Settings, tokens, typography (including code), icons/ideograms, illustrations and affected adapters; record source revisions, checks and gaps — `duplicate-owner`, `unresolvable-reference`, `unimplemented-guideline`.

The chain closes in both directions. Apply the [alignment-cycle limit](#from-0-to-1-prd--tad-creation-process) and escalate when it trips.

## Readiness Ladder

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns what earns each rung. The vocabulary is published here:

```
undocumented  <  spec-complete  <  dev-proven  <  runtime-ready  <  production-verified
```

**Artifact-bearing directives**:
- **PAG-075** — Draw every status from this ladder — `unknown-status`
- **PAG-076** — Derive every rung from Evidence References only — `unproven-claim` at `blocker`
- **PAG-077** — Report local and delivered readiness separately — `blended-status`

## Agent-Platform Readiness

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns the dimensions, tiers, Invocation Surface Contract, gap matrix, and follow-on template.

**Artifact-bearing directives**:
- **PAG-078** — Name which dimensions are in scope — `unimplemented-guideline`
- **PAG-079** — Keep every discovery and read route at zero token cost — `paid-read-path`
- **PAG-080** — Declare every `/`, `#`, `@`, and tool-identity route in exactly one Invocation Register — `orphan-route`, `ambiguous-route`
- **PAG-081** — Federate agent routes through a standard tool-federation gateway where available (reference implementation: MCP/WebMCP) — `unfederated-tool`

## Lane Topology & Deploy Boundary

The [Readiness & Lane Topology module](./prd-tad-adr-mvp-gtm-readiness.md) owns the lane sequence, the four boundary parts, and the closed-by-default rule.

**Artifact-bearing directives**:
- **PAG-082** — Document all three lanes and every boundary before the first promotion — `missing-lane` at `blocker`
- **PAG-083** — Keep every Deploy Boundary `closed` absent a referenced operator instruction — `ungated-promotion`
- **PAG-084** — Forbid any authoring-lane command that mutates a mirror or delivery surface — `deploy-boundary-breach` at `blocker`

## ADLC Execution Seam

[ADLC](./adlc-guidelines.md) owns execution. Hand off the accepted criterion and its evidence links in the existing record. The [Rapid MVP Sprint](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md) may combine steps while preserving their obligations.

Describe task and phase transfers with the canonical [handoff-chain form](./prompt-guidelines.md#handoff-chain-form)
where its hops apply. Bind each delivered artifact, check and failure route to the exact receipt in
the table below; keep effect authority in the owner-defined record.

This guide owns shared PRD/TAD/ADR authoring semantics. [`agentic-os`](https://github.com/huijoohwee/agentic-os) owns shared lifecycle and invocation: use its [runtime SSOT](https://github.com/huijoohwee/agentic-os/blob/main/guides/SYSTEM-PROMPT-RUNTIME.md), [START workflow](https://github.com/huijoohwee/agentic-os/blob/main/docs/START-WORKFLOW.md), [ADLC runtime rules](https://github.com/huijoohwee/agentic-os/blob/main/docs/adlc-runtime-rules.md), and [release workflow](https://github.com/huijoohwee/agentic-os/blob/main/docs/RELEASE-WORKFLOW.md). Product/runtime behavior stays with its named repository owners; generated projections stay with their publisher. The [Codebase Grounding companion](./prd-tad-adr-mvp-gtm-codebase-grounding.md) records the bounded owner map and exact revisions used for its observations. These links route to owners; source checks, product runtime evidence, delivery, and demand evidence remain separate.

| Boundary | Give the next owner | Record the result |
|---|---|---|
| START | Baselined `continuity_id@revision`, current grounding, no open blockers on the selected criterion, scoped paths and VCCs as bounded RAO Steps. For one behavior already covered by a current criterion, a one-sentence diff may state branch, named check and PR; the PR records that criterion and check. New interface, data, cost or irreversible choice requires an updated joined record and ADR. | Repository, protected base, lane, writer and next check |
| LAND for review | Exact candidate, diff, named checks and remaining risk | Review identity, verdict and gaps |
| END for source release | Reviewed head, green required checks and current merge authority | Integration Receipt, protected revision, canonical sync and cleanup outcome |
| DEPLOY when requested | Protected revision, product controller, target, explicit authority and recovery target | Deployment receipt and verified live identity |
| ROLLBACK when required | Observed regression, authorized recovery revision and target | Rollback receipt and fresh runtime readback |

Keep task budgets within the feature's token, iteration and time limits (`unbounded-loop`). Name human gates, required evidence and recovery in TAD (`human-gate-unstated`). Missing decomposition blocks the dependent task (`cid-decomposition-missing`). Only runtime evidence advances a runtime claim (`unproven-claim`). Source integration alone grants no promotion or rollback (`gate-order-drift`, `deploy-boundary-breach`).

For a change spanning repositories, keep one criterion. Link each owner's reviewed revision and each consumer's exact pin, local check and receipt. Hold only dependent work when a join is stale. The [verification strategy](./adlc-guidelines.md#verification-strategy) governs reuse. Change source-control tooling only when repeated measurements exceed a budget and an ADR justifies the cost.

At a material decision or handoff, link the diff, outcomes (including failures), [costs](./pd-bp-fm-guidelines.md#adlc-cost-ledger), open risks and next owner, action and trigger. If a safe update is blocked, preserve the recovery locator privately and keep the checkpoint open. Change immutable publications through an authorized successor.
## Agent Harness & Git Seam

**Reference pattern:** a provider-neutral coding-agent harness with protected Git integration. Keep this seam short; the ADLC companions own detailed lifecycle procedures.

**Artifact-bearing directives**:
- **PAG-085** — Keep one root `AGENTS.md` under 200 lines with check commands, definition of done, do-not rules, and links to the needed guideline sections. Never load this full guideline at startup — `cid-budget-exceeded`
- **PAG-086** — Size each change first. A one-sentence diff names branch, check, and PR; one bounded behavior carries its criterion and check in the PR. New interfaces, data, cost, or irreversible choices require a joined record and ADR. Each requirement and ADR names the invariant a tool already guarantees and adds enforcement only for a reproduced failure that tool misses — `cid-density-violation`
- **PAG-087** — Use one task, branch, writer, and PR; parallel tasks use separate worktrees — `duplicate-capability-owner`
- **PAG-088** — Commit small passing increments. When a record exists, add `Continuity: <id>@<rev>`; parallel worktrees also record `Worktree:` and `Agent:` — `worktree-provenance-missing`
- **PAG-089** — Done means the named check exits 0 and CI reruns it on the reviewed head. Fresh-context review adds findings and does not replace the check — `unproven-claim`
- **PAG-090** — Let branch protection, required checks, spend caps and sandboxing be enforced by the tools that own them, but require that each is enabled and verified there, and withhold deploy credentials. Add harness enforcement only for a reproduced failure those tools miss ([LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md)). Hooks and deny rules are an extra local guard — `deploy-boundary-breach`
- **PAG-091** — After two failed fixes of the same check, record what was learned and restart with clean context — `unbounded-loop`
- **PAG-092** — Bind the Integration Receipt to the exact PR, required check runs and merged revision; reference it instead of copying. Record canonical sync and cleanup separately, and keep deployment and rollback in their delivery-owner receipts — `duplicate-owner`

## Autonomous Implementation Verification

The [Verification & Conformance module](./prd-tad-adr-mvp-gtm-verification.md) owns the VCC primitive, criterion-to-condition pipeline, Evaluator independence, Evidence Reference, traceability extension, and closure rules.

**Artifact-bearing directives**:
- **PAG-093** — Express every acceptance criterion as a VCC with one measurable end state, a stated check, and constraints — `unimplemented-guideline`
- **PAG-094** — Attach an Evidence Reference — named invocable check, recorded result, surface — to every satisfied VCC — `unimplemented-guideline`
- **PAG-095** — Keep the Evaluator a distinct mechanism from the implementer and from every work tree or agent it judges — `unimplemented-guideline`

## Architecture Diagram Standards

| Module | Owns |
|---|---|
| [Diagram Guidelines](./prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md) | identity, class selection, notation, labelling, complexity, render reach, versioning, drift |
| [Canvas-Render Contract](./prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md) | render target, ingest, graph elements, convertibility, projection, canvas findings |
| [Diagram Templates](./prd-tad-adr-mvp-gtm-diagram-templates.companion.md) | copy-ready portable template bodies |
| Diagram identity, class, notation, and canvas projection rules | The companion modules above are the owning source |

**Artifact-bearing directives**:
- **PAG-096** — Keep diagram source present in the mandated notation — `unimplemented-guideline`
- **PAG-097** — A diagram-bearing task must emit a projection check named by the authoring set's canvas-render contract — `unimplemented-guideline`
- **PAG-098** — Apply the companion gates beside this set's Alignment Gate; the vocabulary is the union — `unimplemented-guideline`

## CID Directive Matrix

The [CID Directive Matrix module](./prd-tad-adr-mvp-gtm-cid-matrix.md) owns the A→Z Context/Intent/Directive lookup.

**Advisory guidance**:
- Use the matrix as the lookup surface; it summarizes obligations owned elsewhere and adds none

## Anti-Pattern Guards

The [Anti-Pattern Guards module](./prd-tad-adr-mvp-gtm-cid-matrix.md) owns the paired prohibited patterns and corrections.

**Artifact-bearing directives**:
- **PAG-099** — Read each guard as the prose form of a typed finding; a guard without a Finding Type cannot be recorded — `unimplemented-guideline`

## Conformance Findings

The [Conformance Findings module](./prd-tad-adr-mvp-gtm-verification.md) owns the recording contract, severity assignment, enumeration, and determinism rules.

**Artifact-bearing directives**:
- **PAG-100** — Record every finding with all six fields anchored to a Rule ID — `unimplemented-guideline`
- **PAG-101** — Treat the module's enumeration as the single source of truth for authoring-domain names; extend it by adding the row first, then the rule — `unimplemented-guideline`
- **PAG-102** — Report zero counts for types with no finding; keep results deterministic, additive, bounded, comparable — `unimplemented-guideline`

## Validation Checklist

The [Verification & Conformance module](./prd-tad-adr-mvp-gtm-verification.md) owns the pre-implementation, post-documentation, and alignment-gate checklists.

**Artifact-bearing directives**:
- **PAG-103** — Require current artifact continuity before baseline sign-off: grounding records, CID-to-RAO coverage, companion joins, artifact revisions, independent evidence, demonstration and successor references — `unimplemented-guideline`
- **PAG-104** — Require work-tree integrity before baseline sign-off whenever more than one work tree contributed — `unimplemented-guideline`
- **PAG-105** — Require venture projections at the baselined revision before any audience action that depends on them — `unimplemented-guideline`
- **PAG-106** — Discharge the alignment gate: zero `blocker` is the exit; `major` and `minor` resolved or tracked with an owner — `unimplemented-guideline`
- **PAG-107** — Compare the finding set against the prior run on every baselined change; a new `blocker` is a regression — `unimplemented-guideline`

## Role—Action—Outcome

Each entry is the document-scope `role`/`action`/`outcome` envelope. A role may be one human, one LLM, or several agents across work trees.

The canonical [handoff-chain form](./prompt-guidelines.md#handoff-chain-form) supplements this
envelope when a responsibility needs an explicit bound, mechanism, recipient, check or failure
route. It does not replace RAO fields or their shared schema.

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
