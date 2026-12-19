---
title: "Agentic Project Management — PRD, TAD, ADR, MVP & GTM"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.5.0"
revision: "0.5.0"
date: "2026-12-19"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "AGENTIC-PROJECT-MANAGEMENT-001"
prd_revision: "0.1.0"
tad_revision: "0.1.0"
adr_revision: "0.5.0"
mvp_revision: "0.1.0"
gtm_revision: "0.1.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
lifecycle_status: "proposed"
source_docs:
  - "huijoohwee.github.io@5e34c8da1b2eaf841fa8a0b68237a926cb4f817c:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "agentic-os@c8cfdfcf7ae9491764ce988bca8375740a0d0485:bin/agentic-os-workspace-kanban.mjs"
  - "agentic-os@c8cfdfcf7ae9491764ce988bca8375740a0d0485:guides/LEAN-AUDIT.md"
  - "agentic-gateway@faab27a5bae87e72faaa2165e4804fb0a22e7e23:docs/github-mcp.md"
  - "agentic-graph@fb8f5079f8b79339af4441ca3aa7bfa44992099b:canvas/src/features/workspace-project/WorkspaceTaskSnapshotView.tsx"
  - "agentic-graph@fb8f5079f8b79339af4441ca3aa7bfa44992099b:canvas/src/features/agent-ready/AgentMissionDashboardView.tsx"
  - "workspace@5d76c5128d4e13071c6ba0ba0c66dce298b191eb:.todo/docs/kanban.md"
---

# Agentic Project Management

One joined product record for managing projects, tasks, sprint cycles, documents and triage through the existing native workspace. It is a lean, Git-native, provider-agnostic harness: one work-state owner, reused native views and guarded commands, no hosted service or second task store. It enforces only invariants that Git, the forge and CI cannot guarantee; the admission test and keep list live once in [agentic-os LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md).

This is a proposed specification with a partly delivered write path (ADR-004). The audit establishes contracts and code locations, not user demand, end-to-end behavior, deployed service, paid conversion or runtime readiness.

## Record State and Evidence Boundary

- Join: AGENTIC-PROJECT-MANAGEMENT-001@0.5.0.
- Local readiness: spec-complete because VCCs are stated and none has a satisfying implementation Evidence Reference.
- Delivered readiness: undocumented. No delivery or runtime claim is made.
- Evidence basis: one operator request and a revision-pinned audit of the native owners below. No user interviews, usage baseline, price test, revenue or retention evidence was found.
- Unknown command handlers, source access paths and multi-device document behavior remain explicit implementation gaps.
- Current authority: ADR-004. Delivered locally: task create/update in agentic-os and status/priority edits in the Graph task view. Undelivered: title, triage, project and cycle fields, Graph create and cycle controls, Gateway writes and deployment.

| Owner and revision | Source-grounded capability | Product boundary |
|---|---|---|
| agentic-os @ c8cfdfcf7ae9491764ce988bca8375740a0d0485 | `workspace kanban` reads the board snapshot. `workspace kanban task --input <file>` commits one create or update to a local per-actor Git ref (`bin/agentic-os-workspace-kanban.mjs:137-165`; PR #896, commit 0a7ce483). | Local only; nothing is pushed. The row set (`REQUIRED`, :9) and update allowlist (:98) exclude title, triage, project and cycle. |
| workspace @ 5d76c5128d4e13071c6ba0ba0c66dce298b191eb | The workspace-kanban/v2 Markdown contract owns authored task rows; a ledger projection is generated from immutable records. Statuses are backlog, ready, doing, blocked, review and done. | Required board columns omit title, while the agentic-os task-row binding requires it. There is no triage state or project/cycle field in the current required schema. |
| agentic-gateway @ faab27a5bae87e72faaa2165e4804fb0a22e7e23 | Connector is read-only by default (`docs/github-mcp.md:33`), with a separate approval boundary for writes. | Optional source intake only; it is not a task database or product-management authority. |
| agentic-graph @ fb8f5079f8b79339af4441ca3aa7bfa44992099b | Markdown Kanban and Calendar views and URL import (audited at fcf87ed3, not re-read). The task view (`WorkspaceTaskSnapshotView.tsx:85-93`) writes status and priority on a live local v2 snapshot. The Agent Mission view (`AgentMissionDashboardView.tsx:2-3`) uses the shared dashboard layout, card and text primitives for retained, read-only evidence. | Reuse presentation primitives; mission snapshots and the local project store never own task state. No create, triage, cycle or title control exists. URL import does not itself create a task. |
| agentic-design-system @ df68a51b26772cbc4ec68b0aef8f22852b0016a7 | Shared panel shell and generic dashboard renderers. | Reusable layout and controls; it owns no task or sprint data. |
| agentic-canvas-os @ f6c10c7b0fc4ae047685273267742f341f4dc51a | Kanban documentation is an owner route; checks forbid a competing local board. | Execution composition and handoff may consume accepted work; Canvas does not own task state. |
| agentic-base @ 7a54ded04623886965d23806dfbe004c78456b04 | Portable Table, Multi-dimensional Table, Kanban and Calendar views. Hosts provide data and mutation callbacks. | Reusable renderers only; project and task semantics remain in their owner. |

### Current owner-binding check (2026-12-19)

- Delivered, agentic-os c8cfdfcf: the owner derives the actor from OS user, uid and host (`bin/agentic-os-workspace-kanban.mjs:13-20`) and rejects a request that supplies one (:145). One transaction compares the source revision (:159) and row revision (:100), refuses a dirty board (:160), and replays the stored receipt for a repeated idempotency key or fails on a mismatch (:149-153).
- Delivered, agentic-graph fb8f5079: the task view writes status and priority only, only on a live local v2 snapshot, through the loopback same-origin route with a session token (`mcp/workspace-project-server.js:108-118`). Pasted snapshots stay read-only. The browser never supplies the actor; whether the session token is a sufficient principal binding is unmeasured.
- Undelivered: title, triage, project and cycle fields; a Graph control to create a task or set a cycle; Gateway writes. The board file itself (workspace @ 5d76c512) was not re-read; its schema claims rest on the owner code above.
- Dashboard reuse: the Agent Mission view imports `DashboardCanvasLayout`, `DashboardCardGrid` and `DashboardPrimitive`. Reuse that shell, the card layout and read-only provenance. Never use its mission snapshot or run trace as task state.
- PM-02, PM-03 and PM-05 have no registered Evidence Reference in this record. Check results were not run for this edit. Pins on the design-system, base and canvas-os rows are carried from the 2026-12-14 audit and not re-read; only their license heads were re-read on 2026-12-19.

License evidence is partial. A root LICENSE exists at agentic-os, agentic-gateway, agentic-design-system (0cf3717a) and agentic-base (MIT per the 2026-12-14 audit). agentic-graph and agentic-canvas-os (45ba2f91) have no root license file at the current heads and no package license field. Do not claim the combined product is FOSS or distribute it publicly until those owners resolve the gap. No new dependency is proposed.

## PRD

### Problem Statement

Operators coordinate engineering work across repositories and devices. The native workspace already has a durable task-board contract and a local write path, while product views, project documents and execution surfaces live with separate owners. The board schema lacks a required title field and a triage state, and has no first-class project or sprint-cycle relation.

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
- The work surface uses one owner-bound read/write port. If a local or authorized shared workspace binding is unavailable, keep the view read-only and block the dependent write feature; do not add a service to hide the gap.
- Gateway adapters are optional and read-only for intake. The canonical task source is never derived from an adapter.
- No model call is required for the Must path. Agent execution remains an explicit, separate action with a bounded task, context and acceptance contract.
- The MVP targets a mobile browser and local/device/offline use. Edge hosting is not a Must dependency; consider it only if an existing owner demonstrates the same $0 boundary and local recovery behavior.
- Paid infrastructure, credentials in browser state, broad workspace scanning and unbounded URL capture are excluded.
- **Triage** (proposed, added through an owner schema change; not a current field): status `backlog` plus a `triage` label, with no separate state. Forge issue labels might feed it through the read-only Gateway connector; this is unverified and has no Gateway evidence.
- **Cycle** (proposed, same schema change): one board column or forge milestone value, with dates owned by the milestone. Add a dated cycle record only if that proves insufficient. Planning cycles are not the ADLC Sprint Clock.
- **Run status** comes from the Graph Agent Mission dashboard, read-only: reuse its shell, cards and provenance, joined on `taskId` = board `id`. Whether that join is populated end to end is unmeasured.
- **Continuity** across sessions, agents and providers is the Git-committed board plus the work ledger. No chat or provider memory is authoritative.

### Ecosystem Outcome and Reuse Outcome

**Outcome hypothesis:** an operator can identify the next owned action and open its supporting document from one project surface. Validate completion time, missing-context rate and triage delay with observed work.

**Reuse decision:** extend the existing workspace board contract; consume Graph Markdown Kanban and Calendar views; consume the Design System panel and dashboard primitives; keep Base data views domain-neutral. Do not extract a new generic project manager or copy the Graph Agent Mission data model. Unknown development-time savings remain unmeasured.

## TAD

### Overview and Ownership

From an authorized workspace board and document references, the project adapter validates the current revision, Graph renders a mobile-capable project view, and an owner command applies an explicit revision-checked change.

| Component | Current owner / exact source | Responsibility in this proposal | State |
|---|---|---|---|
| Work records | workspace @ 5d76c5128d4e13071c6ba0ba0c66dce298b191eb, .todo/docs/kanban.md | Own project, cycle, task and handoff records in versioned Markdown. | Existing task owner; schema extension proposed. |
| Command and skill contract | agentic-os, `bin/agentic-os-workspace-kanban.mjs` and command dictionary | Route task operations to one shared owner; validate actor, source and row revisions, idempotency and output. | Local create/update delivered (PR #896); project, cycle and triage operations and an independent evaluator are not. |
| Project work view | agentic-graph @ fb8f5079, task snapshot view and Agent Mission dashboard | Bind owner rows to Kanban, Table and Calendar renderers; reuse Agent Mission layout, card, text and provenance primitives. | Status/priority edits delivered; create, triage and cycle controls are not. |
| Documents | agentic-graph @ fb8f5079f8b79339af4441ca3aa7bfa44992099b (Import URL audited at fcf87ed3, not re-read), Import URL and local project workspace | Open existing Markdown or explicitly import a URL; attach a stable document reference and source provenance to a task. | Existing local import; shared retention and cross-device content sync unverified. |
| Shared presentation | agentic-design-system @ df68a51b26772cbc4ec68b0aef8f22852b0016a7 | Supply panel, dashboard and accessible control primitives. | Reuse existing owner. |
| Data-view components | agentic-base @ 7a54ded04623886965d23806dfbe004c78456b04 | Render supplied rows through existing Kanban and Calendar callbacks. | Reuse existing owner. |
| Execution and handoff | agentic-canvas-os @ f6c10c7b0fc4ae047685273267742f341f4dc51a | Execute only a separately accepted task and return evidence through its owning command. | Optional integration; no board ownership. |
| Intake adapter | agentic-gateway @ faab27a5bae87e72faaa2165e4804fb0a22e7e23 | Offer bounded read-only candidate items for explicit triage. | Optional; outside Must scope. |

### Proposed Record Contracts

All schemas below are proposals, not current serialized fields.

| Record | Minimum fields | Owner and rule |
|---|---|---|
| Project | project_id, title, objective, status, source_refs, document_refs | Shared workspace. Stable ID; source and document links are references, not copied codebase content. |
| Cycle | cycle_id, project_id, title, goal, start_date, end_date, status | Shared workspace. Dates use ISO calendar dates. One active cycle per project in the MVP. |
| Task | id, title, project_id, cycle_id or none, type, status, priority, owner_profile, worker_process, target_profile, context_refs, acceptance, evidence, next_action, row_revision | Shared workspace. Add title and triage through a versioned migration; do not infer titles for legacy rows. |
| Document reference | document_id or bounded path, source_url when present, source_digest when available, owner and revision | The existing document owner. Tasks store a reference and provenance, not another document body. |
| Handoff | existing task id, from/to profile, context refs, blocker, acceptance, resume state | Shared workspace; reuse current handoff contract. |

Task states are the board statuses: backlog → ready → doing → review → done. Blocked interrupts an active state and returns to its prior state only after the blocker is resolved. Proposed, through an owner schema change: triage is `backlog` plus a label. The owner validates transitions, and no status changes automatically on cycle dates.

Cycle (proposed, through an owner schema change): one board column or milestone value, or no cycle. Deleting a project or cycle with linked tasks is blocked until references are explicitly reassigned.

Compatibility: read the current schema without mutation. A migration creates a new schema version; it preserves unknown columns, legacy rows and immutable ledger records. Missing legacy titles are visibly flagged for triage and never guessed. The migration is reversible by retaining the previous commit and versioned records.

### Invocation and Interoperability Contract

| Route | Current state | Proposed behavior |
|---|---|---|
| /kanban.task | Delivered as `workspace kanban task --input <file>`: create and update of the fixed row set. | Extend the update allowlist to title, project_id, cycle and triage label under expected row revision. |
| /kanban.handoff | Declared. | Reuse for explicit task transfer; require acceptance, blocker and resume context. |
| /kanban.sync | Declared. | Reuse only for conflict-aware row reconciliation; never last-write-wins. |
| /project.record | Not found in the audited command catalog. | Proposed create/read/update/archive operation for project metadata in the same workspace owner. |
| /cycle.record | Not found in the audited command catalog. | Proposed create/read/update/close operation for a cycle in the same workspace owner. |
| kanban.collaborate skill | Listed in the agentic-os runtime skill index. | Extend as a lazy-loaded workflow over the same command handlers; it does not write files independently. |
| @kanban-board, @task-row and handoff bindings | Declared by agentic-os. | Reuse; add project/cycle/document bindings only with their owner schema. |
| #kanban-board and task semantics | Declared by agentic-os. | Reuse; add triage/cycle semantics only with the matching schema and checks. |

The command dictionary is a description, not proof of a handler. The task entrypoint exists; `/project.record`, `/cycle.record` and the other routes above stay unproven until their owner registers an exact check. A local command adapter and an optional MCP/WebMCP adapter may expose the same typed contract; neither owns state or authority.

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
| Open project and inspect tasks | Task port read or write | Owner rows to view model | Not applicable: no model call in Must path | D-01 |
| Triage and assign work | Task port read or write | Owner rows to view model | Not applicable: explicit command, no model call | D-01 |
| Link or import a document | Explicit user link or import | Document reference; body not copied | Not applicable: deterministic bounded importer | D-01 |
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
| agentic-os handlers | Command validation and task/cycle routing | Local invocation context | Task create/update handler delivered (PR #896); project and cycle routes declared only |
| Shared workspace owner | Canonical project, cycle and task records | Shared Git workspace | Existing task owner; schema extension proposed |
| Intake adapter | Optional candidate ingestion | Adapter boundary | Outside Must scope |
| Execution coordinator | Runs an accepted task and returns evidence | Execution owner | Separate and authority-gated |

Read and write requests pass through one task port; a stale write returns a typed conflict, preserves the newer row and keeps the draft. Documents keep their own identity and enter a task only by explicit reference; the body is never copied into the task row.

**Diagram Register**

| Diagram | Class | Notation | Surface | Projects | Nodes | Edges | Clusters | Version |
|---|---|---|---|---|---:|---:|---:|---|
| APM-D01 | Runtime topology | Mermaid flowchart TB (reference implementation) | Markdown authoring | Yes, parse-only | 9 | 9 | 4 | 1 |

**Diagram Evidence Reference:** `node scripts/check-diagram-canvas-render.mjs guidelines/prd-tad-adr-mvp-gtm-agentic-project-management.md` exits 0: 1 diagram, 1 projecting flowchart, 9 nodes, 9 edges, 4 clusters, 0 prompt and completion tokens. Source projection only, not browser or delivered-surface proof.

### Orchestration and Deploy Boundaries

No model-powered pipeline is in the Must path, so an AI harness diagram and token budget are not applicable. The existing collaboration skill may prepare a bounded task payload; task execution still requires an explicit operator action and the execution owner’s current authority. A later autonomous dispatch feature needs a separate ADR, typed harness, cost log, fallback, max-iteration bound and circuit-breaker.

| Boundary | From → to | Evidence | Operator instruction | Rollback | State |
|---|---|---|---|---|---|
| Specification to source | Authoring → source lane | ADR-004; PR #896 delivered the AOS local owner | Implement further fields only in an exact lane reservation; keep remote writes and Gateway writes closed | Preserve owner state; runtime writes stay gated by the named checks | AOS local write delivered; fields and Graph controls open |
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

**Consequences:** conflicts are visible and recoverable; offline clients can inspect an identified snapshot but cannot mutate without a valid owner path. The owner handler exists (ADR-004); named checks for each new field are prerequisites for build baseline.

### ADR-003: Link Documents, Do Not Recopy Them into Tasks

**Status**: Proposed · **Date**: 2026-12-14

**Decision:** Use existing Markdown documents and Import URL. A user explicitly chooses the document, and the task stores its bounded reference and available source provenance. URL import never creates or assigns work automatically.

**Alternatives:** duplicate full document text into each task; create a new document service; store only a bare unversioned URL. The first two add duplicate ownership and cost; the third loses source identity.

**Consequences:** source documents remain independently editable and have one owner. A local import may be unavailable on another device; display that limitation and require explicit export/import or a shared canonical document reference.

### ADR-004: Task Write Port, Current State and Gates

**Status**: Accepted, partly delivered · **Date**: 2026-12-19 · **Supersedes**: the 2026-12-14 ADR-004 to ADR-007 history · **Evidence**: agentic-os c8cfdfcf, agentic-graph fb8f5079

**Decision:** The shared workspace board stays the only task owner. Task writes go through the agentic-os owner transaction. Each write binds an owner-derived actor, the expected source revision and row revision, and an idempotency key, and it is verified by named checks. A stale, offline or unauthorized write changes no bytes. Do not add a hosted service, paid dependency, external task provider, duplicate store or background sync. Gates for any new write surface, which are rules and not suggestions:

1. Actor binding: derived inside the owner, never from request fields, environment aliases, browser state or Gateway claims. It is local account attribution, not a human identity or remote credential. If it cannot be resolved, deny the write.
2. One revision-checked, idempotent owner transaction. The Graph status and priority route is delivered under the loopback session token, and whether that token is a sufficient principal binding is unmeasured. Every other browser-origin or Gateway write stays disabled until its principal binding is established.
3. Named checks for actor binding, revision race, idempotency, denial with no byte change, and recovery pass before the surface is enabled. Protected promotion needs exact-head green proof and the current review. Deployment, paid effects, external writes and cleanup stay separately authorized effects.

**Delivered:** owner create/update (PR #896) and Graph status/priority edits on a local v2 snapshot (see the owner-binding check). **Undelivered:** title, triage, project and cycle fields; Graph create and cycle controls; Gateway writes; deployment. Local readiness stays `spec-complete`; delivered readiness stays `undocumented`. Revisit when an owner schema migration adds the fields or a trusted browser principal exists.

## MVP

### MVP: Project Work Queue and Cycle Board

**Projects**: PRD PM-01–PM-06 · TAD work records, task port, Graph Work view · ADR-001–003 at AGENTIC-PROJECT-MANAGEMENT-001@0.1.0 and ADR-004 at @0.5.0.

| Feature | VCC | Evidence Reference | Local rung | Delivered rung |
|---|---|---|---|---|
| PM-01 shared project/task view | VCC-PM-01 | None recorded; the 2026-12-14 record named the `workspace_project_canvas` check for snapshot validation (malformed, duplicate-ID or digest-mismatched snapshots fail visibly), not re-run here | spec-complete | undocumented |
| PM-02 triage and owner-checked mutation | VCC-PM-02, VCC-PM-05 | None; owner handler delivered (PR #896), triage label and named checks unverified | spec-complete | undocumented |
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
| 0. Prove owner binding (local write delivered, PR #896) | Highest stated pain: task ownership and triage; demand unvalidated | Reuse workspace board and existing command catalog; owner function verifies actual handler | Read and revision-checked write are available without a new store | One active day after source binding is proven; ≤3 modules, ≤10 paths, ≤200 KiB; $0 and 0 model tokens | If binding is absent, blocked with no ETA; recheck when the owner exposes a safe interface. Preserve the current board. |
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

**Join:** AGENTIC-PROJECT-MANAGEMENT-001@0.5.0 · **As of:** 2026-12-19 · **Owner:** Product function
**0:** a source-grounded hypothesis that fragmented task ownership creates avoidable context reconstruction; frequency and impact are unknown.
**1:** one operator can triage, assign a task to a cycle and open its linked document from the authorized project workspace; verify in a timed pilot.

| Domain ID | Decision | Source section@revision | Evidence / gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 | covered | PRD@0.1.0; source audit above | User request and native schema show a coordination opportunity; no user research or impact baseline. | Product function | Observe five target operators; revisit pain rank. |
| C02 | deferred | GTM@0.1.0 | Segment and timing are hypotheses; TAM/SAM/SOM and two sizing methods are absent. | Strategy function | Establish geography/segment, then size independently by two methods before market claims. |
| C03 | covered | PRD, ADR@0.1.0 | $0 offer and manual-board alternative are stated; FOSS distribution is unverified for Graph and Canvas OS; payer/WTP unknown. | Product function | Resolve license provenance and test the free offer; select a first-dollar path only through a separate decision. |
| C04 | covered | PRD@0.1.0 | User journey, Must scope, VCCs, mobile/offline target and TTV target are stated; usability is unmeasured. | Product function | Timed clean-environment walkthrough and accessibility review. |
| C05 | covered | TAD@0.1.0; ADR-004@0.5.0; owner-binding check above | The actor source is a local OS-account principal and the owner transaction exists; named checks for it are not recorded here. | Architecture function | Register the actor, race and idempotency checks; keep remote writes closed. |
| C06 | covered | TAD@0.1.0 | Privacy, stale writes, imports, offline behavior and recovery are specified; no runtime security/load evidence and license provenance is incomplete. | Assurance function | Resolve owner licenses and run safety, race and offline checks before runtime claim. |
| C07 | covered | ADR-001–003@0.1.0; ADR-004@0.5.0 | One-owner guarded mutation is delivered locally in agentic-os. | Architecture function | Verify local actor derivation and transactional revision checks. |
| C08 | covered | MVP@0.1.0; ADR-004@0.5.0 | The AOS task owner and Graph status/priority edits exist; triage, cycle and demo evidence are pending. | Product function | Add the triage label and cycle column through the owner; keep every other browser write gated. |
| C09 | deferred | GTM@0.1.0 | Acquisition, sales cycle, conversion and retention have no evidence. | Growth function | Record pilot activation and repeat use before selecting a channel or revenue claim. |
| C10 | covered | TAD, GTM@0.1.0 | Owners and failure routes are named; support capacity and incident history are unmeasured. | Operations function | Record onboarding/support minutes and an escalation owner during pilot. |
| C11 | deferred | TAD@0.1.0 | Jurisdiction, entity, contract, data obligations, owner licenses and reviewer are not established. | Legal/operations function | Review licenses and obligations before public distribution, personal-data collection or use outside local scope. |
| C12 | deferred | PRD, ADR@0.1.0 | $0 incremental spend is a design target; maintenance labor, storage headroom and actual TCO are unknown. | Finance function | Reconcile actual cost and time receipts after the pilot. |
| C13 | deferred | GTM@0.1.0 | No funding ask, capital plan or use of funds is selected. | Business owner | Revisit only if an operating decision requires capital. |
| C14 | covered | MVP@0.1.0; ADR-004@0.5.0 | AOS source scope and budget were set under PR #896; no release or rollback receipt exists. | Delivery function | Reserve the exact scope before source edits; keep deployment separate. |
| C15 | not-applicable | GTM@0.1.0 | No deck, business plan or financial model is requested by this authoring task. | Product function | Product owner reviews applicability before an audience handoff. |
| C16 | covered | GTM@0.1.0 | Learning hypothesis, proposed threshold and stop condition are stated; no experiment has run. | Product function | Register and run the pilot; create a successor record from observations. |

**Coverage:** 16/16 dispositioned; 10/15 applicable covered; 5 deferred; 1 not applicable.
**Local / delivered readiness:** spec-complete / undocumented. Coverage disposition does not raise readiness.

## Alignment and Next Decision

ADR-004 records the delivered local task owner and the gates for the rest. The shared workspace remains the task owner. Reuse the Agent Mission dashboard shell, cards and provenance without its data model. Add no duplicate store, hosted dependency or background sync. Local readiness remains `spec-complete`; delivered readiness remains `undocumented`.

Next decision: add the triage label and cycle column through the owner schema and register named checks for them. Refresh cost and TTV assumptions after measurement. Protected integration needs exact-head checks, review and its own authority; deployment, first dollar and repeat demand need separate evidence.
