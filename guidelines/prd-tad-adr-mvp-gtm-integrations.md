---
title: "External-service integrations — reference implementation: agentic-os + agentic-gateway stack"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.1"
revision: "0.1.1"
prd_revision: "0.1.1"
tad_revision: "0.1.1"
adr_revision: "0.1.1"
mvp_revision: "0.1.1"
gtm_revision: "0.1.1"
date: "2026-12-17"
lang: "en-US"
frontmatter_contract: "required"
owner: "Integration Engineering"
continuity_id: "PORTABLE-INTEGRATIONS-001"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
lifecycle_status: "proposed"
---

# External-service integrations — reference implementation: agentic-os + agentic-gateway stack

**Join:** `PORTABLE-INTEGRATIONS-001@0.1.1` · **As of:** 2026-12-17 · **Owner:** Integration Engineering
**Scope:** one portfolio record for end-to-end API/SDK/MCP integration with external services across the execution harness, the capability gateway and consuming repos. It joins existing per-capability records by exact `continuity_id@revision`; it does not restate or replace them, and it advances no rung. Requirements are universal and vendor-neutral; every named product, provider or repo appears only as a reference implementation.

## Context and authority

**0:** An operator running agent workflows needs external capabilities (messaging, cloud control, documents, market data, commerce, public data) without rebuilding acquisition, credential handling and effect safety per consumer. Today each capability is already gated in one gateway, but the portfolio has no single addressable join: reuse pins, rungs and gaps live in separate records. Frequency, time lost and willingness to pay are **unvalidated**; the scoped request is the problem evidence.

**1:** Deliver one baselined portfolio record that (a) classifies every integration surface by transport and effect, (b) joins each to its owning record at an exact revision with separate local/delivered rungs, (c) names the shared credential and effect boundaries, and (d) records gaps and the next bounded recheck. Observation window: this increment. Target outcome: a reviewer can resolve any integration claim to one owning record and one receipt without opening a second register.

**Ranked next outcome:** close the exact-pin gaps found by the first read-only recheck. Riskiest uncertainty remains portfolio evidence drifting from its owner. Cheapest sufficient method is to resolve the missing V4 revisions and refresh the two changed V6 source pins, then rerun only those checks, $0 and no live calls. Stop on unresolvable joins or two alignment cycles without blocker reduction; at most three cycles.

**Authority:** authoring only. This record may cite protected revisions and published receipts; it authorizes no live provider call, no credential setup, no chargeable dispatch, no deployment, no new provider admission and no consumer dependency change. Deploy Boundaries stay `closed`. Per-capability authority remains with each owning record.

**Bounds:** external spend $0; no network dispatch from this record's checks; file <600 lines and <64 KiB; no new package dependency; discovery and read routes stay zero-token-cost. Authoring tokens/labor are unmetered, not zero. Caps: one writer, one lane, ≤3 alignment cycles.

## PRD — product intent and evidence

### Outcome and problem

One federated, fail-closed integration fabric: an agent discovers a capability at $0, invokes it through one typed registry, and every effect crosses an explicit credential boundary and effect gate with a digest-bound receipt. Pain: duplicated acquisition and inconsistent safety across consumers; opportunity: reuse the built gateway instead of per-repo integrations.

| Role | Job | Current workaround | Evidence / gap |
|---|---|---|---|
| Operator / integrator | Add an external capability once, safely | Per-repo bespoke adapters | Built gateway exists (E1); exact joins are partial and role pins remain open (G1) |
| Agent consumer | Discover and call tools with typed refusals | Ad hoc tool lists | Registry + tiers implemented (E1, E5) |
| Buyer / payer | Decide if reuse saves enough time | Manual integration | No WTP or payment evidence; demand unvalidated |
| Provider / assurance | Keep credentials and spend under control | Shared secrets in code | Operator-owned boundary implemented (E3); live chargeable proof absent (G3) |

### Pain-point mapping (Must features)

| ID | Pain point | Hook | Break | Fix | Close | Min-time-resource-max-value note |
|---|---|---|---|---|---|---|
| P1 | Same capability re-acquired per consumer | "Add once" | Per-repo adapters drift | Reuse one registry (F1) | One typed call path | Reuse built gateway; new delta = join only |
| P2 | Secrets leak into payloads/logs | "Operator-owned" | Ad hoc env handling | Three credential patterns (F2) | Typed refusal on secret-bearing payload | Reuse secret guards; no new vault |
| P3 | Chargeable/mutating effects fire unconfirmed | "Fail closed" | Silent dispatch | Effect gate + ledger (F3) | One confirmation = one dispatch | Reuse estimate/HITL gate; $0 checks |
| P4 | Portfolio claims drift from evidence | "One join" | Blended rungs | Exact-revision join (F4) | Every claim resolves to one receipt | Reuse owning records; recheck read-only |

### Features and MoSCoW

| ID | Feature | Tier | Rationale |
|---|---|---|---|
| F1 | Unified tool federation: one registry, typed tiers, $0 discovery/read | Must | Reuses built registry (E1); removes P1 |
| F2 | Credential-boundary separation: operator-owned, three patterns, secret-guard refusals | Must | Reuses guards (E3); removes P2 |
| F3 | Fail-closed effect gate: allowlist, confirmation, recorded estimate, one-dispatch ledger, human approval | Must | Reuses estimate/HITL gate (E3); removes P3 |
| F4 | Evidence-bound readiness join: exact revisions, separate rungs, explicit gaps | Must | Removes P4; this record's core delta |
| F5 | Transport-agnostic admission: API/SDK/MCP classified by effect, not vendor | Should | Parity partially evidenced (E3); portfolio recheck unrun |
| F6 | Cross-repo reuse pins: digest-bound ownership, exact consumer pins | Should | E8 digests and owner-reuse audit resolve; two changed gateway sources remain behind the fleet pin (G1) |
| F7 | Async task/approval parity: bounded polling, never auto-approved, one submission | Should | Evidenced for one backend (E3); parity unrun |
| F8 | Delivery projection: edge deployment of the gateway surface | Could | Deploy Boundary closed; operator instruction required |
| — | Won't (this increment): live chargeable dispatch without spend authority; sandboxed multi-call script implementation (owning record Phase F); new provider admission without demand signal; settlement signing (commerce-owned) | Won't | Named deferrals; revisit triggers in Roadmap |

### Acceptance criteria (VCC)

| ID | VCC | Status |
|---|---|---|
| V1 | Verify every mounted external tool resolves through one registry with a typed tier by the pinned registry-count and tier-gate tests at the cited gateway revision, with no tool reachable outside the registry | Joined evidence E1; portfolio recheck unrun |
| V2 | Verify no provider secret enters gateway payloads or logs by the secret-guard and payload-allowlist tests at the cited revision, with operator-owned credentials only | Joined evidence E3; recheck unrun |
| V3 | Verify chargeable/mutating effects fail closed by the confirmation, estimate-TTL, one-dispatch-ledger and never-auto-approved-approval tests at the cited revision, with $0 spend in the check itself | Joined evidence E3; recheck unrun |
| V4 | Verify the portfolio join by a read-only recheck that every cited `continuity_id@revision` resolves at the cited protected revision and each rung matches its owning record, with zero blended rungs | Partial (E1–E4 resolve at gateway `b82bd0b9618a1a7c0d47c63e3a1b55f48117c6e1`; E3 historical rungs aligned below; ID-only repo roles and E5/G5 still lack exact joined evidence) |
| V5 | Verify transport parity by classification checks showing identical effect gates across host-CLI, remote-MCP, HTTPS-builder and offline-codec adapters, with no vendor-specific bypass | Partial (E3 dual backend); portfolio-wide unrun |
| V6 | Verify reuse pins by rechecking fleet-ownership and owner-reuse digests at the cited revisions, with no second ownership register | Blocked: catalog digests and owner-reuse audits resolve, but the exact fleet audit finds two changed gateway sources behind the registered pin (E8/G1) |
| V7 | Verify async parity by bounded-polling checks (max polls, never re-submit while awaiting approval, terminal rejection/expiry) across backends, with one submission per task | One backend evidenced (E3); parity unrun |
| V8 | Verify a delivery projection only by an operator-instructed deployment receipt with verified live identity, with the Deploy Boundary closed until then | Unrun; closed (G4) |

### Success metrics

| Metric | Baseline | Target | Timeline |
|---|---|---|---|
| Readiness rung (local / delivered) | spec-complete / undocumented | dev-proven / undocumented after V4–V6 recheck | next increment |
| Time-to-value (steps) | est. 3 (discover → read-only call → receipt) | ≤3 | this increment |
| Time-to-value (elapsed) | est. ≤10 min local, unvalidated | ≤10 min clean-environment | before Phase 3 sign-off |
| Token cost / month (read paths) | 0 (offline registry) | 0 | continuous |
| Monthly TCO | $0 local runtime; edge variant unverified (G4) | $0 local | continuous |
| ROI score | — | unmeasured; demand test first | GTM learn loop |

**Agent experience assessment:** unassessed under the [Agent Experience Maturity Rubric](./prd-tad-adr-mvp-gtm-maturity.md); no portfolio-level clean pilot run yet. Product owns the next assessment.

### Min-viable scope, exclusions, dependencies

Min-viable: join F1–F4 where exact revisions resolve, with missing owner joins explicit. Excludes all Should/Could implementation, live dispatch, deployment. Dependencies: owner evidence E1–E8, with unresolved exact revisions and the E5/G5 gap tracked in G1/G5; execution harness lane tooling for any successor change; operator credentials for any future live rehearsal (never through the agent). Open questions: external integrator demand (S1), edge TCO (G4), per-provider qualification gaps (G2).

## TAD — architecture

### Overview

**From agent intent to gated external effect**: consumer → invocation/registry discovery ($0) → effect classification → credential boundary → transport adapter → provider → digest-bound receipt → joined record. Five flow types: user journey (discover→call→receipt), workflow (admission gate order), data flow (payloads out, receipts back; no secrets in either direction), orchestration/harness (typed input/output, costLog, bounded loops), topology (below).

### Journey → system mapping

| Journey stage | Workflow | Data flow | Orchestration/harness | Topology node(s) | Component owner |
|---|---|---|---|---|---|
| Discover | $0 catalog/registry read | tool schemas out | typed input/output, no model call | os_catalog, registry | harness catalog; gateway registry |
| Admit | allowlist → tier → confirmation → estimate → approval | classified effect | fail-closed refusals, circuit-breaker = typed refusal | effect_gate | gateway gate |
| Dispatch | one confirmation = one dispatch | secret-free payload | costLog required; fallback = typed error | adapters, host_cli, remote_mcp, provider_api | transport adapters |
| Reconcile | receipt → evidence → rung | digest-bound receipt | observer logs cost; silent-fail forbidden | receipts, records | evidence plane |
| Async wait | bounded polling; never re-submit | task state in | max-iteration bound; approval never auto-approved | effect_gate, remote_mcp | async task model |

### Topology

**Version:** 1 — 0.1.0 baseline. **Boundaries:** operator host (credentials live here), gateway process (local or edge runtime), remote providers, evidence plane (local receipts).

```mermaid
flowchart TB
  subgraph host_zone["Operator host · local"]
    agent_consumer["Agent consumer<br/>MCP client · browser WebMCP"]
    os_catalog["Invocation catalog<br/>$0 resolution"]
    host_credentials["Operator credentials<br/>CLI sessions · env grants"]
    host_cli["Host CLI subprocess<br/>operator-authenticated"]
  end
  subgraph gateway_zone["Capability gateway · local or edge"]
    registry["Tool registry<br/>Tier 1 offline · Tier 2 opt-in"]
    effect_gate["Effect gate<br/>allowlist · confirm · chargeable ledger"]
    adapters["Transport adapters<br/>host-CLI · remote MCP · HTTPS · offline codec"]
  end
  subgraph provider_zone["External providers · remote"]
    remote_mcp["Server-side-credentialed MCP"]
    provider_api["Provider HTTPS APIs"]
  end
  subgraph evidence_zone["Evidence plane · local"]
    receipts["Digest-bound receipts<br/>costLog · one-dispatch ledger"]
    records["Joined records<br/>continuity_id@revision · rungs"]
  end
  agent_consumer -->|"typed tool call"| registry
  os_catalog -->|"$0 discovery"| registry
  registry -->|"classified effect"| effect_gate
  effect_gate -->|"admitted payload"| adapters
  host_credentials -->|"operator-owned session"| host_cli
  host_credentials -->|"host env grant"| adapters
  adapters -->|"argv · no secrets"| host_cli
  adapters -->|"payloads only"| remote_mcp
  adapters -->|"builder request"| provider_api
  effect_gate -->|"costLog · receipt"| receipts
  receipts -->|"evidence reference"| records
  records -->|"admission policy join"| effect_gate
```

### Integration contracts (universal classes)

The universal requirement is a typed tool-federation contract with effect classification; MCP/WebMCP and the transports below are its reference implementations.

| Class | Protocol/format | Credential pattern | Error strategy | Effect classification |
|---|---|---|---|---|
| Direct API | HTTPS + JSON builders; webhook verify | Operator env grant, host-held | Typed refusal codes; no retry on mutating ambiguity | Read-only allowlist; mutating excluded or full gate |
| SDK / host bridge | Subprocess argv (CLI/SDK), never shell text | Operator CLI session; bridge never reads profile store | exitCode + costLog; one-dispatch ledger | Offline $0 builders; remote read gated; chargeable full gate |
| MCP federation | stdio / Streamable HTTP / WebMCP; dual protocol eras | Remote server-side-credentialed; payloads carry no secrets | Typed refusal; bounded GetTask polling; terminal approval states | Discovery/docs read-only remote = gated tier, never $0 offline |
| Offline codec | Pure request/response builders, digest-pinned | None | Deterministic; networkDispatched:false | $0 Tier 1; no dispatch authority |

SDK surface: zero-dependency package with per-connector subpath exports and typed declarations; registry counts pinned by tests. Invocation grammar `/command '#semantic' '@name:arg'` resolves at zero token cost in the harness catalog; the gateway owns tool identity. One Invocation Register per owner; this record references, never duplicates.

### Provider admission register (reference implementation)

Reference implementation: agentic-gateway `connectors/` at main `b82bd0b9618a1a7c0d47c63e3a1b55f48117c6e1`; owning records E1–E4, E6–E7.

| Provider family | Class | Boundary / gate | Owning record or receipt |
|---|---|---|---|
| Meta WhatsApp Cloud | Direct API + webhook | Host token; send confirmation | `portable-capability-gateway-whatsapp-cloud@1.1.0` |
| Lark/Feishu suites | SDK host bridge | Host CLI session; read-only limits | `portable-table-handoff@1.0.1` |
| Alibaba Cloud (host CLI) | SDK host bridge | Operator profiles; chargeable estimate gate | `portable-capability-gateway-alibaba-cloud-core@1.8.0` |
| Alibaba Cloud MCP Core | MCP federation (stdio) | Server-side credentials; opt-in; RunIaC plan-before-apply + HITL; RunScript planned only | same record (MCP Core + RunScript gap rows) |
| Cloudflare, BytePlus Supabase, TikTok (hosted MCP) | MCP federation (HTTPS) | Host bearer grants; hosted allowlist read-only | `docs/dola-byteplus-integration-audit-2026-12-10.md` |
| GitHub MCP | MCP federation (local stdio) | Host credentials; $0 caps; read-only reservations | `docs/github-mcp.md` |
| Google Maps MCP | MCP federation (HTTPS) | Host key/OAuth; SKU admission | `docs/google-maps-mcp.md` |
| Blender | MCP federation (local) | Host spawn; HITL signing host-side | `docs/blender-mcp.md` |
| Chrome Web Store | Direct API | Host OAuth; RO/RW scope split | `docs/chrome-web-store.md` + qualification |
| TikTok Marketing/AdLib | Direct API | Host app credentials; read-only; mutating excluded | integration audit + live-setup docs |
| Public open data (SG rail etc.) | Direct API | None ($0 public); TTL cache; opt-in | `docs/open-data.md` |
| Notion / Airtable | MCP federation (HTTPS) | Host bindings; read-only session limits | `qualification/provider-handoff.md` (per-provider receipt gap G2) |
| Moomoo/Futu market data | Direct API + SDK + WebSocket | Host signed-in session; 11 mutating routes never mounted | reuse pins E8; qualification doc gap G2 |
| HitPay / Stripe / UCP / ACP | Offline codec + webhook verify | Host keys; no dispatch/settlement authority | `docs/protocol-interoperability.md` |
| a2a-x402 / AP2 / XRPL | Offline codec + $0-reserved facilitator | Host; gateway never signs settlement; hardCap $0, reservedCalls=1 | `docs/a2a-x402.md` + qualification |
| Local audio (OpenAI-compatible) | Direct API (loopback) | Local operator; zero-cost proof + SSRF guard | qualification gap G2 |

### Repo role register (reference implementation)

Reference implementation: the operator's repo family; roles verified by inspection 2026-12-17.

| Repo | Integration role | Owning record (continuity_id) |
|---|---|---|
| agentic-os | ADLC harness; GitHub API backend; own MCP server (loopback-only, deploymentAllowed:false); invocation catalog; fleet ownership pins | `ADOPTABLE-PIPELINE-001` (rung not re-verified here — G5) |
| agentic-gateway | Capability gateway: registry, gates, adapters, MCP stdio/HTTP/WebMCP, edge Worker target | `portable-capability-gateway@1.3.2` |
| agentic-graph | Consumes gateway resolver/provider-profiles; external-tool gateway contract; export/payment/voice runtimes | `universal-gateway`; payments/XRPL records |
| agentic-canvas-os | Observability control surface; Worker forwards to MCP control plane | `CANVAS-CONTROL-SURFACE-001` |
| agentic-commerce-os | Commerce rails: Stripe checkout/webhook, x402 gate/settlement journal; owns pricing/settlement | `COMMERCE-CONTROL-PLANE-001` |
| agentic-trading-platform | Device-local journal; consumes pinned gateway quote path; read-only | `AGENTIC-TRADING-HYBRID-001` |
| agentic-database / agentic-base | Local record stores; no external network | `agentic-database-local-record-store`; `headless-data-base` |
| agentic-skills | Portable plain-text skills; digests only, no execution | `AGENTIC-SKILLS-ADLC-CLOSEOUT-001` |
| mcp / sites | mcp working tree absent (unverified); sites holds one offline storybook | gap G5 |

### Ecosystem contract

| Participant / job | Value exchange / payer | Native owner / exact revision | Interface / authority | Current evidence / gap | Cost, privacy, exit |
|---|---|---|---|---|---|
| Agent consumer / call capability | Typed tool result | gateway registry @ E1 revision | MCP/WebMCP; tier gate | E1 exact pin checked; remaining role joins open (G1) | $0 read; no secret exposure; exit = unmount |
| Operator / control spend & credentials | Safety, receipts | effect gate @ E3 revision | confirm/estimate/HITL | E3 mocked proofs; live G3 | $0 checks; operator-owned secrets; exit = revoke grant |
| Provider / serve API | Quota, ToS compliance | admission register rows | allowlist + scope split | per-row receipts; G2 gaps | provider quota/ToS; exit = remove admission |
| Consuming repo / reuse | Saved integration time | fleet-ownership/owner-reuse pins E8 | digest pins, exact consumer revisions | digests checked; two source pins stale (G1) | FOSS licenses; exit = unpin |

**Developer path:** discovery → local rehearsal (mocked) → authenticated invocation (operator-established) → events/webhooks → reconciliation (receipt vs order) → support (typed refusals) → version retirement (pin bump). **Dependency order:** portable contract → domain owner → transport adapter → view; acyclic, pins exact. **External seams:** provider ToS/quota provenance per admission row; $0 fallback = offline codec or refusal; no hidden vendor dependency in the requirement layer.

### Quality attributes

| Attribute | Scenario | Pattern | Validation |
|---|---|---|---|
| Performance | Discovery under load | $0 offline registry; TTL cache | budget tests (≤600 lines/file, chunk caps) |
| Security | Secret in payload/log | pattern guards + payload allowlists | security test suite (E3) |
| Reliability | Ambiguous mutating outcome | one-dispatch ledger burned even on failure; never re-submit | gate tests (E3) |
| Observability | Every dispatch | costLog {durationMs, bytes, exitCode, dispatched} | receipt digests |
| Offline behaviour | Connectivity loss | offline codecs + local stores remain; remote refuses typed | airplane-mode pass unrun (G1) |
| TCO | 12-month spend | $0 local runtime default; edge variant separate, unverified | G4; monthly audit at first deployment |
| Token cost | Agent read paths | zero-token discovery/read | catalog digest checks (E5) |

### Deploy Boundary Register

| Boundary | From lane | To lane | Evidence Reference | Operator instruction | Rollback statement | State |
|---|---|---|---|---|---|---|
| Gateway source → edge delivery | Authoring | Delivery | E1 deployment gate (receipt required) | none | redeploy prior protected revision + readback | closed |
| Harness MCP → any hosted surface | Authoring | Delivery | server.json deploymentAllowed:false | none | n/a — no deploy path | closed |
| Commerce settlement | Authoring | Delivery | commerce-owned record | none | settlement journal reversal path (owner) | closed |

### Diagram Register

| Diagram | Class | Notation | Surface | Projects | Nodes | Edges | Clusters | Version |
|---|---|---|---|---|---|---|---|---|
| D1 integration topology | topology | mermaid flowchart TB | authoring + canvas | yes | 11 | 12 | 4 | 1 |

### Component inventory

| Layer | Component | File / Module (reference implementation) | Local rung | Delivered rung |
|---|---|---|---|---|
| Federation | Tool registry + tiers | agentic-gateway `mcp/tools.mjs` | runtime-ready (E1) | undocumented |
| Safety | Effect gate + chargeable ledger | `connectors/alibaba-cloud-core.mjs`, `-mcp.mjs` | runtime-ready (E3 owner; mocked proof) | undocumented |
| Safety | Secret guards | `test/mcp-security.test.mjs` | runtime-ready (E3 owner; mocked proof) | undocumented |
| Transport | Host-CLI / remote-MCP / HTTPS / codec adapters | `connectors/*` | per owning record (E1–E4) | undocumented |
| Harness | Invocation catalog + MCP server | agentic-os `catalog/invocation.json`, `src/mcp-server.mjs` | undocumented here (G5: owning record not re-verified) | undocumented |
| Evidence | Fleet ownership / reuse pins | agentic-os `catalog/fleet-ownership.json`, `owner-reuse.json` | spec-complete (pins exist; recheck unrun) | undocumented |
| Portfolio | This joined record | guidelines (this file) | spec-complete | undocumented |

## ADR — material decisions

### ADR-1: Federate external capabilities through one capability gateway
**Status:** Accepted · **Date:** 2026-12-17
**Context:** Consumers repeatedly re-acquire the same external capability with inconsistent safety.
**Decision:** One registry + shared fail-closed gate; consumers pin exact exports/revisions instead of re-implementing.
**Alternatives:** (1) Per-repo bespoke adapters — fast start, drift and duplicate gates; (2) FOSS alternative: direct SDK calls per consumer or a generic tool-kit library — no shared effect ledger, credential sprawl.
**Rationale:** The gate is the load-bearing asset; reuse beats rebuild (P1, P4).
**Reuse compatibility:** Direct owner reuse via digest pins (E8); no extraction needed; differing transports stay behind one classification.
**TCO impact:**

| Dimension | Chosen (local) | Chosen (edge) | FOSS alt (local) | Delta / 12 mo |
|---|---|---|---|---|
| Infra + egress | $0 | unverified (G4) | $0 | $0 local |
| Ops burden | Low | Med | High (N gates) | — |
| Vendor risk | Low | Med | Low | — |

**Consequences:** + one gate to audit; − gateway is a shared failure point (mitigated: typed refusals, per-connector isolation); revisit if a consumer needs an effect class the gate cannot express.

### ADR-2: Operator-owned credential boundary, three patterns
**Status:** Accepted · **Date:** 2026-12-17
**Context:** Provider credentials must never pass through the agent or the public evidence plane.
**Decision:** Three patterns only: host-CLI session bridge (bridge never reads the profile store); remote server-side-credentialed MCP (payloads-only, secret-pattern refusal); host-env HTTPS builders. Receipts redact identity values; unredacted capture stays operator-local.
**Alternatives:** (1) Gateway-held vault — larger blast radius, rotation burden; (2) FOSS alternative: per-connector ad hoc env handling — drift, no uniform guard.
**Rationale:** Smallest secret surface; uniform guard testable once (P2).
**Reuse compatibility:** Extends the existing secret guards; no second vault or store.
**TCO impact:** $0 all variants (no vault infra); ops burden Low vs Med for a vault; vendor risk unchanged.
**Consequences:** + operator must establish connections out-of-band (named human gate, stated here); − live rehearsals need operator scheduling; revisit if a provider cannot express any of the three patterns.

### ADR-3: Classify admission by effect, not transport or vendor
**Status:** Accepted · **Date:** 2026-12-17
**Context:** API, SDK and MCP routes can each reach read-only or chargeable operations; tool-name classification is insufficient (a script payload can call many APIs).
**Decision:** Four effect classes (offline $0, read-only remote, chargeable, mutating) with one gate order: enable → tier → allowlist → confirmation → recorded estimate (chargeable) → plan-before-apply where applicable → human approval → one dispatch. Remote discovery/docs are gated, never $0 offline.
**Alternatives:** (1) Vendor-specific tool surfaces — N gates, drift; (2) FOSS alternative: MCP-only federation — excludes offline codecs and host bridges that are already proven.
**Rationale:** Effect is the invariant; transport is an adapter detail (P3, F5).
**Reuse compatibility:** Contract-only adapter per transport; domain gate shared; equivalence evidenced for one dual-backend capability (E3), parity recheck V5.
**TCO impact:** $0 local; edge variant inherits gateway TCO (G4); no per-vendor licensing added.
**Consequences:** + new providers admit by classification checklist; − script-like payloads need content classification (owning record Phase F); revisit on a new effect class.

### ADR-4: Portfolio record joins evidence; it never re-grades it
**Status:** Accepted · **Date:** 2026-12-17
**Context:** Re-verifying every capability locally per portfolio revision is costly; copying rungs without joins drifts.
**Decision:** Join by exact `continuity_id@revision` + protected revision + receipt; preserve unaffected evidence by reference; recheck only on drift (V4/V6); gaps stay explicit; this record's own rung advances only on its own VCC evidence.
**Alternatives:** (1) Full local re-verification — thorough, uneconomic per increment; (2) FOSS alternative: monorepo single record — collapses ownership, violates one-owner-per-capability.
**Rationale:** Time/resource economy with auditability (P4).
**Reuse compatibility:** Consumes owning records unchanged; no second roadmap or register (portfolio roadmap references per-capability roadmaps).
**TCO impact:** read-only recheck $0; authoring tokens unmetered.
**Consequences:** + cheap increments; − stale joins possible between rechecks (mitigated: drift-triggered recheck, G1); revisit when pins move.

## MVP — federated read-only baseline

**Projects:** PRD Must F1–F4 · TAD registry/gate/adapters/evidence plane · ADR-1–4 at `PORTABLE-INTEGRATIONS-001@0.1.1`.

| Feature | VCC | Evidence Reference | Local rung | Delivered rung |
|---|---|---|---|---|
| F1 | V1 | E1: gateway record @1.3.2, registry pins 37 tools/12 resources/4 prompts, suite 559/559 receipted at cited revision; surface authoring | runtime-ready (owner) | undocumented |
| F2 | V2 | E3: secret-guard + payload-allowlist tests at `87f6e0bd6f50b664dbeba5e83ddca75b4e8e808b` (PR #140, protected-push run 49962565692); surface authoring | runtime-ready (owner record at this pin; mocked evidence) | undocumented |
| F3 | V3 | E3: chargeable-gate tests at `68ab56a4a872097b7275942b0c8a1c78b33cf5d3` (PR #135, run 49951724153); MCP HITL/ledger at `87f6e0bd6f50b664dbeba5e83ddca75b4e8e808b`; surface authoring | runtime-ready (owner records at these pins; mocked evidence) | undocumented |
| F4 | V4 | This record's join table; E1–E4 exact gateway pin checked; role-only revisions and E5/G5 remain open (G1) | spec-complete | undocumented |

**Demo Skeleton:** Hook (5 s) → Probe (10 s) → Reveal = V1 (15 s) → discover a capability, invoke one read-only tool, show its digest-bound receipt (30 s) → Close (5 s). Total 65 s ≤ 90 s budget. Domain action is the product's own federated invocation; no device or channel hardcoded.
**Domain-Object Rubric:** unassessed at portfolio level; blocker = no clean pilot run (G1). Next assessment after the V4–V6 recheck.
**Min-viable scope:** the join + read-only baseline above. **Won't (this increment):** live dispatch, deployment, new providers, script admission.

### Roadmap (portfolio increments only; per-capability roadmaps stay with their owners)

| Phase / outcome | Pain evidence / rank | Reuse / new delta / owner | Prerequisite / exit VCC | Bounds / wait condition | Stop, recovery / next check |
|---|---|---|---|---|---|
| I — baselined join (this revision) | P4 hypothesis / 1 | Reuse E1–E8; delta = this record / Integration Engineering | none / V4 stated | ≤1 authoring lane, $0 | stop on unresolvable join; successor = recheck lane |
| II — read-only recheck at pins | P4 / 2 | Recheck V4/V6 + V5/V7 parity; no code delta | Phase I / V4, V6 green | read-only, $0, ≤1 lane | stop on drift → route to owning record; rollback = revert join revision |
| III — demand-gated provider admission | S1 demand test / 3 | Admission checklist (ADR-3); smallest adapter delta | named demand signal + Phase II / new VCC per provider | $0 mocked proof first; live only under operator authority | stop if no demand evidence; revisit trigger = first external integrator request |
| IV — delivery projection | S2 / 4 | Reuse E1 edge-delivery path | operator instruction + deployment receipt / V8 | Deploy Boundary closed until instructed; external wait, recheck on instruction | rollback = prior protected revision + readback |

**Deferred ideas:** sandboxed multi-call script admission (owning record Phase F, demand-gated); settlement signing (commerce owner); per-provider qualification receipts (G2, owner Integration Engineering, revisit at next admission).
**Milestones:** documentation = this revision; local proof = Phase II; source release = owning lanes; deployment/first collection/repeat demand = separate evidence, none claimed.

## GTM — solo operator / integrator segment

**Projects:** MVP slice · pains P1–P4 · WTP unvalidated at `PORTABLE-INTEGRATIONS-001@0.1.1`.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| S1 integration-reuse savings (internal stack) | yes (operator's own repos) | 1 | historical pins exist; current source-pin drift remains (E8/G1) | not validated | none |
| S2 hosted gateway/edge delivery | hypothetical | 2 | not proven live | not validated | none |
| S3 commerce settlement rails | owned elsewhere | 3 | commerce record owns | not validated here | none (no duplicate ownership) |

**Learn loop:** cheapest test = one external integrator completing discover→read-only call→receipt unaided (TTV ≤10 min); observe integration time and failed actions; record under [Lean Startup](./lean-startup-guidelines.md#learning-loop). No first dollar, no demand-validated claim. **Roadmap join:** Phase III gates on this test; continue/pivot/stop threshold recorded there. **Ecosystem dependency:** TAD participant rows + P1–P4 at this revision.

## Coverage — C01–C16

**Join:** `PORTABLE-INTEGRATIONS-001@0.1.1` · **As of:** 2026-12-17 · **Owner:** Integration Engineering
**0:** grounded opportunity = built federated gateway + unjoined portfolio evidence; unknowns = demand, edge TCO, live proofs. **1:** one recheckable portfolio join; scope = authoring; window = this increment.

| Domain ID | Decision | Source section@revision | Evidence / gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 | covered | PRD@0.1.1 | personas/pains; demand unvalidated | Product | S1 demand test |
| C02 | deferred | GTM@0.1.1 | no buyer evidence; internal-tooling stage | GTM | first external integrator request |
| C03 | covered | GTM + ADR-1@0.1.1 | offer = reuse fabric; alternatives stated | GTM | S1 test |
| C04 | covered | PRD@0.1.1 | journey, Must stories, VCCs | Product | resolve role-only revisions and E5/G5 (G1) |
| C05 | covered | TAD@0.1.1 | topology, contracts, boundaries, pins | Architecture | V5/V6 |
| C06 | covered | TAD quality + ADR-2/3@0.1.1 | guards, ledger, recovery; live gaps G2/G3 | Architecture | qualification receipts |
| C07 | covered | ADR-1–4@0.1.1 | alternatives, consequences, revisit | Architecture | drift trigger |
| C08 | covered | MVP@0.1.1 | slice + evidence joins + gaps | Product | Phase II |
| C09 | deferred | GTM@0.1.1 | no external users yet | GTM | S1 test |
| C10 | covered | TAD ecosystem@0.1.1 | operator-owned delivery/support; typed refusals | Integration Engineering | first admission |
| C11 | covered | TAD seams@0.1.1 | solo operator; FOSS license + provider ToS pins; no hiring | Integration Engineering | new provider ToS review |
| C12 | deferred | GTM@0.1.1 | $0 baseline; venture model owns statements | GTM | first-dollar test |
| C13 | not-applicable | — | bootstrap, no capital ask; $0 FOSS stack | Integration Engineering (reviewer) | funding decision |
| C14 | covered | Context + E1–E8@0.1.1 | lane/receipt discipline cited; authoring-only | Integration Engineering | successor lane |
| C15 | not-applicable | — | no audience projection requested | Integration Engineering (reviewer) | audience decision |
| C16 | covered | MVP roadmap + GTM@0.1.1 | learn loop, thresholds, successor | Product | Phase II |

**Coverage:** 16/16 dispositioned; 11/14 applicable covered; 3 deferred; 2 not applicable.
**Local / delivered readiness:** spec-complete / undocumented for this record; per-capability rungs preserved at their owning records (E1–E4), never blended.

## Evidence references and gaps

Reference implementation — evidence joins cite the operator's repos at exact protected revisions.

| ID | Evidence | proves / does not prove |
|---|---|---|
| E1 | agentic-gateway `docs/prd-tad-adr-mvp-gtm-agentic-gateway.md` @1.3.2 (2026-12-16), local runtime-ready / delivered undocumented; registry pins 37/12/4; latest receipted suite 559/559 | source + local runtime claims at cited revision; not deployment or demand |
| E2 | WhatsApp Cloud record @1.1.0 (2026-12-11), runtime-ready / undocumented; host-bound send + webhook | owner-scoped; live provider proof per its own receipts |
| E3 | `portable-capability-gateway-alibaba-cloud-core@1.8.0` at gateway `b82bd0b9618a1a7c0d47c63e3a1b55f48117c6e1`: runtime-ready / undocumented; merge ([PR #142](https://github.com/huijoohwee/agentic-gateway/pull/142), Integration Gate run 49965300325, protected-push run 49965511627). Historical owner records: read-only rehearsal `7893dc1e1fd9d0f683e5a6c078853986f30727f9` (`@1.1.0`, dev-proven / undocumented, PR #131); chargeable gate `68ab56a4a872097b7275942b0c8a1c78b33cf5d3` (`@1.3.0`, runtime-ready / undocumented, PR #135, run 49951724153); MCP Core `87f6e0bd6f50b664dbeba5e83ddca75b4e8e808b` (`@1.6.0`, runtime-ready / undocumented, PR #140, protected-push 49962565692). RunScript admission planned only | Exact owner rungs kept per pin; mocked evidence and one read-only rehearsal; not live chargeable or script admission |
| E4 | Lark suites `portable-table-handoff@1.0.1` (2026-12-07), dev-proven / undocumented, synthetic/offline | export-first read-only slice; not live suite proof |
| E5 | agentic-os `server.json` + `__tests__/mcp-server.test.mjs`; `catalog/invocation.json` (41 commands, digest-verified) + `__tests__/invocation.test.mjs`; loopback-only HTTP, deploymentAllowed:false | harness MCP + invocation contract; owning record rung not re-verified (G5) |
| E6 | `docs/protocol-interoperability.md`: UCP 2026-08-25 (`b4bafbb5`), ACP 2026-04-17 (`7fdd78df`) offline adapters, digest-pinned | codec conformance; no dispatch or settlement |
| E7 | `docs/a2a-x402.md` + `qualification/a2a-x402.md`: x402 v1/v2, AP2 v0.2, CAIP-2, $0-reserved facilitator (hardCap $0, reservedCalls=1, replay fence) | qualification at $0; settlement owned by commerce record |
| E8 | At `agentic-os@5027f1d1500e3527198cffc736c18d7b795007d8`, `catalog/fleet-ownership.json` SHA-256 `b72b923caa4339eee4c6629b391be44759d1f7d82f2bc5b3a3112b53aefa1e44`; `catalog/owner-reuse.json` SHA-256 `638fa9402426afde252ffcce1eed98e1b557f820b61376eca8604c752cc39f5f`. Owner-reuse audits passed at website baseline `f924c1f9a6cfb371f9a34fa89bafdd25e8f1bde7` → `9d94591091a6fd29acec1699ed766060c42b5f37` and OS baseline `3ed239e9f3591ade6bfb84b5262e2c0487bd7039` → OS pin above, with zero errors or pin discrepancies. Exact `check-fleet-reuse` at the OS pin checked 3 capabilities, 0 repairs, 5 stale pins; two changed gateway sources are pinned at `b7f09173f7d6178327ed4797a86166ede7559ad1` versus owner main `b82bd0b9618a1a7c0d47c63e3a1b55f48117c6e1` (57 commits behind): `references.mjs` and `catalog/PROMPT-PRESETS.md`. Three other stale pins report no changed source bytes. `fleet-ownership.json` is the sole owner list; `owner-reuse.json` holds reuse digests. | Digests resolve, but V6 is blocked by changed owner sources; no second ownership register |

| Gap | Missing evidence | Owner | Next check / unblock |
|---|---|---|---|
| G1 | V4 resolves E1–E4 at gateway `b82bd0b9618a1a7c0d47c63e3a1b55f48117c6e1`, but role-only rows lack exact revisions and E5/G5 remains unverified. V6 digests resolve, while two changed gateway sources remain behind the registered reuse pin. V5/V7 are unrun; no new suite receipt was generated. | Integration Engineering | Supply exact owner revisions for the unresolved V4 rows and refresh the two gateway reuse pins in agentic-os; then rerun V4/V6 and inspect V5/V7 |
| G2 | Per-provider qualification receipts: Notion/Airtable handoff, market-data desk, local audio | Integration Engineering | receipt lane per provider at next admission |
| G3 | Live chargeable proof (spend authority absent); MCP live rehearsal (connection authority granted, connection not established); script admission planned | Operator | explicit operator authority + out-of-band connection; one confirmed dispatch; digest-bound redacted receipt |
| G4 | Delivered rung everywhere undocumented; edge TCO unverified | Operator | operator-instructed delivery lane + deployment receipt |
| G5 | Harness owning-record rungs not re-verified; `mcp` repo working tree absent | Integration Engineering | inspect owning records at next recheck |

**Readiness statement:** local `spec-complete` — V4 is partial because several repo-role joins still lack exact revisions and E5/G5 is unverified; V6 is blocked by the E8 reuse-pin drift; V5, V7 and V8 remain unrun. Joined per-capability rungs stay exactly as their owning records state. Delivered `undocumented` — no deployment receipt exists in the joined set. No claim here advances any rung.

**Next bounded action:** route the missing V4 revisions to their owning records and the two changed gateway sources to the agentic-os reuse-pin owner; rerun V4/V6 after those inputs change, then perform the still-unrun V5/V7 parity inspection. This recheck made no provider calls and incurred $0 external spend. Live rehearsals, delivery and new admissions remain operator-gated.
