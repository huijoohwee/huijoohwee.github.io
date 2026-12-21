---
title: "Agentic Product Management — PRD, TAD, ADR, MVP & GTM"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.4"
revision: "0.1.4"
date: "2026-12-19"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "AGENTIC-PRODUCT-MANAGEMENT-001"
prd_revision: "0.1.4"
tad_revision: "0.1.4"
adr_revision: "0.1.4"
mvp_revision: "0.1.4"
gtm_revision: "0.1.4"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
lifecycle_status: "proposed"
source_docs:
  - "agentic-os@1dcf2feea46f654ed40210c4c002bcd2bd8e2e22:bin/agentic-os-project-tracking.mjs"
  - "agentic-os@ff76f7762000adb7ec33297714441361e3137be6:bin/agentic-os-workspace-kanban.mjs"
  - "agentic-os@ff76f7762000adb7ec33297714441361e3137be6:catalog/feature-roadmap.json"
  - "agentic-skills@7ba2bb0731fb45608e499373b63c23a8eadc2280:catalog/skills.json"
  - "agentic-graph@73eeb16207460f6419dd9bd3c002a60a8bd53530:canvas/src/features/workspace-project/WorkspaceTaskSnapshotView.tsx"
  - "agentic-graph@73eeb16207460f6419dd9bd3c002a60a8bd53530:canvas/src/features/agent-ready/AgentMissionDashboardView.tsx"
---

# Agentic Product Management

How a product owner runs product building from idea to a reviewed release, using what already exists. This record owns only that chain; every other rule is linked, not copied. It is a proposed specification and claims no delivery, user demand or runtime readiness.

## Record State and Evidence Boundary

- Join: AGENTIC-PRODUCT-MANAGEMENT-001@0.1.0.
- Local readiness: spec-complete. Delivered readiness: undocumented; no check or Evidence Reference backs the chain below.
- Evidence basis: a read of the owners' files at the pinned heads above. No user interviews, usage baseline, price test or browser run.
- Related, not changed here: [Product Guidelines](./product-guidelines.md) (pointer page), [Lean Startup Guidelines](./lean-startup-guidelines.md) (hypotheses, experiments, pivot-or-persevere).

## PRD

### Problem Statement

Product intent, backlog, roadmap and release evidence each have an owner, but nothing says in which order a product owner uses them. A PRD can be written, tasks created and an app built with no link from a story to its task and evidence.

### Users and Jobs

The product owner turns a validated problem into a reviewed, released product. An implementer (human or agent) builds it. An independent evaluator judges it. Demand stays `unvalidated` until paid evidence exists ([PAG-049](./prd-tad-adr-mvp-gtm-guidelines.md)).

### Must Stories

| ID | Story | Owner of the rule |
|---|---|---|
| PM-P1 | Author the PRD with the shared skills, then keep it as the one source of intent. | `agentic-skills/skills/build-prd-core`, `build-prd-product` (listed in `catalog/skills.json`) |
| PM-P2 | Turn each Must story into a board task that carries the story id. | [Project management](./prd-tad-adr-mvp-gtm-agentic-project-management.md), ADR-003 |
| PM-P3 | Order the backlog and assign tasks to cycles. | PM record; [PAG-061](./prd-tad-adr-mvp-gtm-guidelines.md) order |
| PM-P4 | Build through the app-building path, not a second builder. | [App building](./prd-tad-adr-mvp-gtm-agentic-app-building.md) |
| PM-P5 | Release only on named checks and an independent review. | Index PAG-089, PAG-090, PAG-095 |
| PM-P6 | Instrument metrics, collect feedback and review them after release. | Chain step 6 |

### Success Metrics

Time to first reviewed release, the share of Must stories with a task and an Evidence Reference, and releases without independent review (target 0). Baselines are unmeasured.

### MoSCoW Scope

Must: PM-P1 to PM-P6. Should: a story-id to task-id to evidence link that a check can read. Won't: a second task store, a second roadmap, a paid plan or add-on, a deploy button.

## TAD

### Product Chain

1. **PRD.** Written with `build-prd-core` plus the matching `build-prd-*` profile in agentic-skills. Shape comes from the [PRD guideline](./prd-tad-adr-mvp-gtm-guidelines.md).
2. **Backlog and triage.** One board, `.todo/docs/kanban.md` in the workspace repo (`workspace-kanban/v2`), written only through `agentic-os workspace kanban task` (`bin/agentic-os-workspace-kanban.mjs`). Statuses are triage, backlog, ready, doing, blocked, review, done (`STATUSES`, line 10). The writer requires `title` and the cycle cell on create (lines 110–111) and allows both on update (lines 115–116). Task fields and gates stay with the PM record, ADR-004.
3. **Roadmap.** Board cycles set dates. [PAG-065](./prd-tad-adr-mvp-gtm-guidelines.md) joins tasks to the agentic-os feature register (`catalog/feature-roadmap.json`) by `context_refs`. When a v2 snapshot declares a cycle and date range, Graph shows the cycle on a read-only Calendar and Gantt.
4. **Build.** Through the [app-building](./prd-tad-adr-mvp-gtm-agentic-app-building.md) path and its owned lanes. Code-host and deploy rules stay in [LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md).
5. **Evidence and review.** Required checks pass on the reviewed head, then an evaluator that is a distinct mechanism from the implementer judges it (PAG-089, PAG-095). Protection and spend caps follow PAG-090: "enabled and verified" at the tool that owns them.
6. **Release, monitoring and feedback.** After review, release through the [production release lifecycle](./adlc-production-release-lifecycle.md). Each MVP slice instruments its key metrics and provides a feedback collection path, and the product owner reviews both against the slice's hypothesis before the next cycle. Pivot-or-persevere stays with the Lean Startup Guidelines.

### Project evidence across the product chain

Choose one stable project ID for a product initiative and reuse it at START in
each contributing repository. Use the [project lifecycle receipts](./prd-tad-adr-mvp-gtm-agentic-project-management.md#project-lifecycle-receipts)
to connect the PRD and board task references to lane execution and source
closeout. END keeps the START project identity. Record review and release
evidence against the same project. Product metrics and feedback remain with
their respective evidence owners.

### Existing Views

| Need | View | Path |
|---|---|---|
| Task list with status and priority | Graph task view | `agentic-graph/canvas/src/features/workspace-project/WorkspaceTaskSnapshotView.tsx` |
| Kanban, table, multi-dimensional table | agentic-base views, grouped by any column such as `cycle` | `agentic-base/packages/views-react/src/` |
| Run status | Agent Mission dashboard (status view of run traces and receipts) | `agentic-graph/canvas/src/features/agent-ready/AgentMissionDashboardView.tsx` |

Graph shows title and cycle. Calendar details list matching tasks. Gantt bars share the sprint dates. Kanban grouping by cycle is unverified.

### Not Built

- A run-status card per task. The dashboard shows run traces, not tasks. `taskId` exists on its run context, and whether real runs fill it is unmeasured.
- Title, triage and cycle write controls in the Graph task view. It patches status and priority only (`TaskPatch`).
- Monitoring and feedback collection. This record states the rule; no tool in this chain collects metrics or feedback.
- A PRD-to-task generator. Tasks are created one at a time through the writer.
- Milestones. A roadmap here is cycle groups of tasks.

### Safeguards

Spend caps and branch protection are enabled and verified at the provider and forge (PAG-090). Review is independent (PAG-095). Task writes keep the three gates in the PM record, ADR-004. This record restates none of them and relaxes none.

## ADR

### ADR-001: Link the Owner, Never Copy It

Status: proposed. Each rule has one owner file or tool. This record links it. Copying a rule or a list from [LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md) creates a second owner that drifts.

### ADR-002: One Roadmap, One Board

Status: accepted. Board cycles are the roadmap and the only date range.

### ADR-003: Story Id Travels With the Task

Status: proposed, guideline only. A task created from a PRD story records the story id in its `context_refs` and its `acceptance` text, so the evidence for the story can be found from the task. No check reads this yet.

### ADR-004: An MVP Keeps Its Material Failure Modes

Status: proposed. An MVP defers polish and edge cases but keeps each material failure mode with a prevention check and recovery action: irreversible loss, duplicate effects, rejected authorization, broken recovery.

## MVP

Run the chain once on one product slice: PRD, tasks with story ids and a cycle, a build through app-building, and a reviewed release. Cap: one slice, one cycle, no new code. ETA and byte caps follow [LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md).

## GTM

No market claim. Product-owner demand for this chain is unvalidated. The first learning is whether one slice runs end to end with fewer manual steps than the current process. Hypotheses and pivot-or-persevere belong to the [Lean Startup Guidelines](./lean-startup-guidelines.md).

## C01–C16 Coverage Record

The [PRD guideline](./prd-tad-adr-mvp-gtm-guidelines.md) holds C01–C16 coverage; this thin record has no table and claims none as delivered.

## Alignment and Next Decision

Open owner decision: whether to build the run-status card and the Graph write controls listed under Not Built.
