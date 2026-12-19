---
title: "PRD, TAD & ADR Capability and Reuse Companion"
doc_type: "Guidelines Companion"
version: "1.0.0"
date: "2026-12-14"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
parent: "PRD, TAD & ADR Guidelines"
parent_version: "3.6.0"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# PRD, TAD & ADR Capability and Reuse Companion

Load only the section needed for capability/source-asset continuity, ecosystem mapping, or shared utility reuse. The parent guideline owns the joined record and finding vocabulary; this companion owns these details.

## Capability and source-asset continuity

**Reference implementation:** The named owner registries and paths below illustrate one current portfolio; the ownership and evidence boundaries remain portable.

**Artifact-bearing directives**:
- **PAG-127** — Keep `continuity_id@revision` as the planning spine for one outcome across PRD, TAD, ADR, MVP, and GTM. Connect related navigation and instruction assets through their **native identities**; do not force independent feature, preset, or skill IDs to share the planning continuity ID or invent frontmatter fields outside an owner's schema — `unimplemented-guideline`
- **PAG-108** — **Feature view:** Link a represented outcome to its native feature ID and owner source through the [AOS Feature Index](https://github.com/huijoohwee/agentic-os/blob/main/guides/FEATURES.md); use the [action-first capability index](https://github.com/huijoohwee/agentic-os/blob/main/guides/prd-tad-adr-mvp-gtm-single-owner-action-first-capability-index.md) when discovery starts from a task phrase. These are derived navigation views; the joined plan and implementation owner retain requirements, evidence, lifecycle, and readiness authority. Discover shared capabilities with `agentic-os capabilities`. Do not invent a feature ID when the owner has none. — `unimplemented-guideline`
- **PAG-109** — **Prompt preset:** When a preset helps invoke the outcome, reference its native `id` in Gateway's [prompt preset catalog](https://github.com/huijoohwee/agentic-gateway/blob/main/catalog/PROMPT-PRESETS.md), plus the catalog revision and exact runtime-owner path for `runtime_command`. Preserve the distinction between the preset's selection alias (`slash_command`) and executable route (`runtime_command`). A catalog pointer or alias alone does not prove that the runtime route resolves; an unresolved runtime source remains a gap. A prompt or alias is not implementation, execution, approval, or runtime evidence. — `unimplemented-guideline`
- **PAG-110** — **Skill:** Reference an applicable skill by its native catalog ID and source path. AOS's [runtime skills](https://github.com/huijoohwee/agentic-os/tree/main/skills) are host-registered instruction assets; the [portable skill catalog](https://github.com/huijoohwee/agentic-skills/blob/main/catalog/skills.json) owns reusable shared skill bodies and their declared digests. Keep host discovery, loading, permissions, and product-specific behavior with their owners. A skill is advisory and grants no execution authority. — `unimplemented-guideline`

- **PAG-128** — Record each relationship in the joined plan's existing traceability or source-reference record: related asset ID, owner repository/path, exact source revision, and digest when the owner's catalog declares one. These are links, not copied inventories. One outcome may have zero or several related assets, and a shared preset or skill may serve several outcomes; each relationship must still be explicit. A resolving link proves only location and identity, not implementation, release, delivery, readiness, or demand. Refresh affected references when an owner revision changes; unresolved or stale links remain gaps until rechecked — `unresolvable-reference`, `unproven-claim`


## Ecosystem

Owned here; extend C05, C09–C12 and C16 without adding a second coverage schema. An ecosystem is a set of accountable participants exchanging value through bounded contracts, not a feature count.

**Artifact-bearing directives**:
- **PAG-111** — Record user, buyer, operator, developer, agent, provider and assurance roles where applicable; map each to its job, value exchanged, owning component, interface, trust boundary, evidence and unresolved dependency — `unimplemented-guideline`.
- **PAG-112** — Ground each capability in an exact native source revision, inspected symbol/contract and named check; distinguish implemented, proposed and deferred scope from evidence-derived readiness. Inspiration is conceptual input, never native implementation proof — `unproven-claim`.
- **PAG-113** — Assign one owner per capability and identify the smallest reuse/extension; describe runtime interactions separately from an acyclic build/release dependency order — `duplicate-capability-owner`, `unjustified-storage-duplication`.
- **PAG-114** — Specify the developer path from discovery and local rehearsal through authenticated invocation, events, reconciliation, support and version retirement. Reuse native API/tool/schema owners; add SDKs, portals or registries only for evidenced integration pain — `component-origin-unstated`.
- **PAG-115** — Join browser, headless API, tool-protocol surfaces (reference implementation: MCP/WebMCP) and applicable `/`, `#`, `@` surfaces through the existing Invocation Register. State unsupported routes, effect authority, offline limits, device reach and accessibility; tool discovery grants no mutation authority — `orphan-route`, `unproven-claim`.
- **PAG-116** — For value-moving flows, distinguish intent, authorization, submission, uncertain outcome, verified settlement, fulfillment and reversal. Bind actor, recipient, asset, network, amount precision, fees, expiry and idempotency to confirmation; specify races, replay, reconciliation and immutable evidence — `unimplemented-guideline`.
- **PAG-117** — Model programmatic assurance as versioned policy inputs, provenance/freshness, decisions, reason codes and auditable evidence. Distinguish authentication, business permission and jurisdiction-specific obligations; missing evidence blocks the dependent effect. A policy fixture or screening result proves no general legal compliance — `unproven-claim`.
- **PAG-118** — Record cost, license, quota, privacy/retention and exit conditions for each external seam. Under a zero-spend scope, unknown fees, sponsorship, paid infrastructure or proprietary dependencies cannot silently enter the MVP; use an isolated local rehearsal and label its limits — `constraint-gate-skipped`.
- **PAG-119** — Preserve reference-use restrictions across documents, code, dependencies and release metadata; do not copy assets, prose or implementation. Record only permitted provenance, and stop adoption if required attribution conflicts with the authorized use — `vendor-coupling`.

| Participant / job | Value exchange / payer | Native owner / exact revision | Interface / authority | Current evidence / gap | Cost, privacy and exit |
|---|---|---|---|---|---|
| [role / job] | [benefit and consideration] | [component / source] | [contract / permitted effect] | [check, surface, result / next check] | [budget, retention / recovery] |

An ecosystem expansion earns roadmap scope only when its dependency and buyer outcome are explicit. Coverage is not certification, provider availability, revenue or a production claim.

## Shared Utilities and Invocation Reuse

Owned here; TAD records reuse inside its existing component inventory and Invocation Register. Reuse is a source/dependency relationship, not a claim that all transports or products implement the same behavior.

**Artifact-bearing directives**:
- **PAG-120** — PRD names the user/integrator pain, consumers and measurable outcome for consolidation; count duplicated behavior or drift from inspected code and label unknown savings. Tie the change to an existing VCC — `component-origin-unstated`, `unproven-claim`.
- **PAG-121** — TAD records each candidate's exact source/export/revision, current consumers and pins, runtime constraints, contract differences, decision (`reuse`, `extend-owner`, `retain-local`, `defer`), smallest delta and named check. Existing owner before new package; a generic extraction needs two concrete consumers and an ADR — `duplicate-capability-owner`, `unresolvable-reference`.
- **PAG-122** — Separate pure grammar, encoding and validation from domain rules, storage and transport. Dependencies flow from portable contracts to domain owners to adapters to views; share by declared export or versioned protocol, never sibling source imports. Keep secrets, provider SDKs, filesystem access and effect authority out of browser-safe utilities — `component-origin-unstated`, `unimplemented-guideline`.
- **PAG-123** — Join browser, HTTP, tool-protocol adapters (reference implementation: MCP, WebMCP), `/` commands, `@` bindings, `#` semantics, skills and command entrypoints to one capability identity and owning schema/handler. Record supported, read-only, prepare-only and unsupported modes individually; skills orchestrate existing commands and never create a second registry or grant authority — `orphan-route`, `ambiguous-route`, `duplicate-owner`.
- **PAG-124** — ADR compares direct reuse, a contract-only adapter, retaining local semantics and extraction. Before replacing code, prove accepted/rejected inputs, canonical bytes/digests, errors, limits, cancellation and effect/idempotency behavior; preserve intentional differences through explicit policy parameters or versioned negotiation — `constraint-gate-skipped`, `unproven-claim`.
- **PAG-125** — MVP orders owner contract/checks → compatible export → exact consumer pin/lock → adapter/projection → affected conformance. Remove the superseded implementation with its verified replacement; retain a shim only with callers, retirement trigger and check. Capture rollback pins, persisted-data compatibility and independent effect gates — `roadmap-reuse-unstated`, `unimplemented-guideline`.
- **PAG-126** — GTM measures integration time, failed/repeated actions and support cost for the same buyer journey before/after reuse. Utility counts, shared imports and passing discovery checks prove neither payment, demand nor revenue — `missing-economics-metric`, `unproven-claim`.

Use the [Core Templates reuse record](./prd-tad-adr-mvp-gtm-templates.md#tad-template) at the same continuity revision; unsupported surfaces need a reason and next check. Existing findings above apply; no parallel registry, lifecycle or finding vocabulary.

