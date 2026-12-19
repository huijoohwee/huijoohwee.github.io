---
title: "Worktree Collaboration"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "1.1.0"
revision: "1.1.0"
date: "2026-12-19"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product architecture function"
continuity_id: "WORKTREE-COLLABORATION-001"
prd_revision: "1.1.0"
tad_revision: "1.1.0"
adr_revision: "1.1.0"
mvp_revision: "1.1.0"
gtm_revision: "1.1.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
lifecycle_status: "proposed"
runtime_readiness_policy: "fail-closed"
agenticOsCanvasRenderMode: "2d"
agenticOsCanvas2dRenderer: "graph"
surfaces: ["2D Renderer: graph"]
---

# Worktree Collaboration

**Join** `WORKTREE-COLLABORATION-001@1.1.0` · **Owner** Product architecture function
**Decision** Reuse the existing isolated-lane lifecycle for one task at a time. Prove preservation and integration before retiring a projection.
**Evidence** Source contracts inspected in the reference implementation below. The proposed acceptance checks have not been executed against a product runtime. No deployment, customer demand or payment is established.

## PRD — Product intent

### Problem and audience

A contributor needs to work on one change while other contributors continue on the same repository. A shared mutable checkout can mix edits, obscure ownership and make recovery expensive. The hypothesis is that a bounded, independently attributable checkout reduces coordination time. Interviews, comparative timing and willingness to pay remain unvalidated.

| Role | Job | Current workaround | Evidence gap |
|---|---|---|---|
| Contributor | Start a change and recover its exact state | Coordinate manually or use a separate checkout | Measure time and errors on representative tasks |
| Coordinator | Admit disjoint work and reconcile completed changes | Exchange branch names and status messages | Observe overlap and handoff frequency |
| Repository owner | Accept reviewed changes and preserve unfinished work | Inspect branches and directories manually | Measure recovery and closeout effort |

### Journey and scope

Trigger a task, discover current ownership, open an isolated lane, edit and check, request review, integrate with authority, then close the exact lane. Return to an unfinished lane through its recorded identity. The first value is a usable isolated lane with a visible base and write scope. The discovery estimate is three operator steps and five minutes after prerequisites are installed. Validate on a clean environment before sign-off.

| Priority | Story | Criterion |
|---|---|---|
| Must | As a contributor, I can open a lane for a declared scope so my edits stay attributable. | V1 |
| Must | As a coordinator, I can reject overlapping ownership while disjoint work continues. | V2 |
| Must | As an owner, I can inspect exact checks and preserve bytes before closing a lane. | V3 |
| Must | As a returning contributor, I can locate an existing lane and its revision without overwriting it. | V4 |
| Must | As a coordinator, I can require current shared context before material lane admission. | V5 |
| Won't this increment | A hosted editor, automatic deployment, a new source-control server, paid infrastructure, or a shared live agent session. | Revisit after the pilot shows a specific unmet need |

### Acceptance and success measures

These are proposed VCCs. The independent evaluator records the named check, surface, result, revision and verdict before any readiness advance.

| VCC | End state and check | Constraint |
|---|---|---|
| V1 | In the isolated-lane fixture, opening one task yields one registered checkout at the recorded base and scope. Check the registration and revision inventory. | Existing checkouts and bytes remain unchanged. |
| V2 | In the concurrent-claim fixture, an overlapping write set is rejected and a disjoint set is admitted only with current ownership evidence. Check the evaluator verdicts. | A local directory or branch label grants no shared ownership. |
| V3 | In the closeout fixture, the reviewed head is proven integrated, the canonical checkout is synchronized, and an authorized exact-target cleanup returns a preservation receipt. Check each receipt. | Dirty, active or uncertain targets remain intact until the owning recovery path permits action. |
| V5 | In the material-start fixture, missing enrollment, stale or unavailable shared context blocks creation. A current revision-bound observation permits admission. | Routine starts remain independent; offline inspection grants no admission authority. |
| V4 | In the resume fixture, the selected lane resolves to its recorded owner and immutable revision. A changed identity is rejected. Check the resume verdict and byte inventory. | No implicit adoption, reset or overwrite. |

| Metric | Baseline | Pilot target |
|---|---|---|
| Time to first isolated lane | Unmeasured | At most five minutes and three operator steps |
| Unattributed overwritten bytes | Unmeasured | Zero in the preservation fixture |
| Cross-lane overlap accepted | Unmeasured | Zero in the concurrent-claim fixture |
| Operational spend | Unmeasured | USD 0 per effect, with current cost evidence |

### Proposed check register

| Check | Fixture and expected result | Evidence |
|---|---|---|
| V1 · Registration check | Compare registered targets and base revisions before and after one admission | Pending |
| V2 · Claim overlap check | Submit one overlapping and one disjoint scope against the same current claim set | Pending |
| V3 · Closeout receipt check | Compare reviewed head, integration, sync and cleanup receipts with the preserved inventory | Pending |
| V5 · Material workspace check | Exercise missing enrollment, mismatched source, offline cache and current shared revision | Pending |
| V4 · Resume identity check | Resolve the recorded lane, then alter the supplied revision and require refusal | Pending |

For each check, retain the exact fixture revision and independent verdict. A missing check leaves the criterion open.

## TAD — Architecture and boundaries

### Component ownership

| Component | Responsibility | Inputs and outputs |
|---|---|---|
| Canonical source | Own the protected source revision and source policy | Immutable revision and policy |
| Collaboration authority | Evaluate current shared claims and scope overlap | Claim transition and fenced receipt |
| Lane controller | Register one isolated projection and its bounded write set | Base, claim and local lease to lane registration |
| Evaluator | Judge checks against the exact candidate independently | Candidate and check results to verdict |
| Integration controller | Apply an authorized reviewed candidate and synchronize canonical state | Exact head, review, checks and grant to integration and sync receipts |
| Cleanup controller | Inventory one stopped target and preserve eligible state | Fresh inventory and authority to cleanup receipt |

A lane is one bounded task, writer, branch and review projection. Shared identity binds repository, work item, actor, device, session, scope, claim epoch and fence through the collaboration owner. Local paths and labels are replaceable projections. Use the shared workspace for curated context, task records and local evidence routing. Product source stays with its repository owner. Worktree projections live under the sibling worktree root when supported. Participating material starts require enrollment in the pinned shared workspace and a current, revision-bound observation of memory, TODO and artifacts. Routine starts remain available without shared context. A plural workspace root denotes a collection of independently owned workspaces only when such a collection is actually needed.

### Interfaces and data lifecycle

| Operation | Required input | Output and failure behavior |
|---|---|---|
| Observe shared context | Enrolled clone, protected workspace contract, current shared revision | One coherent observation of memory, TODO and artifacts. Missing enrollment or stale evidence blocks material admission |
| Observe | Repository identity, exact canonical revision, current claim inventory | Read-only snapshot. Stale or incomplete evidence blocks admission |
| Admit | Declared normalized scope, candidate identity, current claim and local lease | One registration and receipt. Overlap blocks only the affected task |
| Resume | Exact lane revision, owner, fence and working-byte inventory | Current projection or explicit recovery request |
| Integrate | Reviewed head, required checks, integration authority | Protected revision and integration receipt. Drift requires re-evaluation |
| Synchronize | Observed protected revision and clean canonical projection | Canonical sync receipt. Collisions preserve local work |
| Close | Exact target, stop acknowledgement, fresh inventory and cleanup authority | Target-specific retained or quarantined result. Uncertain state blocks |

Store immutable claims and receipts with their owner. Keep mutable working bytes, caches and device-local indexes local. Read committed context at a pinned revision. Publish curated records through their own review path. Never infer authority from context, directory existence or a passing local check.

### Quality and recovery

A stale claim or changed base blocks the dependent action. Bound retries and surface the owner and next recheck event. Preserve dirty, ignored and untracked bytes during inventory. Stop on uncertain ownership or incomplete reader observation. Recover through the source owner's exact-target procedure. A disconnected device can inspect the last accepted snapshot with freshness marked unknown. Shared mutation waits for current authority.

### Flow classification

The journey, workflow, data and runtime topology are in scope. The lane boundary is shown for future promotion planning and remains closed. No model-powered pipeline is introduced, so an orchestration harness flow is inapplicable. External contributors may use any supported agent surface through the same ownership contract.

### Diagrams

**Diagram JRN-1** · Class: Journey stage map · Notation: flowchart LR · Surface: graph · Version: 1 — 2026-12-19
**Caption** The contributor journey moves from task discovery to a reviewable result and a resumable record.

| Stage | Action | Touchpoint | Pain point | Opportunity |
|---|---|---|---|---|
| Trigger | Select task | Task record | Ambiguous scope | Show owner and scope |
| Discover | Inspect current state | Admission view | Stale base | Show revision |
| Engage | Edit isolated lane | Local projection | Mixed edits | One writer |
| Complete | Request review | Check result | Missing proof | Bind exact head |
| Return | Resume or close | Receipt | Lost context | Resolve identity |

```mermaid
flowchart LR
  t["Trigger<br/>Stage · task"]
  d["Discover<br/>Stage · admission"]
  e["Engage<br/>Stage · lane"]
  c["Complete<br/>Stage · review"]
  r["Return<br/>Stage · receipt"]
  t -->|"select"| d
  d -->|"admit"| e
  e -->|"check"| c
  c -->|"record"| r
```

**Diagram WF-1** · Class: User workflow · Notation: sequenceDiagram · Surface: sequence · Version: 1 — 2026-12-19
**Caption** The workflow requires a separate evaluator before integration.

| Actor | Happy path | Alternate or error |
|---|---|---|
| Contributor | Submit scoped candidate | Keep working bytes on rejection |
| Evaluator | Return exact-head verdict | Report failed or stale check |
| Owner | Authorize eligible integration | Hold for missing authority |

```mermaid
sequenceDiagram
  participant C as Contributor
  participant E as Evaluator
  participant O as Owner
  C->>E: Candidate and check references
  E-->>C: Verdict for exact head
  C->>O: Reviewed candidate and verdict
  O-->>C: Decision or explicit hold
```

**Diagram DATA-1** · Class: Data flow · Notation: flowchart LR · Surface: graph · Version: 1 — 2026-12-19
**Caption** The data flow binds the claim and candidate to the integration receipt.

| Stage | Input | Output | Residency |
|---|---|---|---|
| Observe | Canonical revision and claims | Snapshot | Owner sources |
| Admit | Snapshot and scope | Registration | Local projection |
| Evaluate | Immutable candidate | Verdict | Evidence owner |
| Integrate | Verdict and grant | Receipt | Canonical owner |

```mermaid
flowchart LR
  s["Snapshot<br/>Producer · revision"]
  a["Admission<br/>Executor · claim"]
  v["Evaluation<br/>Observer · verdict"]
  i["Integration<br/>Consumer · receipt"]
  s -->|"scope and base"| a
  a -->|"candidate revision"| v
  v -->|"verdict and grant"| i
```

**Diagram TOP-1** · Class: Runtime topology · Notation: flowchart TB · Surface: graph · Version: 1 — 2026-12-19
**Caption** The runtime topology separates local projections from shared ownership and evaluation.

| Node | Role | Type | Connection | Residency |
|---|---|---|---|---|
| Lane | Executor | Local controller | Sync to authority, async to evaluator | Device |
| Authority | Router | Claim controller | Sync to lane | Shared owner |
| Evaluator | Observer | Check controller | Async verdict to integrator | Check owner |
| Integrator | Consumer | Integration controller | Sync to canonical | Source owner |
| Canonical | Store | Revision store | None | Source owner |

```mermaid
flowchart TB
  subgraph device["Device"]
    l["Lane<br/>Executor · local controller"]
  end
  subgraph shared["Shared owners"]
    a["Authority<br/>Router · claim controller"]
    e["Evaluator<br/>Observer · check controller"]
    i["Integrator<br/>Consumer · integration controller"]
    c["Canonical<br/>Store · source revision"]
  end
  l -->|"sync claim request"| a
  l -->|"async candidate"| e
  e -->|"async verdict"| i
  i -->|"sync authorized update"| c
```

**Diagram LANE-1** · Class: Lane & deploy boundary · Notation: flowchart LR · Surface: graph · Version: 1 — 2026-12-19
**Caption** The lane boundary remains closed until the respective owner supplies proof and authority.

| Boundary | From | To | Evidence | Operator instruction | Recovery | State |
|---|---|---|---|---|---|---|
| Source integration | Authoring | Integrated mirror | Reviewed head and required checks | None recorded | Restore through authorized source successor | closed |
| Delivery | Integrated mirror | Delivery | Product deployment evidence | None recorded | Product-owned rollback and readback | closed |

```mermaid
flowchart LR
  subgraph author["Authoring"]
    a["Source<br/>Producer · revision"]
  end
  subgraph mirror["Mirror"]
    m["Integrated source<br/>Consumer · revision"]
  end
  subgraph delivery["Delivery"]
    d["Product surface<br/>Gateway · runtime"]
  end
  x["Source boundary<br/>Gateway · closed"]
  y["Delivery boundary<br/>Gateway · closed"]
  a -->|"reviewed candidate"| x
  x -->|"authorized integration"| m
  m -->|"verified source"| y
  y -->|"authorized delivery"| d
  m -.->|"rollback via source owner"| a
  d -.->|"rollback via product owner"| m
```

### Diagram register

| ID | Pattern | Surface | Projection evidence |
|---|---|---|---|
| JRN-1 | User journey | Graph | Parse check pending runtime projection |
| WF-1 | Workflow | Sequence | Sequence surface only, zero graph nodes expected |
| DATA-1 | Data flow | Graph | Parse check pending runtime projection |
| TOP-1 | Topology | Graph | Parse check pending runtime projection |
| LANE-1 | Lane boundaries | Graph | Parse check pending runtime projection |

## ADR — Decisions and tradeoffs

### ADR-1 — Reuse one isolated lane per task

Choose the existing lane controller and immutable revision identity. A single mutable checkout has low setup cost and fails isolation. A separate full clone can isolate work but adds storage and synchronization cost. The selected path reuses repository objects and keeps work attributable. The estimated incremental cost is local checkout storage and operator time, with no new paid service. Measure actual disk and elapsed time in the pilot. Revisit if the existing projection cannot support the required filesystem or device.

### ADR-2 — Keep shared context and execution ownership separate

Choose one curated shared workspace and the existing collaboration authority for claims. Copying vendor memory into each lane creates divergent context. Treating shared memory as a lease cannot exclude another writer. The chosen approach permits revision-pinned retrieval while keeping authority with the claim owner. Offline inspection remains useful, and new shared effects wait for current proof. Require this observation for material starts, identified by a plan, mission or explicit checkout allowance. Keep routine and navigation starts independent. The shared contract is owned by Agentic OS and distributed through its pinned runtime. Revisit only with evidence of a missing owner capability.

### ADR-3 — Close only the exact eligible projection

Choose owner-governed cleanup after integration and canonical synchronization, with a separately authorized recovery path for other eligible cases. Bulk removal is quick to initiate and can lose uncommitted work. Retaining all projections indefinitely preserves bytes and increases storage. The chosen path requires inventory and receipts. Retain uncertain state and recheck on the owning event. No cleanup action implies branch deletion, garbage collection or deployment.

## MVP — Smallest demonstrable slice

Use two tasks with disjoint scopes and one deliberate overlap in an isolated fixture. Show admission, exact-head checks, rejection of overlap, resume and a target-specific closeout. Keep the shared claim adapter optional for single-device inspection and mandatory when claiming cross-device exclusion. A fixture is insufficient to establish production readiness.

| Criterion | TAD owner | Decision | Proof status |
|---|---|---|---|
| V1 | Lane controller | ADR-1 | Proposed registration fixture |
| V2 | Collaboration authority | ADR-2 | Proposed independent claim fixture |
| V3 | Integration and cleanup controllers | ADR-3 | Proposed receipt and preservation fixture |
| V4 | Lane controller | ADR-1 | Proposed resume and drift fixture |
| V5 | Agentic OS workspace admission | ADR-2 | Proposed enrollment and freshness fixture |

### Demo and stop condition

Start from a known base, open two lanes, reject the overlapping request, record the independent verdict, then demonstrate the authorized closeout of one eligible target. Inspect the other lane's byte inventory before and after. Stop on identity drift, missing evidence or an unauthorized effect. The demo is planned and has not been run for this record.

## GTM — Learning and first dollar

The initial segment is small teams using concurrent automated contributors. The buyer is the repository owner. The offer hypothesis is a reproducible guided onboarding and closeout review around the free core. Compare the manual process and existing tools first. Rank demonstrated coordination pain, proximity to the existing lane capability and time to a collected first dollar. Current pain and willingness to pay are unvalidated.

| Experiment | Target | Evidence and decision |
|---|---|---|
| Observe five teams | Record baseline time, overlap incidents and recovery effort | Continue if at least three report a recurring costly problem. Otherwise revise the segment |
| Offer a bounded pilot | Test a voluntary USD 1 first transaction for the guided service | Record actual acceptance, fulfillment and collected cash separately. No payment is claimed |
| Review repeat use | Observe whether a team repeats the workflow within 30 days | Continue if at least two pilot teams repeat. Otherwise examine the friction |

No paid infrastructure or add-on is required. Forecast revenue is unknown. Bookings, recognized revenue and collected cash remain separate. Track operator minutes, storage and any actual transaction fees before offering the pilot. If the transaction cannot be fulfilled within the zero-spend operating constraint, defer the paid experiment. A full financial model and audience projections remain pending a decision to publish them.

### Discovery economics

The following values are planning assumptions. For one team, assume two handoffs per week and ten minutes saved per handoff. That gives 20 minutes per week before setup and review. With 20 minutes of setup, the illustrative time payback is one week. Measure both quantities in the pilot. ROI in money remains unknown until labor value and actual operating costs are supplied.

Incremental service spend is capped at USD 0. Record local storage, operator time, transaction fees and actual spend in the pilot ledger. If a voluntary transaction incurs an unfunded fee or violates the zero-spend constraint, defer it. Market sizing will compare a bottom-up count of eligible teams with an independent count of organizations using concurrent contributors. Geography, population and price acceptance remain unknown.

## Coverage record

Coverage describes the specification, with source joins to this revision. It does not assert delivered capability. Deferred items name their next decision.

| Domain | Disposition | Source and owner | Evidence or next check |
|---|---|---|---|
| C01 | covered | PRD, product | Pain hypothesis, observe five teams |
| C02 | deferred | GTM, product | Geography and two market estimates await segment interviews |
| C03 | covered | GTM and ADR, product | Manual alternative and pilot offer, test acceptance |
| C04 | covered | PRD, product | Journey and V1–V5, run clean fixture |
| C05 | covered | TAD, architecture | Component and data contracts, check joins |
| C06 | covered | TAD, architecture | Drift and recovery scenarios, run preservation fixture |
| C07 | covered | ADR, architecture | Alternatives and revisit triggers, measure cost |
| C08 | covered | MVP, product | Bounded demo, execute V1–V5 independently |
| C09 | covered | GTM, product | Pilot and repeat-use thresholds, collect observations |
| C10 | covered | TAD and GTM, operations | Ownership and support flow, rehearse handoff |
| C11 | deferred | ADR and GTM, owner | Jurisdiction and service obligations need review before a commercial pilot |
| C12 | deferred | GTM, financial function | Costs and linked statements await measured inputs and a financial decision |
| C13 | deferred | GTM, owner | Bootstrap assumption. Revisit funding after pilot costs |
| C14 | covered | TAD and MVP, lifecycle owner | Separate receipts and scoped checks, verify exact candidate |
| C15 | deferred | GTM, product | No audience projections requested. Join them at the approved revision before use |
| C16 | covered | GTM, product | Continue or revise thresholds, record successor learning |

Dispositioned 16/16. Covered 11/16, deferred 5, not applicable 0. Recheck at baseline, pilot acceptance and audience handoff.

## Roadmap and handoff

| Phase | Exit and bounds | Stop or successor |
|---|---|---|
| Source review | Independent review of this record and named checks, 15 minutes active time, one document, under 64 KiB | Resolve blockers before baseline |
| Local pilot | V1–V5 in a bounded fixture, one repository and two lanes | Stop on lost bytes or stale authority |
| Buyer discovery | Five interviews, no paid tools or infrastructure | Revise segment if pain threshold fails |
| Offer test | One voluntary first-dollar experiment after cost and obligations review | Record actual cash or stop |

At a source handoff bind the exact candidate, diff, checks and remaining risk. Integration, canonical synchronization, cleanup and deployment each require their own authority and receipt. A source document review cannot advance runtime or demand status.

## Reference implementation

The existing lifecycle owner is documented in the [lane state machine](https://github.com/huijoohwee/agentic-os/blob/fe5d11e7a228c4ceb938eb92991655c51ea7634a/docs/LANE.md), [lifecycle completion](https://github.com/huijoohwee/agentic-os/blob/fe5d11e7a228c4ceb938eb92991655c51ea7634a/docs/LIFECYCLE-COMPLETION.md), [workspace startup](https://github.com/huijoohwee/agentic-os/blob/fe5d11e7a228c4ceb938eb92991655c51ea7634a/guides/WORKSPACE.md) and [explicit local-consent cleanup](https://github.com/huijoohwee/agentic-os/blob/fe5d11e7a228c4ceb938eb92991655c51ea7634a/guides/USER-CLEANUP.md). The workspace naming example uses one `.workspace` for shared context and sibling `.worktrees` for isolated projections. These paths are examples of the source owner's layout.

The [authoring guideline](https://github.com/huijoohwee/huijoohwee.github.io/blob/5c8c929e6dd26b7261067c93bf04851b0343f410/guidelines/prd-tad-adr-mvp-gtm-guidelines.md) owns the document contract. The [collaboration](./adlc-cloud-collaboration.md) and [scoped admission](./adlc-scoped-lane-admission.md) modules own claim semantics. This record proposes a product slice and adds no runtime authority or replacement controller.

The named fixtures, graph projection and pilot measurements remain unverified. The source references establish bounded design grounding only. Review and delivery remain separate.
