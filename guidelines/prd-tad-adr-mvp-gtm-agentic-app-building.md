---
title: "Local-First AI App Building"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.5.0"
revision: "0.5.0"
date: "2026-12-14"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product architecture function"
continuity_id: "AI-APP-BUILDING-001"
prd_revision: "0.5.0"
tad_revision: "0.5.0"
adr_revision: "0.5.0"
mvp_revision: "0.5.0"
gtm_revision: "0.5.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
lifecycle_status: "proposed"
---

# Local-First AI App Building

**Join:** `AI-APP-BUILDING-001@0.5.0` · **As of:** 2026-12-14 · **Owner:** Product architecture function
**Stage:** Dev implementation integrated, including the Build app selector repair; VCC acceptance and discovery remain incomplete · **Scope:** responsive static PWA from a brief and optional page content; mobile-ready, edge-hostable, local-first and offline-capable, with no cross-device sync. Source integration grants no deployment or demand claim.

## PRD — Product intent and evidence

### Outcome and problem

Help a solo builder turn a brief and optional reference material into an owned, editable, runnable web app with a short path to local preview. The working hypothesis is that builders lose time moving from product intent to a first coherent interface, data shape and working preview. No interviews, usage measurements, willingness-to-pay evidence or time study were supplied. Pain and buyer demand are **unvalidated**.

| Role | Job | Current workaround | Evidence / gap |
|---|---|---|---|
| Builder / user | Convert an idea and selected reference content into a small, usable app | Manually move between notes, mockups, editor and browser | Hypothesis only; interview and observe five target builders |
| Buyer / payer | Decide whether a repeatable first-preview workflow saves enough time | Self-funded tools or manual work | No buyer or payment evidence; do not assert demand |
| Operator | Keep source, model spend, data and deployment under explicit control | Existing local development workflow | Graph's Build app selector repair is integrated and browser-verified; URL intake, Chat submission and full VCC acceptance remain incomplete. |

### Journey stage and Must stories

First value is the first safe, reviewable local preview. The optional URL is source material, not executable code and not an instruction to reproduce a third-party interface. `Import URL` retains its content-import meaning; a separate **Build app** intent owns the build journey.

| ID / priority | Story | Pain → hook → break → fix → close | Min-time / resource / value note |
|---|---|---|---|
| M1 / Must | As a builder, I want a brief, optional source page and an editable Canvas flow map, so I can review the app's scope before source is drafted. | Manual synthesis → brief and source → context is fragmented → preserve source refs and reuse FloatingPanel Chat-to-diagram for a user-flow or architecture map → I accept or revise both brief and map. | Reuse `/canvas.project`, its process-map preset and local workspace; one source page, bounded bytes, no parallel diagram engine. |
| M2 / Must | As a builder, I want a bounded app draft from the accepted brief and diagram, so I can inspect a plausible first slice without a provider call by default. | Blank project setup → request a small app → unbounded generation can spend or produce unsafe code → use the local scaffold and approved host adapter contract → a typed draft is ready for review. | Reuse the application sandbox and a digest-pinned diagram input; zero model tokens unless a current hard `$0` cap is proven; stop at eight generated modules. |
| M3 / Must | As a builder, I want to review a diff, preview on a phone-sized browser and export source, so I control what becomes my app. | Copying generated output is risky → open the proposed draft → writes or scripts could run without consent → show diff, isolated preview and explicit apply/export controls → I can run the app locally and work offline. | Reuse the shared panel and local data contracts; no deployment, remote persistence or paid service in the MVP. |

### VCCs and success metrics

| ID | Verifiable condition (VCC) | Check and evidence status |
|---|---|---|
| V1 / M1 | A clean local session accepts a brief and optional bounded page, retains source refs, and creates an editable app map through the existing Chat diagram path; local `Path` input works provider-off, and refinements preserve existing graph identity. | **Partial; local Chat-to-diagram authoring and stale-delivery protection have current source-suite evidence.** Graph PR #2290 at head `c5af5f9c1337188217fa0d912fb51854c64effbb` merged as `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`. On that current Graph revision, `canvas.graphAuthoring.mvp` passed 1/1 (441 ms); it covers connected-step parsing, Chat projection without a model generator, commit/undo/redo, and rejection of changed source, switched document, revised graph and late delivery. A provider-off browser fixture also showed `Added 3 nodes, 2 edges, 1 group · Diagram` for `Diagram Intake → Review → Deliver`. On reload the panel reported `History entry unavailable`; a follow-up Chat turn then hit a lazy `GraphEditorOverlay.tsx` load error, so builder handoff and persisted group read-back are not proven. URL-import receipt validation/current URL intake, Build app acceptance of a Chat-created map, app-builder local `Path` input, and a clean session remain unverified. The earlier fixture manifest digest `12ae9f7e0fa9b16537a79c397a303a5d982be73b0dee6eb8ce3269506064206d` proves serialization only. PR #2287 was closed after its scope was integrated through PR #2289; it no longer owns the selector fix. |
| V2 / M2 | With providers disabled, a deterministic sample brief and accepted diagram ref produce a typed draft of at most eight modules, with no network call and no script execution; diagram drift blocks drafting. | **Partial; direct and browser evidence.** The base `8811f6f1` harness ran the deterministic builder twice: 4 app modules plus source manifest, 5,619 UTF-8 bytes, matching digest `e80d816d8c5f7846dfe8783b5ff1a90802b93a05c60c9b5da714d1a6183f15ae`, all five paths in the full diff, restrictive preview CSP and 0 calls to a network-denying `fetch` stub. A new direct run on Graph `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1` built the same brief/map twice: 4 app modules plus source manifest, 5,532 bytes, matching digest `ababd8ebc0ad61f8582fddea0ce89b3165b78a4d0d3efaecd2a150c5381435f9`, all five expected paths, `connect-src 'none'` and 0 calls to a rejecting `fetch` stub. On the repaired current-tree UI, the accepted map fixture produced 4 modules plus source manifest at 5,729 UTF-8 bytes with 0 provider calls. The current Graph source suite also verifies local Chat diagram submission, but not the app-builder handoff. Script non-execution, stale-map rejection and sandbox refusal remain unverified. |
| V3 / M3 | A user can inspect the full diff, preview at 360 CSS px, export source and reopen the exported app offline; no write occurs before an explicit apply action. | **Partial; current-tree browser proof.** The full diff was reviewed; the 360 CSS px preview was inspected; an explicit apply wrote into isolated browser-local WorkspaceFs and read the files back before receipt. A second draft ZIP was 6,233 bytes, SHA-256 `0d73cb07ab988e9966ed3fc316c92b8f0c90b658e4bc5049dba314ffb814e96f`; `ZipFile.testzip()` returned `None` for five entries. The exported app loaded from a local server and reopened after browser network was forced offline through its service worker, with no external requests. The embedded preview's strict CSP blocked its own `icon.svg` request; the exported app's local icon loaded. The new retest did not reach the builder because the dev fixture hit a lazy Graph editor module load error. No clean-session mobile pilot is claimed. |
| V4 / safety | Unknown provider cost or missing hard `$0` cap blocks the provider before any request; the local path remains available. | **Partial provider-off evidence.** The deterministic base harness, repaired current UI draft and new Graph `fcf87ed3` builder run recorded zero network/fetch calls on the local path; the builder exposes no provider adapter. The current Chat suite exercises its deterministic route without a model generator. The browser retest ran with network emulation offline and recorded loopback dev-server requests only; this confirms that fixture path did not record a provider request, not that an online provider hard-cap gate is proven. Missing, exhausted and unknown entitlement cases remain unexercised. |

### Implementation and cleanup receipts

| Effect | Exact evidence | Limit |
|---|---|---|
| Dev source integration | [`agentic-graph` PR #2290](https://github.com/huijoohwee/agentic-graph/pull/2290) approved head `c5af5f9c1337188217fa0d912fb51854c64effbb` merged as `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`; PR [Integration Gate and docs-contract](https://github.com/huijoohwee/agentic-graph/actions/runs/49202415425) and protected main [run #49203937834](https://github.com/huijoohwee/agentic-graph/actions/runs/49203937834) passed. | Proves selector source integration and required checks, not all VCCs, runtime release, deployment or demand. |
| Prior builder lane cleanup | Native Agentic OS END/quarantine used plan digest `757fad9f98e76d4f5aa86338b193a09e269cde4b23809b7de2fcc5b05df4e6fd`; completion status reported `cleanupVerified:true`, `laneDisposition:quarantined`, and `residueDisposition:none`. The former worktree path is absent; projection and registration are retained under repository-private quarantine. | Projection manifest: 2,062,028,680 bytes / 95,213 entries. Receipt records `bytesDeleted:false`, retained refs and unchanged Git objects; this does not claim storage reclamation or claim retirement. |
| Selector-fix lane cleanup | Exact-head END completed merge, sync and cleanup for approved head `c5af5f9c1337188217fa0d912fb51854c64effbb` → canonical `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`. Plan digest `44dcee256728d2d96279e811b68134186da255f4fe9857658c69bf8220480fa9` quarantined the exact worktree; `workspaceClosed:true`, `bytesDeleted:false`, branch refs and Git objects unchanged. The worktree registration is absent and its branch is retained. | Quarantine retains 2,053,851,474 projection bytes / 93,456 entries and 1,147,351 registration bytes / 25 entries. Physical storage reclamation and authenticated claim retirement are not proven. |
| V1–V4 follow-up evidence | On Graph `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`, existing `canvas.graphAuthoring.mvp` passed 1/1 (441 ms) via `node --preserve-symlinks --preserve-symlinks-main ../node_modules/tsx/dist/cli.mjs src/tests/ci.ts canvas.graphAuthoring.mvp`. It covers connected-step parsing, Chat projection without a model generator, commit/undo/redo and stale source/document/graph/late-delivery rejection. A provider-off browser fixture returned three nodes, two edges and one group; an offline retest recorded only loopback dev-server requests. A direct deterministic builder run twice produced identical digest `ababd8ebc0ad61f8582fddea0ce89b3165b78a4d0d3efaecd2a150c5381435f9`, 5,532 bytes, four app modules plus source manifest, `connect-src 'none'` and zero fetch calls. The repaired UI fixture produced four modules plus manifest, 5,729 bytes and zero provider calls. | This proves the existing Graph Chat route and deterministic local builder path, not URL/source receipt intake, Build acceptance/read-back of a Chat-created map, app-builder `Path` input, clean-session mobile acceptance, script non-execution, stale-map rejection, sandbox refusal, or the online hard `$0` gate and missing/exhausted/unknown entitlements. The browser reload showed `History entry unavailable`; the dev fixture also raised a lazy `GraphEditorOverlay.tsx` load error. No app-builder-specific source test was found. |
| PRD evidence source merge and cleanup | Website PR #370 approved head `d24ece6ad0597c9cee15b3b7c06ad8e6d977d8b1` merged as `6e14ca503f0b9d4db22dcb735212909b72c1c2b9`. PR run #49212274468 passed `guideline-contract-check` and `adlc-policy-contract`; protected push workflow run #49213308578 passed `adlc-policy-contract`. Native END reported `sourceComplete:true`, `workspaceClosed:true`; cleanup plan `a11584f0ee07863ebd5cb765937ae1bc698dbeb10a28231bcdfa4380115d9b1b` quarantined the exact source projection and registration. | Cleanup used explicit local-user-consent recovery. Receipt records `providerAuthority:false`, `protectionProven:false`, `claimRetired:false`, `bytesDeleted:false`, and unchanged branch refs and Git objects. This proves recoverable source-lane quarantine only; no deployment or storage reclamation is claimed. |
| Canonical status and delivery | Graph canonical `main` and `origin/main` are both `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`; protected push CI is green and END reports `sourceComplete:true`, `workspaceClosed:true`, `devRelease.ready:true`, `deliveryState:pending`. Preserved `.agentic-app-building-plan.md` and `planning.md` remain untracked and untouched. No deploy was run. | Source integration and exact-lane quarantine are complete; delivery and canonical cleanliness remain separate. |
| Follow-up source scope | PR #2287 at `17e6ee6dc7c0dfc14551bc0b017100a4f32e4454` is closed; its builder work was integrated through PR #2289. The selector repair landed separately in PR #2290. | The prior owner conflict is resolved; follow-up VCC work still requires a fresh exact lane and owner admission. |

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

**Min-viable scope:** one brief, optional user-selected page, one editable Graph Chat diagram, one deterministic static PWA scaffold, reviewable diff, sandboxed preview and source export. **Dependencies:** existing importer, Graph Chat diagram authoring, application sandbox, shared panel and local data contracts. No new diagram renderer, runtime dependency or external service is proposed. **Ecosystem and reuse outcome:** measure time from brief to preview, failed or repeated actions and support time against the same manual workflow; baseline and savings are unknown. Open questions: which builder segment has the strongest measured pain; what source format is essential; can a useful first app fit the 10-minute TTV; which host can provide auditable `$0` model entitlement; what accessibility and browser support floor do pilot users require?

**Agent experience assessment:** unassessed under the [Agent Experience Maturity Rubric](./prd-tad-adr-mvp-gtm-maturity.md) `1.0.0`. No runnable builder task or model environment was available. Product owns the next assessment after the first clean pilot; record all four ratings and the environment then.

## TAD — System and ownership

### Architecture boundary

Graph Canvas hosts the build journey and brief alongside diagram authoring. Reuse its FloatingPanel Chat composer and `/canvas.project` path for maps; the build coordinator consumes only a user-accepted, path-and-digest-bound diagram ref. It owns no importer, graph renderer, panel shell, provider credentials, database or deployment authority. PR #2290 adds `appBuilder` to the accepted view-state allowlist; current-tree browser proof confirms the selector activates the Build app panel. V1–V3 acceptance is still partial because URL intake, Chat map refinement, importer receipt and clean-session walkthrough are open. Dependency order is contracts → domain owners → adapters → views, with no sibling imports. Lazy-load non-shell modules. Generated source remains data until isolated preview; static assets stay edge-hostable while delivery remains closed.

| Capability | Owner / disposition | Contract and gap |
|---|---|---|
| Build intent, brief, review, draft lifecycle | `agentic-graph` Canvas / integrated implementation | `Build app` view, deterministic draft, source manifest, review/apply and archive code are present at `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`; PR #2290 adds `appBuilder` to the shared view-state allowlist, and browser proof confirms activation. VCC acceptance remains partial. |
| Chat-to-diagram authoring | `agentic-graph` FloatingPanel Chat / reuse; prompt catalog / enhance | Reuse `/canvas.project`, `@canvas` and `#canvas`, natural-language create/refine routing, structured flow/Mermaid staging and Canvas authoring transaction. Start with the existing process-map preset; add an app-map preset in the same catalog only if repeated use validates it. This path authors diagrams, not app code. |
| URL import and provenance | Native importer / reuse | Preserve content-import meaning; bound bytes, retain source/digest and show parse errors. No app generation. |
| Copied-page transfer | Gateway / reuse | User-triggered bounded transfer only; no app generation or execution. |
| Runtime and effect policy | OS runtime / reuse | Host-owned sandbox and authorization; provider execution is off unless entitlement, budget and race-safe hard limit are proven. Never pass credentials to browser content. |
| Panel shell, tabs and controls | Shared design system / reuse | Consume shared shell/tabs and tokens; product content and placement remain with the canvas host. |
| Optional app data views | Base data contracts / defer or reuse | Use only when the app slice needs a dataset; no parallel schema, view projector or persistence owner. Full consumer interaction parity remains open. |
| Mission and build observability | Observability workspace / defer | A later view may consume native mission records; this workspace does not become a builder or execution owner. Mobile verification remains open. |

### Invocation register

Graph already supports user-submitted Chat-to-diagram authoring; this route edits Canvas diagrams and does not generate app source. Prompt selection and skill discovery are read-only. The Build app panel now invokes the bounded local builder; a standalone `/app.build` command and app-source apply invocation remain unregistered and require owner checks before use.

| Surface | Entry | Mode | Owner | State / check |
|---|---|---|---|---|
| Prompt preset selection | `/website-to-chat-prompt-preset` → `/ingest-url` | Select/load only; Send is separate | Gateway catalog / active Chat | Registered for read-only source import; it does not build an app. Preset selection is zero-spend. |
| Graph Chat diagram | `/canvas-process-prompt-preset` → `/canvas.project`; direct `/canvas.project @canvas #canvas <diagram request>` | Select then explicit Send; Canvas authoring transaction | Gateway catalog / Graph FloatingPanel Chat | Registered. Handles natural-language diagram creation and follow-up refinement; this is the reusable diagram path, not app generation. Model-backed Sends may use the active Chat provider. |
| Skill discovery | `/skill.discover` | Read-only metadata | OS invocation runtime | Registered; reports the packaged portable skill without loading its body or granting authority. |
| Skill loading | `/skill.load @skill:trading` | Read-only source load | OS invocation runtime | Registered; source is digest-checked and loaded offline with `authority: false`. Trading is not an app-building skill. |
| `web-app` skill | `/skill.load @skill:web-app` | Proposed on-demand load | OS invocation runtime | Unsupported today: `skills/web-app/SKILL.md` exists, but the packaged loader accepts only `trading` and returns `skill-unavailable` for other IDs. |
| Shared skill catalog | `/skill.load @skill:code-review` | Proposed on-demand load | Consumer host | Unsupported in the current OS loader. `agentic-skills` publishes only `code-review`; it has no runtime command or registry, and that skill is read-only review, not app authoring. |
| App map preset | `/app-building-diagram-prompt-preset` → `/canvas.project` | Proposed selection alias; existing diagram route | Gateway catalog / Graph FloatingPanel Chat | Alias not registered. If repeated use validates it, add a prompt entry to the central catalog that requests an editable app flow/architecture map through the existing route; no new diagram executor. |
| App generation | Build app FloatingPanel controls; proposed `/app.build @build.app #build.spec` | Local bounded draft; separate explicit review/apply | Graph authoring host / build coordinator | The UI draft path is integrated; standalone command route is not registered. Accept only a user-selected, digest-verified diagram ref; diagram creation alone does not draft or apply source. |
| MCP / WebMCP app build | `agentic-graph.agentic_canvas_os.docs.invoke`, proposed `mcp_token: /app.build` | Metadata lookup / prepare only | Host capability adapter | No app token or handler is registered; metadata lookup does not execute, spend or mutate. Require route registration and separate effect authorization. |

**Recommended target invocation:** reuse `/canvas-process-prompt-preset` or send `/canvas.project @canvas #canvas` with an app-map request. For guaranteed provider-off input, use Graph's deterministic path syntax: `/canvas.project @canvas #canvas Path "App flow": Brief → map → draft → review`. Structured model-backed requests need a separate explicit Send and hard `$0` gate. Add `/app-building-diagram-prompt-preset` as an alias to `/canvas.project` only if pilot use warrants it. After review, a future `/app.build @build.app #build.spec` may prepare from a selected path and digest; its route and bindings remain unregistered. Keep `/ingest-url` as untrusted reference intake. Catalog selection and MCP metadata lookup do not execute or admit spend.

**Skill invocation recommendation:** retain progressive disclosure: discover metadata first, then load only a selected, digest-pinned skill from local bytes. `agentic-os/skills/web-app/SKILL.md` (`sha256:584d50b8ed2c288cbcdcc89dd37d946b67bb02b4e32fa42e9555da7e02f405dd`) is the relevant existing authoring guidance, but it is not yet in the OS portable invocation descriptor. Before `/skill.load @skill:web-app` can be supported, register its stable ID, source and digest in the OS invocation catalog and loader, then prove offline digest validation. For a shared skill, pin an exact `agentic-skills` revision, copy/project only catalog-declared files, verify the declared size and digest offline, and let the consumer host own `/`, `@`, `#`, permissions and execution. Skills remain advisory and confer no tool, write, model, merge or deploy authority.

### Contracts, data lifecycle and budgets

Inputs: `BuildRequest { brief, optional sourceRefs[], optional diagramRef:{workspacePath,digest}, target='static-pwa', budget, providerMode: off|host-local|provider-gated }` (default `off`). `diagramRef` must identify a user-selected Graph document and match its read-back digest. Outputs: `AppBrief`, `DraftManifest { files[], digests[], sources[], checks[] }`, `Diff`, `PreviewReceipt` or typed failure. Every request has a stable idempotency key, maximum bytes, deadline, cancellation, and explicit state (`prepared`, `reviewed`, `applied`, `exported`, `failed`). A failed or uncertain write is visible; retry requires exact request and digest.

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
    Map app flow in Chat: 4: Builder
    Refine and accept Canvas map: 5: Builder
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
  participant G as Graph FloatingPanel Chat
  participant S as Local sandbox
  B->>H: Brief + optional URL
  opt URL supplied
    H->>I: Import page as untrusted content
    I-->>H: Content + source digest or typed error
  end
  H-->>B: Editable attributed brief
  B->>G: Send app-flow diagram request
  G->>G: Stage and commit via existing Canvas authoring transaction
  G-->>B: Editable Canvas map
  B->>H: Accept selected map path + digest; request draft
  H->>S: Prepare bounded local scaffold from brief + DiagramRef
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
  B -->|"explicit diagram request"| C[Graph FloatingPanel Chat]
  C -->|"Canvas flow or Mermaid"| D[User-reviewed diagram]
  D -->|"selected path + digest"| E[BuildRequest DiagramRef]
  B -->|"accepted brief"| E
  E -->|"approved, bounded input"| G[Deterministic scaffold]
  G -->|"bounded files"| F[Draft manifest and diff]
  F -->|"reviewed digest"| R[Local isolated preview]
  F -->|"explicit export"| X[User-selected export]
```

| Stage | Typed boundary | Persistence | Failure behavior |
|---|---|---|---|
| Validate | Request → typed acceptance/error | None | Reject before effects |
| Import | URL/bytes → `SourceRef { url, fetchedAt, digest, text }` | Temporary memory | Reject invalid/oversized input; no partial save |
| Brief | Request/refs → editable `AppBrief` | Selected local workspace | Preserve provenance or fail |
| Diagram | Explicit Chat request → selected Canvas doc + `DiagramRef { workspacePath, digest }` | Graph workspace; selected path is read back before build | Keep diagram in Graph's owner; digest drift blocks build |
| Draft | Accepted brief + `DiagramRef` → `DraftManifest { files, digests, checks }` | Local after explicit apply | Enforce byte/module caps; no code execution |
| Preview/export | Reviewed digest → receipt/archive | Local only | Drift blocks; restore snapshot |

#### Orchestration / harness flow (HF1)

**Trigger:** builder requests a draft from an accepted brief and diagram. **Pattern:** sequential. **Maximum generation passes:** 1; no autonomous retry. **Build token budget:** 0. Graph's existing model-backed diagram route is separate and must not run under provider mode `off`; any optional Chat provider call needs its own explicit Send and current hard `$0` proof.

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

#### Topology (TP1) — v0.5.0, 2026-12-14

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
    GC[Graph FloatingPanel Chat-to-diagram]
    RT[Runtime sandbox and authorization]
    DB[Optional local data contracts]
  end
  CO -->|"user-selected content"| IM
  CO -->|"explicit brief context"| GC
  GC -->|"reviewed document path + digest"| CO
  CO -->|"prepare or reviewed apply"| RT
  DS -->|"optional local records"| DB
```

The topology is a proposed logical map, not a deployed topology. There is no production lane, remote data store, or deployment target in this MVP.

### Flow classification by Must

| Feature | User journey | Workflow | Data flow | Orchestration / harness | Topology |
|---|---|---|---|---|---|
| M1 intake, brief and map | UF1 · Define | WF1 · Intake/diagram branches | DF1 · Validate/import/diagram ref | Existing Graph route; provider separate and gated | TP1 · Device + importer + Graph |
| M2 bounded draft | UF1 · Build | WF1 · Digest-pinned draft branch | DF1 · Brief + diagram to draft | HF1 · One pass, zero build tokens | TP1 · Device + optional host boundary |
| M3 review and export | UF1 · Review | WF1 · Explicit apply/export | DF1 · Draft to preview/export | N/A: user-authorized local action, not model orchestration | TP1 · Device + sandbox |

### Deploy boundary register

| Lane | Boundary | State | Evidence / next check |
|---|---|---|---|
| Authoring | Exact source worktree and local checks | Selector source integrated; runtime acceptance partial | Graph PR #2290 merged at `fcf87ed3`; PR checks and protected push CI passed. Browser evidence covers selector, draft, review/apply, ZIP integrity and offline reopen; `canvas.graphAuthoring.mvp` passes 1/1 for local Chat authoring and stale-delivery protection. Importer/Chat-to-builder handoff and clean-session VCCs remain open. |
| Mirror | No mirror or cross-repository write | Closed | No mirror authorization or receipt |
| Delivery | No release, deploy, production mutation or rollback | Closed | Requires later exact-head approval, green proof and separate delivery plan |

### Security, quality and recovery

Threats: prompt injection in imported pages or diagrams, active markup, SSRF, oversized/redirected responses, unsafe output, cross-project reads, unauthorized writes, billing races, stale drafts and mobile overflow. Treat imported text and diagram labels as untrusted data; never execute them. Gate model-backed diagram Sends separately from the zero-token app build. Validate URL/bytes and preview under isolated origin/CSP without credentials. Bind app drafts to reviewed diagram digests; keep authority host-owned. Use stable IDs and race-safe device reservations. Drift blocks apply; local snapshots support recovery. Check license/provenance before export. No security or compliance test is claimed.

### Reference implementation — native components

These rows ground reuse decisions in inspected local source at the listed repository heads. They document current boundaries, not full consumer parity or runtime acceptance.

| Native source owner | Exact inspected revision and source | Supported use / limit |
|---|---|---|
| `agentic-os` | `bf32aa358cd7e41b9337d0c4550a0f1b596c1087`; `catalog/invocation.json`, `bin/agentic-os-invocation.mjs`, `skills/web-app/SKILL.md`, `runtime/adapters/sandbox-application-authorizer.js`, `guides/SYSTEM-PROMPT-RUNTIME.md`, `docs/adlc-runtime-rules.md` | Offline PWA authoring guidance, sandbox authorization, budget rules, `/skill.discover` and digest-checked `/skill.load`; the packaged loader currently registers only `trading`, so `web-app` is not invokable and this remains governance/runtime, not a UI builder. |
| `agentic-gateway` | `c2bffea76b340d8f5e1df45b95885211331e54c9`; `catalog/PROMPT-PRESETS.md`, `skills/gateway-mcp/SKILL.md`, `references/transports-and-profiles.md`, `transfer/copied-page.mjs`, `mcp/webmcp.mjs` | Prompt aliases remain separate from runtime commands; existing process-map preset resolves `/canvas.project`, Website to Chat resolves `/ingest-url`. No app-specific preset or app UI authoring. |
| `agentic-graph` | `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`; `canvas/src/features/app-building/AppBuilderFloatingPanelView.tsx`, `appBuilderDraft.ts`, `appBuilderWorkspace.ts`, `appBuilderReview.ts`, `appBuilderArchive.ts`, `canvas/src/hooks/store/uiSliceInitialState.ts`, `canvas/src/__tests__/graphAuthoringMvp.test.tsx`, plus the existing Chat and diagram paths listed at `e03de98861400335ca5f3ada5e8da356debee1a5` | App builder source, digest-bound Chat-map handoff, deterministic static-PWA scaffold, provenance manifest, full diff, opaque preview, explicit apply and ZIP export are present. PR #2290 includes `appBuilder` in the view-state allowlist and browser proof activates the UI. `canvas.graphAuthoring.mvp` passes the local Chat authoring and stale-delivery contract. Import URL remains content intake; Chat refinement is still its own diagram-authoring route. |
| `agentic-design-system` | `df68a51b26772cbc4ec68b0aef8f22852b0016a7`; `packages/react-panels/src/FloatingPanelShell.tsx`, `FloatingPanelTabs.tsx`, `/react/panels` | Reuse shell/tabs and controls; host retains content, placement and actions. |
| `agentic-base` | `7a54ded04623886965d23806dfbe004c78456b04`; `docs/PRODUCT.md`, `src/adapters/indexeddb.mjs`, `src/projectors.mjs` | IndexedDB and deterministic table/matrix/kanban/calendar views; optional app data. Unrelated working changes excluded. |
| `agentic-canvas-os` | `f6c10c7b0fc4ae047685273267742f341f4dc51a`; `README.md`, `config/observability-workspace.json` | Mission Overview/Dashboard observability only; not builder. Mobile check and deployment unproven. |
| `agentic-skills` | `e7553e213b97c70690502f82ef8d328b88295319`; `catalog/skills.json`, `skills/code-review/SKILL.md` (`sha256:849c56ccaf628547b33ab3096d5e165bf097fae860f1e15db04d05a935dafdf7`) | Shared offline skill source contract; current catalog contains only read-only `code-review`. No app-authoring skill, runtime package, command handler or hosted registry. |

No outside source, text, asset or service is copied or required; existing native owners are reused.

## ADR — Separate build intent from content import

**Decision:** add a distinct Build app flow in the existing authoring host and reuse Graph FloatingPanel Chat-to-diagram for the app map. Do not add a second diagram engine, renderer or store. Compose the importer, selected Graph document, sandbox, shared panel and optional data views through declared contracts; start with deterministic local scaffolding. Model execution stays disabled without current hard `$0` and quota-denial proof. Preview/export remain separate from deployment, which is out of MVP and closed.

| Alternative | Reason not selected | Revisit trigger |
|---|---|---|
| Add an app-owned diagram editor or generator | Duplicates Graph Chat, diagram patching and Canvas persistence; increases drift and maintenance | Revisit only if Graph owner confirms a required capability cannot be added at its existing contract |
| Change Import URL into an app generator | Breaks its established content-import contract and mixes page provenance with app lifecycle | Revisit only if product owners explicitly supersede that contract with migration evidence |
| Add a new cloud builder or remote runtime dependency | Adds spend, credentials, data transfer and an unverified provider boundary | Reconsider only with user evidence, FOSS/license review, hard `$0` proof and approved architecture |
| Generate and run arbitrary source directly in the authoring page | Imported or generated code could access host data and effects | Not eligible; keep the sandbox boundary and explicit review |
| Build the first slice from local templates and typed contracts | Smallest reversible experiment; uses native owners and yields measurable preview TTV | Keep if pilot VCCs pass; otherwise revise brief/scaffold scope |

Consequences: the first increment tests workflow and preview value, not model quality or market demand. The deterministic path may be less expressive. Recovery is local snapshot restore; undo an owner integration by reverting its exact contract and pins together. Revisit model execution only after provider evidence and a user-approved budget; do not infer a provider, deployment or source-promotion grant.

## MVP — Bounded implementation and evidence status

| Must | VCC | Evidence to collect before a rung change | Proposed local / delivered rung |
|---|---|---|---|
| M1 | V1 | **Partial:** selector activation and fixture-map acceptance pass in current-tree browser proof; the current Graph source suite passes local Chat authoring, commit/undo/redo and stale-delivery cases. Source-page importer receipt, URL intake, Chat-to-builder handoff/read-back, app-builder `Path` input and clean-session acceptance remain unverified. | undocumented / undocumented |
| M2 | V2, V4 | **Partial:** base harness produced 4 modules / 5,619 bytes with stable digest and 0 network calls; the current direct run produced 4 modules / 5,532 bytes with stable digest, CSP `connect-src 'none'` and 0 fetch calls; repaired UI produced 4 modules plus manifest / 5,729 bytes with 0 provider calls. The browser Chat retest used the deterministic path offline; script non-execution, drift rejection, sandbox refusal and missing/exhausted/unknown entitlement cases remain open. | undocumented / undocumented |
| M3 | V3 | **Partial:** current-tree browser proof covers 360 px preview, reviewed diff, explicit WorkspaceFs apply/read-back, ZIP integrity and offline service-worker reopen. The new dev fixture hit a lazy Graph editor import failure; clean-session mobile and full VCC acceptance remain open. | undocumented / undocumented |

**Demo skeleton (≤120 seconds total):**

| Must | Hook | Probe | Reveal = VCC | Domain action | Close | Bound |
|---|---|---|---|---|---|---:|
| M1 | Paste brief | Add one page and use the provider-off connected-step path in FloatingPanel Chat | Attributed brief plus editable Canvas map (V1) | Refine and accept diagram | Brief sources and Graph map remain selectable | 45 s |
| M2 | Request first draft | Keep providers off | Bounded typed scaffold and zero-call evidence (V2/V4) | Inspect modules | No remote call or spend | 35 s |
| M3 | Review app | Use 360 px preview | Full diff and offline export path (V3) | Export and reopen | User controls apply | 40 s |

**Total:** 120 seconds. The merged UI entry now activates and the bounded draft/review/export path has current browser evidence. The local Graph Chat suite passes, and a provider-off browser fixture showed a three-node map result, but a clean-session end-to-end demo still lacks URL importer receipts, Chat-to-builder handoff/read-back and user VCCs. The latest dev retest hit a lazy Graph editor import failure. Domain-object maturity is unassessed; next evidence is an importer and builder handoff walkthrough in a clean environment. Implementation cap: 120 active minutes, ≤8 lazy modules, ≤80 KB generated source, zero new runtime dependencies, 0 provider tokens and `$0` spend. Exceeding a cap blocks and triggers re-scope. Source integration, runtime acceptance, deployment and demand evidence stay separate.

## GTM — Discovery, not a market claim

**Segment hypothesis:** solo builders who turn content or workflow briefs into small mobile web tools. Geography, size, buying trigger, channel, price and willingness to pay are unknown. Manual prototyping is the do-nothing alternative; no market sizing is asserted.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free/FOSS local builder | Hypothesized; interviews pending | Not measured | Local download and documentation; `$0` distribution | Unvalidated | None observed |
| Optional maintainer support outside the product | Not tested | Unknown | No payment flow in MVP; consider only after user interviews and cost/license review | Unvalidated | None observed |

Acquisition experiment: recruit five target builders through existing FOSS builder communities at no cost; measure whether they can create and reopen a local preview within ten minutes. Continue only if at least three of five finish unaided or with one documented help step and at least two independently reuse the workflow within 14 days. Otherwise interview failures and narrow or stop. Proposed learning records: `H-A1` (first-preview value), `H-A2` (repeat use) and `E-A1` (five-builder TTV cohort); the canonical learning ledger is not yet created and no result is observed. Track activation, repeat use, support time, actual costs and payment separately. A first dollar requires a recorded collected payment; intent, sign-up and stated willingness do not count. Free use remains available; no paid feature, plan, add-on or overage is in scope.

Operations: one product owner; support by issue template and consented local diagnostics. No default telemetry or remote logs. On incident, disable provider mode and preserve local data. Review jurisdiction, IP/data and payment obligations before distribution.

## C01–C16 coverage record

**Join:** `AI-APP-BUILDING-001@0.5.0` · **As of:** 2026-12-14 · **Owner:** Product architecture function.

| Domain | Disposition | Source section@revision | Evidence or explicit gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 Purpose, customer and pain | deferred | PRD@0.5.0 | Job/workaround are hypotheses; no interviews | Product | Interview 5 builders before commitment |
| C02 Market and timing | deferred | GTM@0.5.0 | No segment, geography or sizing evidence | Product | After interviews, use two sizing methods |
| C03 Offer and alternatives | covered | PRD@0.5.0 / ADR@0.5.0 | Offer/manual alternative stated; differentiation and price unvalidated | Product | Test offer in interviews |
| C04 Product and experience | covered | PRD@0.5.0 | Selector activation, draft, review/apply, ZIP and offline reopen have current-tree browser evidence; local Chat diagram submission passes source tests; clean-session importer and builder handoff remain incomplete | Product | Complete importer and Chat acceptance in a clean session |
| C05 Architecture and data | covered | TAD@0.5.0 | App builder and digest-bound Graph bridge are integrated; local Chat authoring tests pass, while importer receipts and app-builder read-back of a Chat group remain open | Architecture | Validate importer and selected-diagram read-back |
| C06 Quality, security and AI | covered | TAD@0.5.0 | Provider-off builder evidence and deterministic local Chat tests pass; no online hard-cap proof, entitlement rejection, or sandbox refusal test is claimed | Runtime owner | Run the bounded safety and entitlement checks |
| C07 Decisions and tradeoffs | covered | ADR@0.5.0 | Graph diagram reuse, alternatives and revisit triggers recorded | Product architecture | Revisit on stated evidence trigger |
| C08 Smallest validated slice | covered | MVP@0.5.0 | Browser draft/review/apply/export/offline slice and local Chat authoring are partly evidenced; clean-session importer, builder handoff and entitlement cases remain unvalidated | Product | Finish bounded acceptance checks before rung change |
| C09 Acquisition through retention | deferred | GTM@0.5.0 | Channel/repeat-use experiment proposed; no result | Product | Run 5-builder cohort |
| C10 Business operations | covered | TAD@0.5.0 / GTM@0.5.0 | Support/cost/incident boundaries proposed; load unknown | Operations | Review after pilot |
| C11 Organization and obligations | deferred | TAD@0.5.0 | Jurisdiction/IP/data/payment obligations unassessed | Legal reviewer | Review before public release/payment |
| C12 Financial viability | deferred | TAD@0.5.0 / GTM@0.5.0 | `$0` is policy; serving/support costs unmeasured; no model | Finance owner | Model costs only if hosted/paid path proposed |
| C13 Capital and milestones | deferred | GTM@0.5.0 | No funding ask; discovery milestone only | Product | Revisit if capital proposed |
| C14 ADLC execution | covered | MVP@0.5.0 / TAD@0.5.0 | PR #2290 merged at `fcf87ed3`; PR checks and protected push run `49203937834` passed; exact lane quarantined with bytes preserved; delivery pending, no deployment receipt | ADLC owner | Keep deployment separate; revisit delivery only with a separate authorized plan |
| C15 Audience projections | not-applicable | GTM@0.5.0 | No pitch deck, business plan or financial model requested; projection audience does not exist in this scope | Product reviewer | Reassess if an audience projection is requested |
| C16 Learning and next increment | covered | GTM@0.5.0 | Threshold, window, owner and continue/revise/stop path stated | Product | Record result and successor revision |

**Coverage:** 16/16 dispositioned; 9/15 applicable covered; 6 deferred; 1 not applicable. Deferred domains remain explicit gaps, not validated claims. **Readiness:** local `spec-complete`; delivered `undocumented`; neither indicates runtime acceptance. The selector repair is integrated in Dev; V1–V4 remain partial with additional local Chat and builder evidence recorded. Website PR #370 merged this evidence update as `6e14ca503f0b9d4db22dcb735212909b72c1c2b9`; its protected push contract CI passed and its exact source lane was quarantined with bytes preserved. Product deployment remains separate and has not occurred.
