---
title: "Local-First AI App Building"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.8.1"
revision: "0.8.1"
date: "2026-12-15"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product architecture function"
continuity_id: "AI-APP-BUILDING-001"
prd_revision: "0.8.1"
tad_revision: "0.8.1"
adr_revision: "0.8.1"
mvp_revision: "0.8.1"
gtm_revision: "0.8.1"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
lifecycle_status: "proposed"
---

# Local-First AI App Building

**Join:** `AI-APP-BUILDING-001@0.8.1` · **As of:** 2026-12-15 · **Owner:** Product architecture function
**Stage:** Graph PR #2292 integrated the typed local full-stack generator, including device-local profile auth, IndexedDB CRUD and an app-path-scoped offline worker; its final review and required checks passed. V1–V4 remain partial. Graph PR #2299 then enabled native forms in the opaque, network-denied preview; preview records remain in-memory. Gateway PR #118 merged the generic and project-tuned local-app prompt presets. Agentic OS PR #894 closed unmerged, so its digest-pinned `web-app` skill invocation is unavailable from protected main. Prompt-to-spec, URL-import receipts, in-panel Chat-to-builder handoff and clean-session acceptance remain unverified. Scope is a mobile-first installable PWA from a brief and user-selected evidence; hosted auth/data/backend, cross-device sync, arbitrary code and deployment are excluded. Source checks grant no deployment or demand claim.

## PRD — Product intent and evidence

### Outcome and problem

Help a solo builder turn a brief and optional selected reference into an owned, editable, runnable local full-stack web app with a short path to mobile preview. The first slice includes a typed entity, local profile gate, on-device persistence and offline worker CRUD. The working hypothesis is that builders lose time moving from product intent to a first coherent interface, data shape and working preview. No interviews, usage measurements, willingness-to-pay evidence or time study were supplied. Pain and buyer demand are **unvalidated**.

| Role | Job | Current workaround | Evidence / gap |
|---|---|---|---|
| Builder / user | Convert an idea and selected reference content into a small, usable app | Manually move between notes, mockups, editor and browser | Hypothesis only; interview and observe five target builders |
| Buyer / payer | Decide whether a repeatable first-preview workflow saves enough time | Self-funded tools or manual work | No buyer or payment evidence; do not assert demand |
| Operator | Keep source, model spend, data and deployment under explicit control | Existing local development workflow | A project-PRD fixture built and ran through the local auth, IndexedDB CRUD and offline worker path with 0 provider calls; URL-import receipt, in-panel Chat-to-builder handoff and full VCC acceptance remain incomplete. |

### Journey stage and Must stories

First value is the first safe, reviewable local app preview. User-selected source is read-only evidence, not executable code or an instruction to reproduce another interface. `Import URL` retains its content-import meaning; a separate **Build app** intent owns the build journey. The supported `app-spec` declares one entity and 1–6 typed fields (`text`, `date`, `number`, `boolean`, or `choice`), `device-local` auth, `indexeddb`, and `local-worker`; unknown or hosted requirements fail closed.

| ID / priority | Story | Pain → hook → break → fix → close | Min-time / resource / value note |
|---|---|---|---|
| M1 / Must | As a builder, I want a brief, optional selected source and an editable Canvas flow map, so I can review the app's scope before code is drafted. | Manual synthesis → brief and source → context is fragmented → preserve source refs and reuse FloatingPanel Chat-to-diagram → I accept or revise both brief and map. | Reuse `/canvas.project` through `/local-app-blueprint-prompt-preset` and the local workspace; bounded read-only evidence, no parallel diagram engine. |
| M2 / Must | As a builder, I want a bounded full-stack local app draft with typed fields, a device-local profile, persistent records and offline CRUD, so I can try a real workflow without hosted services or provider calls. | Blank project setup → request a small app → hosted defaults add setup, spend and data-transfer risk → build from a constrained local template and schema → the draft has local auth, IndexedDB and a fixed worker backend ready for review. | Generic 1–6 field schema; exactly eight generated files at most 80 KB; no new dependency, network, hosted auth/database/backend, secrets or arbitrary code. |
| M3 / Must | As a builder, I want to review the full diff, preview at phone width, apply or export and reopen the app offline, so I control what becomes my app. | Copying generated output is risky → open the proposed draft → writes or scripts could run without consent → show diff, isolated preview and explicit apply/export controls → I can own and run the local app. | Reuse the Build app FloatingPanel and host sandbox; no deployment, remote persistence, paid service or production mutation. |

### VCCs and success metrics

| ID | Verifiable condition (VCC) | Check and evidence status |
|---|---|---|
| V1 / M1 | A clean local session accepts a brief and optional bounded page, retains source refs, and creates an editable app map through the existing Chat diagram path; local `Path` input works provider-off, and refinements preserve existing graph identity. | **Partial; local Chat-to-diagram authoring and stale-delivery protection have current source-suite evidence.** Graph PR #2290 at head `c5af5f9c1337188217fa0d912fb51854c64effbb` merged as `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`. On that current Graph revision, `canvas.graphAuthoring.mvp` passed 1/1 (441 ms); it covers connected-step parsing, Chat projection without a model generator, commit/undo/redo, and rejection of changed source, switched document, revised graph and late delivery. A provider-off browser fixture also showed `Added 3 nodes, 2 edges, 1 group · Diagram` for `Diagram Intake → Review → Deliver`. On reload the panel reported `History entry unavailable`; a follow-up Chat turn then hit a lazy `GraphEditorOverlay.tsx` load error, so builder handoff and persisted group read-back are not proven. URL-import receipt validation/current URL intake, Build app acceptance of a Chat-created map, app-builder local `Path` input, and a clean session remain unverified. The earlier fixture manifest digest `12ae9f7e0fa9b16537a79c397a303a5d982be73b0dee6eb8ce3269506064206d` proves serialization only. PR #2287 was closed after its scope was integrated through PR #2289; it no longer owns the selector fix. |
| V2 / M2 | With providers disabled, a selected brief and accepted diagram ref produce a typed local full-stack app with device-local auth and CRUD persistence; it reloads offline, rejects external networking and never executes imported code. Diagram drift blocks drafting. | **Partial; bounded browser E2E plus merged source.** Graph PR #2292 merged at `cf79be7b86fac97ef9540a9ba518aec1c13a4713`. Its owner-lane `app-builder-full-stack-e2e.mjs` used a read-only source ref to `msme-launch/src/launches.mjs` at repo head `c02ba23ee4cc415c55402ef2c3036e7f70acdb71` (SHA-256 `c3d0c49423d970d9c898f9d9ae5b5f5fa835b44bde524d16557026e81098e25f`) and a manually supplied project-derived brief/spec/flow. The fixture models `Listing` with source-backed name/category/area/open-date/status fields; local status values never publish or approve a live listing, and no founder contacts, consent tokens, payment receipts or private concierge data are included. It generated eight files / 23,229 bytes (app digest `1d36fa54c8aab72d0c1081c9d6e1830b53826adb5b74175613cbc2fe004f6651`), then drove profile creation, record create/update/delete, reload and offline sign-in at 360 CSS px. It reported `offlineCrud:true`, `providerCalls:0`, `externalNetwork:"blocked"` with no browser errors. Generic generator source contains no MSME names or field names; all domain fields come from the brief. This is an isolated local fixture; it did not edit the `/Users/huijoohwee/Documents/GitHub/msme-launch` repo and is not an end-to-end prompt-generated or deployed app. Prompt-to-spec generation remains unproven. Unit checks reject `eval`, `Function` and dynamic imports in generated code; runtime hostile-source refusal, diagram drift rejection and sandbox refusal still need independent checks. |
| V3 / M3 | A user can inspect the full diff, preview at 360 CSS px, explicitly apply or export, then reopen and use the app offline; no write occurs before the digest-bound action. | **Partial; current-tree browser proof.** The prior browser proof reviewed the full diff, previewed at 360 CSS px, applied into isolated browser-local WorkspaceFs and read the files back before receipt. A ZIP was 6,233 bytes, SHA-256 `0d73cb07ab988e9966ed3fc316c92b8f0c90b658e4bc5049dba314ffb814e96f`; `ZipFile.testzip()` returned `None` for five entries. The exported app reopened offline through its service worker. The new full-stack fixture separately verified offline auth and CRUD after reload, but did not pass through the in-panel diff/apply UI. Graph PR #2299 removed the sandbox-blocked local icon reference and allowed native form submission while keeping `allow-same-origin` disabled. Live preview E2E covered profile registration and record create, edit and delete in an opaque, network-denied preview; those preview records remain in-memory and are discarded with the preview. This does not prove persistent preview data or offline behavior in that preview. The exported app's local icon and offline service-worker reopen remain separately evidenced. The builder handoff and clean-session mobile pilot remain unverified. |
| V4 / safety | Unknown provider cost or missing hard `$0` cap blocks the provider before any request; local generation remains available. | **Partial provider-off evidence.** The current full-stack builder has no provider adapter; its selected-project browser E2E reported zero provider calls and blocked external networking. This proves that fixture path only, not an online provider hard-cap gate. Missing, exhausted and unknown entitlement cases remain unexercised. |

### Implementation and cleanup receipts

| Effect | Exact evidence | Limit |
|---|---|---|
| Dev source integration | [`agentic-graph` PR #2290](https://github.com/huijoohwee/agentic-graph/pull/2290) approved head `c5af5f9c1337188217fa0d912fb51854c64effbb` merged as `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`; PR [Integration Gate and docs-contract](https://github.com/huijoohwee/agentic-graph/actions/runs/49202415425) and protected main [run #49203937834](https://github.com/huijoohwee/agentic-graph/actions/runs/49203937834) passed. | Proves selector source integration and required checks, not all VCCs, runtime release, deployment or demand. |
| Prior builder lane cleanup | Native Agentic OS END/quarantine used plan digest `757fad9f98e76d4f5aa86338b193a09e269cde4b23809b7de2fcc5b05df4e6fd`; completion status reported `cleanupVerified:true`, `laneDisposition:quarantined`, and `residueDisposition:none`. The former worktree path is absent; projection and registration are retained under repository-private quarantine. | Projection manifest: 2,062,028,680 bytes / 95,213 entries. Receipt records `bytesDeleted:false`, retained refs and unchanged Git objects; this does not claim storage reclamation or claim retirement. |
| Selector-fix lane cleanup | Exact-head END completed merge, sync and cleanup for approved head `c5af5f9c1337188217fa0d912fb51854c64effbb` → canonical `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`. Plan digest `44dcee256728d2d96279e811b68134186da255f4fe9857658c69bf8220480fa9` quarantined the exact worktree; `workspaceClosed:true`, `bytesDeleted:false`, branch refs and Git objects unchanged. The worktree registration is absent and its branch is retained. | Quarantine retains 2,053,851,474 projection bytes / 93,456 entries and 1,147,351 registration bytes / 25 entries. Physical storage reclamation and authenticated claim retirement are not proven. |
| Full-stack builder source integration | Graph PR [#2292](https://github.com/huijoohwee/agentic-graph/pull/2292) approved head `9d03981a9ba2ef77ba775c1f030798a5aa8b625c` merged as `cf79be7b86fac97ef9540a9ba518aec1c13a4713`; `docs-contract` and Integration Gate run [#49259620450](https://github.com/huijoohwee/agentic-graph/actions/runs/49259620450) passed; local validation passed 11/11 checks. Security Review found no actionable issue on the approved head. The worker is scoped to the app path and static asset allowlist, uses its named cache, and includes a same-origin sibling-app regression check. | Proves source integration and required checks for this revision; VCCs, prompt-to-spec, deployment and demand remain separate. |
| Preview form integration | Graph PR [#2299](https://github.com/huijoohwee/agentic-graph/pull/2299) head `4cecb2a9ba74ada99d7bb40434fbd3c3fabd00bf` merged as `8ed777ed140c2ad6a006b08ac3011bfba538e0d3`; `docs-contract` and Integration Gate run [#49327353105](https://github.com/huijoohwee/agentic-graph/actions/runs/49327353105) passed; protected push run [#49330826180](https://github.com/huijoohwee/agentic-graph/actions/runs/49330826180) passed. | E2E covered profile registration and record create/edit/delete in an opaque, network-denied preview with `allow-same-origin` disabled. Preview records are in-memory and discarded with the preview; no deployment is claimed. |
| V1–V4 follow-up evidence | On Graph `fcf87ed3f69a2997dadc6cad98a754178f0f9fa1`, existing `canvas.graphAuthoring.mvp` passed 1/1 (441 ms) via `node --preserve-symlinks --preserve-symlinks-main ../node_modules/tsx/dist/cli.mjs src/tests/ci.ts canvas.graphAuthoring.mvp`. It covers connected-step parsing, Chat projection without a model generator, commit/undo/redo and stale source/document/graph/late-delivery rejection. A provider-off browser fixture returned three nodes, two edges and one group; an offline retest recorded only loopback dev-server requests. The latest full-stack fixture used a read-only ref to `msme-launch/src/launches.mjs` and manually supplied a project-derived brief/spec/flow. The app digest was `1d36fa54c8aab72d0c1081c9d6e1830b53826adb5b74175613cbc2fe004f6651` for eight files / 23,229 bytes; at 360 CSS px it created a local profile, created and updated IndexedDB records, reloaded online, signed in while offline, deleted a record, then confirmed external requests blocked with zero provider calls. | This proves generic generation and the local app runtime for one source-derived fixture; it does not prove prompt-to-spec generation, Build panel acceptance of a Chat-created map, URL-import receipt handling, script non-execution in an isolated-origin refusal case, drift rejection, sandbox refusal, clean-session mobile acceptance, online hard `$0` provider admission, missing/exhausted/unknown entitlement handling, or production deployment. The full-stack fixture did not edit the `msme-launch` repository. |
| PRD evidence source merge and cleanup | Website PR #370 approved head `d24ece6ad0597c9cee15b3b7c06ad8e6d977d8b1` merged as `6e14ca503f0b9d4db22dcb735212909b72c1c2b9`. PR run #49212274468 passed `guideline-contract-check` and `adlc-policy-contract`; protected push workflow run #49213308578 passed `adlc-policy-contract`. Native END reported `sourceComplete:true`, `workspaceClosed:true`; cleanup plan `a11584f0ee07863ebd5cb765937ae1bc698dbeb10a28231bcdfa4380115d9b1b` quarantined the exact source projection and registration. | Cleanup used explicit local-user-consent recovery. Receipt records `providerAuthority:false`, `protectionProven:false`, `claimRetired:false`, `bytesDeleted:false`, and unchanged branch refs and Git objects. This proves recoverable source-lane quarantine only; no deployment or storage reclamation is claimed. |
| Canonical status and delivery | Graph canonical `main` and `origin/main` are both `8ed777ed140c2ad6a006b08ac3011bfba538e0d3`; protected push CI run #49330826180 passed. The approved source-lane cleanup restored the preserved plan files; no product deploy was run. | Source integration and exact-lane quarantine are complete; delivery and canonical cleanliness remain separate. |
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
- **Won’t this increment:** code execution from imported content; hosted authentication, payment, hosted database/backend, collaboration service, cross-device sync, deployment, production mutation, proprietary dependency, paid plan, add-on or overage.
- **Priority / ROI:** scores are unassigned because pain, WTP and baselines are unvalidated; order by learning value, proximity to existing owners, then measured cost.

**Min-viable scope:** one brief, optional user-selected source, one editable Graph Chat diagram, one typed entity with 1–6 fields, device-local profile gate, IndexedDB records, a fixed local-worker backend, reviewable diff, isolated preview, apply/export controls and offline CRUD. **Dependencies:** existing importer, Graph Chat diagram authoring, application sandbox, shared panel and native local data contracts. Generic templates stay free of project-specific fields; the selected project source supplies its schema at invocation time. No new diagram renderer, hosted service or external runtime is proposed. **Ecosystem and reuse outcome:** measure time from brief to preview, failed or repeated actions and support time against the same manual workflow; baseline and savings are unknown. Open questions: which builder segment has the strongest measured pain; what source format is essential; can a useful first app fit the 10-minute TTV; which host can provide auditable `$0` model entitlement; what accessibility and browser support floor do pilot users require?

**Agent experience assessment:** unassessed under the [Agent Experience Maturity Rubric](./prd-tad-adr-mvp-gtm-maturity.md) `1.0.0`. No runnable builder task or model environment was available. Product owns the next assessment after the first clean pilot; record all four ratings and the environment then.

## TAD — System and ownership

### Architecture boundary

Graph Canvas hosts the build journey and brief alongside diagram authoring. Reuse its FloatingPanel Chat composer and `/canvas.project` path for maps; the build coordinator consumes only a user-accepted, path-and-digest-bound diagram ref. It owns no importer, graph renderer, panel shell, provider credentials, hosted database or deployment authority. Graph PR #2292 integrated a deterministic typed local-app generator with device-local profile auth, IndexedDB CRUD and an offline local-worker backend. Graph PR #2299 added native form support in the opaque, network-denied preview; its fixture records are transient. Bounded browser fixtures used selected project material without embedding project fields in shared code. V1–V3 acceptance remains partial because URL intake, in-panel Chat map read-back and a clean-session user walkthrough are open. Dependency order is contracts → domain owners → adapters → views, with no sibling imports. Lazy-load non-shell modules. Generated source remains data until isolated preview; local execution does not establish production delivery.

| Capability | Owner / disposition | Contract and gap |
|---|---|---|
| Build intent, brief, review, draft lifecycle | `agentic-graph` Canvas / integrated implementation | `Build app` view, deterministic local full-stack draft, source manifest, review/apply and archive are integrated at `cf79be7b86fac97ef9540a9ba518aec1c13a4713`; PR #2290 adds `appBuilder` to the shared view-state allowlist, and PR #2292 adds bounded profile auth, IndexedDB CRUD and an isolated local worker. VCC acceptance remains partial. |
| Chat-to-diagram authoring | `agentic-graph` FloatingPanel Chat / reuse; Gateway prompt catalog / enhance | Reuse `/canvas.project`, `@canvas` and `#canvas`, natural-language create/refine routing, structured flow/Mermaid staging and Canvas authoring transaction. Generic `/local-app-blueprint-prompt-preset` and the project-tuned `/msme-launch-local-app-prompt-preset` select this route to draft an editable app flow from user-selected source; diagram authoring remains separate from app generation. |
| URL import and provenance | Native importer / reuse | Preserve content-import meaning; bound bytes, retain source/digest and show parse errors. No app generation. |
| Copied-page transfer | Gateway / reuse | User-triggered bounded transfer only; no app generation or execution. |
| Runtime and effect policy | OS runtime / reuse | Host-owned sandbox and authorization; provider execution is off unless entitlement, budget and race-safe hard limit are proven. Never pass credentials to browser content. |
| Panel shell, tabs and controls | Shared design system / reuse | Consume shared shell/tabs and tokens; product content and placement remain with the canvas host. |
| Optional app data views | Base data contracts / defer or reuse | Use only when the app slice needs a dataset; no parallel schema, view projector or persistence owner. Full consumer interaction parity remains open. |
| Mission and build observability | Observability workspace / defer | A later view may consume native mission records; this workspace does not become a builder or execution owner. Mobile verification remains open. |

### Invocation register

Graph already supports user-submitted Chat-to-diagram authoring; this route edits Canvas diagrams and does not generate app source. Prompt preset selection is read-only. The generic `/skill.discover` and `/skill.load` commands are registered for published descriptors; the `web-app` skill file exists on Agentic OS main, but its catalog descriptor and load binding were proposed in PR #894, which closed unmerged. The Build app panel invokes the bounded local builder; a standalone `/app.build` command and app-source apply invocation remain unregistered and require owner checks before use.

| Surface | Entry | Mode | Owner | State / check |
|---|---|---|---|---|
| Prompt preset selection | `/website-to-chat-prompt-preset` → `/ingest-url` | Select/load only; Send is separate | Gateway catalog / active Chat | Registered for read-only source import; it does not build an app. Preset selection is zero-spend. |
| Graph Chat diagram | `/canvas-process-prompt-preset` → `/canvas.project`; direct `/canvas.project @canvas #canvas <diagram request>` | Select then explicit Send; Canvas authoring transaction | Gateway catalog / Graph FloatingPanel Chat | Registered. Handles natural-language diagram creation and follow-up refinement; this is the reusable diagram path, not app generation. Model-backed Sends may use the active Chat provider. |
| Skill discovery | `/skill.discover` | Read-only metadata | OS invocation runtime | Registered for published skill descriptors; protected main does not publish the `web-app` descriptor. PR #894 proposed this app-authoring binding but closed unmerged. |
| App-authoring skill | `/skill.load @skill:web-app` | Read-only digest-pinned local load | OS invocation runtime | The skill file exists on protected main, but its catalog descriptor and load binding are not published there. PR #894 proposed the binding but closed unmerged; `web-app` cannot currently be loaded through the OS route. The skill grants no project-write authority. |
| Shared skill catalog | `/skill.load @skill:code-review` | Read-only source load | OS invocation runtime | Existing pinned shared skill remains review-only; no project-specific app fields or runtime authority are carried by skill metadata. |
| Local app blueprint preset | `/local-app-blueprint-prompt-preset` → `/canvas.project` | Select/load only; Chat Send is separate | Gateway catalog / Graph FloatingPanel Chat | Integrated by Gateway PR #118. It reads selected source read-only, preserves terms/invariants, proposes one local workflow improvement, marks unknowns and keeps project fields out of shared code. Replace example schema with reviewed fields derived from selected source; it does not automatically inspect or tune a project. |
| MSME local app preset | `/msme-launch-local-app-prompt-preset` → `/canvas.project` | Select/load only; Chat Send is separate | Gateway catalog / Graph FloatingPanel Chat | Integrated by Gateway PR #118 at `98d9efa9a8df93a6ebd98857265da77dfb2668ec` → `2fdfb81616ffc9e8a6cbcd401b08ef79d0670989`; Integration Gate run #49272629964 passed. The ≤1,000-byte prompt derives app fields from the request and selected source, and asks for device-local auth, IndexedDB and a fixed local worker with explicit diff/preview/export review. It references `@skill:web-app`, whose AOS route is unavailable because PR #894 closed unmerged. Selection does not send or build. |
| App generation | Build app FloatingPanel controls; proposed `/app.build @build.app #build.spec` | Local bounded draft; separate explicit review/apply | Graph authoring host / build coordinator | The integrated typed full-stack template supports local profile auth, IndexedDB records and an app-path-scoped worker; see Graph PR #2292 at `cf79be7b86fac97ef9540a9ba518aec1c13a4713`. Standalone command route is not registered. Accept only a user-selected, digest-verified diagram ref; diagram creation alone does not draft or apply source. |
| MCP / WebMCP app build | `agentic-graph.agentic_canvas_os.docs.invoke`, proposed `mcp_token: /app.build` | Metadata lookup / prepare only | Host capability adapter | No app token or handler is registered; metadata lookup does not execute, spend or mutate. Require route registration and separate effect authorization. |

**Recommended project-tuning invocation:** select and review the user-provided `/Users/huijoohwee/Documents/GitHub/msme-launch/skills/msme-launch/SKILL.md` and requested source files as read-only evidence; select `/msme-launch-local-app-prompt-preset` → `/canvas.project`; send the brief only after reviewing source references and the generated app map. The prompt preset is integrated, while its `@skill:web-app` reference awaits an AOS route because PR #894 closed unmerged. Reuse the existing Graph FloatingPanel Chat-to-diagram flow, then ask its Build app panel to draft a mobile-first local full-stack app with device-local profile auth, IndexedDB and a fixed local worker. Derive every project field from the current request and selected source; never hard-code project data or include founder contacts, consent tokens, payment receipts or private concierge records. Review the full diff and isolated preview before explicit local apply/export. The `msme-launch` skill contributes its board-ordering, moderation, privacy and no-public-write invariants; `web-app` contributes portable local PWA rules. Gateway PR #118 is integrated at `2fdfb81616ffc9e8a6cbcd401b08ef79d0670989`. The preset route is available, but its `@skill:web-app` reference remains unresolved in protected Agentic OS main because PR #894 closed unmerged; do not describe the combined skill-to-preset flow as end-to-end available. The earlier browser fixture used source file `src/launches.mjs` at repo head `c02ba23ee4cc415c55402ef2c3036e7f70acdb71` (SHA-256 `c3d0c49423d970d9c898f9d9ae5b5f5fa835b44bde524d16557026e81098e25f`); its manually supplied brief/spec used category examples from `data/sample.json` and created an isolated local curator draft without editing the project repo or publishing a listing. Prompt-to-spec generation remains unverified. Preset selection, skill loading and local generation cost USD 0; no source is executed. A model-backed Chat Send is separate and must remain off unless a current hard-USD-0 gate admits it. `/ingest-url` remains untrusted reference intake.

**Skill invocation:** the generic `/skill.discover` and `/skill.load` commands are registered for currently published descriptors. Agentic OS main also contains `skills/web-app/SKILL.md`, but does not publish a `web-app` catalog descriptor or load binding; PR #894 proposed that binding and closed unmerged. The app-building workflow therefore cannot load `@skill:web-app` through the OS route yet. The skill itself tells an agent to inspect only user-selected project source, follow that project's owner workflow, preserve its invariants and keep project-specific fields outside reusable templates. It grants no tool, write, model, merge or deploy authority. The existing `msme-launch` skill remains its product's read-only discovery/operator guide and may be selected as user-provided evidence; this project does not change or broaden its MCP authority. Shared skill bytes remain revision-pinned and offline; consumers own `/`, `@`, `#`, permissions and execution.

### Contracts, data lifecycle and budgets

Inputs: `BuildRequest { brief, optional sourceRefs[], optional diagramRef:{workspacePath,digest}, target='typed-local-full-stack', appSpec, budget, providerMode:'off' }`. `appSpec` is `agentic-graph/app-builder-spec/v1`: one entity, 1–6 typed fields, device-local auth, IndexedDB and fixed local-worker CRUD. A `diagramRef` must identify a user-selected Graph document and match its read-back digest. Outputs: `AppBrief`, `DraftManifest { files[], digests[], sources[], checks[] }`, `Diff`, `PreviewReceipt` or typed failure. The tested project-derived fixture generated eight files / 23,229 bytes (app digest `1d36fa54c8aab72d0c1081c9d6e1830b53826adb5b74175613cbc2fe004f6651`) and exercised create, read, update and delete at 360 CSS px, after reload and offline. Its schema was supplied in a fixture; no Chat-to-spec generation is claimed. These are local-browser results, not deployed service behavior. Every request has a stable idempotency key, maximum bytes, deadline, cancellation, and explicit state (`prepared`, `reviewed`, `applied`, `exported`, `failed`). A failed or uncertain write is visible; retry requires exact request and digest.

Imported pages are untrusted. The existing importer remains responsible for URL/DNS/IP, redirect, byte and timeout limits; reject private, loopback, link-local and unsupported protocols there, strip active markup, and retain URL, retrieval time and digest. The app builder accepts selected text and its digest as read-only input; it does not fetch URLs. Provider transfer requires separate user consent and proven `$0` headroom. Keep drafts local, follow workspace retention, delete temporary bytes on import/cancel and upload no telemetry.

| Budget | MVP ceiling | Enforcement |
|---|---:|---|
| Active implementation time | 120 minutes, then stop and re-scope | Time-boxed increment; no external wait ETA |
| New runtime modules / dependencies | 0 new dependencies; ≤8 lazy-loaded product modules | Package lock review and module inventory |
| Generated source | ≤80,000 UTF-8 bytes per draft | Reject before preview; show measured size |
| Brief / provider tokens | Brief ≤1,000 UTF-8 bytes; 0 provider tokens for app generation | Local validation; hard `$0` cap or deny |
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

#### Topology (TP1) — v0.8.1, 2026-12-15

```mermaid
flowchart TB
  subgraph Device["Device / local authoring lane"]
    UI[Canvas host and shared panels]
    CO[Build coordinator]
    DS[Local full-stack draft and source manifest]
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
| Authoring | Exact source worktree and local checks | Selector source integrated; runtime acceptance partial | Graph PR #2290 merged at `fcf87ed3`; PR checks and protected push CI passed. PR #2299 is merged at `8ed777ed` with its Integration Gate and protected push CI passed. Browser evidence covers selector, draft, review/apply, ZIP integrity and offline reopen; `canvas.graphAuthoring.mvp` passes 1/1 for local Chat authoring and stale-delivery protection. Importer/Chat-to-builder handoff and clean-session VCCs remain open. |
| Mirror | No mirror or cross-repository write | Closed | No mirror authorization or receipt |
| Delivery | No release, deploy, production mutation or rollback | Closed | Requires later exact-head approval, green proof and separate delivery plan |

### Security, quality and recovery

Threats: prompt injection in imported pages or diagrams, active markup, SSRF, oversized/redirected responses, unsafe output, cross-project reads, unauthorized writes, billing races, stale drafts, service-worker scope overlap and mobile overflow. Treat imported text and diagram labels as untrusted data; never execute them. Gate model-backed diagram Sends separately from the zero-token app build. Validate URL/bytes and preview under isolated origin/CSP without credentials. Bind app drafts to reviewed diagram digests; keep authority host-owned. Use stable IDs and race-safe device reservations. Drift blocks apply; local snapshots support recovery. Check license/provenance before export. Security Review of Graph PR #2292 at approved head `9d03981a9ba2ef77ba775c1f030798a5aa8b625c` found no actionable issues after the worker was restricted to its app path and static asset allowlist, with a named cache and same-origin sibling-app regression coverage. This closes that review finding for the merged source revision; it is not a production security or compliance test. Hostile-source refusal, diagram drift rejection and sandbox refusal remain unverified.

### Reference implementation — native components

These rows ground reuse decisions in inspected local source at the listed repository heads. They document current boundaries, not full consumer parity or runtime acceptance.

| Native source owner | Exact inspected revision and source | Supported use / limit |
|---|---|---|
| `agentic-os` | Protected main `0a7ce483537396955aaf5e03085417a0be3cf7fb`; closed, unmerged PR [#894](https://github.com/huijoohwee/agentic-os/pull/894) head `6e5b1d9237adff0d13b0f5cfea34d8f5e3dcf00f`; `catalog/invocation.json`, `bin/agentic-os-invocation.mjs`, `skills/web-app/SKILL.md`, `runtime/adapters/sandbox-application-authorizer.js`, `guides/SYSTEM-PROMPT-RUNTIME.md`, `docs/adlc-runtime-rules.md` | Generic discovery/load commands are registered for published skills, and the `web-app` file exists on main. PR #894 proposed its catalog descriptor and digest-pinned load binding, but those changes did not integrate; `/skill.load @skill:web-app` remains unavailable. |
| `agentic-gateway` | Protected main `9e1415ef16ad495bbd9347f774af1ab717b57222`; PR [#118](https://github.com/huijoohwee/agentic-gateway/pull/118) head `98d9efa9a8df93a6ebd98857265da77dfb2668ec` merged as `2fdfb81616ffc9e8a6cbcd401b08ef79d0670989` (Integration Gate run #49272629964 passed); `catalog/PROMPT-PRESETS.md`, generated `catalog/index.json` and body digest `a94097e34da5915adf185311ec505ca3bad151a92f21410d02ad3641e583151b.txt`, `skills/gateway-mcp/SKILL.md`, `references/transports-and-profiles.md`, `transfer/copied-page.mjs`, `mcp/webmcp.mjs` | Adds the project-tuned preset beside the generic preset. It selects `/canvas.project`, derives fields from the user request and selected source, and requests a free, offline, no-hardcoded-data local full-stack draft with explicit review. Its `@skill:web-app` reference is not resolved by protected Agentic OS main. |
| `agentic-graph` | Protected main `8ed777ed140c2ad6a006b08ac3011bfba538e0d3`; PR [#2292](https://github.com/huijoohwee/agentic-graph/pull/2292) approved head `9d03981a9ba2ef77ba775c1f030798a5aa8b625c` merged; `docs-contract` and Integration Gate run [#49259620450](https://github.com/huijoohwee/agentic-graph/actions/runs/49259620450) passed; `canvas/src/features/app-building/AppBuilderFloatingPanelView.tsx`, `appBuilderDraft.ts`, typed spec/full-stack templates, `appBuilderWorkspace.ts`, `appBuilderReview.ts`, and `canvas/src/__tests__/graphAuthoringMvp.test.tsx` | Reuses the existing Build app FloatingPanel and Chat-to-diagram path. Integrates typed local profile auth, IndexedDB CRUD and a fixed app-path-scoped worker with digest-bound diff/apply/export. Security Review found no actionable issues on PR #2292’s approved head; local validation passed 11/11. PR #2299 adds sandboxed preview forms, but fixture records remain in-memory. Runtime acceptance, prompt-to-spec and deployment remain separate. |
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
| M2 | V2, V4 | **Partial:** current full-stack browser fixture generated 8 files / 23,229 bytes from a manually supplied, source-derived MSME listing schema, then verified local profile auth, IndexedDB create/update/delete, reload, offline sign-in, blocked external networking and 0 provider calls. Prompt-to-spec generation, app-builder `Path` and Chat handoff, script non-execution, drift rejection, sandbox refusal and provider entitlement cases remain open. | undocumented / undocumented |
| M3 | V3 | **Partial:** current-tree browser proof covers 360 px preview, reviewed diff, explicit WorkspaceFs apply/read-back, ZIP integrity and offline service-worker reopen; the separate full-stack fixture verifies offline auth and CRUD, not in-panel apply. Clean-session mobile and full VCC acceptance remain open. | undocumented / undocumented |

**Demo skeleton (≤120 seconds total):**

| Must | Hook | Probe | Reveal = VCC | Domain action | Close | Bound |
|---|---|---|---|---|---|---:|
| M1 | Paste brief | Add one page and use the provider-off connected-step path in FloatingPanel Chat | Attributed brief plus editable Canvas map (V1) | Refine and accept diagram | Brief sources and Graph map remain selectable | 45 s |
| M2 | Request first draft | Keep providers off | Typed local auth + IndexedDB CRUD app; show zero calls and offline behavior (V2/V4) | Inspect modules and create one record | No remote call or spend | 35 s |
| M3 | Review app | Use 360 px preview | Full diff and offline export path (V3) | Export and reopen | User controls apply | 40 s |

**Total:** 120 seconds. The merged Graph source includes a typed full-stack local generator; its bounded browser fixture used read-only `msme-launch` source context, device-local auth, offline IndexedDB CRUD and zero provider calls. The fixture used a manually supplied project-derived spec, not Chat-generated requirements, and did not modify the existing repository. The Gateway preset is integrated, but its referenced `@skill:web-app` invocation is not integrated because AOS PR #894 closed unmerged. The clean-session panel demo still lacks prompt-to-spec generation, URL-import receipts, Chat-to-builder read-back and user VCCs. The earlier dev retest hit a lazy Graph editor import error; it was not the full-stack fixture. Domain-object maturity is unassessed; next evidence is prompt-to-spec plus importer and in-panel builder handoff walkthroughs. Implementation cap: 120 active minutes, ≤8 generated files and 80 KB, zero new runtime dependencies, 0 app-generation tokens and `$0` spend. Exceeding a cap blocks and triggers re-scope. Source integration, runtime acceptance, deployment and demand evidence stay separate.

## GTM — Discovery, not a market claim

**Segment hypothesis:** solo builders who turn content or workflow briefs into small mobile web tools. Geography, size, buying trigger, channel, price and willingness to pay are unknown. Manual prototyping is the do-nothing alternative; no market sizing is asserted.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free/FOSS local builder | Hypothesized; interviews pending | Not measured | Local download and documentation; `$0` distribution | Unvalidated | None observed |
| Optional maintainer support outside the product | Not tested | Unknown | No payment flow in MVP; consider only after user interviews and cost/license review | Unvalidated | None observed |

Acquisition experiment: recruit five target builders through existing FOSS builder communities at no cost; measure whether they can create and reopen a local preview within ten minutes. Continue only if at least three of five finish unaided or with one documented help step and at least two independently reuse the workflow within 14 days. Otherwise interview failures and narrow or stop. Proposed learning records: `H-A1` (first-preview value), `H-A2` (repeat use) and `E-A1` (five-builder TTV cohort); the canonical learning ledger is not yet created and no result is observed. Track activation, repeat use, support time, actual costs and payment separately. A first dollar requires a recorded collected payment; intent, sign-up and stated willingness do not count. Free use remains available; no paid feature, plan, add-on or overage is in scope.

Operations: one product owner; support by issue template and consented local diagnostics. No default telemetry or remote logs. On incident, disable provider mode and preserve local data. Review jurisdiction, IP/data and payment obligations before distribution.

## C01–C16 coverage record

**Join:** `AI-APP-BUILDING-001@0.8.1` · **As of:** 2026-12-15 · **Owner:** Product architecture function.

| Domain | Disposition | Source section@revision | Evidence or explicit gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 Purpose, customer and pain | deferred | PRD@0.8.1 | Job/workaround are hypotheses; no interviews | Product | Interview 5 builders before commitment |
| C02 Market and timing | deferred | GTM@0.8.1 | No segment, geography or sizing evidence | Product | After interviews, use two sizing methods |
| C03 Offer and alternatives | covered | PRD@0.8.1 / ADR@0.8.1 | Offer/manual alternative stated; differentiation and price unvalidated | Product | Test offer in interviews |
| C04 Product and experience | covered | PRD@0.8.1 | Existing selector/review/export and offline reopen have browser evidence; merged Graph source includes typed local auth/CRUD/offline operation; clean-session importer, in-panel Chat handoff and user VCCs remain incomplete | Product | Complete importer and Chat acceptance in a clean session |
| C05 Architecture and data | covered | TAD@0.8.1 | Existing Graph bridge and integrated typed full-stack local app; selected-project schema is runtime input and absent from generic templates; importer receipts and app-builder read-back of a Chat group remain open | Architecture | Validate importer and selected-diagram read-back |
| C06 Quality, security and AI | covered | TAD@0.8.1 | Local browser fixture blocked external requests and made zero provider calls; Security Review found no actionable issue on Graph PR #2292's approved head; no online hard-cap proof, entitlement rejection, hostile-source refusal, or sandbox refusal test is claimed | Runtime owner | Run bounded hostile-source and entitlement checks |
| C07 Decisions and tradeoffs | covered | ADR@0.8.1 | Graph diagram reuse, alternatives and revisit triggers recorded | Product architecture | Revisit on stated evidence trigger |
| C08 Smallest validated slice | covered | MVP@0.8.1 | Browser review/apply/export and a separate full-stack local auth/CRUD/offline fixture are partly evidenced; clean-session importer, in-panel builder handoff and entitlement cases remain unvalidated | Product | Finish bounded acceptance checks before rung change |
| C09 Acquisition through retention | deferred | GTM@0.8.1 | Channel/repeat-use experiment proposed; no result | Product | Run 5-builder cohort |
| C10 Business operations | covered | TAD@0.8.1 / GTM@0.8.1 | Support/cost/incident boundaries proposed; load unknown | Operations | Review after pilot |
| C11 Organization and obligations | deferred | TAD@0.8.1 | Jurisdiction/IP/data/payment obligations unassessed | Legal reviewer | Review before public release/payment |
| C12 Financial viability | deferred | TAD@0.8.1 / GTM@0.8.1 | `$0` is policy; serving/support costs unmeasured; no model | Finance owner | Model costs only if hosted/paid path proposed |
| C13 Capital and milestones | deferred | GTM@0.8.1 | No funding ask; discovery milestone only | Product | Revisit if capital proposed |
| C14 ADLC execution | covered | MVP@0.8.1 / TAD@0.8.1 | Graph PRs #2290, #2292 and #2299 are integrated with required checks; Gateway PR #118 merged; Agentic OS PR #894 closed unmerged; delivery pending and no product deployment receipt | ADLC owner | Keep deployment separate; revisit delivery only with a separate authorized plan |
| C15 Audience projections | not-applicable | GTM@0.8.1 | No pitch deck, business plan or financial model requested; projection audience does not exist in this scope | Product reviewer | Reassess if an audience projection is requested |
| C16 Learning and next increment | covered | GTM@0.8.1 | Threshold, window, owner and continue/revise/stop path stated | Product | Record result and successor revision |

**Coverage:** 16/16 dispositioned; 9/15 applicable covered; 6 deferred; 1 not applicable. Deferred domains remain explicit gaps, not validated claims. **Readiness:** local `spec-complete`; delivered `undocumented`; neither indicates runtime acceptance. The selector repair and typed local full-stack generator are integrated in Dev; V1–V4 remain partial. Gateway PR #118 merged at `2fdfb81616ffc9e8a6cbcd401b08ef79d0670989`; Agentic OS PR #894 closed unmerged, so `/skill.discover` and `/skill.load @skill:web-app` are not available from protected main. The full-stack browser fixture used a manually supplied spec; prompt-to-spec generation, in-panel Chat handoff and modifying the existing project are not evidenced. Website PR #370 merged the prior evidence update as `6e14ca503f0b9d4db22dcb735212909b72c1c2b9`; its protected push contract CI passed and its exact source lane was quarantined with bytes preserved. Product deployment remains separate and has not occurred.
