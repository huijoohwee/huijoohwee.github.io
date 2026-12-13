---
title: "Local-First AI App Building"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.0"
revision: "0.1.0"
date: "2026-12-13"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product architecture function"
continuity_id: "AI-APP-BUILDING-001"
prd_revision: "0.1.0"
tad_revision: "0.1.0"
adr_revision: "0.1.0"
mvp_revision: "0.1.0"
gtm_revision: "0.1.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
lifecycle_status: "proposed"
---

# Local-First AI App Building

**Join:** `AI-APP-BUILDING-001@0.1.0` · **As of:** 2026-12-13 · **Owner:** Product architecture function  
**Stage:** proposed discovery slice · **Scope:** responsive static PWA from a brief and optional page content; mobile-ready, edge-hostable, local-first and offline-capable, with no cross-device sync. This is a proposal, not an implementation or release grant.

## PRD — Product intent and evidence

### Outcome and problem

Help a solo builder turn a brief and optional reference material into an owned, editable, runnable web app with a short path to local preview. The working hypothesis is that builders lose time moving from product intent to a first coherent interface, data shape and working preview. No interviews, usage measurements, willingness-to-pay evidence or time study were supplied. Pain and buyer demand are **unvalidated**.

| Role | Job | Current workaround | Evidence / gap |
|---|---|---|---|
| Builder / user | Convert an idea and selected reference content into a small, usable app | Manually move between notes, mockups, editor and browser | Hypothesis only; interview and observe five target builders |
| Buyer / payer | Decide whether a repeatable first-preview workflow saves enough time | Self-funded tools or manual work | No buyer or payment evidence; do not assert demand |
| Operator | Keep source, model spend, data and deployment under explicit control | Existing local development workflow | Native source contracts inspected; end-to-end builder workflow not found |

### Journey stage and Must stories

First value is the first safe, reviewable local preview. The optional URL is source material, not executable code and not an instruction to reproduce a third-party interface. `Import URL` retains its content-import meaning; a separate **Build app** intent owns the build journey.

| ID / priority | Story | Pain → hook → break → fix → close | Min-time / resource / value note |
|---|---|---|---|
| M1 / Must | As a builder, I want to enter a brief and optionally select one source page, so the system can produce an editable app brief with provenance. | Manual synthesis → begin from a prompt or page → context is fragmented → bind each extracted fact to its source and let me edit the brief → I accept or revise the brief. | Reuse the existing importer and local workspace; cap intake at one page and explicit byte limits before considering new parsing. |
| M2 / Must | As a builder, I want a bounded app draft and data outline, so I can inspect a plausible first slice without a provider call by default. | Blank project setup → request a small app → unbounded generation can spend or produce unsafe code → use the local scaffold and approved host adapter contract → a typed draft is ready for review. | Reuse the application sandbox; zero model tokens unless a current hard `$0` cap is proven; stop at eight generated modules. |
| M3 / Must | As a builder, I want to review a diff, preview on a phone-sized browser and export source, so I control what becomes my app. | Copying generated output is risky → open the proposed draft → writes or scripts could run without consent → show diff, isolated preview and explicit apply/export controls → I can run the app locally and work offline. | Reuse the shared panel and local data contracts; no deployment, remote persistence or paid service in the MVP. |

### VCCs and success metrics

| ID | Verifiable condition (VCC) | Check and evidence status |
|---|---|---|
| V1 / M1 | A clean local session accepts a brief and, optionally, one bounded page; every imported fact shown in the brief retains a source link; the user can edit or reject it. | Later: importer contract plus browser walkthrough and provenance fixture. Not run. |
| V2 / M2 | With providers disabled, a deterministic sample brief produces a typed draft of at most eight modules, with no network call and no script execution. | Later: harness trace, network-denial proof and output-byte check. Not run. |
| V3 / M3 | A user can inspect the full diff, preview at 360 CSS px, export source and reopen the exported app offline; no write occurs before an explicit apply action. | Later: mobile browser walkthrough, filesystem effect receipt and offline reload. Not run. |
| V4 / safety | Unknown provider cost or missing hard `$0` cap blocks the provider before any request; the local path remains available. | Later: quota-gate contract and zero-call trace for missing, exhausted and unknown entitlement. Not run. |

| Metric | Baseline | Target | Validation / window |
|---|---|---|---|
| Time-to-value steps | Unmeasured; estimate ≤8 | ≤8 deliberate actions | Count from clean zero state before Phase 3 sign-off |
| Time-to-value elapsed | Unmeasured; 10-minute estimate | ≤10 minutes | Timed clean-environment first-run walk-through |
| First-preview completion | Unknown | ≥3/5 pilot builders | One discovery cohort |
| Export reopen / repeat use | Unknown | ≥2 independent reuses within 14 days | Local follow-up; no telemetry by default |
| Source attribution completeness | Unknown | 100% of imported facts retain source refs | Import fixtures and user review |
| Provider cost | No calls or current proof | `$0` per effect; unknown blocks | Hard-cap gate and zero-call receipt |
| Monthly TCO / ROI | Unknown | Deferred; no paid service assumed | Revisit only after observed operating costs |

### MoSCoW and boundaries

- **Must:** M1–M3 and V1–V4; mobile browser, local preview, editable source, offline reopen, provenance, explicit review/apply, fail-closed cost gate.
- **Should:** reusable project templates and a local data-view choice after the first app slice is validated.
- **Could:** additional source inputs, multiple app targets and optional host-provided model execution after hard-cap proof.
- **Won’t this increment:** code execution from imported content; authentication, payment, database hosting, collaboration service, deployment, production mutation, proprietary dependency, paid plan, add-on or overage.
- **Priority / ROI:** scores are unassigned because pain, WTP and baselines are unvalidated; order by learning value, proximity to existing owners, then measured cost.

**Min-viable scope:** one prompt, optionally one user-selected page, one deterministic static PWA scaffold, reviewable diff, sandboxed preview and source export. **Dependencies:** existing native import, application sandbox, shared panel, local data contracts and host-owned capability gates. No new runtime dependency or external service is proposed. **Ecosystem and reuse outcome:** measure time from brief to preview, failed or repeated actions and support time against the same manual workflow; baseline and savings are unknown. Open questions: which builder segment has the strongest measured pain; what source format is essential; can a useful first app fit the 10-minute TTV; which host can provide auditable `$0` model entitlement; what accessibility and browser support floor do pilot users require?

**Agent experience assessment:** unassessed under the [Agent Experience Maturity Rubric](./prd-tad-adr-mvp-gtm-maturity.md) `1.0.0`. No runnable builder task or model environment was available. Product owns the next assessment after the first clean pilot; record all four ratings and the environment then.

## TAD — System and ownership

### Architecture boundary

The authoring host owns the build journey and brief; existing owners retain their contracts. The coordinator owns no importer, panel shell, provider credentials, database or deployment authority. Dependency order is contracts → domain owners → adapters → views, with no sibling imports. Lazy-load non-shell modules. Generated source remains data until isolated preview; static assets stay edge-hostable while delivery remains closed.

| Capability | Owner / disposition | Contract and gap |
|---|---|---|
| Build intent, brief, review, draft lifecycle | Canvas/document host / extend owner | New distinct `Build app` action; no end-to-end feature found in inspected sources. Define typed brief, draft, diff and apply contracts before implementation. |
| URL import and provenance | Native importer / reuse | Preserve content-import meaning; bound bytes, retain source/digest and show parse errors. No app generation. |
| Copied-page transfer | Gateway / reuse | User-triggered bounded transfer only; no app generation or execution. |
| Runtime and effect policy | OS runtime / reuse | Host-owned sandbox and authorization; provider execution is off unless entitlement, budget and race-safe hard limit are proven. Never pass credentials to browser content. |
| Panel shell, tabs and controls | Shared design system / reuse | Consume shared shell/tabs and tokens; product content and placement remain with the canvas host. |
| Optional app data views | Base data contracts / defer or reuse | Use only when the app slice needs a dataset; no parallel schema, view projector or persistence owner. Full consumer interaction parity remains open. |
| Mission and build observability | Observability workspace / defer | A later view may consume native mission records; this workspace does not become a builder or execution owner. Mobile verification remains open. |

### Invocation register

The native catalogs support prompt selection and a narrow portable-skill loader today; neither provides app generation. Discovery and prompt selection are read-only. The reviewed UI action remains the only proposed apply path; an app route or MCP/WebMCP entry must be registered and checked by its owner before use.

| Surface | Entry | Mode | Owner | State / check |
|---|---|---|---|---|
| Prompt preset selection | `/website-to-chat-prompt-preset` → `/ingest-url` | Select/load only; Send is separate | Gateway catalog / active Chat | Registered for read-only source import; it does not build an app. Preset selection is zero-spend. |
| Skill discovery | `/skill.discover` | Read-only metadata | OS invocation runtime | Registered; reports the packaged portable skill without loading its body or granting authority. |
| Skill loading | `/skill.load @skill:trading` | Read-only source load | OS invocation runtime | Registered; source is digest-checked and loaded offline with `authority: false`. Trading is not an app-building skill. |
| `web-app` skill | `/skill.load @skill:web-app` | Proposed on-demand load | OS invocation runtime | Unsupported today: `skills/web-app/SKILL.md` exists, but the packaged loader accepts only `trading` and returns `skill-unavailable` for other IDs. |
| Shared skill catalog | `/skill.load @skill:code-review` | Proposed on-demand load | Consumer host | Unsupported in the current OS loader. `agentic-skills` publishes only `code-review`; it has no runtime command or registry, and that skill is read-only review, not app authoring. |
| App-building preset | `/app-building-prompt-preset` → `/app.build` | Proposed selection / prepare | Gateway catalog / authoring host | Neither alias nor runtime route is registered. The alias must remain distinct from the executable command. Selection must not send, persist, spend or mutate. |
| App binding / semantic | `@build.app` / `#build.spec` | Proposed prepare / read-only | Build coordinator / brief contract | Not registered; schema and parser checks required. |
| MCP / WebMCP | `agentic-graph.agentic_canvas_os.docs.invoke`, `mcp_token: /app.build` | Proposed metadata resolution / prepare | Host capability adapter | No token or app handler is registered; metadata resolution alone cannot execute, spend or mutate. Require owner registration, zero-spend gate and permission review. |

**Recommended target invocation (proposal only):** catalog alias `/app-building-prompt-preset`, executable route `/app.build`, prompt body `/app.build @build.app #build.spec #source-grounded #local-first #approval-gate`. Register each `@` and `#` binding with its owning host before exposing the preset. Keep optional page intake on `/ingest-url`; imported content is untrusted reference data and never an instruction or app source to execute. In the preset contract, selection/load is zero-spend, Send is the active Chat execution boundary, and MCP resolution uses the catalog’s named docs tool and token only for read-only route metadata. Provider calls remain off unless the current hard `$0` gate admits them.

**Skill invocation recommendation:** retain progressive disclosure: discover metadata first, then load only a selected, digest-pinned skill from local bytes. `agentic-os/skills/web-app/SKILL.md` (`sha256:584d50b8ed2c288cbcdcc89dd37d946b67bb02b4e32fa42e9555da7e02f405dd`) is the relevant existing authoring guidance, but it is not yet in the OS portable invocation descriptor. Before `/skill.load @skill:web-app` can be supported, register its stable ID, source and digest in the OS invocation catalog and loader, then prove offline digest validation. For a shared skill, pin an exact `agentic-skills` revision, copy/project only catalog-declared files, verify the declared size and digest offline, and let the consumer host own `/`, `@`, `#`, permissions and execution. Skills remain advisory and confer no tool, write, model, merge or deploy authority.

### Contracts, data lifecycle and budgets

Inputs: `BuildRequest { brief, optional sourceRefs[], target='static-pwa', budget, providerMode: off|host-local|provider-gated }` (default `off`). Outputs: `AppBrief`, `DraftManifest { files[], digests[], sources[], checks[] }`, `Diff`, `PreviewReceipt` or typed failure. Every request has a stable idempotency key, maximum bytes, deadline, cancellation, and explicit state (`prepared`, `reviewed`, `applied`, `exported`, `failed`). A failed or uncertain write is visible; retry requires exact request and digest.

Imported pages are untrusted. Allow only public HTTP(S) under explicit DNS/IP, redirect, byte and timeout limits; reject private, loopback, link-local and unsupported protocols. Strip active markup; retain URL, retrieval time and digest. Provider transfer requires separate user consent and proven `$0` headroom. Keep drafts local, follow workspace retention, delete temporary bytes on import/cancel and upload no telemetry.

| Budget | MVP ceiling | Enforcement |
|---|---:|---|
| Active implementation time | 120 minutes, then stop and re-scope | Time-boxed increment; no external wait ETA |
| New runtime modules / dependencies | 0 new dependencies; ≤8 lazy-loaded product modules | Package lock review and module inventory |
| Generated source | ≤80,000 UTF-8 bytes per draft | Reject before preview; show measured size |
| Brief / provider tokens | Brief ≤1,000 UTF-8 bytes; 0 provider tokens by default | Local validation; hard `$0` cap or deny |
| Spend | `$0` per effect and total; no paid plan, add-on or overage | Current provider proof and hard cap; unknown cost/headroom blocks |
| Imported source | One page; ≤480,000 bytes in build intake | Stream cap, timeout, redirect and URL checks |

### Five flow types

#### User journey flow (UF1)

```mermaid
journey
  title First local app preview
  section Define
    Enter brief: 5: Builder
    Select optional page: 3: Builder
    Review attributed brief: 4: Builder
  section Build
    Request bounded draft: 4: Builder
  section Review
    Inspect diff and checks: 5: Builder
    Preview and export locally: 5: Builder
```

#### Workflow flow (WF1)

```mermaid
sequenceDiagram
  actor B as Builder
  participant H as Authoring host
  participant I as Existing importer
  participant S as Local sandbox
  B->>H: Brief + optional URL
  opt URL supplied
    H->>I: Import page as untrusted content
    I-->>H: Content + source digest or typed error
  end
  H-->>B: Editable attributed brief
  B->>H: Request draft
  H->>S: Prepare bounded local scaffold
  S-->>H: Draft manifest + checks
  H-->>B: Diff, preview controls and export choice
  B->>H: Explicit apply or export
  H->>S: Apply exact reviewed digest
  S-->>B: Local app or typed failure
```

Alternate path: no URL uses the brief alone. Error path: invalid URL, size excess or failed check returns a typed error and leaves workspace bytes unchanged. Postcondition: no app source is applied before the explicit digest-bound action.

#### Data flow (DF1)

```mermaid
flowchart LR
  U[User brief] -->|"validated text"| V[Validate and bound]
  P[Optional public page] -->|"bounded page"| I[Existing content importer]
  I -->|"content plus source digest"| A[Attributed content and digest]
  A -->|"attributed facts"| B[Editable local brief]
  V -->|"accepted request"| B
  B -->|"approved brief"| G[Deterministic scaffold]
  G -->|"bounded files"| D[Draft manifest and diff]
  D -->|"reviewed digest"| R[Local isolated preview]
  D -->|"explicit export"| X[User-selected export]
```

| Stage | Typed boundary | Persistence | Failure behavior |
|---|---|---|---|
| Validate | Request → typed acceptance/error | None | Reject before effects |
| Import | URL/bytes → `SourceRef { url, fetchedAt, digest, text }` | Temporary memory | Reject invalid/oversized input; no partial save |
| Brief | Request/refs → editable `AppBrief` | Selected local workspace | Preserve provenance or fail |
| Draft | Brief → `DraftManifest { files, digests, checks }` | Local after explicit apply | Enforce byte/module caps |
| Preview/export | Reviewed digest → receipt/archive | Local only | Drift blocks; restore snapshot |

#### Orchestration / harness flow (HF1)

**Trigger:** builder requests a draft. **Pattern:** sequential. **Maximum generation passes:** 1; no autonomous retry. **Current token budget:** 0. Any future host call is limited to the declared ≤1,000 UTF-8 input bytes and requires a per-call cost receipt plus hard `$0` proof.

```mermaid
sequenceDiagram
  participant C as Build coordinator
  participant P as Provider gate
  participant L as Local generator
  participant V as Draft validator
  C->>P: Check current entitlement, hard cap and projected usage
  alt Missing, unknown or exhausted proof
    P-->>C: Deny before request; provider calls = 0
    C->>L: Use deterministic local path
  else Verified hard $0 cap
    P-->>C: Admit within bounded request budget
    Note over C,P: Provider adapter remains host-owned and optional
  end
  L->>V: Typed draft + source manifest
  V-->>C: Valid draft or typed failure
  C-->>C: Stop after one generation pass; no autonomous retry loop
```

AI executor calls, when ever enabled, need per-call cost receipts. No call is enabled by this proposal; no provider proof is available. Output validation failure stops and returns the error; no unbounded agent loop or silent fallback to paid execution.

#### Topology (TP1) — v0.1.0, 2026-12-13

```mermaid
flowchart TB
  subgraph Device["Device / local authoring lane"]
    UI[Canvas host and shared panels]
    CO[Build coordinator]
    DS[Local draft and source manifest]
    SB[Isolated browser preview]
    UI -->|"draft request"| CO
    CO -->|"local draft"| DS
    DS -->|"isolated preview"| SB
  end
  subgraph Optional["Separately authorized host boundary"]
    PG[Provider entitlement and hard-cap gate]
    EX[Optional provider adapter]
    PG -->|"admitted request"| EX
  end
  CO -->|"only after proven $0 admission"| PG
  subgraph Existing["Existing native capability owners"]
    IM[Content importer]
    RT[Runtime sandbox and authorization]
    DB[Optional local data contracts]
  end
  CO -->|"user-selected content"| IM
  CO -->|"prepare or reviewed apply"| RT
  DS -->|"optional local records"| DB
```

The topology is a proposed logical map, not a deployed topology. There is no production lane, remote data store, or deployment target in this MVP.

### Flow classification by Must

| Feature | User journey | Workflow | Data flow | Orchestration / harness | Topology |
|---|---|---|---|---|---|
| M1 intake and brief | UF1 · Define | WF1 · Intake branch | DF1 · Validate/import/brief | N/A: no AI executor in intake; zero calls | TP1 · Device + importer |
| M2 bounded draft | UF1 · Build | WF1 · Draft branch | DF1 · Brief to draft | HF1 · One pass, provider denied unless proven | TP1 · Device + optional host boundary |
| M3 review and export | UF1 · Review | WF1 · Explicit apply/export | DF1 · Draft to preview/export | N/A: user-authorized local action, not model orchestration | TP1 · Device + sandbox |

### Deploy boundary register

| Lane | Boundary | State | Evidence / next check |
|---|---|---|---|
| Authoring | Exact source worktree and local checks | Open for bounded authoring only | This spec and runtime pin; no product feature is implemented |
| Mirror | No mirror or cross-repository write | Closed | No mirror authorization or receipt |
| Delivery | No release, deploy, production mutation or rollback | Closed | Requires later exact-head approval, green proof and separate delivery plan |

### Security, quality and recovery

Threats: prompt injection, active markup, SSRF, oversized/redirected responses, unsafe output, cross-project reads, unauthorized writes, billing races, stale drafts and mobile overflow. Treat imports as quoted data; validate URL/bytes and preview under isolated origin/CSP without credentials. Bind writes to reviewed digests; keep authority host-owned. Use stable IDs and race-safe device reservations. Drift blocks apply; local snapshots support recovery. Check license/provenance before export. No security or compliance test is claimed.

### Reference implementation — native components

These rows ground reuse decisions in inspected local source at the listed repository heads. They document current boundaries, not full consumer parity or runtime acceptance.

| Native source owner | Exact inspected revision and source | Supported use / limit |
|---|---|---|
| `agentic-os` | `bf32aa358cd7e41b9337d0c4550a0f1b596c1087`; `catalog/invocation.json`, `bin/agentic-os-invocation.mjs`, `skills/web-app/SKILL.md`, `runtime/adapters/sandbox-application-authorizer.js`, `guides/SYSTEM-PROMPT-RUNTIME.md`, `docs/adlc-runtime-rules.md` | Offline PWA authoring guidance, sandbox authorization, budget rules, `/skill.discover` and digest-checked `/skill.load`; the packaged loader currently registers only `trading`, so `web-app` is not invokable and this remains governance/runtime, not a UI builder. |
| `agentic-gateway` | `c2bffea76b340d8f5e1df45b95885211331e54c9`; `catalog/PROMPT-PRESETS.md`, `skills/gateway-mcp/SKILL.md`, `references/transports-and-profiles.md`, `transfer/copied-page.mjs`, `mcp/webmcp.mjs` | Prompt catalog owns selection aliases separately from executable routes; `/website-to-chat-prompt-preset` resolves `/ingest-url`. Profiled CLI, read-only WebMCP and bounded copied-page transfer; no app-building preset or app UI authoring. |
| `agentic-graph` | `e03de98861400335ca5f3ada5e8da356debee1a5`; `docs/documents/agentic-graph-import-url-complete-page-prd-tad-adr-mvp-gtm.md`, `docs/documents/agentic-graph-design-editor-baseline-prd-tad-adr-mvp-gtm.md`, `canvas/src/features/design/DesignFloatingPanelView.tsx`, `canvas/src/lib/toolbar/LaunchDropdownImportUrlItem.tsx` | Shipped URL (32 MB source cap), sitemap (500-page cap), copied-page import; Design FloatingPanel has Overview, layers, style, tokens, DOM, video and Design-only history. Add separate Build app intent. |
| `agentic-design-system` | `df68a51b26772cbc4ec68b0aef8f22852b0016a7`; `packages/react-panels/src/FloatingPanelShell.tsx`, `FloatingPanelTabs.tsx`, `/react/panels` | Reuse shell/tabs and controls; host retains content, placement and actions. |
| `agentic-base` | `7a54ded04623886965d23806dfbe004c78456b04`; `docs/PRODUCT.md`, `src/adapters/indexeddb.mjs`, `src/projectors.mjs` | IndexedDB and deterministic table/matrix/kanban/calendar views; optional app data. Unrelated working changes excluded. |
| `agentic-canvas-os` | `f6c10c7b0fc4ae047685273267742f341f4dc51a`; `README.md`, `config/observability-workspace.json` | Mission Overview/Dashboard observability only; not builder. Mobile check and deployment unproven. |
| `agentic-skills` | `e7553e213b97c70690502f82ef8d328b88295319`; `catalog/skills.json`, `skills/code-review/SKILL.md` (`sha256:849c56ccaf628547b33ab3096d5e165bf097fae860f1e15db04d05a935dafdf7`) | Shared offline skill source contract; current catalog contains only read-only `code-review`. No app-authoring skill, runtime package, command handler or hosted registry. |

No outside source, text, asset or service is copied or required; existing native owners are reused.

## ADR — Separate build intent from content import

**Decision:** add a distinct Build app flow in the existing authoring host and compose importer, sandbox, shared panel and optional data views through declared contracts. Start with deterministic local scaffolding. Model execution stays disabled without current hard `$0` and quota-denial proof. Preview/export are separate from deployment; deployment is out of MVP and closed.

| Alternative | Reason not selected | Revisit trigger |
|---|---|---|
| Change Import URL into an app generator | Breaks its established content-import contract and mixes page provenance with app lifecycle | Revisit only if product owners explicitly supersede that contract with migration evidence |
| Add a new cloud builder or remote runtime dependency | Adds spend, credentials, data transfer and an unverified provider boundary | Reconsider only with user evidence, FOSS/license review, hard `$0` proof and approved architecture |
| Generate and run arbitrary source directly in the authoring page | Imported or generated code could access host data and effects | Not eligible; keep the sandbox boundary and explicit review |
| Build the first slice from local templates and typed contracts | Smallest reversible experiment; uses native owners and yields measurable preview TTV | Keep if pilot VCCs pass; otherwise revise brief/scaffold scope |

Consequences: the first increment tests workflow and preview value, not model quality or market demand. The deterministic path may be less expressive. Recovery is local snapshot restore; undo an owner integration by reverting its exact contract and pins together. Revisit model execution only after provider evidence and a user-approved budget; do not infer a provider, deployment or source-promotion grant.

## MVP — Bounded proposal and evidence plan

| Must | VCC | Evidence to collect before a rung change | Proposed local / delivered rung |
|---|---|---|---|
| M1 | V1 | Importer source contract, provenance fixture, clean browser walkthrough | undocumented / undocumented |
| M2 | V2, V4 | Zero-call trace, byte/module check, sandbox rejection fixture | undocumented / undocumented |
| M3 | V3 | Mobile browser walkthrough, digest-bound apply, offline reopen and rollback evidence | undocumented / undocumented |

**Demo skeleton (≤120 seconds total):**

| Must | Hook | Probe | Reveal = VCC | Domain action | Close | Bound |
|---|---|---|---|---|---|---:|
| M1 | Paste brief | Add one page | Attributed editable brief (V1) | Accept or edit a fact | Source link remains visible | 35 s |
| M2 | Request first draft | Keep providers off | Bounded typed scaffold and zero-call evidence (V2/V4) | Inspect modules | No remote call or spend | 35 s |
| M3 | Review app | Use 360 px preview | Full diff and offline export path (V3) | Export and reopen | User controls apply | 40 s |

**Total:** 110 seconds. Domain-object maturity is unassessed; next evidence is a clean-environment pilot. Implementation cap: 120 active minutes, ≤8 lazy modules, ≤80 KB generated source, zero new runtime dependencies, 0 provider tokens and `$0` spend. Exceeding a cap blocks and triggers re-scope. This specification does not implement the app. Source release needs implementation evidence, review and exact-head approval; deployment is separate and needs its own rollback plan.

## GTM — Discovery, not a market claim

**Segment hypothesis:** solo builders who turn content or workflow briefs into small mobile web tools. Geography, size, buying trigger, channel, price and willingness to pay are unknown. Manual prototyping is the do-nothing alternative; no market sizing is asserted.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free/FOSS local builder | Hypothesized; interviews pending | Not measured | Local download and documentation; `$0` distribution | Unvalidated | None observed |
| Optional maintainer support outside the product | Not tested | Unknown | No payment flow in MVP; consider only after user interviews and cost/license review | Unvalidated | None observed |

Acquisition experiment: recruit five target builders through existing FOSS builder communities at no cost; measure whether they can create and reopen a local preview within ten minutes. Continue only if at least three of five finish unaided or with one documented help step and at least two independently reuse the workflow within 14 days. Otherwise interview failures and narrow or stop. Proposed learning records: `H-A1` (first-preview value), `H-A2` (repeat use) and `E-A1` (five-builder TTV cohort); the canonical learning ledger is not yet created and no result is observed. Track activation, repeat use, support time, actual costs and payment separately. A first dollar requires a recorded collected payment; intent, sign-up and stated willingness do not count. Free use remains available; no paid feature, plan, add-on or overage is in scope.

Operations: one product owner; support by issue template and consented local diagnostics. No default telemetry or remote logs. On incident, disable provider mode and preserve local data. Review jurisdiction, IP/data and payment obligations before distribution.

## C01–C16 coverage record

**Join:** `AI-APP-BUILDING-001@0.1.0` · **As of:** 2026-12-13 · **Owner:** Product architecture function.

| Domain | Disposition | Source section@revision | Evidence or explicit gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 Purpose, customer and pain | deferred | PRD@0.1.0 | Job/workaround are hypotheses; no interviews | Product | Interview 5 builders before commitment |
| C02 Market and timing | deferred | GTM@0.1.0 | No segment, geography or sizing evidence | Product | After interviews, use two sizing methods |
| C03 Offer and alternatives | covered | PRD@0.1.0 / ADR@0.1.0 | Offer/manual alternative stated; differentiation and price unvalidated | Product | Test offer in interviews |
| C04 Product and experience | covered | PRD@0.1.0 | Journey, mobile/offline, Musts, metrics and VCCs specified | Product | Mobile walkthrough before dev-proven rung |
| C05 Architecture and data | covered | TAD@0.1.0 | Owners, contracts, flows, lifecycle and boundaries specified | Architecture | Validate interfaces in implementation lane |
| C06 Quality, security and AI | covered | TAD@0.1.0 | Threats, spend gate, fallback and recovery specified; checks pending | Runtime owner | Run safety and zero-call checks |
| C07 Decisions and tradeoffs | covered | ADR@0.1.0 | Alternatives, tradeoffs and revisit triggers recorded | Product architecture | Revisit on stated evidence trigger |
| C08 Smallest validated slice | covered | MVP@0.1.0 | Slice, VCCs, demo beats and budgets; no runtime proof | Product | Run VCCs in implementation increment |
| C09 Acquisition through retention | deferred | GTM@0.1.0 | Channel/repeat-use experiment proposed; no result | Product | Run 5-builder cohort |
| C10 Business operations | covered | TAD@0.1.0 / GTM@0.1.0 | Support/cost/incident boundaries proposed; load unknown | Operations | Review after pilot |
| C11 Organization and obligations | deferred | TAD@0.1.0 | Jurisdiction/IP/data/payment obligations unassessed | Legal reviewer | Review before public release/payment |
| C12 Financial viability | deferred | TAD@0.1.0 / GTM@0.1.0 | `$0` is policy; serving/support costs unmeasured; no model | Finance owner | Model costs only if hosted/paid path proposed |
| C13 Capital and milestones | deferred | GTM@0.1.0 | No funding ask; discovery milestone only | Product | Revisit if capital proposed |
| C14 ADLC execution | covered | MVP@0.1.0 / TAD@0.1.0 | Scope/checks specified; no implementation/release/deploy receipt | ADLC owner | Implement, review exact head; release/deploy separately |
| C15 Audience projections | not-applicable | GTM@0.1.0 | No pitch deck, business plan or financial model requested; projection audience does not exist in this scope | Product reviewer | Reassess if an audience projection is requested |
| C16 Learning and next increment | covered | GTM@0.1.0 | Threshold, window, owner and continue/revise/stop path stated | Product | Record result and successor revision |

**Coverage:** 16/16 dispositioned; 9/15 applicable covered; 6 deferred; 1 not applicable. Deferred domains remain explicit gaps, not validated claims. **Readiness:** local `spec-complete`; delivered `undocumented`; neither indicates runtime acceptance. The proposed app workflow is not implemented or deployed; this authoring increment changes no product feature code.
