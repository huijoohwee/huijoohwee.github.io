---
title: "Agentic Project Management — PRD, TAD, ADR, MVP & GTM"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.4.0"
revision: "0.4.0"
date: "2026-12-14"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "AGENTIC-PROJECT-MANAGEMENT-001"
prd_revision: "0.1.0"
tad_revision: "0.1.0"
adr_revision: "0.4.0"
mvp_revision: "0.1.0"
gtm_revision: "0.1.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
lifecycle_status: "proposed"
source_docs:
  - "huijoohwee.github.io@58c5b9ed65ac9555ccc9b89d38140ebf10624a17:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "agentic-os@f8c88c57928dff8634f9b16a2fe6c98208120bff:guides/FEATURES.md"
  - "agentic-os@f8c88c57928dff8634f9b16a2fe6c98208120bff:bin/agentic-os-workspace-sync.mjs"
  - "agentic-os@f8c88c57928dff8634f9b16a2fe6c98208120bff:__tests__/workspace-sync.test.mjs"
  - "agentic-gateway@a38af5528a064c45cf0eb87c04a44239437ac4f1:references/index.json#route-dictionary/command"
  - "agentic-gateway@a38af5528a064c45cf0eb87c04a44239437ac4f1:references/index.json#route-dictionary/binding"
  - "agentic-os@f8c88c57928dff8634f9b16a2fe6c98208120bff:runtime/agents/docs/SKILLS.md"
  - "agentic-os@f8c88c57928dff8634f9b16a2fe6c98208120bff:LICENSE"
  - "workspace@5d76c5128d4e13071c6ba0ba0c66dce298b191eb:.todo/docs/kanban.md"
  - "workspace@5d76c5128d4e13071c6ba0ba0c66dce298b191eb:.todo/docs/TODO.md"
  - "workspace@5d76c5128d4e13071c6ba0ba0c66dce298b191eb:.todo/README.md"
  - "workspace@5d76c5128d4e13071c6ba0ba0c66dce298b191eb:.todo/scripts/check.mjs"
  - "agentic-gateway@a38af5528a064c45cf0eb87c04a44239437ac4f1:docs/github-mcp.md"
  - "agentic-gateway@a38af5528a064c45cf0eb87c04a44239437ac4f1:LICENSE"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:docs/documents/agentic-graph-import-url-complete-page-prd-tad-adr-mvp-gtm.md"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:mcp/workspace-project-runtime.js"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:package.json"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:canvas/src/features/markdown/ui/MarkdownDataViewKanbanView.tsx"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:canvas/src/features/markdown/ui/MarkdownDataViewCalendarView.tsx"
  - "agentic-graph@76a49bebd95b8d043f10ed0328dcce494538df24:canvas/src/features/agent-ready/AgentMissionDashboardView.tsx"
  - "agentic-graph@76a49bebd95b8d043f10ed0328dcce494538df24:mcp/workspace-project-runtime.js"
  - "agentic-graph@fcf87ed3f69a2997dadc6cad98a754178f0f9fa1:canvas/src/features/design/DesignFloatingPanelView.tsx"
  - "agentic-graph@9c8af44a004b509eb894d8665e084e1996c84593:canvas/src/features/workspace-project/WorkspaceProjectPanel.tsx"
  - "agentic-graph@9c8af44a004b509eb894d8665e084e1996c84593:canvas/src/features/agent-ready/AgentMissionDashboardView.tsx"
  - "agentic-graph@9c8af44a004b509eb894d8665e084e1996c84593:docs/collaboration-runtime-contract.md#workspace_project_canvas"
  - "agentic-design-system@df68a51b26772cbc4ec68b0aef8f22852b0016a7:README.md"
  - "agentic-design-system@df68a51b26772cbc4ec68b0aef8f22852b0016a7:LICENSE"
  - "agentic-canvas-os@f6c10c7b0fc4ae047685273267742f341f4dc51a:docs/kanban.md"
  - "agentic-canvas-os@f6c10c7b0fc4ae047685273267742f341f4dc51a:package.json"
  - "agentic-base@7a54ded04623886965d23806dfbe004c78456b04:README.md"
  - "agentic-base@7a54ded04623886965d23806dfbe004c78456b04:LICENSE"
---

# Agentic Project Management

One joined product record for managing projects, tasks, sprint cycles, documents and triage through the existing native workspace. The proposal keeps one work-state owner, reuses native views and guarded commands, and adds no hosted service or second task store.

This is a proposed specification. The source audit establishes contracts and code locations, not user demand, end-to-end behavior, deployed service, paid conversion or runtime readiness.

## Record State and Evidence Boundary

- Join: AGENTIC-PROJECT-MANAGEMENT-001@0.4.0.
- Local readiness: spec-complete because VCCs are stated and none has a satisfying implementation Evidence Reference.
- Delivered readiness: undocumented. No delivery or runtime claim is made.
- Evidence basis: one operator request and a revision-pinned audit of the native owners below. No user interviews, usage baseline, price test, revenue or retention evidence was found.
- Unknown command handlers, source access paths and multi-device document behavior remain explicit implementation gaps.
- Current authority: ADR-006 authorizes the bounded local AOS task-owner implementation. Runtime writes stay disabled until the owner transaction and named checks pass; the Graph project view remains held until its lane has a safe owner-preserving handoff.

| Owner and revision | Source-grounded capability | Product boundary |
|---|---|---|
| agentic-os @ f8c88c57928dff8634f9b16a2fe6c98208120bff | `workspace kanban` reads the exact local workspace board snapshot; the focused suite passes 7/7 on an identical tree. | Read-only snapshot only; no task, project or cycle mutation handler is registered. |
| workspace @ 5d76c5128d4e13071c6ba0ba0c66dce298b191eb | The workspace-kanban/v2 Markdown contract owns authored task rows; a ledger projection is generated from immutable records. Statuses are backlog, ready, doing, blocked, review and done. | Required board columns omit title, while the agentic-os task-row binding requires it. There is no triage state or project/cycle field in the current required schema. |
| agentic-gateway @ 212900da54be1ede727fe10f79554bb31a6ddca7 | Existing connector surface is bounded and read-only by default, with a separate approval boundary for writes. | Optional source intake only; it is not a task database or product-management authority. |
| agentic-graph @ fcf87ed3f69a2997dadc6cad98a754178f0f9fa1; dashboard @ 76a49bebd95b8d043f10ed0328dcce494538df24 | Existing Markdown Kanban and Calendar views, URL-to-Markdown import, and local Git-backed project documents. The Agent Mission view uses shared dashboard layout, card and text primitives for retained, read-only evidence. | Reuse presentation primitives for the task projection; mission snapshots and the local project store do not own task state. URL import does not itself create a task. |
| agentic-design-system @ df68a51b26772cbc4ec68b0aef8f22852b0016a7 | Shared panel shell and generic dashboard renderers. | Reusable layout and controls; it owns no task or sprint data. |
| agentic-canvas-os @ f6c10c7b0fc4ae047685273267742f341f4dc51a | Kanban documentation is an owner route; checks forbid a competing local board. | Execution composition and handoff may consume accepted work; Canvas does not own task state. |
| agentic-base @ 7a54ded04623886965d23806dfbe004c78456b04 | Portable Table, Multi-dimensional Table, Kanban and Calendar views. Hosts provide data and mutation callbacks. | Reusable renderers only; project and task semantics remain in their owner. |

### Current owner-binding check (2026-12-14)

- AOS `readWorkspaceKanban` returns source identity, board blob, content digest and `grantsAuthority: false`; it has no mutation path. The focused suite passed 7/7 on `b2a4b4d`, whose tree equals protected `f8c88c5`.
- The shared workspace declares `Task Rows` as its authored source. Its check script validates planning records and the generated ledger projection; write mode only updates that projection. The current board is `workspace-kanban/v2` and lacks title, triage, project and cycle fields.
- The Graph Agent Mission view imports `DashboardCanvasLayout`, `DashboardCardGrid` and `DashboardPrimitive`. Those layout, card, text and provenance primitives are reusable. Its retained mission snapshot, trace and local Git project store remain separate from task data and authority.
- PM-02, PM-03 and PM-05 have no satisfying implementation Evidence Reference. Keep mutations disabled until one shared owner transaction checks source and row revisions, actor, idempotency and failure recovery. No task or project data was changed in this audit.
- The current AOS task path has no actor implementation. ADR-006 selects a local OS-account principal constructed inside the AOS owner; it is not a human identity or remote credential. Browser and Gateway writes remain unavailable without a separate authenticated principal binding. Graph has no safe worktree lane available for this view.

License evidence is partial: the audited OS, Gateway, Design System and Base revisions contain MIT license files. Graph and Canvas OS have no root license file and no package-level license declaration at these revisions. Do not claim the combined product is FOSS or distribute it publicly until those owners resolve the license gap. No new dependency is proposed.

## PRD

### Problem Statement

Operators coordinate engineering work across repositories and devices. The native workspace already has a durable task-board contract, while product views, project documents, command descriptions and execution surfaces live with separate owners. The current board schema lacks a required title field and a triage state; it also has no first-class project or sprint-cycle relation. The checked-in command descriptions do not prove that a runnable write path exists.

**Hypothesis:** a small team will spend less time reconstructing task ownership, context and next actions when one Graph work surface presents the shared task source, triage queue, cycle assignment and linked documents.

The impact and frequency of this pain are not measured. This hypothesis is not customer validation.

### Users, Buyer and Jobs

| Role | Job | Evidence |
|---|---|---|
| Operator / maintainer | Triage incoming work, set priority and owner, choose the next sprint outcome, and see blockers. | Intended user from the request; frequency and impact unmeasured. |
| Contributor | Find the acceptance condition, source documents, owner and next action without reconstructing context. | Intended user from the request; task completion time unmeasured. |
| Agent or worker process | Receive one bounded task with context, acceptance and write boundary, then return evidence or a blocker. | Native board contract describes these fields; end-to-end handoff is unverified. |
| Buyer / payer | Not yet established. The initial offer is $0; public FOSS distribution is conditional on resolving the Graph and Canvas OS license gap. | No WTP, payer, sales-cycle or payment evidence. |

### User Journey

1. Open the project workspace from a local or authorized shared-workspace context.
2. See project tasks and the exact source revision; filter the triage queue.
3. Set title, priority, owner, acceptance, context references and next action.
4. Assign a task to one active cycle or leave it unplanned.
5. Open a linked Markdown document or explicitly import a URL as a document.
6. Move the task through its status path; surface a conflict rather than overwrite a newer revision.
7. Review the completed task’s evidence and next action.

**Target TTV:** from a configured workspace that contains the authorized task source, reach the first useful task view in no more than three actions and two minutes. This is a target, not a measured result. Validate by a timed clean-environment walkthrough before baseline.

### User Stories and Acceptance Criteria

| ID | Story | Acceptance criterion / VCC |
|---|---|---|
| PM-01 | As an operator, I want one project view of current tasks so that I can see owner, status and next action. | Given a valid board snapshot, when the project view opens, then every source task appears once with its source revision and all available required fields. VCC-PM-01: a deterministic owner-fixture check compares source IDs and fields with the rendered projection; there are no duplicate or invented rows. |
| PM-02 | As an operator, I want a triage queue so that unreviewed work is distinct from planned work. | Given a new task, when it is created or triaged, then it has a title, priority, owner decision, acceptance, context and next action, or a visible reason for any missing optional assignment. VCC-PM-02: owner schema checks reject incomplete new rows and accept the declared triage transition. |
| PM-03 | As an operator, I want to assign tasks to a dated sprint cycle so that scope and dates are visible together. | Given a project cycle, when a task is assigned, then one cycle reference resolves to a project-owned cycle with start and end dates; the Calendar projection shows the same task and dates. VCC-PM-03: a cycle fixture check confirms valid dates, project membership and view parity. |
| PM-04 | As a contributor, I want a task to link to its source documents so that I can continue with the original context. | Given an imported or existing Markdown document, when its reference is opened from a task, then the document identity and source URL, when present, remain visible. VCC-PM-04: a generated URL-import fixture round-trips the source reference and task link without creating a task implicitly. |
| PM-05 | As an operator, I want stale edits to fail visibly so that another writer’s update is preserved. | Given a task revision that changed after the view loaded, when a stale mutation is submitted, then it returns a typed conflict and preserves the newer row. VCC-PM-05: concurrent-write fixtures produce no last-write-wins result or lost evidence. |
| PM-06 | As a mobile or offline user, I want to inspect the last available workspace snapshot and know when writes are unavailable. | Given an unavailable source binding, when the view opens, then it labels snapshot freshness and disables unauthorized writes. VCC-PM-06: an offline/network-denial check shows no hidden refresh, mutation or provider spend. |

These are proposed checks. Their exact invocable command names and owners must be registered before implementation baseline. No check result is claimed here.

### Success Metrics and Economics

| Metric | Baseline | Target | Window / method |
|---|---|---|---|
| TTV: first useful task view | Not measured | ≤3 actions and ≤2 minutes from an available workspace | Timed clean-environment walkthrough before Phase 3 |
| Triage completeness | No measured product workflow | Every newly accepted task has a title, priority, acceptance and next action; owner may be explicitly unassigned | Deterministic fixtures, then pilot |
| Silent stale writes | No product write path verified | 0; all stale writes fail visibly | Owner concurrency checks |
| Document context | No measured baseline | One action opens a linked document; URL provenance remains visible | Import and navigation fixtures |
| Model tokens per month | No calls in this proposed Must path | 0 by design | Verify at implementation and pilot |
| Incremental cash TCO | Actual cost not measured | $0 target for infrastructure, egress and model calls | Reconcile actual receipts at each pilot |
| ROI score | Impact frequency, monthly reach and labor baseline unknown | Calculate only after impact, reach, build hours and actual TCO are measured | Discovery update; do not fabricate a score |
| Local / delivered readiness | spec-complete / undocumented | Earn each rung only from its own Evidence References | Re-derive after implementation and any delivery |

The provisional ROI ranking follows the requested outcome and near-built native capability, not validated demand. A Must label means required by this product brief; it does not imply a measured ROI score.

### MoSCoW Scope

| Priority | Capability | Rationale |
|---|---|---|
| Must | One source-owned project/task view; task title and triage; owner, acceptance, evidence and next action; revision-checked updates; project and cycle references; linked documents; mobile layout and explicit offline state. | Directly satisfies the requested task, sprint, docs and triage job using current owners. |
| Should | Read-only intake through the existing connector boundary; linked execution receipts; optional board, table and calendar projections over the same records. | Reuse only after owner write/read interfaces and provenance are verified. |
| Could | Additional timeline or Gantt projections, saved filters and derived project summaries. | Reuse Graph surfaces only after their task-data contract is demonstrated. |
| Won’t | A second task database; silent replication; real-time cross-device sync; auto-assignment or model-driven dispatch; paid plans, add-ons or overages; a new hosted dependency; task creation from imported pages without confirmation. | Conflicts with single ownership, FOSS, $0 and explicit-authority constraints. |

### Product Boundaries and Dependencies

- The shared workspace remains the live work-state owner. Graph is a projection and navigation surface.
- The Graph local Git project workspace remains a document/artifact owner with explicit import/export; it does not become the shared task store.
- Existing board task fields remain authoritative until a versioned owner migration adds title, project and cycle references.
- The work surface must use one owner-bound read/write port. Its source binding is not yet verified. If a local or authorized shared workspace binding is unavailable, keep the view read-only and block the dependent write feature; do not add a service to hide the gap.
- Gateway adapters are optional and read-only for intake. The canonical task source is never derived from an adapter.
- No model call is required for the Must path. Agent execution remains an explicit, separate action with a bounded task, context and acceptance contract.
- The MVP targets a mobile browser and local/device/offline use. Edge hosting is not a Must dependency; consider it only if an existing owner demonstrates the same $0 boundary and local recovery behavior.
- Paid infrastructure, credentials in browser state, broad workspace scanning and unbounded URL capture are excluded.

### Ecosystem Outcome and Reuse Outcome

**Outcome hypothesis:** an operator can identify the next owned action and open its supporting document from one project surface. Validate completion time, missing-context rate and triage delay with observed work.

**Reuse decision:** extend the existing workspace board contract; consume Graph Markdown Kanban and Calendar views; consume the Design System panel and dashboard primitives; keep Base data views domain-neutral. Do not extract a new generic project manager or copy the Graph Agent Mission data model. Unknown development-time savings remain unmeasured.

## TAD

### Overview and Ownership

From an authorized workspace board and document references, the project adapter validates the current revision, Graph renders a mobile-capable project view, and an owner command applies an explicit revision-checked change.

| Component | Current owner / exact source | Responsibility in this proposal | State |
|---|---|---|---|
| Work records | workspace @ 5d76c5128d4e13071c6ba0ba0c66dce298b191eb, .todo/docs/kanban.md | Own project, cycle, task and handoff records in versioned Markdown. | Existing task owner; schema extension proposed. |
| Command and skill contract | agentic-os @ f8c88c57928dff8634f9b16a2fe6c98208120bff, feature register, command dictionary and runtime skill index | Route task and cycle operations to one shared owner; validate actor, source and row revisions, idempotency and output. | Read-only snapshot exists; mutation handler and evaluator remain unimplemented. |
| Project work view | agentic-graph @ 76a49bebd95b8d043f10ed0328dcce494538df24, Markdown data views and Agent Mission dashboard | Bind owner rows to existing Kanban, Table and Calendar renderers; reuse Agent Mission layout, card, text and provenance primitives. | Presentation primitives exist; shared-board adapter is not implemented. |
| Documents | agentic-graph @ fcf87ed3f69a2997dadc6cad98a754178f0f9fa1, Import URL and local project workspace | Open existing Markdown or explicitly import a URL; attach a stable document reference and source provenance to a task. | Existing local import; shared retention and cross-device content sync unverified. |
| Shared presentation | agentic-design-system @ df68a51b26772cbc4ec68b0aef8f22852b0016a7 | Supply panel, dashboard and accessible control primitives. | Reuse existing owner. |
| Data-view components | agentic-base @ 7a54ded04623886965d23806dfbe004c78456b04 | Render supplied rows through existing Kanban and Calendar callbacks. | Reuse existing owner. |
| Execution and handoff | agentic-canvas-os @ f6c10c7b0fc4ae047685273267742f341f4dc51a | Execute only a separately accepted task and return evidence through its owning command. | Optional integration; no board ownership. |
| Intake adapter | agentic-gateway @ 212900da54be1ede727fe10f79554bb31a6ddca7 | Offer bounded read-only candidate items for explicit triage. | Optional; outside Must scope. |

### Proposed Record Contracts

All schemas below are proposals, not current serialized fields.

| Record | Minimum fields | Owner and rule |
|---|---|---|
| Project | project_id, title, objective, status, source_refs, document_refs | Shared workspace. Stable ID; source and document links are references, not copied codebase content. |
| Cycle | cycle_id, project_id, title, goal, start_date, end_date, status | Shared workspace. Dates use ISO calendar dates. One active cycle per project in the MVP. |
| Task | id, title, project_id, cycle_id or none, type, status, priority, owner_profile, worker_process, target_profile, context_refs, acceptance, evidence, next_action, row_revision | Shared workspace. Add title and triage through a versioned migration; do not infer titles for legacy rows. |
| Document reference | document_id or bounded path, source_url when present, source_digest when available, owner and revision | The existing document owner. Tasks store a reference and provenance, not another document body. |
| Handoff | existing task id, from/to profile, context refs, blocker, acceptance, resume state | Shared workspace; reuse current handoff contract. |

Task states: triage → backlog → ready → doing → review → done. Blocked is an explicit interrupt from an active state and returns to its prior actionable state only after the blocker is resolved. The owner validates transitions. No automatic status changes occur on cycle dates.

Cycle states: draft → active → closed. A task may belong to no cycle or one active cycle. Deleting a project or cycle with linked tasks is blocked until references are explicitly reassigned.

Compatibility: read the current schema without mutation. A migration creates a new schema version; it preserves unknown columns, legacy rows and immutable ledger records. Missing legacy titles are visibly flagged for triage and never guessed. The migration is reversible by retaining the previous commit and versioned records.

### Invocation and Interoperability Contract

| Route | Current state | Proposed behavior |
|---|---|---|
| /kanban.task | Declared in agentic-os command dictionary. | Extend create/update to accept title, project_id, cycle_id and triage status under expected row revision. |
| /kanban.handoff | Declared. | Reuse for explicit task transfer; require acceptance, blocker and resume context. |
| /kanban.sync | Declared. | Reuse only for conflict-aware row reconciliation; never last-write-wins. |
| /project.record | Not found in the audited command catalog. | Proposed create/read/update/archive operation for project metadata in the same workspace owner. |
| /cycle.record | Not found in the audited command catalog. | Proposed create/read/update/close operation for a cycle in the same workspace owner. |
| kanban.collaborate skill | Listed in the agentic-os runtime skill index. | Extend as a lazy-loaded workflow over the same command handlers; it does not write files independently. |
| @kanban-board, @task-row and handoff bindings | Declared by agentic-os. | Reuse; add project/cycle/document bindings only with their owner schema. |
| #kanban-board and task semantics | Declared by agentic-os. | Reuse; add triage/cycle semantics only with the matching schema and checks. |

The command dictionary is a description, not proof of an executable handler. Before build baseline, the owner must identify the actual entrypoint and register its exact check. A local command adapter and an optional MCP/WebMCP protocol adapter may expose the same typed contract; neither protocol owns state or authority.

**Task port**: read(project_id, expected_source_revision) returns {records, source_revision, schema_version}; mutate(operation, record_id, expected_source_revision, expected_row_revision, patch, idempotency_key) returns {record, source_revision, row_revision} or a typed conflict/denial with the current revisions. The owner derives actor context internally from the OS-authenticated local process account; callers cannot submit or override it. The owner compares both expected revisions within one guarded source update and returns the prior result for a repeated idempotency key. A mismatch or denied write changes no bytes and preserves both evidence inputs for explicit resolution.

### Data Lifecycle and Security

- Task, project and cycle records reside in the existing shared workspace Git source. The Graph browser cache is a read projection; it cannot silently become authoritative.
- Graph-local imported documents remain under Graph’s existing project/document owner. A task may reference them, but cross-device availability is not claimed unless the exact document revision is shared by an authorized source.
- Public URL import uses the existing bounded importer and its explicit user action. Imported content is untrusted data; it does not execute, trigger task creation or grant credentials.
- Store no secrets, session tokens or unrestricted environment data in task records, documents, browser storage or tool payloads.
- Derive the local actor from OS account APIs inside the owner; request fields, caller claims, environment aliases and browser state never establish identity. This local principal grants no remote or cross-device authority. If the local account cannot be resolved, deny the write.
- Use least-privilege reads and owner-validated writes. A stale revision, unknown state, malformed reference or unauthorized action fails closed.
- When the source is unavailable, label the last observed revision and disable writes. No silent background sync, last-write-wins, automatic retry or merge.
- Multi-device use follows explicit shared-workspace synchronization and exact revisions. Local project imports require explicit export/import to move; this is not real-time sync.
- Existing source retention and Git history govern recovery. Task deletion does not delete linked documents or evidence.

### Failure, Recovery and Quality Attributes

| Scenario | Required behavior | Check contract |
|---|---|---|
| Source owner or host binding missing | Read-only unavailable state with a clear owner/action; do not create a second store. | Missing-binding fixture blocks all mutations. |
| Concurrent task update | Return current revision and conflict; preserve both evidence inputs for explicit resolution. | Two-writer race fixture has no lost update. |
| Invalid status or cycle dates | Reject before write and return a typed validation error. | Schema boundary fixtures cover invalid values. |
| URL import exceeds limit or fails to parse | Surface the importer error; save no partial document and create no task. | Synthetic content/budget fixtures. |
| Browser goes offline or the owner source is unavailable | Show cached revision and age; block every mutation until the source is available and its current revisions are read again. | Offline/network-denial check proves there is no write or hidden retry from the cached snapshot. |
| Optional adapter unavailable | Keep native task management usable; no fallback provider or silent retry. | Adapter-disabled check. |
| Migration fails | Preserve original source revision and emit no partial schema migration. | Snapshot/rollback fixture. |

Quality targets: zero silent overwrite; no paid or network dependency in the Must path; no model calls in the Must path; mobile keyboard and screen-reader access through shared controls; bounded records and import size inherited from existing owner contracts. Latency, scale, storage quota and actual operating cost remain unmeasured and must be baselined before increasing limits.

### Journey-to-System Mapping

| Journey stage | Workflow | Data flow | Harness flow | Topology component |
|---|---|---|---|---|
| Open project and inspect tasks | D-02 | D-03 | Not applicable: no model call in Must path | D-01 |
| Triage and assign work | D-02 | D-03 | Not applicable: explicit command, no model call | D-01 |
| Link or import a document | D-02 | D-03 | Not applicable: deterministic bounded importer | D-01 |
| Execute accepted task | Existing owner handoff; outside MVP dispatch | Task reference and returned evidence | Separate execution owner; this product does not dispatch autonomously | D-01 |

### Diagrams

The notation is declarative and replaceable. Mermaid is a reference notation for this draft only. These diagrams describe the proposed source boundary; they do not prove that an integration exists or is rendered.

**Diagram APM-D01** · Class: Runtime topology · Notation: Mermaid flowchart TB (reference implementation) · Version: 1 — 2026-12-14
**Caption**: The shared workspace owns work records. Graph consumes a validated projection; command writes return to that owner. Optional intake and execution remain separate.

```mermaid
flowchart TB
  subgraph device["Local device or authorized browser"]
    graph["Graph Work UI"]
    views["Base Kanban, Table and Calendar views"]
    design["Shared panel and dashboard primitives"]
    docs["Graph Markdown documents and Import URL"]
    graph -->|"renders task view"| views
    design -.->|"provides shell"| graph
    docs -->|"open linked document"| graph
  end
  subgraph command["Owner command boundary"]
    port["Typed task port"]
    os["agentic-os command and skill handlers"]
  port -->|"validated command"| os
  end
  subgraph workspace["Shared workspace · Git-backed"]
    owner["Project, cycle, task and handoff records"]
  end
  subgraph optional["Optional capability boundaries"]
    gateway["Read-only intake adapter"]
    canvas["Separately authorized execution"]
  end
  graph -->|"read or mutate"| port
  os -->|"revision-checked write"| owner
  gateway -.->|"candidate items only"| port
  os -.->|"accepted task reference"| canvas
  canvas -.->|"evidence through owner command"| os
```

| D-01 component | Role | Data residency | State |
|---|---|---|---|
| Graph Work UI | Project and task projection | Local browser/device | Existing Graph host; work view proposed |
| Base views | Table, Kanban and Calendar rendering | In-process | Existing owner |
| Design primitives | Panel and dashboard presentation | In-process | Existing owner |
| Graph documents | Local Markdown and URL imports | Graph-owned local project workspace | Existing; not shared task truth |
| Typed task port | Revision-bound read/write interface | Host-local; binding unresolved | Proposed |
| agentic-os handlers | Command validation and task/cycle routing | Local invocation context | Contract declared; handler unverified |
| Shared workspace owner | Canonical project, cycle and task records | Shared Git workspace | Existing task owner; schema extension proposed |
| Intake adapter | Optional candidate ingestion | Adapter boundary | Outside Must scope |
| Execution coordinator | Runs an accepted task and returns evidence | Execution owner | Separate and authority-gated |

**Diagram APM-D02** · Class: User workflow · Notation: Mermaid sequenceDiagram (reference implementation) · Version: 1 — 2026-12-14
**Caption**: Read and write requests pass through one task port; stale writes fail without overwriting the owner’s newer revision.

```mermaid
sequenceDiagram
  actor operator as Operator
  participant graph as Graph Work UI
  participant port as Task Port
  participant owner as Shared Workspace Owner
  operator->>graph: Open project
  graph->>port: Read project at source revision
  port->>owner: Validate and read records
  owner-->>port: Rows and exact revision
  port-->>graph: Validated projection
  operator->>graph: Triage or update task
  graph->>port: Mutation with expected row revision
  port->>owner: Validate actor and compare revision
  alt Revision matches
    owner-->>port: Commit new row revision
    port-->>graph: Updated task and evidence reference
  else Revision changed or authority absent
    owner-->>port: Typed conflict or denial
    port-->>graph: Preserve draft and show current revision
  end
```

| D-02 path | Input | Output | Failure behavior |
|---|---|---|---|
| Read | Project ID and source revision | Rows, schema version and exact revision | Show unavailable or stale source state. |
| Mutate | Operation, row ID, expected revision and actor | New row revision and evidence link | Conflict/denial; no overwrite or hidden retry. |

**Diagram APM-D03** · Class: Data flow · Notation: Mermaid flowchart LR (reference implementation) · Version: 1 — 2026-12-14
**Caption**: Task records remain in the shared owner; documents keep their own identity and enter a task only by an explicit reference.

```mermaid
flowchart LR
  source["Shared workspace records"]
  validate["Owner schema and revision validation"]
  projection["Task view model"]
  views["Graph Base views"]
  url["User-entered URL or existing document"]
  importer["Existing bounded Markdown importer"]
  document["Graph document with source provenance"]
  reference["Explicit task context reference"]
  source -->|"revisioned rows"| validate
  validate -->|"accepted records"| projection
  projection -->|"view model"| views
  url -->|"explicit capture"| importer
  importer -->|"bounded Markdown"| document
  document -->|"stable ID and digest"| reference
  reference -->|"explicit user link"| source
```

| D-03 flow stage | Source | Transformation | Output and invariant |
|---|---|---|---|
| Task projection | Shared workspace rows and source revision | Validate schema, owner and references | View model contains no invented task state. |
| Document intake | Explicit URL or existing Markdown document | Existing bounded importer or direct document reference | Preserve source identity; no implicit task creation. |
| Task link | User-selected document | Store bounded reference on task | Document body is not duplicated into the task row. |

**Diagram Register**

| Diagram | Class | Notation | Surface | Projects | Nodes | Edges | Clusters | Version |
|---|---|---|---|---|---:|---:|---:|---|
| APM-D01 | Runtime topology | Mermaid flowchart TB (reference implementation) | Markdown authoring | Yes, parse-only | 9 | 9 | 4 | 1 |
| APM-D02 | User workflow | Mermaid sequenceDiagram (reference implementation) | Markdown authoring | No; class does not project | 0 | 0 | 0 | 1 |
| APM-D03 | Data flow | Mermaid flowchart LR (reference implementation) | Markdown authoring | Yes, parse-only | 8 | 7 | 0 | 1 |

**Diagram Evidence Reference:** node scripts/check-diagram-canvas-render.mjs guidelines/prd-tad-adr-mvp-gtm-agentic-project-management.md exits 0; 3 diagrams, 2 projecting flowcharts, 1 non-projecting sequence, 17 nodes, 16 edges, 4 clusters, 0 prompt and completion tokens (authoring surface). This is deterministic source projection evidence, not browser or delivered-surface proof.

### Orchestration and Deploy Boundaries

No model-powered pipeline is in the Must path, so an AI harness diagram and token budget are not applicable. The existing collaboration skill may prepare a bounded task payload; task execution still requires an explicit operator action and the execution owner’s current authority. A later autonomous dispatch feature needs a separate ADR, typed harness, cost log, fallback, max-iteration bound and circuit-breaker.

| Boundary | From → to | Evidence | Operator instruction | Rollback | State |
|---|---|---|---|---|---|
| Specification to source | Authoring → source lane | ADR-006@0.3.0 authorizes a bounded AOS local-owner slice; Graph lane is still unavailable | Implement only in the exact AOS reservation; keep remote writes and the Graph view held | Preserve owner state; runtime writes remain disabled until named checks pass | AOS source authorized; Graph held |
| Source to delivery | Source → delivery | No deploy request or receipt | None | Not applicable | Closed |

## ADR

### ADR-001: Keep One Work-State Owner

**Status**: Proposed · **Date**: 2026-12-14

**Context:** Graph already has a local Git-backed project-document store and reusable data views. The shared workspace owns the current task board. The Graph store has remote access disabled and no existing task/cycle schema.

**Decision:** Keep project, cycle and task records with the shared workspace owner. Graph reads and presents that data through a validated port. Store only references to documents owned elsewhere.

**Alternatives considered:**

1. Reuse Graph’s local project-document repository as task storage. It is offline and versioned, but it is device-local, separate from the shared task source, and would create competing authority.
2. Add a new local or hosted task database. It creates a second source, migration and reconciliation work; a hosted variant adds service, identity and cost boundaries.
3. Continue with the current Markdown board only. It preserves current ownership and $0 target but leaves the requested project views, triage and cycle handling unconnected.

The existing Markdown/Git source is the smallest ownership and cost fit. The verified-MIT components are a FOSS baseline candidate, but the full Graph/Canvas composition does not yet pass the FOSS distribution constraint because those owners lack license declarations at the audited revisions. A new hosted store fails the $0/no-new-service MVP constraint; Graph-local task storage fails single-owner and multi-device requirements.

**Reuse compatibility decision:** Reuse the shared board, Graph Data Views, Graph document import, Design System panel/dashboard primitives and Base renderers. Keep the Agent Mission Dashboard’s domain model separate. The detailed design-editor FloatingPanel content remains design-specific; reuse the shared panel shell for task detail rather than adding project-management tabs to the design editor.

**Agent Mission Dashboard reuse assessment:** Reuse its Design System shell, overview-card layout and read-only provenance presentation. Its MissionDashboardSnapshot, RunTrace, codebase index and manifest references are Graph-specific; do not use them as a project/task schema. A task may open that dashboard only when an execution receipt links to a mission. It does not confer execution or release authority.

**TCO impact (design target, not measured actuals):**

| Dimension | Chosen: shared owner + native view | FOSS baseline candidate; owner licenses pending | Delta / 12 months |
|---|---|---|---|
| Infrastructure | $0 incremental target; actual receipts absent | $0 incremental target | Unknown |
| Egress | $0 target for Must path | $0 target | Unknown |
| Model tokens | $0 target; no Must-path model calls | $0 | $0 target |
| Storage | Existing Git source; quota/headroom not measured | Existing Git source | No new store; bytes unmeasured |
| Operations | One owner plus view adapter; support minutes unmeasured | Manual board navigation | Unknown |
| License / distribution | Graph and Canvas OS license provenance unresolved | Use only owner-verified FOSS components | Public distribution blocked pending owner review |
| Provider risk | No provider dependency in Must path | No provider dependency | No material delta established |

**Consequences**

- Positive: one task owner, native reuse, portable records, offline source access and explicit conflict behavior.
- Negative: the browser-to-owner read/write binding and shared document availability need proof; Graph’s local imported documents do not automatically synchronize.
- Neutral: a read-only connector can be added later without changing task ownership.
- Revisit if the shared workspace cannot provide a safe local/authorized binding, or measured adoption justifies a different deployment model.

### ADR-002: Route Every Mutation Through the Owner

**Status**: Proposed · **Date**: 2026-12-14

**Decision:** Graph controls presentation and drafts; the shared owner validates and commits each mutation using an expected revision. Reuse the existing task and handoff contracts. Add project/cycle operations only to the same owner. Never write a browser-only task copy as if it were canonical.

**Alternatives:** direct browser writes to a second store; automatic merge; autonomous agent dispatch. Each either duplicates ownership or exceeds current authority and evidence.

**Consequences:** conflicts are visible and recoverable; offline clients can inspect an identified snapshot but cannot mutate without a valid owner path. A source owner handler and its invocable checks are prerequisites for build baseline.

### ADR-003: Link Documents, Do Not Recopy Them into Tasks

**Status**: Proposed · **Date**: 2026-12-14

**Decision:** Use existing Markdown documents and Import URL. A user explicitly chooses the document, and the task stores its bounded reference and available source provenance. URL import never creates or assigns work automatically.

**Alternatives:** duplicate full document text into each task; create a new document service; store only a bare unversioned URL. The first two add duplicate ownership and cost; the third loses source identity.

**Consequences:** source documents remain independently editable and have one owner. A local import may be unavailable on another device; display that limitation and require explicit export/import or a shared canonical document reference.

### ADR-004: Authorize Bounded Native Implementation

**Status**: Accepted for source implementation; deployment remains unauthorized · **Date**: 2026-12-14

**Context:** The product owner has authorized implementation of PM-01–PM-06 after this record was generated. The previous boundary limited this work to specification and blocked implementation. The shared workspace board remains the sole task, project and cycle owner; a browser cache or Graph-local project store cannot become another source.

**Decision:** Implement PM-01–PM-06 through existing native owners and exact repository START lanes. The implementation may add a typed task port and additive project/cycle fields to the existing shared workspace contract. Every write carries the expected source revision, expected row revision, actor and idempotency key; stale, offline or unauthorized writes return a typed conflict or denial and preserve the newer row. The Graph work view is a projection and reuses existing dashboard presentation primitives. Keep document content with its current owner and store references only. Do not add a hosted service, paid dependency, external task provider, duplicate task store or automatic background sync. If the exact native write owner or revision precondition cannot be bound, keep that surface read-only and record the blocker.

**Implementation authorization:** Source changes, named checks, independent review and protected source merge/synchronization are authorized within fresh, exact per-repository START reservations. Each PR binds one bounded behavior to its acceptance criterion and check. A new service, production deployment, production credentials, paid spend, external writes, or merging a head without exact green proof and required approval are outside this decision.

**Consequences:** Source implementation can proceed without promoting runtime, usability, demand or delivery claims. Preserve `$0` effect budgets and local/offline behavior. Update this joined record before any later change to owner, storage, external synchronization, deployment or release authority. Revisit if the workspace owner cannot provide revision-checked writes or if a required surface cannot consume its contract without duplicating state.

### ADR-005: Hold Implementation Pending Safe Owner Binding

**Status**: Accepted · **Date**: 2026-12-14 · **Supersedes**: ADR-004 implementation authorization until the conditions below are met

**Context:** The current AOS task surface has no trusted caller identity, and Graph has no safe lane available for the project work view. The user directed that task writes remain disabled and the Graph view stay held. No authorization was given to edit AOS budgets or expand the reserved implementation scope.

**Decision:** Keep the AOS snapshot read-only, keep all project task mutations disabled, and do not implement or release the Graph project work view. ADR-004's bounded implementation and protected source-integration permission is paused. Do not change AOS budget files, consume another Graph lane, or alter task data under this decision. The read-only Agent Mission Dashboard presentation primitives remain the approved reuse target; its data model and records remain separate.

Resume implementation only after the shared owner exposes a trusted actor source and revision-checked, idempotent mutation contract; the AOS path and checks fit an explicitly admitted budget and reservation; and a safe Graph lane is available through an owner-preserving handoff. Record the reopened scope and exact checks in a successor decision before source edits. Deployment, paid effects, external writes and cleanup remain separately authorized effects.

**Consequences:** Product behavior remains specified but undelivered. Keep local readiness at `spec-complete` and delivered readiness at `undocumented`; no task mutation, runtime or delivery claim is added.

### ADR-006: Enable the Local AOS Task Owner

**Status**: Accepted for bounded AOS source implementation; runtime writes, Graph UI and deployment remain gated · **Date**: 2026-12-14 · **Supersedes**: ADR-005 only for the local AOS task-owner slice

**Context:** The user reopened implementation and delegated actor-source selection. The task handler is absent, the existing shared workspace remains the sole task owner, and Graph work lanes are occupied by unrelated unmerged changes. A process-local account can establish who is operating a local owner without inventing a remote identity service.

**Decision:** Add the first write path only inside the AOS local owner. Derive an opaque actor identifier from the effective OS account and OS-provided host identity using native runtime APIs; construct it inside the owner and never accept it from request fields, environment aliases, browser state or Gateway claims. Treat this as local account attribution, not a verified human identity or cross-device credential. Local filesystem permissions govern the write; existing Git authentication governs later synchronization. Do not add per-user ACL claims. If account or host identity is unavailable, deny mutation. Browser-origin and Gateway writes stay read-only until a separate trusted principal mapping exists.

Each mutation must bind the expected source revision, expected row revision and idempotency key in one owner transaction. Conflicts, offline state, unresolved identity or failed authorization change no task bytes. Do not modify current task rows as part of implementation. Before AOS source edits, extend the active reservation and module budgets by at most +225 `bin` lines, +25 `src` lines and one module, including the budget files; stop and record a new decision if the inspected change exceeds those caps. Keep the Graph view held until a safe lane handoff is available; do not reuse, merge or clean unrelated Graph lanes to make room.

**Implementation authority:** AOS source edits and named local checks are authorized in the exact registered task lane after its scope and budget revision. Runtime write enablement requires the actor-binding, revision-race, idempotency, denial/no-byte-change and recovery checks. Protected source promotion still requires exact-head green proof and any current repository approval. No deployment, external write, paid effect or cleanup authority is granted here.

**Consequences:** ADR-005 remains the historical hold for Graph presentation and remote callers. The runtime remains read-only until the new owner passes its checks; this decision adds no runtime, delivery, demand or usability evidence. If the host cannot provide a trustworthy local principal or the source transaction cannot be made atomic, keep writes disabled and revisit the ADR.

### ADR-007: Reopen the Graph Task Snapshot View

**Status**: Accepted for bounded, read-only PM-01 presentation; browser writes and deployment remain gated · **Date**: 2026-12-14 · **Supersedes**: ADR-005 only for this Graph view

**Context:** ADR-006 establishes the local AOS writer and OS-derived local actor. The browser still has no trusted caller binding, and a safe Graph lane is now available.

**Decision:** Reopen PM-01 only. Graph may load an explicit AOS `workspace kanban` snapshot (schema v1 or v2), validate its schema, status, non-authority flag, source path/revision, byte length and content digest, then show each unique task with all available source fields and provenance. Reuse Graph's dashboard layout, card and text primitives without the Mission data model. Keep the snapshot in memory: no task, project or sprint mutation; persistence; background refresh; or external request. Render document references without copying their contents. Fields absent from the source remain unavailable. The local AOS owner remains the only task writer; keep browser-origin writes disabled until a trusted local invocation binding exists.

**Acceptance and check:** VCC-PM-01 passes when a valid fixture projects each source ID exactly once with all available fields and revision, and malformed, duplicate-ID or digest-mismatched snapshots fail visibly without writes. Run the registered `workspace_project_canvas` affected check, which includes `workspaceProjectPanel.test.tsx` and `workspaceProjectBridge.test.ts`.

**Consequences:** This decision implements no cycle assignment, remote sync, runtime readiness, usability, demand or deployment claim. PM-02–PM-06 remain pending their owner contracts and checks. Revisit browser writes only after a trusted local invocation contract is available.

## MVP

### MVP: Project Work Queue and Cycle Board

**Projects**: PRD PM-01–PM-06 · TAD work records, task port, Graph Work view · ADR-001–ADR-003 at AGENTIC-PROJECT-MANAGEMENT-001@0.1.0, ADR-004 at @0.2.0, ADR-005 at @0.2.1, ADR-006 at @0.3.0 and current ADR-007 at @0.4.0.

| Feature | VCC | Evidence Reference | Local rung | Delivered rung |
|---|---|---|---|---|
| PM-01 shared project/task view | VCC-PM-01 | None; check not yet registered | spec-complete | undocumented |
| PM-02 triage and owner-checked mutation | VCC-PM-02, VCC-PM-05 | None; handler and checks unverified | spec-complete | undocumented |
| PM-03 sprint-cycle assignment | VCC-PM-03 | None; cycle schema and view check pending | spec-complete | undocumented |
| PM-04 linked documents | VCC-PM-04 | None; cross-owner document reference pending | spec-complete | undocumented |
| PM-06 mobile and offline state | VCC-PM-06 | None; no runtime evidence | spec-complete | undocumented |

**Demo Skeleton:** Open project → inspect triage → assign one task to a dated cycle → open its linked document → update status → show revision and evidence. Target duration: 120 seconds; not yet observed.

**Domain-Object Rubric:** unassessed. Run against the four experience dimensions after a real pilot; do not infer maturity from the source audit.

**Min-viable scope:** one project, one shared task source, triage, one active dated cycle, task-document references, guarded task edits and mobile layout.
**Won’t this increment:** multiple project databases, autonomous dispatch, automatic cycle planning, real-time synchronization, billing, new hosted services and unreconciled external issue writes.

### Implementation Roadmap

**Owner and join:** one project-owned roadmap at AGENTIC-PROJECT-MANAGEMENT-001@0.2.1.

| Phase / outcome | Pain evidence / rank | Reuse / delta / owner | Prerequisite / exit VCC | Bounds / wait | Stop, recovery / next check |
|---|---|---|---|---|---|
| 0. Prove owner binding | Highest stated pain: task ownership and triage; demand unvalidated | Reuse workspace board and existing command catalog; owner function verifies actual handler | Read and revision-checked write are available without a new store | One active day after source binding is proven; ≤3 modules, ≤10 paths, ≤200 KiB; $0 and 0 model tokens | If binding is absent, blocked with no ETA; recheck when the owner exposes a safe interface. Preserve the current board. |
| 1. Project/task view with triage | User request; no frequency baseline | Reuse Graph Kanban, Design System shell and Base renderer; minimal task port and versioned schema | PM-01, PM-02, PM-05 pass owner checks | Same lane cap; do not widen without a successor scope | Roll back the exact UI/adapter revision; retain owner records and evidence. |
| 2. Cycles and documents | User request; no usage baseline | Reuse Calendar and Import URL; add project/cycle references under existing owner | PM-03, PM-04 pass fixtures; document revision behavior is explicit | One bounded increment after phase 1; bytes and changed modules re-sized at START | If documents cannot resolve across devices, label local-only state and defer shared-content claim. |
| 3. Optional read-only intake | Hypothesis only | Reuse Gateway read-only boundary | Explicit user confirmation and source provenance | Separate scope; no write path or new paid service | Disable adapter without blocking native task use. |

The estimates are conditional, not commitments. If source access, dependency, capacity or check evidence changes, stop dependent work and re-size rather than stretching the cap.

## GTM

### Segment, Offer and First-Dollar Path

- **Initial segment hypothesis:** solo operators and small engineering teams coordinating work across a few repositories and devices.
- **Offer:** a $0 local-first project workspace for tasks, triage, sprint cycles and linked documents. FOSS distribution is a target, not a verified claim, until Graph and Canvas OS licensing is resolved. No paid plans, add-ons or overages.
- **Payer:** unknown. The operator may also be the user; this requires validation.
- **Channel:** direct, opt-in pilot with existing project operators; acquisition volume and conversion are unknown.
- **First-dollar path:** not selected or authorized under the current $0/no-paid constraint. Do not add charging or claim revenue. Revisit only after an explicit product decision that preserves the FOSS/free requirement.
- **Collected revenue and repeat demand:** none evidenced.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free local-first project workflow | Hypothesized; validate with operators | Unknown; no permitted charge path selected | Free pilot; FOSS publication pending license review | Unvalidated | None |
| Optional voluntary support | Not selected | Not estimated | Requires a separate owner decision; no payment feature in MVP | Unvalidated | None |

### Learning Loop

Register H-PM-01 in the venture learning owner before a pilot:

**Hypothesis:** the shared task view reduces time spent finding the owner, acceptance and next action for cross-repository work.

**Proposed experiment:** five target operators use the Must slice for one working week. Record only task identifiers, time-to-first-view, triage delay, missing-context rate and support minutes. Do not collect task contents for analytics by default.

**Proposed threshold:** continue if at least four of five operators complete triage and cycle assignment without a separate task copy, median first useful view is at most two minutes, and no silent overwrite occurs. These thresholds are test criteria, not observations.

**Stop or revise:** stop writes immediately on one silent overwrite, unauthorized mutation or lost source reference. Revisit if fewer than three participants complete the core workflow or the source binding requires a new paid service. Continue only on recorded observations, not clicks or stated interest.

### GTM Readiness

Acquisition, onboarding, paid conversion, support load, retention and repeat use are unvalidated. Do not produce market-size or revenue claims from repository counts. A pricing or monetization experiment requires a successor decision and must preserve the free/FOSS and no-overage constraints.

## C01–C16 Coverage Record

**Join:** AGENTIC-PROJECT-MANAGEMENT-001@0.4.0 · **As of:** 2026-12-14 · **Owner:** Product function
**0:** a source-grounded hypothesis that fragmented task ownership creates avoidable context reconstruction; frequency and impact are unknown.
**1:** one operator can triage, assign a task to a cycle and open its linked document from the authorized project workspace; verify in a timed pilot.

| Domain ID | Decision | Source section@revision | Evidence / gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 | covered | PRD@0.1.0; source audit above | User request and native schema show a coordination opportunity; no user research or impact baseline. | Product function | Observe five target operators; revisit pain rank. |
| C02 | deferred | GTM@0.1.0 | Segment and timing are hypotheses; TAM/SAM/SOM and two sizing methods are absent. | Strategy function | Establish geography/segment, then size independently by two methods before market claims. |
| C03 | covered | PRD, ADR@0.1.0 | $0 offer and manual-board alternative are stated; FOSS distribution is unverified for Graph and Canvas OS; payer/WTP unknown. | Product function | Resolve license provenance and test the free offer; select a first-dollar path only through a separate decision. |
| C04 | covered | PRD@0.1.0 | User journey, Must scope, VCCs, mobile/offline target and TTV target are stated; usability is unmeasured. | Product function | Timed clean-environment walkthrough and accessibility review. |
| C05 | covered | TAD@0.1.0; ADR-004@0.2.0; ADR-005@0.2.1; ADR-006@0.3.0; owner-binding check above | The actor source is selected as a local OS-account principal; the executable mutation transaction and checks remain unverified. | Architecture function | Implement and verify the local owner; keep remote writes read-only. |
| C06 | covered | TAD@0.1.0 | Privacy, stale writes, imports, offline behavior and recovery are specified; no runtime security/load evidence and license provenance is incomplete. | Assurance function | Resolve owner licenses and run safety, race and offline checks before runtime claim. |
| C07 | covered | ADR-001–003@0.1.0; ADR-004@0.2.0; ADR-005@0.2.1; ADR-006@0.3.0 | One-owner guarded mutation is specified; implementation is authorized only for the local AOS owner. | Architecture function | Verify local actor derivation and transactional revision checks. |
| C08 | covered | MVP@0.1.0; ADR-004@0.2.0; ADR-005@0.2.1; ADR-006@0.3.0; ADR-007@0.4.0 | The AOS task-owner slice and read-only Graph PM-01 view are authorized; implementation and demo evidence remain pending. | Product function | Implement the bounded owner and snapshot view; keep browser writes gated. |
| C09 | deferred | GTM@0.1.0 | Acquisition, sales cycle, conversion and retention have no evidence. | Growth function | Record pilot activation and repeat use before selecting a channel or revenue claim. |
| C10 | covered | TAD, GTM@0.1.0 | Owners and failure routes are named; support capacity and incident history are unmeasured. | Operations function | Record onboarding/support minutes and an escalation owner during pilot. |
| C11 | deferred | TAD@0.1.0 | Jurisdiction, entity, contract, data obligations, owner licenses and reviewer are not established. | Legal/operations function | Review licenses and obligations before public distribution, personal-data collection or use outside local scope. |
| C12 | deferred | PRD, ADR@0.1.0 | $0 incremental spend is a design target; maintenance labor, storage headroom and actual TCO are unknown. | Finance function | Reconcile actual cost and time receipts after the pilot. |
| C13 | deferred | GTM@0.1.0 | No funding ask, capital plan or use of funds is selected. | Business owner | Revisit only if an operating decision requires capital. |
| C14 | covered | MVP@0.1.0; ADR-004@0.2.0; ADR-005@0.2.1; ADR-006@0.3.0 | AOS source scope and maximum budget extension are specified; no release or rollback receipt exists. | Delivery function | Update the exact reservation and budget before source edits; keep deployment separate. |
| C15 | not-applicable | GTM@0.1.0 | No deck, business plan or financial model is requested by this authoring task. | Product function | Product owner reviews applicability before an audience handoff. |
| C16 | covered | GTM@0.1.0 | Learning hypothesis, proposed threshold and stop condition are stated; no experiment has run. | Product function | Register and run the pilot; create a successor record from observations. |

**Coverage:** 16/16 dispositioned; 10/15 applicable covered; 5 deferred; 1 not applicable.
**Local / delivered readiness:** spec-complete / undocumented. Coverage disposition does not raise readiness.

## Alignment and Next Decision

ADR-006 reopens the bounded AOS local task-owner implementation; ADR-007 reopens only the read-only Graph PM-01 snapshot view. The shared workspace remains the task owner. Reuse the Agent Mission dashboard's layout, card and text primitives without its data model. Do not add a duplicate store, hosted dependency or background sync. Browser-origin writes remain disabled. Local readiness remains `spec-complete`; delivered readiness remains `undocumented`; runtime, usability, demand and deployment evidence remain pending.

Before source edits, revise the AOS reservation and module budgets within ADR-006's caps and register the exact command and independent evaluator for its VCC. Resolve owner binding and compare alignment findings against zero blockers. Refresh cost and TTV assumptions after measurement. Any protected integration needs exact-head checks, review and its own current authority; deployment, first dollar and repeat demand each require separate evidence.
