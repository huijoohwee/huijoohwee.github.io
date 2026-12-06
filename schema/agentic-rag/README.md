---
title: "Knowledge Graph JSON-LD Schema v1.0.0"
doc_type: "Schema Index"
version: "1.0.1"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Schema maintainers"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
load_policy: "on-demand"
lifecycle_status: "proposed"
semantic_owner: "../../guidelines/cid-guidelines.md#shared-field-contract"
grounding_record: "prd-tad-adr-mvp-gtm-grounding.json"
---

# Knowledge Graph JSON-LD Schema v1.0.0

## Markdown YAML Frontmatter Contract

The [codebase grounding record](../../guidelines/prd-tad-adr-mvp-gtm-codebase-grounding.md) joins this projection
index to exact source revisions in [one bounded snapshot](./prd-tad-adr-mvp-gtm-grounding.json). CID/RAO/SVO
meaning stays in the declared semantic owner; JSON-LD is a consumer projection, not a second grammar.
The snapshot records unresolved schema and release claims explicitly. Its artifact hashes establish
source identity only, never runtime readiness or deployed-route equivalence.

- The opening YAML frontmatter block remains the first block and canonical metadata SSOT for this schema index.
- This document is a canonical authored schema README, not a typed validation fixture or generated registry surface.
- Frontmatter stays in plain YAML so the file demonstrates the default authoring path for schema indexes, sync rules, and renderer/pipeline contract overviews.
- If typed `{key, type, value}` envelopes are needed for ingest -> parse -> render validation, that coverage should live in a dedicated fixture doc rather than replacing canonical schema prose.
- Cross-repo sync and schema decisions must be derived from parsed frontmatter and document content only, never from file path assumptions or downstream mirrors.

> **Compliant with:** structural-only, domain-agnostic pipeline principles  
> **Languages:** English (en-us), Chinese (zh-cn)  
> **Use Case:** Agentic GraphRAG with domain-agnostic structure

---

## Lifecycle and authority boundary

| Owner | Owns | This schema does |
|---|---|---|
| [Lean Startup](../../guidelines/lean-startup-guidelines.md) | Problem, offer, experiment and learning evidence | Carries optional evidence as source-linked data |
| [PRD/TAD/ADR/MVP/GTM](../../guidelines/prd-tad-adr-mvp-gtm-guidelines.md) | Requirements, architecture, decisions and acceptance | Represents structure without creating requirements |
| [PD-BP-FM](../../guidelines/pd-bp-fm-guidelines.md) | Business and financial projections | Carries referenced values without becoming their source |
| [ADLC](../../guidelines/adlc-guidelines.md) | Execution, verification and source-release contract | Does not grant execution, deploy, payment or rollback authority |

Agentic RAG is an optional, on-demand projection. A valid graph or schema check proves structure and provenance only; it does not prove buyer demand, runtime readiness, delivery, payment, or rollback. Renderer and provider choices belong in versioned consumer profiles, not the structural contract.

---

## 📁 Schema Files

<!-- SCHEMA_FILES_START -->
```
schema/agentic-rag/
├── v1/
│   └── context.jsonld                         # Base @context (semantic vocabulary)
├── venture-evidence.jsonld                   # Optional business evidence context
├── example-venture-evidence.jsonld           # Synthetic, source-linked one-customer journey
├── README.md                                 # This file
├── README.pipeline-and-renderer-guidelines.md # Continuation: pipeline and renderer guidelines
├── README.pipeline-and-renderer-guidelines.companion.md # Companion continuation: resources and contributing
├── prd-tad-adr-mvp-gtm-grounding.json        # Bounded cross-repository source grounding snapshot
├── sync_map.py                               # Deterministic Agentic Graph docs/documents sync script
├── node-schema.jsonld                        # Node structural contract (@id + labels required)
├── edge-schema.jsonld                        # Edge structural contract (@id + source/target/label required)
├── graph-schema.jsonld                       # Graph container contract (@context/@graph + metadata)
├── metadata.jsonld                           # Provenance/metrics conventions (structural, not semantic)
├── neutrality.jsonld                         # Domain-agnostic constraints and anti-patterns
├── colors.jsonld                             # Lean Startup MVP palette (renderer directive)
├── canvas.jsonld                             # Canvas/renderer integration directives
├── panels.jsonld                             # Panel/pane interaction directives (UI contract)
├── flow-widget-bundle.jsonld       # Widget bundle import/export contract
├── video-generation-widget.jsonld  # VideoGeneration widget contract
├── curation.jsonld                           # Graph Data curation surfaces (tables/editors/presentation)
├── settings.jsonld                           # Settings surface (config-driven behavior)
├── settings-flow.jsonld                      # Settings provenance flow (modules/classes/functions/line ranges)
├── semantic-mode.jsonld                      # Semantic mode surface (renderer directive)
├── keyword-mode.jsonld                       # Keyword mode surface (renderer directive)
├── geospatial.jsonld                         # Geospatial mode surface (map + bounded spatial queries)
├── youtube.jsonld                            # YouTube transcript ingest surface (segments + metadata)
├── markdown.jsonld                           # Markdown ingest surface (provenance + preview hooks)
├── parser.jsonld                             # Parser surface (token linking + edge elevation)
├── pipeline.jsonld                           # Pipeline stage vocabulary (ingest→validate→produce→reuse)
├── workflow.jsonld                           # Workflow vocabulary (agents/tools/stages)
├── orchestrator.jsonld                       # Orchestrator contract (workflow execution + exports)
├── graphrag-pipeline.jsonld                  # GraphRAG pipeline directives
├── roles-actions-outcomes-schema.jsonld      # Role→Action→Outcome wording contract
├── documentation.jsonld                      # Documentation copy patterns (neutral wording)
├── stage-metrics.jsonld                      # Stage metrics schema (quality gates, drift checks)
├── evals.jsonld                              # Evaluation harnesses and metrics (quality gates)
├── action-verbs.jsonld                       # Action verb canonicalization (neutral verbs)
├── system-design-pattern.jsonld              # System design patterns (domain-agnostic)
├── prompt-shaping-heuristics-framework.jsonld # Prompt shaping heuristics (agentic, domain-agnostic)
├── ast-traversal.jsonld                      # AST traversal surface (code analysis mode)
├── aie-book-chapter-snippets.jsonld          # Example ingest surface (snippets)
├── agenticrag-guidelines-and-surfaces-map.graph.jsonld # Guidelines ↔ surfaces map (sync artifact)
├── agentic-graph-documents-map.graph.jsonld      # Agentic Graph docs/documents ↔ schema surfaces map (sync artifact)
├── example-graph.jsonld                      # Complete working example graph
└── example-lean-startup-layer-modes.jsonld   # Example layer modes (Lean Startup tags + palette)
```
<!-- SCHEMA_FILES_END -->

## Optional Venture Evidence Profile

The [`venture-evidence.jsonld`](./venture-evidence.jsonld) context adds an opt-in business evidence
projection. It distinguishes observed, forecast, and inferred records; customer pain, an offer, an
accepted order, collected cash, delivery, operating cost, repeat use, and a decision; and source,
cohort, segment, period, denominator, value, unit, and currency where they apply. It carries evidence
only. The [Lean Startup guidelines](../../guidelines/lean-startup-guidelines.md) own experiment and
learning semantics; the [Venture Record](../../guidelines/pd-bp-fm-guidelines.md) owns
financial definitions and accounting basis.

The [example](./example-venture-evidence.jsonld) uses synthetic records and keeps an offer, accepted
order, collected cash, delivered outcome, forecast cost, observed cost, and a bounded repeat-use
observation separate. One transaction does not establish repeat demand, profitability, or viability.
It adds no fields to the always-loaded graph context and contains no personal customer data.

The authored schema tree has moved to `schema/agentic-rag/`; active first-party path consumers are
aligned with it. The Pages artifact publishes the profile, example, and base context under
[`/schema/agentic-rag/`](https://huijoohwee.github.io/schema/agentic-rag/venture-evidence.jsonld).
The base context, profile, and example are served only at their canonical lowercase routes. Existing
v1 vocabulary identifiers retain their original namespace. Consumers fetch this profile when they need
venture evidence.

---

## 🔄 Docs Sync (Agentic Graph)

This folder stays in sync with Agentic Graph documentation via a deterministic sync script:

- **Source:** `agentic-graph/docs/documents/**` (repo-relative, recursive)
- **Target artifact:** `schema/agentic-rag/agentic-graph-documents-map.graph.jsonld`
- **Language compliance:** the sync enforces both `en-us` and `zh-cn` support (see Languages above). Document node `language` is inferred from filename (`*.zh-cn.*` → `zh-cn`), otherwise defaults to `en-us`.
- **Config artifact root:** Agentic Graph repo config artifacts resolve from `data/config/{graphrag,schema,orchestrator,llm-chat}`; schema docs must mirror that source-owned tree and must not preserve alternate root-level config folders.
- Nested document families such as `docs/documents/agentic-graph-api-reference/**`, `docs/documents/agentic-graph-mcp/**`, and future sharded companion folders must be represented in the sync map by their relative document paths, not dropped because they are not top-level files.
- XR invocation and native physics remain source-owned by `agentic-graph/docs/documents/{agentic-graph-xr-invocation-runtime-api,agentic-graph-native-physics-engines-prd-tad}.md`. AgenticRAG mirrors workflow, panel, Canvas, and Source Files boundaries only; it must not register duplicate `/`, `@`, or `#` tokens, reimplement runtime behavior, or admit Rapier code, packages, schemas, fixtures, compatibility claims, services, or runtime dependencies.

### Protected Integration / Sync Discipline (Cross‑Repo)

- Integrate Agentic Graph↔Schema updates through each repository's declared protected candidate path (squash or merge per repository profile) without rebasing the canonical frontier.
- Integrations pipeline docs must follow one-row-one-directive (max 50 words per directive) and keep runtime/doc behavior tied to one shared TS SSOT source.
- Cross-repo integration directives are indexed at `agentic-graph/docs/documents/agentic-graph-integrations-ssot-sync-directives.md`.
- Multi-app publish topology keeps `agentic-graph` and `singabldr` as separate Dev SSOT repos, syncs only generated app surfaces into `huijoohwee`, and keeps `airvio.co/agentic-graph` and `airvio.co/singabldr` route ownership isolated.
- Agentic Graph goal-driven refactors use `$GITHUB_ROOT/agentic-graph` as Dev SSOT, `$GITHUB_ROOT/huijoohwee/content/agentic-graph` as generated Prod artifact mirror, and `airvio.co/agentic-graph` as the public Cloudflare route; schema notes mirror upstream docs only after source validation.
- Agentic Graph workspace seeds are authored only under `agentic-graph/docs/workspace-seeds`. `agentic-canvas-os/docs/workspace-seeds` may retain a byte-identical, release-pinned default-storage projection, while publish repositories must not retain an editable `docs/workspace-seeds` copy; duplicate, stale, fallback, renamed, legacy, and conflicting variants are rejected rather than aliased or hidden.
- New release-evidence references belong in immutable `.workspace/.todo/todo/YYYY-MM/<context>.md` records under the centralized [Workspace TODO Contract](https://github.com/huijoohwee/.workspace/blob/main/.todo/docs/TODO.md); planning records confer no release authority. Pre-cutover monthly shards remain immutable history (such as the migrated 2026-06-29 Dev->Prod->Cloudflare release record in `agentic-canvas-os/todo/2026-06.md`, anchored by Dev `530462d6`, publish `ec4dfa47`, preview `https://0d3c18ba.joohwee.pages.dev`, live `https://airvio.co/` plus `https://airvio.co/agentic-graph/`, and D1 docs seed `applied=41 conflict=0 rejected=0`).
- Settings-flow provenance remains code-derived and source-owned in `agentic-graph`; generated outputs such as `canvas/public/settings-flow.json` and the publish mirror `huijoohwee/agentic-graph/settings-flow.json` are release artifacts, not downstream hand-edit surfaces.
- Agentic Graph super-agent harness responsive proof is source-owned by `agentic-graph_parser/superagent_responsive.py`, emitted into graph/workspace metadata plus `artifacts/responsive/responsive-proof.json`, and must cover `320x640`, `390x844`, `768x1024`, `1366x768`, and `1920x1080` classes before Cloudflare route parity claims.
- The canonical mobile-first execution queue lives in `agentic-graph/docs/documents/agentic-graph-mobile-first-enhancement-plan.md`; schema notes should mirror only the validated upstream plan and must not create a second mobile checklist.
- Responsive parity is now a named upstream release blocker: before `pages:deploy-cloudflare`, the mobile keyboard browser smoke, the route-and-action matrix review, and `pages:check-sync` must agree; schema notes should mirror that blocker exactly and must not weaken it into optional guidance.
- Publish-side MCP PRD/TAD pages in `huijoohwee.github.io/docs/documents/agentic-graph-mcp-*.md` are mirror notices and index entry points, not downstream contract owners; schema guidance must point edits and release-gate ownership back to the canonical `agentic-graph/docs/documents/**` sources.
- Oversized `agentic-graph/docs/documents` markdown stays split at stable section boundaries into companion files; keep the original filename as the canonical sub-600-line index and keep explicit continuation links to the companions.
- Storage docs follow the same sharding rule: `agentic-graph-storage-document.md` stays the canonical sub-600-line index, companion files carry schema/runtime detail, and the docs map must keep canonical and companion files as separate nodes.
- Agentic Graph storage remains Git-markdown canonical plus browser-local RxDB working state, with optional Cloudflare Worker + D1 shared sync; pulled remote records must re-enter visible `sourceFiles` through the existing runtime path rather than a second import flow.
- Agentic Graph D1 document writes must resolve `(workspace_id, canonical_path)` as the storage identity before insert so seeded docs, Source Files edits, and Share URL publication converge on one row.
- Source Files bootstrap must keep seed-sync and rematerialize scheduling request-owned in `SourceFilesPersistenceBootstrap.tsx`, reuse caller-owned sourceFiles snapshots, and document prepared-request handoffs so Source Files, Workspace, and Storage stay in sync without redundant store reads.
- Rich-media browser smoke remains a Dev-only verification boundary owned by `agentic-graph`: `canvas/src/features/testing/RichMediaBrowserSmokePage.tsx` plus `npm run test:smoke:rich-media:browser` validate shared `RichMediaPanel` runtime surfaces and emit `data/outputs/rich-media-browser-smoke.png`; schema mirrors should describe that boundary only, not restate it as a deploy artifact.
- `image.to-threejs` is runtime-ready in Dev after focused conversion/lifecycle checks and browser proof cover a PNG Rich Media Panel, runtime-generated JPEG Card, SVG Rich Media Panel, SVG Storyboard Widget, typed fallback, source replacement, and disposal. The source contract remains `agentic-graph/docs/documents/agentic-graph-image-to-threejs-api.md`; schema consumers must not add aliases, external plugin code or dependencies, provider routes, Prod claims, or Cloudflare claims.
- Rich-media preview timing owners remain one affected-CI scope in `agentic-graph`: changes to the v1 schema, validator, fixture manifest, smoke page/runner/verifier, or browser-contract test must automatically select both the timing-schema gate and focused `richMedia.browserSmokeContract` gate.
- Agentic Graph local collaboration keeps exactly one registered worktree per repository on each device and switches task branches in place. The count-only `npm run worktree:check` command reuses the canonical source registry without fetching or starting Dev, and runs first in `ci:integration`, so pre-push and the remote Integration Gate fail closed on redundant linked worktrees.
- Agentic Graph owns the Agentic Canvas OS checkout repository and immutable revision only in `docs/runtime-readiness-contract.md`. The standalone `npm run collaboration:contract:check` auto-discovers every workflow consumer and requires dependency installation, the validated `npm run runtime:docs-dependency:resolve` output, and checkout in order; workflow YAML must not copy the SHA or accept a mutable ref. Its `--json` mode validates against the canonical Draft 2020-12 `schemas/collaboration-runtime-report.v1.schema.json` before emitting `agentic-graph.collaboration-runtime-report/v1`; every report requires a lowercase 40-hex `sourceRevision`, resolved from repository `HEAD` locally and explicitly bound to the pull-request head SHA or push SHA in Integration. Integration uploads and downloads the seven-day `collaboration-contract-report`, captures its machine validation as the separate seven-day `collaboration-validation-result` artifact, then downloads and revalidates that stored envelope against the exact report and expected CI revision before the canonical gate. Every success envelope requires the same `sourceRevision` plus `reportDigest`, the lowercase SHA-256 of the exact report bytes including whitespace and final newline. External consumers can run `npm run --silent collaboration:report:schema` to receive the exact canonical report schema bytes, `npm run --silent collaboration:report:check-schema` to receive the exact canonical `agentic-graph.collaboration-runtime-validation/v1` success/failure envelope schema, `npm run --silent collaboration:report:check-result -- <validation.json|-> [--report <report.json>] [--source-revision <40-hex-sha>]` to validate a stored envelope, prove its exact-byte report and revision pairing, and reject a valid pair replayed from another commit, and `npm run --silent collaboration:report:example` to receive a current schema-valid local report with pull-request coordination marked `not-applicable`; piping that example into `npm run --silent collaboration:report:check -- -` is the canonical path-independent smoke test, while `npm run --silent collaboration:report:check -- --json -` validates every structured success or failure against the envelope schema before writing it, retains stable error codes on stderr, and preserves a nonzero failure exit. AgenticRAG references those upstream contract surfaces and must not copy or redefine either schema, source-revision resolver, digest implementation, example fixtures, validator output, or error taxonomy.
- XR object keyboard motion remains runtime-owned by `agentic-graph`: browser WASD/arrows and `agentic-graph.control_local_animation` reuse one headless movement utility, while `/animation.control #action-path @selected-actor operation=move-object` supplies the canonical invocable grammar. `workflow.jsonld` mirrors the accepted keys, bounded distance/fine-step inputs, stage-clamped resolution, camera isolation, and exact validated Agentic Graph revision; downstream consumers must not reimplement the math, add aliases, or register a second MCP tool.
- XR Motion Control remains browser-runtime-owned by `agentic-graph`: `workflow.jsonld` mirrors the exact merged revision, `agentic-graph.inspect_local_motion_control`, `agentic-graph.control_local_motion_control`, canonical `/motion.control @canvas #pose` grammar, strict open/start/stop input arms, default-disabled Bounding box preference, and privacy boundary. `panels.jsonld` maps Toolbar XR to the reused FloatingPanel Motion Control shell, existing `3D for XR` and `Animation` targets, and sole BottomPanel Timeline transport owner. Downstream consumers must not add aliases, tools, tokens, pose math, detectors, model/runtime code, persisted geometry, validation-specific asset/document/share paths or tokens, or copy external code, assets, schemas, UI, tests, build layouts, or dependencies.
- Storyboard rich-media drag smoke remains a Dev-only boundary owned by `agentic-graph`: browser smoke proves one image and one video `Rich Media Panel` drop without shifting existing storyboard cards or panels, live-route retention proves markdown reapply cleanup, runtime scene seeding prefers the freshest draft graph, and source/target port selectors accept exact ids or workspace-prefixed suffixes.
- Storyboard explicit-output wiring remains source-owned by `agentic-graph`: generated text first publishes to one standalone Rich Media Panel without an inferred edge. Only explicit user edge drags may fan out to one or more Rich Media Panels or downstream Widget Cards; publication must not auto-merge Rich Media targets or overwrite Widget action cards.
- Visual annotation renderer reuse remains Dev-owned by `agentic-graph`: `2D Renderer: Flow Editor`, `2D Renderer: Media`, and `2D Renderer: Storyboard` consume one native dataset runtime for detections, masks, persistent track ids, polygon-zone filters/counts, and dataset save/convert artifacts; external CV projects are reference-only and must not become copied code, package dependencies, or hardcoded validation inputs.
- Video-agent media routing remains split by surface: Flowchart panels own workflow/process stages, while Timeline panels expose compact source video, semantic frame-by-frame annotation samples, and source audio tracks; granular detections and source-frame images stay in dataset and frame-analysis payloads instead of becoming overlapping Timeline transport rows or thumbnail strips.
- Video-frame extraction mirrors the timestamped Import URL artifact shape: Dev/Preview frame images land under `huijoohwee/image/video-frame/YYYYMMDDTHHmmssZ` through the shared Import URL frame endpoint.
- Storage sync conflict resolution must reuse the shared toast/log/runtime action path; the same action descriptors may appear in toast cards and History log rows, and duplicate conflict-only panels or modals are forbidden.
- Browser Git and multi-provider file sync remain Dev-runtime-owned by `agentic-graph/docs/documents/agentic-graph-storage-git-file-sync-runtime-api.md`. AgenticRAG mirrors the exact `/git.run @local-git-repository @git-remote #git-remote` and `/file.sync @persisted-cache @file-sync-provider #multi-provider-file-sync` discovery contracts only; it must not add aliases, duplicate WebMCP/stdio tools, expose credentials or provider URLs, substitute filesystem execution for browser IndexedDB, or imply Production/Cloudflare release.
- AGENTIC_OS run lineage must stay explicit across docs and schema references: `agentic-os-trace_<ts>.md` -> `agenticOs_<ts>.md` (`Run`) -> `agentic-os-output_<ts>.md`.
- Widget (Image/Video) documentation must describe one shared widget-bundle SSOT so JSON and Markdown projections remain parity-safe for `registry` and `graph` content.
- Ingest→parse→render doc sync should treat `agentic-graph-computing-data-flows-import-render-pipeline-document.md` and the computing-flow sample as the canonical fixture/doc pair; companion-file sharding must preserve the original doc path for stable sync-map references.
- The docs sync map should keep both the canonical index files and their companion markdown files as separate document nodes so cross-repo references remain lossless after sharding.
- If conflicts involve `agentic-graph/canvas/src/components/GraphCanvas/scene.ts`, preserve idempotent initialization (no “double-fit” jump) and schema-driven fit (`readFitAllOptions` + `fitAllTransform`).
- Never hand-merge `agentic-graph/canvas/tsconfig.tsbuildinfo`; regenerate via `npm --prefix canvas run check` or `npm --prefix canvas run build`.
- Public HackaMap delivery must prefer precomputed `hackamap_api_graph.json`; graph→Flowchart fallback is resilience-only.
- HackaMap runtime metadata must stay browser-fetchable from the published SSOT pipeline contract and `/api/graph?view=meta`, not a second manifest.
- Agentic Graph Flowchart client fetches should build `/api/graph`, `?run=`, and `?view=meta` from one shared helper so runtime-meta and data payload paths do not drift.
- HackaMap preset builders must derive parameter choices from published runs and apply exact published matches only.
- Expand published HackaMap runs by adding verified non-empty variants with stable suffixes, then regenerate query outputs and republish the bundle.
- Prefer parameter axes that constrain event and demo subsets directly; published year-series runs for `2024`/`2025`/`2026` are safe builder inputs.
- Mobile/PWA metadata for `/agentic-graph` must come from `agentic-graph/canvas` source and be mirrored by Pages sync, not patched in `content/agentic-graph`.
- Public Flowchart controls should consume published `runtime.mobile_pwa` hints for compact stacking and safe-area spacing instead of host-specific breakpoint forks.
- Installed `/agentic-graph` must precache all hashed `assets/*` chunks, cache same-origin JSON/JSON-LD/webmanifest payloads, and expose Canvas plus Editor manifest shortcuts from source-owned PWA config.
- Installed `/agentic-graph` should publish `data-kg-display-mode` and `data-kg-installed` from one shared PWA runtime helper and surface offline-ready/update-ready signals through the in-app toast path.
- Installed `/agentic-graph` should also recognize `standalone`, `fullscreen`, and `minimal-ui` from the same helper and publish offline/update datasets for CSS-only shell tuning.
- Canvas touch ergonomics should stay source-driven through shared toolbar CSS, scrollable narrow toolbar chrome, touch-sized dropdown rows, viewport touch pan slop, node/group drag intent thresholds, collapsed-group chevron hit targets, resize-handle touch tolerance, active resize feedback with stronger outline/label emphasis, parent/child semantic emphasis, inset handle anchoring, exclusive active handle ownership, active-shape layer raising, and root-owned motion-token transition recipes reused by graph chrome plus action buttons/viewer buttons, prevented-drag click guards, and viewport gesture guards rather than per-surface mobile forks.
- Import loader telemetry must finalize `loader:all` on no-match, empty-result, cache-hit, and markdown-fallback paths and emit a dedicated markdown fallback stage for comparable ingest timing.
- Source-file ingest should skip duplicate pending parses when the same file text hash is already loading while preserving stale-job and latest-hash writeback guards.
- Agentic Graph initialization-file bootstrap must treat `huijoohwee/docs` as the source-text SSOT, materialize the canonical 3-file family (`workspace-readme.md`, `agentic-graph-agentic-video-canvas-demo.md`, `agentic-graph-maps-places.md`) into the workspace root, and keep those root-level paths as the stable activation/source-file ids.
- Initialization-file Canvas View switching must stay frontmatter-driven: `workspace-readme.md` -> 2D D3 + Frontmatter Mode, `agentic-graph-agentic-video-canvas-demo.md` -> 2D Storyboard + Frontmatter Mode, `agentic-graph-maps-places.md` -> Geospatial Mode.
- Canonical authored Markdown and reusable templates must keep `flow:` in plain YAML scalars, arrays, and objects; normalized `{key, type, value}` wrappers are reserved for E2E ingestion/parsing/rendering fixtures after parsing.
- Storyboard initialization fixtures such as `agentic-graph-agentic-video-canvas-demo.md` should declare the full explicit frontmatter preset (`schema: "agentic-os-computing-flow/v1"`, `agenticOsCanvasSurfaceMode`, `agenticOsCanvasRenderMode`, `agenticOsCanvas2dRenderer`, `agenticOsDocumentSemanticMode`, `agenticOsFrontmatterModeEnabled`, `agenticOsMultiDimTableModeEnabled`, `agenticOsDocumentStructureBaselineLock`, `kgWorkflowManagerModeEnabled`, `kgAutoSaveEnabled`, `kgAutoSaveDebounceMs`, `kgAutoSaveOn`) so Canvas View switching and runnable workflow persistence remain deterministic. Domain-specific identity belongs in `demo_schema`, never in a competing root graph schema.
- Exact UI imports must promote the first imported preset document to the active raw-frontmatter authority before composed source-file replay, so the previously selected document cannot overwrite the imported document's renderer or surface landing.
- Metadata/layout autosuggest paths must not coerce block-layout initialization files away from an explicit frontmatter-selected renderer or geospatial surface.
- Frontmatter flow imports should resolve frontmatter variables first, then a second pass of dotted node-scoped refs like `{{node.data.key}}` before labels/data finalize.
- `agenticOsCanvas2dRenderer: "animatic"` must reuse the same canonical `flow:` frontmatter graph contract as `agenticOsCanvas2dRenderer: "storyboard"` and keep timeline timing additive under `timeline.beats.*`; do not introduce a parallel animatic-only markdown dialect.
- Flowchart ingest must normalize `api`/`fixture`/`workspace` source metadata and `cross`/`spoke` edge roles through shared helpers; forbid renderer styling, fallback payloads, or workspace detection that depend on `/api/graph`, sample content, or filename-only JSON cues.
- Shared workspace Flowchart fallback parsing must use neutral workspace source/context ids and inline parse hints; forbid fake `.json` fallback names or `workspace-json` identity tokens.
- Shared 2D renderer behavior must derive D3-like, surface-mount, and minimap rules from central helpers; workspace JSON fallback parsing must stay generic and workspace Flowchart payloads must retain workspace source metadata.
- Shared 2D renderer menus must derive renderer order and short labels from the same shared renderer spec used by frontmatter normalization; toolbar surfaces may keep local icon/title presentation only.
- Adjacent 2D surfaces must also reuse shared renderer-id and family helpers in persistence, store bootstrap/setters, minimap/editor gating, and D3 scene/schema activation instead of repeating inline renderer allowlists.
- 2D renderer initialization across D3 Graph, Flowchart, Flow Canvas, Design, and Flow Editor should compute fit and group envelopes from the same display-derived node and cluster bounds so switching variants preserves visible extents; Flow Editor additionally extends these envelopes with widget overlay extents as described below.
- Flow Editor group containment should merge explicit group bounds with computed member-footprint AABBs (including configured padding/label-top offsets) so initialization keeps widget-driven surfaces within layer/subgraph/cluster/group envelopes.
- Flow Editor containment must also union zoom-aware pinned widget panel world extents for member nodes and seed new pinned editors evenly by containment-group envelopes (viewport-centered fallback) to avoid startup clumping and panel-box overflow.
- For `frontmatter-flow`, widget node/handle/edge rendering should be flow-derived SSOT: include only declared flow node ids plus typed ports referenced by handles/edges/registry, suppress synthetic fallback handles in overlays, and do not render absent hardcoded ports such as `compute`/`data`.
- Frontmatter-flow parser surfaces should treat `flow` as canonical and avoid synthetic placeholders: skip legacy top-level `edges` when flow metadata exists, keep endpoint ids as declared, and emit subgraph metadata only from explicit `kg:subgraphs` plus cluster derivation.
- Frontmatter `flow:` metadata should centralize `direction`, `edgeType`, and `computed`; Flow, Flow Editor, and runtime dataflow must consume one shared helper instead of re-parsing settings per surface.
- Frontmatter `computed:false` must disable runtime `flow:compute` hydration only; parse-time variable/template resolution remains unchanged to preserve authored markdown labels and text.
- Markdown preview link resolution should read `VITE_CODEBASE_ROOT` from both Vite env and Node test env so repo-relative `/__codebase_asset` URLs stay stable across dev, tests, and publish previews.
- Embedded Markdown GeoJSON should extract GraphData load requests through one shared helper, then reuse the same graph-load and geospatial auto-enable path as `.geojson` imports; keep the computing-flow sample generic and forbid Markdown-only toggles.
- MainPanel should derive searchable tabs, search placeholders, and footer labels from one tab metadata path, let header/search/footer plus key-value rows wrap responsively, and keep Settings lazy-load helpers off toolbar-owned init bridges.
- MainPanel Integrations should expose a distinct Integrations tab icon, prefer BytePlus ModelArk as the default official AI profile with OpenAI secondary, route provider auth/model refresh through one proxy-backed chat contract, and auto-expand matching Settings groups when Chat launches a `chat` search so AI routing state is immediately visible.
- FloatingPanel Chat and MainPanel Flow Editor Manager should both reflect the same shared official AI profile summary (provider, region, model) and link configuration back to MainPanel Settings instead of introducing duplicate provider controls.
- FloatingPanel Chat should inject a strict Markdown response contract system prompt; standard chat responses may include one optional `response:` YAML metadata block for parameterized follow-up turns, while `chatAgentic Graph` persists only the structured AGENTIC_OS base-template contract (`agentic-os-pipeline/v1`).
- FloatingPanel Chat composer discovery should reuse the native shared command-menu listbox: `/` resolves canonical chat skills/commands; `@` resolves active Markdown variables into `{{key}}` or canonical image/audio/video embeds with shared mini thumbnails from the cached FloatingPanel Media inventory; rendered media variables such as `{{mediaUrl}}` reuse that thumbnail utility; and `#` resolves registered memory/media/agent/model/MCP directives without duplicating generic keywords. External execution requires explicit scope and an exposed tool; unavailable tools return exact handoffs instead of fabricated success, and media directives preserve referenced assets instead of inventing URLs.
- Treat streaming as one shared Chat/Workspace lifecycle: materialize one visible busy assistant bubble before the first token, update that same row in place through live and final states, keep chronological stream status after it, preserve tail-follow until the user scrolls away, write in-progress workspace evidence through the active trace/canonical session path, and avoid any second graph-apply runtime.
- Streaming lineage should also stay on the shared workspace path: persist one timestamped session folder with `chat-stream-log_*`, `chat-stream-report*`, and additive dereferenced share/report markdown artifacts derived through the shared URL-content import pipeline.
- Oversized streaming source docs in `agentic-graph/docs/documents` must keep the original filename as the canonical sub-600 index and move detail into companion markdown files linked by explicit Continuation notes.
- `chatAgentic Graph` canonical acceptance must enforce frontmatter↔body linkage: all body `{{key}}` refs must be declared in YAML frontmatter (base-template allows dotted `runtime.*` refs), and persistence only normalizes `links.self_ref` from the `agenticOs_yyyymmddhhmmss.md` filename.
- FloatingPanel Chat should optionally append chat exchanges into a workspace Markdown file (configurable path; default create `chh_yyyymmddhhmmss.md` under `chatLocalStorageRootPath` on first success) so Chat history is viewable and editable in the Workspace Editor Split view without relying on server log artifacts.
- Chat history storage should remain explicit: `local` writes to workspace files; `cloud` reserves a URL field and must remain inert until a real sync backend exists.
- Chat history Settings actions should reuse Launch import contracts: local path setup via the same `Import local files` bridge/fallback path and cloud URL setup via the same `Import URL` bridge/fallback path.
- FloatingPanel should derive view buttons, shared header status chips, full-height body rules, and renderer-only header actions from one shell metadata path; cap width to the viewport, wrap header/status rows, and keep only the active view mounted.


### Continuation

See continuation in [`README.pipeline-and-renderer-guidelines.md`](./README.pipeline-and-renderer-guidelines.md) and [`README.pipeline-and-renderer-guidelines.companion.md`](./README.pipeline-and-renderer-guidelines.companion.md) for Canvas Zoom/Fit SSOT, Graph Data Table, markdown/webpage, pipeline guidelines, and contributing conventions.
