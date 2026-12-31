---
title: "ADLC Guidelines"
doc_type: "Guidelines"
version: "3.1.0"
date: "2026-12-31"
lang: "en-US"
frontmatter_contract: "required"
owner: "Orchestrator function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
provider_neutral: true
runtime_readiness_policy: "fail-closed"
upstream_blocking_policy: "prevent-not-bypass"
lifecycle_status: "proposed"
---
# ADLC Guidelines

Use the smallest change that meets one accepted outcome. The [joined plan](./prd-tad-adr-mvp-gtm-guidelines.md#adlc-execution-seam) owns requirements and acceptance criteria. This guide owns execution.

## Scope & Neutrality Contract

**Admission test.** The harness enforces only what git, CI and protected-branch rules, the model provider, the OS sandbox and the package manager cannot reliably guarantee. Configure branch protection, required checks, spend caps and sandboxing in those tools, and add enforcement only for a reproduced failure they miss ([LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/main/guides/LEAN-AUDIT.md)).

| Tier | Holds | Loaded |
|---|---|---|
| **Core** | Invariants in this file | By section, at the current stage |
| **Modules** | Existing canonical ADLC modules | Only when the relevant trigger occurs |

**Artifact-bearing directives**:
- `scope--neutrality-contract#1` Admit a new rule only with the observed or plausible failure that existing tools miss — `cid-density-violation`
- `scope--neutrality-contract#2` Name capabilities by function; keep brands and commands under a "reference implementation" label — `vendor-coupling`

**Reference implementation.** Git with protected branches, required checks and pull requests. [START](../docs/START-WORKFLOW.md), [RELEASE](../docs/RELEASE-WORKFLOW.md), [DEPLOY](../docs/DEPLOY-WORKFLOW.md) and the [runtime rules](https://github.com/huijoohwee/agentic-os/blob/main/docs/adlc-runtime-rules.md) own the commands.
## Module Index

- `task-model` — task identity, minimum-resource core-value granularity, dependency graph, orchestration-reasoned completion-time estimation, and state vocabulary

| Add-on | Trigger |
|---|---|
| [Scoped Lane Admission](./adlc-scoped-lane-admission.md), [Cloud Collaboration](./adlc-cloud-collaboration.md) | More than one writer or device can touch the same scope |
| [Specification Chain](./adlc-specification-chain.md), [Artifact Continuity](./adlc-artifact-continuity.md) | A joined record is created or re-derived |
| [Integration Order](./adlc-integration-order.md) | A change has dependent units or repositories |
| [Proportionate Closeout](./adlc-proportionate-closeout.md) | Lanes need retirement or recovery |
| [Production Release Lifecycle](./adlc-production-release-lifecycle.md) | Delivery or publication is requested |
| [Conformance Runtime](./adlc-conformance-runtime.md), [Repository Runtime Readiness](./adlc-repository-runtime-readiness.md) | A runtime claim is made |
| [Upstream Admission](./adlc-upstream-dependency-admission.md) | Work waits on an upstream owner |
| [Autonomous Continuation](./adlc-autonomous-continuation.md) | Work continues without the Operator present |
| [Rapid MVP Sprint](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md) | A Sprint Clock is declared |
| [Anti-Pattern Guards](./adlc-anti-pattern-guards.md) | Reviewing a failed or suspect run |
## Boundary with the Authoring Set
Start with baselined PRD and TAD sections and their [Verifiable Completion Conditions (VCCs)](./prd-tad-adr-mvp-gtm-verification.md#the-vcc-primitive). A one-behavior change already covered by a current VCC may use a one-sentence diff naming its branch, check and PR; the PR records that criterion and check. New interfaces, data, cost or irreversible choices require an updated joined record and ADR before dispatch. Return named results to the selected criteria. A joined artifact can contain both sections.
| Concern | Owner | This set's relationship |
|---|---|---|
| Document contents, non-native-input Codebase Grounding Records, templates, phase gates | Authoring set | Consumes as precondition |
| Readiness Ladder and rung derivation | Authoring set | Writes Evidence References that the ladder reads |
| Rule ID scheme and artifact-bearing classification | Authoring set | Reuses the Artifact-bearing/Advisory classes; this set owns execution Rule IDs and keeps each ID beside its exact rule text |
| Finding recording contract, severities, determinism | Authoring set | Reuses unchanged; extends the type enumeration only |
| VCC primitive and Evidence Reference shape | Authoring set | Produces Evidence References during execution |
| Pain-point-to-monetization ranking of candidate VCCs (validated pain, evidenced WTP, reusable solution, feature, time-to-first-dollar) | Authoring set | Consumes the resulting order; breaks ties among equally-ready candidates per Task Model's Granularity, with the reasoning trail recorded |
| Diagram identity, class, notation, and canvas projection rules | Authoring set's diagram companion modules | Obeys; emits the projection check result as an Evidence Reference |
| Lane topology and Deploy Boundary | Authoring set | Obeys; never promotes across a boundary |
| CID-to-RAO artifact continuity | Shared continuity module | Verifies joined planning, authoring, execution, demonstration, and successor references |
| Task decomposition, state, and ordering | **This set** | Owns |
| Agent roles and evaluator independence mechanics | **This set** | Owns |
| Tool permissions and blast radius | **This set** | Owns |
| Per-task budgets and circuit-breakers | **This set** | Owns |
| Checkpointing and recovery | **This set** | Owns |
| Execution-to-release handoff | **This set** | Emits an Integration Receipt; never promotes |
| Release orchestration and delivery adapters | Lifecycle controller | Consumes the receipt only after execution closes |
| Experiments, audience projections and audience actions ([Lean Startup](./lean-startup-guidelines.md), [Pitch Deck](./pitch-deck-guidelines.md), [Business Plan](./business-plan-guidelines.md), [Financial Model](./financial-model-guidelines.md)) | Authoring set | Executes only tasks derived from their execution-integrity VCCs; never originates a claim, value or decision; sends, publication, contact and charges run at the release seam under Tool Permission classes |
| ADLC Cost Ledger fields and period attribution ([Venture Record](./pd-bp-fm-guidelines.md#adlc-cost-ledger)) | Authoring set | Emits per-task cost fields in every return, including failed and abandoned work; never estimates where a receipt exists |
**Directives**:
- Require a baselined PRD/TAD pair with zero open `blocker` findings and a current Codebase Grounding Record for each non-native specification input. Exception: one behavior already covered by a current VCC may use the PR's one-sentence branch/check/PR record and the VCC's named check. New interfaces, data, cost or irreversible choices return to authoring for an updated joined record and ADR. A material claim marked `contradicted`, `absent`, or `unverified` blocks only dependent execution; re-ground within existing authorized scope and re-derive affected joins. Never present planned capabilities as existing ones — `unimplemented-guideline`
- Reuse the authoring set's Rule ID derivation and finding recording contract verbatim; forbid a second, parallel conformance vocabulary
- Forbid either set redefining a Finding Type the other owns; the conformance vocabulary is the union of the two enumerations
- Name the companion set wherever a rule crosses the seam; forbid an execution rule that silently assumes an authoring rule the reader has not been pointed at
- Apply the Artifact Continuity companion and shared [CID/RAO/SVO grammar](./cid-guidelines.md) to each authoring-to-execution handoff; forbid parallel schemas or dispatch from an unjoined or stale lineage
- Close execution with a verified Integration Receipt before invoking a release controller; forbid an Implementer task from preparing, authorizing, or deploying a release
- Complete source work through START and RELEASE. Reuse the task-scoped source-END decision defined by [Autonomous Continuation](./adlc-autonomous-continuation.md); bind exact reviewed heads after green checks without per-head prompts. Require separate authorization for DEPLOY. When Dev and Prod share a delivery workflow, record a receipt for each environment.
- For diagram-bearing tasks, emit the projection check named by the authoring set's canvas-render contract as an Evidence Reference.
- Keep one root `AGENTS.md` under 200 lines with check commands, definition of done, do-not rules and section links — `cid-budget-exceeded`
## Agent Roles & Independence

| Role | Owns | Must not |
|---|---|---|
| **Orchestrator** | Dispatch, state, budgets | Judge completion |
| **Implementer** | One task and its surfaced result | Mark itself verified or widen permissions |
| **Evaluator** | Verdict and evidence | Modify what it judges |
| **Operator** | Scope, promotion, escalations | Be inferred or simulated |

### The Independence Rule

**The Evaluator must be a different mechanism from the Implementer.** A title change alone does not establish independence; a verdict produced by the Implementer about its own task is a `self-graded-verdict` finding at `blocker` severity. Report the actual reviewer identity; loading a role is not independent review.

**Artifact-bearing directives**:
- `agent-roles--independence#1` Name an Evaluator mechanism before execution — `unnamed-evaluator`
- `agent-roles--independence#2` Keep it mechanically distinct from the Implementer; a different title applying the same judgment does not count — `self-graded-verdict`
## Specification Chain Phases

The post-release return is owned by [Artifact Continuity successor feedback](./adlc-artifact-continuity.md#re-derivation-and-successor-feedback).

**Artifact-bearing directives**:
- `specification-chain-phases#1` Dispatch only when every criterion is designed and every design element traces to a criterion — `undesigned-criterion`, `ungrounded-design-element`
- `specification-chain-phases#2` Re-derive tasks when the upstream revision changes — `stale-downstream-artifact`
- `specification-chain-phases#3` Keep both joins when phases collapse or reorder — `seam-elided`
## Specification to Task Bridge

`Criterion → VCC → Task → Evidence Reference → Readiness rung`

**Artifact-bearing directives**:
- `specification-to-task-bridge#1` Trace every task to a VCC — `ungrounded-task`
- `specification-to-task-bridge#2` Cover every VCC with a task and report covered over total — `unexecuted-condition`
## Task Model
Order candidates as the authoring set ranks them. Size each task to one verifiable outcome within one budget.

### Task Identity
```
Task ID = [hierarchical ordinal within the task list, maximum two levels]
```
- Give each task one stable Task ID (maximum two levels: task and sub-task) and record it on every state transition, Evidence Reference and finding; a board or issue ID may serve as the Task ID
### Collaboration Identity & Scoped Lane Admission
Every writer is identified by the tuple; [Cloud-Authoritative Collaboration](./adlc-cloud-collaboration.md) owns protected remote claims, while [Scoped Concurrent Lane Admission](./adlc-scoped-lane-admission.md) owns the decision to add one isolated lane without touching existing lanes:
```
Actor ID + Device ID + Session ID + Worktree ID + Branch ID + Scope ID + Lease Epoch + Fence Revision
```
- Treat every field as distinct: a shared person, device, session, checkout, branch, or label does not imply shared ownership
- Expose exactly four provider-neutral root operations: `claim(scope)`, `continue(claim)`, `integrate(candidate)`, and `retire(claim)`; each emits a typed digest-bound receipt, and adapters must not add authority-bearing aliases or compatibility operations
- Define a cross-repository coordination task as a dependency-ordered group of immutable per-repository work units; every unit retains its own repository, branch, worktree, semantic scope, claim, epoch, fence, PR/review identity, named checks, and handoff evidence
- Treat dependency edges as the group's only ordering authority; a shared task identity or semantic label never creates a shared branch, worktree, lease, claim, fence, review identity, or handoff
- Permit policy-unbounded concurrency for disjoint normalized write sets within declared resource, evaluator, and coordination capacity; exactly one current write authority owns an overlapping write set. Authenticate each authority; worktrees, leases, PRs, processes, and provider metadata are replaceable projections. Classify lanes as `canonical`, `overlapping`, `disjoint-attributed`, or `ambiguous`; an overlapping newcomer waits without writing, and ambiguous scope cannot create authority
- Answer read-only metadata questions from current remote/provider observations without a checkout. Hydrate only exact shallow or path content needed for local byte/tree evidence
- Count refs, open reviews, checkouts and caches as global state cost. Classify within bounded read-only inventory; an over-limit survey is unresolved cleanup debt, never added capacity. Existing authenticated retirement and cleanup contracts govern effects
- Separate the append-only ledger's physical audit head from the semantic claim-conflict fence: derive a bounded conflict-set digest from the immutable claim subject, normalized write scope, current policy and canonical evidence, and only overlapping, same-work-item, predecessor, or successor lineages. Exclude provider ordering, observation time, retry count, the global head itself, and unrelated disjoint transitions; global-head movement alone is never a claim conflict and claim admission never requires exact global-ledger parity or inactivity
- Re-evaluate a claim dynamically after every compare-and-swap loss or authoritative refresh. Return an existing receipt for an exact idempotent replay; attempt or boundedly re-parent the same frozen transition when the conflict set is unchanged; apply current overlap policy to an unsealed request; and return a typed fail-closed conflict requiring replan when the relevant conflict set, immutable subject, policy, canonical evidence, ancestry, or scope becomes changed, missing, or ambiguous. Every outcome preserves existing lanes and bytes, and adapters may change transport but not this decision
- `claim(scope)` admits only an exact clean canonical base, normalized declared scope, authenticated actor, no competing overlap, and a monotonic compare-and-swap transition; failure leaves every existing lane and the requester unchanged
- `continue(claim)` revalidates the immutable claim, revision, PR/review identity, epoch, fence, scope, and authenticated authority; recovery from `dormant-preserved` is independent of the expired local lease and never adopts another lane's mutable bytes
- `integrate(candidate)` consumes one immutable reviewed candidate, dependency closure, named checks, handoff evidence, and current claim through a monotonic compare-and-swap; source owners precede consumers, projections, and mirrors
- `retire(claim)` is the only authenticated transition that ends current authority and must preserve the exact revision, review identity, bytes, and handoff evidence; expiry, merge state, detached state, names, or canonical advancement only yield `dormant-preserved`, never inferred release
- Require admission and every later mutation batch to preserve pre-existing lanes and join current cloud and local authority with joined Admission and Preservation Receipts plus operation receipts; these receipts grant no cleanup, runtime, release, deployment, or authority outside their exact work unit
- Keep authoring ownership, review readiness, and delivery authorization as separate capabilities: `review-ready` closes source mutation; when source END is in the task scope, derive one `delivery-authorized` compare-and-swap transition from that existing decision for only the exact reviewed revision and declared write scope, with no second prompt. Bind the current claim, lease epoch, fence, ledger revision, review and check evidence; emit an idempotent receipt; never reactivate authoring or grant deployment authority; isolate provider-specific review and integration behavior behind replaceable adapters
#### Reference implementation inspiration — independent no-copy boundary
- [yjs/yjs](https://github.com/yjs/yjs) is conceptual inspiration only for observing concurrent state and deterministic convergence; these rules are independently authored and provider-neutral
- Forbid copying or adapting its code, prose, schemas, tests, examples, algorithms, or naming; forbid dependencies, imports, network/runtime reliance, and external conformance authority
### Canonical Branch-State Glossary — reference implementation
- `origin/main` is the authoritative published canonical frontier and remote SSOT; that authority is independent of topology, so a linear revision, squash result, or canonical merge commit may represent it only when the repository adapter's declared integration method permits that shape; local `main` is the local mirror of that frontier and may be ahead, behind, or diverged during rescue or sync, but its target state is exact parity with `origin/main`
- a temporary task branch such as `agent/...` or `task/...` is the normal non-canonical authoring lane for private progress, verification, and review preparation
- publication or integration updates `origin/main` through the repository's protected path; a private local commit does not publish shared authority
- pulling or syncing refreshes local canonical state from `origin/main`
- Treat `origin/main` as the only shared canonical branch state; forbid treating a private branch or unpushed local `main` commit as published source of truth
- Treat local `main` as the canonical synchronization lane, not the default long-lived authoring lane; normal task authoring belongs in an admitted temporary branch derived from a clean canonical base
- If local authoring starts on `main`, preserve the exact authored bytes by moving them into one isolated lane before the next ordinary commit, review, or publication step, then restore local `main` to exact parity
- Retain or remove temporary branches according to the declared profile and exact authorized cleanup receipt; verified integration, canonical parity, and value closure establish eligibility, never implicit deletion authority
### Granularity
A well-sized task follows the universal minimum-time-and-resource / maximum-core-value chain: `highest-ranked baselined core VCC (or coherent group) → smallest dependency-closed mandatory obligation set → narrowest sufficient mechanism → independent verification → stop or select the next ranked core VCC`, within one per-task budget.
**What "highest-ranked" resolves against**: consume the authoring set's pain point → solution → feature → monetization order: validated pain and evidenced willingness-to-pay (WTP), the nearest reusable solution, and the shortest credible path to a first paid outcome. A prospective payer or price signal is not collected revenue. For equally-ready candidates, reuse its bounded **Constraints ↔ Argumentation ↔ Outranking** pipeline.
Constraints exclude failed hard bounds first; outranking drops a dominated candidate; argumentation challenges the rest within the existing budget, and the independent Evaluator closes the choice or records it unresolved ([Selection](./prd-tad-adr-mvp-gtm-selection.md) owns the stages).
| Signal | Too small | Right-sized | Too large |
|---|---|---|---|
| VCC coverage | Fraction of one VCC | One VCC, or a coherent group | Spans unrelated VCCs |
| Verification | Nothing new to verify | One verifiable outcome | Multiple independent outcomes |
| Budget | Far under bound | Fits within bound | Exceeds bound or is unestimable |
| Artifacts touched | None | A coherent set | Unbounded or unknown set |
**Directives**:
- Before dispatch, record the selected core VCCs, mandatory obligations, named completion check, projected elapsed time and resource consumption, and any known conforming alternative; classify the selection as an `oversized-task` when an alternative delivers at least the same verified core value with no more time or resources and less of at least one
- Split a task that exceeds its budget rather than raising the budget; a persistent overrun or Pareto-dominated path is a decomposition defect, and adaptation may collapse or reorder mechanisms but never elide a mandatory obligation
- Forbid a task with no verifiable outcome and forbid over-investing in non-core periphery: defer work untraced to the selected core VCCs or a specification- or policy-required correctness, safety, security, privacy, accessibility, legal, operability, recovery, evidence, or gate obligation; unused budget never authorizes it, and it resumes only after the authoring loop baselines its marginal core value above projected time and resource cost. Documentation-only tasks state the artifact and conforming check
- Record one compact tie-break trail: failed constraints, pairwise relations, contested evidence, and the independent verdict. Reuse unchanged evidence; avoid duplicate worksheets or agents for a decided comparison. Missing rationale is `ranking-rationale-absent`; inconclusive reasoning stops at its bound while disjoint work continues
Repository profiles declare their own tie-breaker criteria.
### Dependency Graph
- Express dependencies as a directed acyclic graph over Task IDs; a cycle is a `task-cycle` finding at `blocker` severity
- Derive readiness from the graph: a task is ready when every dependency is in a terminal success state
- Group ready tasks into waves for concurrent dispatch; forbid two tasks in one wave writing the same artifact, which is a `concurrent-write-conflict`
- Revalidate declared write scopes and fence revisions before dispatch, handoff, integration, and cleanup; post-baseline authored state remains owned by its originating lane
- State the graph explicitly; forbid inferring order from list position alone, which silently couples ordering to formatting
### Orchestration-Reasoned Completion-Time Estimation
- Before dispatch, the Orchestrator derives a dependency-closed outcome work breakdown structure (WBS) from the selected VCCs and mandatory obligations: every leaf states a measurable verified outcome, includes every transitive predecessor needed to achieve it, and records a duration range with its evidence or explicit assumption
- Compute the end-to-end completion range from the WBS critical path; admit concurrency only where dependency and write-scope disjointness plus recorded resource, evaluator, and coordination capacity support it, and otherwise serialize
- Account once for overhead (orchestration, setup, and handoff), external waits, independent verification, expected rework, and explicit contingency; record the completion range, confidence, critical path, capacity and concurrency evidence, assumptions, external dependencies, and evaluation time. Use the simplest auditable method proportionate to uncertainty and consequence; no estimator, duration unit, or contingency percentage is universal
- Trigger a reforecast when observed duration, dependency, capacity, wait, verification, or rework evidence invalidates an assumption or changes the critical path; the evidence-triggered reforecast retains the prior forecast and records the triggering evidence, range delta, confidence change, and reason. A forecast missing the dependency-closed outcome WBS, evidenced critical-path and capacity basis, required time components, range, confidence, or assumptions, or not reforecast after such evidence, is an `orchestration-estimate-unfounded` finding

### State Vocabulary
Strictly ordered, with exactly one terminal success state:
```
not-started → queued → ready → in-progress → {verified | failed | blocked | abandoned}
```
| State | Meaning | Who may set it |
|---|---|---|
| `not-started` | Derived, not yet scheduled | Orchestrator |
| `queued` | Scheduled, dependencies unmet | Orchestrator |
| `ready` | Dependencies in terminal success | Orchestrator |
| `in-progress` | Dispatched to an Implementer | Orchestrator |
| `verified` | Evaluator confirmed the VCC from surfaced output — **the only success state** | Evaluator |
| `failed` | Evaluator rejected, budget exhausted, or the check did not pass | Evaluator or Orchestrator |
| `blocked` | Awaiting a genuinely unavailable Operator decision or external precondition, never a mechanically derivable token | Orchestrator |
| `abandoned` | Withdrawn by Operator decision, with a recorded reason | Operator |
**Directives**:
- Forbid any state named `done`, `complete`, or equivalent that an Implementer may set; `verified` is the only success state and only the Evaluator sets it. A board `done` counts as `verified` only when the Evaluator set it
- Board statuses map as `backlog`→`not-started`/`queued`, `ready`→`ready`, `doing`→`in-progress`, `blocked`→`blocked`, `review`→`in-progress` (Evaluator pending), `done`→`verified`; `failed` and `abandoned` have no board status; record a reason in `evidence` or `next_action`
- Triage is `backlog` plus a GitHub label, left to existing tools; the agentic-graph Agent Mission dashboard is the read-only run and mission view
- "Sprint" is the wall-clock run ceiling; planning cycles are board cycles
- Record a reason on every transition to `failed`, `blocked`, or `abandoned`; an unexplained terminal state is a `state-without-reason` finding
- Forbid transitioning out of a terminal state except by an explicit re-derivation that resets the task to `not-started` and records why
- Never infer a state from an artifact's existence; a file appearing on disk is not a verdict

**Artifact-bearing directives**:
- `task-model#1` Use one task, branch, writer and PR; parallel tasks use separate worktrees, and an overlapping writer waits — `concurrent-write-conflict`
- `task-model#2` Add `Continuity: <id>@<rev>` to commits when a record exists; parallel worktrees also add `Worktree:` and `Agent:` — `worktree-provenance-missing`
- `task-model#3` Only the Evaluator sets `verified`, the sole success state — `self-graded-verdict`
- `task-model#4` Give a reason for `failed`, `blocked` and `abandoned` — `state-without-reason`
- `task-model#5` Keep task dependencies acyclic — `task-cycle`
- `task-model#6` Split a task that exceeds its budget — `oversized-task`
- `task-model#7` Record why one competing candidate was chosen — `ranking-rationale-absent`
- `task-model#8` Give a completion estimate only with its basis, critical path and assumptions; reforecast when they change — `orchestration-estimate-unfounded`
## Execution Contract

Dispatch the task, its VCCs and checks, granted capabilities, four budgets, write scope and open findings.

Describe dispatch and cross-role transfers with the canonical
[handoff-chain form](./prompt-guidelines.md#handoff-chain-form), omitting irrelevant optional hops
as keyword-led units. Bind `within` to the task's four budgets, `via` to an already granted
capability, `transforms` and `delivers` to the task's input and output artifacts, and `to` to the
next consumer. `checked by` names the independent Evaluator and result; `on failure` states the
typed stop, blocked or failed route and includes a failed check. The line describes responsibility
and routing; scope, grants, claims and receipts continue to govern authority.

**Artifact-bearing directives**:
- `execution-contract#1` Return the exact check, its result and the reviewed revision — `unsurfaced-result`
- `execution-contract#2` Enumerate every changed artifact — `unenumerated-change`
- `execution-contract#3` Report consumption, including failed and abandoned work; record unknowns as null — `unrecorded-consumption`
## Tool Permission & Blast Radius

| Class | Grant |
|---|---|
| Read | Default |
| Local write, local execute | Per task, within declared scope |
| Environment mutate | Per task, change stated in advance |
| Irreversible | Operator decision naming the exact effect |
| Boundary-crossing | Forbidden during execution |

**Artifact-bearing directives**:
- `tool-permission--blast-radius#1` Never self-escalate; return `blocked` with the reason — `self-escalated-capability`
- `tool-permission--blast-radius#2` Write only inside the declared scope; a write outside it is an `out-of-scope-write` finding — `out-of-scope-write`
- `tool-permission--blast-radius#3` Require the Operator decision before any irreversible effect, including charges or contact with real people — `ungated-irreversible-operation`
- `tool-permission--blast-radius#4` Withhold deploy credentials from execution — `deploy-boundary-breach`
- `tool-permission--blast-radius#5` Forbid transmitting project content, credentials, or user data to an external endpoint during execution unless the Operator requested that specific transmission; classify an audience send or publication as Boundary-crossing and a contact, recruitment or charge to real people as Irreversible, so each runs at the release seam under its own recorded decision — `deploy-boundary-breach`
## Per-Task Budgets

Set four bounds and a circuit-breaker before dispatch. A missing bound raises `unbounded-task` at `blocker` severity.

| Bound | At the limit |
|---|---|
| Token bound | Stop model calls and record usage. |
| Iteration bound | Stop after the last allowed attempt. |
| Wall-clock bound | Stop and capture partial state. Separate active time from external waits. |
| Context bound | Checkpoint before exhaustion and resume from the record. |

Mark the task `failed` on any of the first three limits or after two consecutive attempts without progress on the named check. Replan within the remaining budget. Keep retries idempotent. Never raise limits mid-run to rescue an attempt. Report actual usage for every bound, total it once per run and flag overruns against the specification.
- Enforce USD 0 per effect and budget with FOSS and free-tier resources; no paid plans, add-ons or overages. The provider enforces the cap; verify a hard cap or deny at quota with current provider proof before the effect. Unknown cost or headroom blocks. Record actual cost or `null` per effect.
## Verification Strategy

Done means the named check exits 0 and CI reruns it on the reviewed head. Fresh-context review adds findings and does not replace the check.

### Evidence Emission

**Artifact-bearing directives**:
- `verification-strategy#1` Name the check before dispatch and link each satisfied VCC to its result — `evidence-without-run`
- Forbid a return that asserts success without a named check and a recorded result; this is an `evidence-without-run` finding.
- `verification-strategy#2` Keep a failing example and corrected outcome for each bug fix — `fix-without-witness`
- `verification-strategy#3` Test each stated correctness property over its input domain — `unproven-property`
- `verification-strategy#4` Reuse a result only when revision, inputs, dependencies, check, policy and environment match — `unproven-claim`
## Checkpoint & Recovery

**Artifact-bearing directives**:
- `checkpoint--recovery#1` Persist state, evidence, remaining risk and next action in the commit, PR or existing record; recheck base, scope and authority on resume; clean up by quarantine, never by deleting dirty or unmerged work — `unresumable-run`
## Autonomous Continuation & Interaction Economy

[Autonomous Continuation](./adlc-autonomous-continuation.md) owns this protocol.
## Human-in-the-Loop Gates

Gates: scope change, irreversible operation, promotion, production authorization, an unresolvable specification defect and any raised bound.

**Artifact-bearing directives**:
- `human-in-the-loop-gates#1` Treat an absent decision as `blocked`, never as yes — `assumed-operator-decision`
- `human-in-the-loop-gates#2` Ask once, with options and consequences; reuse the recorded decision for the same effect — `avoidable-operator-interruption`
## Global Release-Control Rule
Every repository and deployment target governed by this set is subject to one global release-control rule: **only a target-scoped, policy-selected protected integration controller may advance a canonical release frontier or initiate delivery from it.** This is a functional rule, not a Git-, branch-, CI-, cloud-, or vendor-specific mechanism.
**Directives**:
- Apply the rule to every enrolled repository, mirror, package, generated projection, and deployment target; a profile may exclude a target only through an explicit, versioned, auditable policy record that names its alternate control boundary and evaluator
- Map the functional identities `canonical remote frontier`, `canonical local mirror`, `candidate`, `protected integration controller`, and `delivery controller` through replaceable repository adapters; names such as `main`, `origin/main`, pull request, or a particular provider are examples only, never global authority
- Forbid direct canonical writes, force updates, history rewrites, raw refspec publication, and deployment triggered solely by a merge, label, branch name, or local checkout state; each is a `canonical-control-bypass` finding at `blocker` severity
- Require protected integration to consume one immutable candidate, current policy, independent required checks, admitted ownership, and a digest-bound integration receipt; deployment additionally requires the lifecycle's exact target-scoped authorization and joined release receipts; require every repository adapter to declare exactly one canonical integration method and its permitted topology before review, with method selection treated as policy and never inferred from branch shape, tree equivalence, or provider default
- Permit canonical local synchronization only when the local mirror is clean, exclusively owned, and proven to reach the fetched canonical remote frontier by fast-forward or exact tree-equivalence under a repository adapter; divergence, unexplained files, or an unverified remote projection blocks synchronization
- Treat a canonical remote advance as invalidating every unconsumed candidate and authorization bound to an earlier frontier; retire or reseal the affected run rather than retargeting it
- Bind a release candidate to the source target's exact canonical frontier plus the exact **declared dependency pins** — each an exact fetched, protected-check-verified ancestor of its dependency's canonical remote frontier, with the binding mode recorded — never to a dependency's live canonical tip; a dependency advance does not invalidate a candidate whose pins are unchanged (only a source-frontier advance or pin change does), concurrent devices coordinate through the target-and-candidate idempotency key and one fenced controller by advancing or consuming pins through protected integration, and coupling a candidate to a moving dependency tip is a `dependency-tip-candidate-coupling` finding
- Require a deterministic global evaluator to report enrolled-target coverage, control adapter identity, policy revision, and a zero/non-zero result; missing enrollment, an unresolved exception, or a nonconforming target blocks release for that target without granting authority over unrelated targets
This rule is adaptive only in its adapter and evidence scale. It does not require a shared repository host, branch convention, deployment provider, or release cadence, and it never lets a smaller change bypass the control boundary.
## Dependency-Ordered Integration
The separately loadable [Dependency-Ordered Integration Module](./adlc-integration-order.md) owns the complete reusable protocol — Integration Unit and Frontier identity, unit states, the acyclic dependency graph and deterministic disjoint waves, source-owner-before-consumer order, delta-only materialization, runtime convergence, and release-frontier sealing with `integration-order-cycle`, `integration-before-dependency`, and `stale-candidate-frontier`. This section owns only the execution-seam directives below.
**Directives**:
- Require the publication and protected-integration boundary to preserve one current revision authority per path; if two independent units can publish different bytes for the same path, the boundary is invalid until ownership is serialized or one unit is retired
- Let each repository profile close its declared history-shaping choice before review. A squash-only repository profile may merge the current protected canonical remote frontier into the owned task lane to refresh a candidate without rewriting shared history, while rejecting canonical-frontier rebases, merge-commit integration, and every non-squash integration method so the canonical frontier stays linear. A canonical merge commit is valid only when the repository adapter explicitly declares and supports the `merge-commit` integration method; require that adapter's Integration Receipt to bind the source head and tree, exact protected base, declared integration method, resulting canonical revision and tree, named checks, authorization evidence, and canonical attribution block, with topology conforming to the declared method so squash produces its declared one-parent result while a canonical merge commit requires the adapter support above
- Require every review-request or equivalent protected-integration record to be rendered from the repository-owned template, to bind the current canonical base revision at creation or update time, and to declare a scope token exactly equal to the admitted semantic scope; when a branch-segment projection exists, that scope token must equal the projected branch-scope segment as well; require the protected integration adapter to emit exactly one canonical attribution trailer block for the resulting integration commit, and forbid concatenating authored trailer blocks during squash or merge-message projection
- When a commit push succeeds but the review-ready boundary fails closed because a cloud verifier momentarily resolves a different protected-review head, solve that drift only in the authority-owning source module by revalidating the unchanged claim, review-request, and intended reviewed head, then rerunning the same bounded verifier-and-transition path; downstream fence rewrites, projection patches, synthetic rebases, or alternate transition selection are forbidden
- Resolve protected-integration authorization from the target's explicit current policy: require eligible independent approval when the policy requires it, or authenticated integration authorization from a policy-permitted authority when the required approval count is zero. Bind the authorization mode, authority identity, immutable review-record locator, exact candidate revision, policy revision, named-check results, decision time, and resulting canonical revision in the Integration Receipt; never represent integration authorization as approval, and return `review-required` when no eligible policy path is available. Advance the frontier only after the resulting protected revision passes its exact-canonical checks; a green task head alone is `canonical-frontier-unverified`. When a declared history-shaping method maps that reviewed candidate to a distinct canonical revision, a topology-bound exact-canonical Integration Receipt may substitute only for an absent or still nonterminal duplicate post-integration canonical-source run. Bind the repository adapter and policy revision; immutable closed review record; reviewed or protected-refreshed candidate revision and tree; protected base revision and tree; resulting canonical revision and tree; declared integration method and exact parent list; integration controller; deferred automatic-integration requester, method, title, and body; actual merger identity and merge time; collaboration claim, review transition, integration receipt, terminal retirement, ledger revision and digest, and operation identity; newest terminal source run, suite, and check chain for the exact candidate plus any declared protected-refresh rollup and remote collaboration-check identity and projection; and a fresh exact read of required-check context, evaluator application, and strictness policy. For every method, require the canonical tree to equal the adapter-declared deterministic transformation of the exact protected base tree plus the admitted reviewed delta; for squash, additionally require parents exactly `[protected base]` and the candidate tree to equal the canonical tree. Associate evidence only through the provider-neutral functional event class `review-record-closed` or `operation-dispatch`; isolate every concrete wire-event mapping in a replaceable reference adapter outside this universal contract, and never infer association from inferred or non-authoritative review association metadata. The newest terminal failure for the same canonical source invalidates the receipt and requires source repair. Keep provider observation read-only and non-mutating and forbid this proof path from synthesizing, updating, rolling up, cancelling, or otherwise mutating checks
- Materialize the declared locked dependency closure inside each isolated lane; retry only the same fenced operation after an environment-only bootstrap
## Atomic Lane Convergence
One atomic top-level convergence controller owns a logical work unit from observed inventory to terminal closure. Its externally stable contract remains provider-, repository-, branch-, workspace-, and deployment-agnostic, with replaceable internal phase adapters that never become separately authorized top-level controllers. The separately loadable [Proportionate Closeout Module](./adlc-proportionate-closeout.md) owns requested-outcome selection, the source-integrated fast path, immutable evidence reuse, and `integrated-retained`; this section retains convergence, preservation, authority, and no-discard invariants.
```
Convergence = stable plan identity + bounded effect authorization + atomic authority continuation + minimal active set + terminal receipt
Stable Plan Identity = intended effect class + exact subject set + immutable value/policy identities; observational noise excluded
```
**Directives**:
- Isolation is a safety boundary, not a retention policy: observe every claim, value-bearing revision, workspace, ref, review record, recovery object, and canonical frontier once per phase, then classify each logical unit as `keep`, `port`, `drop`, or `ambiguous`; derive the minimal active set from evidence, never from a preset count, and permit at most one mutation-capable projection, including at most one mutation-capable workspace projection, per current authority
- Keep Stable Plan Identity unchanged across harmless observation-time, remaining-lease, unrelated-ledger-head, provider-ordering, and retry-counter movement; reseal only when the intended effect class, exact subject set, immutable value, policy, authority, or safety proof changes
- Consume one exact Operator authorization for its sealed bounded effect envelope and every idempotent same-effect continuation inside that run; require new authorization only when the effect class, subject set, destructive reach, or externally visible consequence expands
- Retain or renew current authority throughout an authorized run, and perform successor creation plus task-bound authority continuation in one atomic transition and receipt; a recovery that leaves a valid successor but stale task binding is incomplete
- Normalize provider-public device and session identifiers and their private local labels through one owner-identity adapter before exact-subject comparison. A digest-prefixed provider identity is not drift merely because the local projection retains the raw label; a genuinely different normalized identity remains a blocker
- Make cloud checks stage-aware: an exact current claim joined to its open draft review is `cloud-authority-pending-review`, not a generic failure; review requires the exact current claim, integration requires the exact reviewed claim, and expiry, counter, fence, claim, review, base, head, scope, or normalized-owner drift fails closed. Diagnostics must name the expected stage, observed state, claim and review identifiers, transition and heartbeat counters, expiry, and typed reason
- Classify file delta and unique history separately because squash tree equivalence or zero file diff alone does not prove that unique value-bearing history is disposable; route value-bearing change through the protected review and integration adapter, and preserve all other value in a verified immutable recovery object before retirement; make adapters adaptive to observed inventory so absent projections are `not-applicable`, an integrated zero-delta unit closes without a synthetic merge, and disjoint work continues independently without blocking unrelated disjoint work, while functional identities, typed ports, and receipts remain universal as mechanisms vary
- Derive retirement only through `retire(claim)` after protected canonical inclusion of every value-bearing unique commit or verified immutable recovery: retain immutable audit identities or recovery locators only as archived and explicitly non-authoritative; keep coordination state in its authoritative metadata or ledger projection, forbid coordination-only content revisions, synthetic rebases, or empty commits, and give recovery retirement separate irreversible authority
- Forbid unrecoverable discard. Treat worktree-registration pruning, remote-tracking-ref pruning, local or remote branch deletion, and unreachable-object pruning as four separate effects with separate evidence and authority; ordinary cleanup may remove only an eligible projection without force, prune only stale worktree-registration and remote-tracking metadata, and may not infer branch-deletion or object-pruning authority. If recovery produces another projection-only blocker for the same intended effect, stop, preserve value, and report `unresumable-run`, while another top-level recovery controller reports `duplicate-release-controller`
- Emit one terminal receipt binding plan and authorization identities, canonical remote/local revisions, zero file delta, final minimal inventory, removed and retained projections, recovery locators, untouched out-of-scope work, and every adapter effect; closure requires the canonical local ref equals the canonical remote ref and no requested effect remains pending
## End-to-End Release Lifecycle Protocol
The separately loadable [End-to-End Production Release Lifecycle Module](./adlc-production-release-lifecycle.md) owns the complete reusable protocol only when sealed intent includes delivery or publication; source integration alone neither loads nor invokes it. This section owns its mandatory execution seam.
**Reference implementation:** [Agentic OS runtime rules](https://github.com/huijoohwee/agentic-os/blob/main/docs/adlc-runtime-rules.md) bind this portable contract to one repository profile; they do not replace or extend universal lifecycle semantics.
**Directives**:
- Treat protected integration as Integration Receipt authority only; it never creates forward-deployment authority
- Seal one immutable candidate from the exact final Release Frontier, including source, transitive dependencies, policy, schema, catalog, generated projections, state contract, target, review, artifact, manifest, and rollback identities
- Require a current Runtime Review Receipt before prompting and a separate authenticated human decision for the exact candidate and target before deployment; fence one canonical release-owner checkout per repository to the exact protected review revision until the interaction terminates or the run is retired, and treat branch, purpose, or local-ref drift as invalidating prompt readiness until reattachment, refetch, and revalidation
- Require terminal authorization automation to follow a sequential prompt handshake: capture the exact candidate-bound reply emitted by the prompt formatter, wait for the live input prompt, then send that exact reply; precomputed, reordered, promptless, or partially matched input creates no authorization evidence
- Keep interaction, authority, deployment, state reconciliation, verification, publication, rollback, and cleanup as replaceable typed adapter ports; invalidate the affected receipt chain on identity movement, and cancel or retire stale unapproved runs rather than retargeting, rebuilding, or reusing authorization
- Require rollback to bind its own exact owner-approved recovery target and current authority, then verify the resulting runtime; source reset and workspace cleanup do not substitute for rollback evidence
- Verify immutable deployment identity, authoritative state readback, public transports, browser behavior, and client-cache convergence as separate claims where the target profile requires them
- Publish mirrors only after the Live Verification Receipt exists; remove only clean, integrated, completion-proven task lanes, preserve unrelated work, and require the repository-owned deterministic evaluator to exit zero only for a joined terminal receipt chain
## Runtime Readiness Enforcement
Runtime readiness is a derived claim over one immutable execution input and its joined evidence; never infer it from document status, source existence, review labels, or delivery state. The separately loadable [Behavioral Conformance Runtime Module](./adlc-conformance-runtime.md) owns the stage-gate evidence and receipt contract; the [Repository Runtime Readiness Module](./adlc-repository-runtime-readiness.md) owns the bounded local-first repository audit profile.
- Require typed inputs and outputs, bounded orchestration, independent evaluation, named checks with recorded results, cost and fallback evidence, and closed mutation and deployment gates before deriving `runtime-ready`
- Bind one immutable source revision and its complete dependency closure; drift invalidates the claim and returns the affected unit to `blocked`
- Keep source validation, canonical runtime, protected integration, and deployed proof as separate claims; forbid one green layer from promoting another
- Keep scoped authoring admission, runtime readiness, and lifecycle readiness as independent results; never turn preserved disjoint work or an occupied runtime into a false global verdict
- Emit `runtime-readiness-unproven` at `blocker` severity when a required receipt, join, budget, check, evaluator, dependency, or boundary proof is absent or stale
- Require repository-owned stage gates to consume operation-derived evidence and emit digest-bound receipts for admission, review, integration, runtime, candidate, authorization, deployment, and publication; expose a deterministic evaluator command that exits zero only when every required proof joins, and forbid `npx`, `latest`, or dynamic resolution from creating policy identity, gate authority, or runtime-readiness proof
## Execution Conformance Findings
Version 3.0.0 adds, renames, and retires no finding names. The **execution-domain** half of the conformance vocabulary. The recording contract, severity assignment, deduplication key, ordering, and determinism requirements are the authoring set's and are reused unchanged; only the type enumeration is extended here.
| Rule family | Finding Type | Severity |
|---|---|---|
| Role independence | `self-graded-verdict` | `blocker` |
| Role independence | `unnamed-evaluator` | `blocker` |
| Specification bridge | `ungrounded-task` | `major` |
| Specification bridge | `unexecuted-condition` | `major` |
| Task model | `task-cycle` | `blocker` |
| Task model | `concurrent-write-conflict` | `major` |
| Task model | `parallel-scope-collision` | `blocker` |
| Task model | `stale-collaboration-fence` | `blocker` |
| Task model | `delivery-authority-unjoined` | `blocker` |
| Scoped lane admission | `canonical-base-drift` | `blocker` |
| Scoped lane admission | `scope-admission-collision` | `blocker` |
| Scoped lane admission | `unattributed-lane-ambiguity` | `blocker` |
| Scoped lane admission | `admission-snapshot-stale` | `blocker` |
| Scoped lane admission | `unsafe-candidate-target` | `blocker` |
| Scoped lane admission | `local-only-cross-device-lease` | `blocker` |
| Scoped lane admission | `collateral-lane-mutation` | `blocker` |
| Scoped lane admission | `admission-runtime-conflation` | `major` |
| Scoped lane admission | `candidate-lane-orphaned` | `major` |
| Global release control | `canonical-control-bypass` | `blocker` |
| Lane convergence | `redundant-active-projection` | `major` |
| Lane convergence | `terminal-lane-residual` | `major` |
| Lane convergence | `coordination-revision-churn` | `minor` |
| Task model | `state-without-reason` | `minor` |
| Task model | `oversized-task` | `minor` |
| Task model | `ranking-rationale-absent` | `major` |
| Task model | `orchestration-estimate-unfounded` | `major` |
| Execution contract | `unsurfaced-result` | `major` |
| Execution contract | `unenumerated-change` | `minor` |
| Tool permission | `self-escalated-capability` | `blocker` |
| Tool permission | `out-of-scope-write` | `major` |
| Tool permission | `ungated-irreversible-operation` | `blocker` |
| Budgets | `unbounded-task` | `blocker` |
| Budgets | `budget-raised-under-pressure` | `major` |
| Budgets | `unrecorded-consumption` | `minor` |
| Verification | `fix-without-witness` | `major` |
| Verification | `unproven-property` | `major` |
| Verification | `evidence-without-run` | `blocker` |
| Recovery | `unresumable-run` | `major` |
| Human gates | `assumed-operator-decision` | `blocker` |
| Human gates | `avoidable-operator-interruption` | `major` |
| Autonomous continuation | `autonomous-continuation-stalled` | `major` |
| Autonomous continuation | `decision-drift-unreported` | `blocker` |
| Release lifecycle | `unreviewed-release-candidate` | `blocker` |
| Release lifecycle | `dependency-closure-drift` | `blocker` |
| Release lifecycle | `authorization-evidence-unjoined` | `blocker` |
| Release lifecycle | `authorization-interaction-unjoined` | `blocker` |
| Release lifecycle | `duplicate-release-controller` | `blocker` |
| Release lifecycle | `production-authorization-drift` | `blocker` |
| Release lifecycle | `post-authorization-rebuild` | `blocker` |
| Release lifecycle | `state-reconciliation-unverified` | `blocker` |
| Release lifecycle | `immutable-origin-unverified` | `blocker` |
| Release lifecycle | `public-route-unverified` | `blocker` |
| Release lifecycle | `client-cache-convergence-unverified` | `blocker` |
| Release lifecycle | `publication-before-live-verification` | `blocker` |
| Release lifecycle | `cleanup-ownership-unproven` | `blocker` |
| Integration order | `integration-order-cycle` | `blocker` |
| Integration order | `integration-before-dependency` | `blocker` |
| Integration order | `canonical-frontier-unverified` | `blocker` |
| Integration order | `duplicate-change-reintegrated` | `major` |
| Integration order | `stale-candidate-frontier` | `blocker` |
| Release lifecycle | `dependency-tip-candidate-coupling` | `major` |
| Runtime readiness | `runtime-readiness-unproven` | `blocker` |
| Specification chain | `undesigned-criterion` | `major` |
| Specification chain | `ungrounded-design-element` | `minor` |
| Specification chain | `requirement-introduced-downstream` | `blocker` |
| Specification chain | `stale-downstream-artifact` | `major` |
| Specification chain | `phase-advanced-without-approval` | `blocker` |
| Specification chain | `seam-elided` | `blocker` |
| Artifact continuity | `unjoined-directive` | `major` |
| Artifact continuity | `ungrounded-rao-step` | `major` |
| Artifact continuity | `non-atomic-action` | `major` |
| Artifact continuity | `unevidenced-outcome` | `blocker` |
| Artifact continuity | `stale-continuity-join` | `major` |
| Artifact continuity | `history-rewritten` | `blocker` |
| Upstream admission | `upstream-source-unadmitted` | `blocker` |
| Upstream admission | `upstream-owner-ambiguous` | `blocker` |
| Upstream admission | `upstream-wait-unbounded` | `blocker` |
| Upstream admission | `upstream-projection-premature` | `blocker` |
| Upstream admission | `upstream-evidence-stale` | `blocker` |
| Upstream admission | `upstream-fallback-invalid` | `major` |
| Upstream admission | `upstream-plan-overblocked` | `major` |
**Directives**:
- Treat this enumeration as the single source of truth for execution-domain finding names; forbid redefining any authoring-domain type here
- Anchor each finding to this set's stable Rule ID and exact rule text; the authoring set owns only its `PAG` IDs. Report counts per the [verification companion](./prd-tad-adr-mvp-gtm-verification.md)'s zero-count rule
- Forbid a type in this enumeration with no rule in this set that can raise it
## Execution Load Budget

**Artifact-bearing directives**:
- `execution-load-budget#1` Load only the sections for the current stage and triggered add-ons, under a fixed always-load byte cap; count that cost in the run total — `cid-budget-exceeded`
## Rapid MVP Sprint Profile

The optional [sprint profile](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md) may collapse phases but never an obligation.
## Validation Checklist
**Pre-Execution**:
- [ ] **Frontmatter present** with baseline and conformance keys; `owner` declared; `local_rung` and `delivered_rung` separate
- [ ] **Specification baselined and codebase-grounded** with zero open `blocker` findings in the authoring domain; every non-native input has a current Codebase Grounding Record and no unresolved material current-state claim supports baseline, execution, or readiness
- [ ] **Evaluator mechanism named** and demonstrably distinct from the Implementer
- [ ] **Every task traced** to at least one VCC; every VCC covered by at least one task; bridge coverage ratio reported
- [ ] **Dependency graph acyclic**; waves contain no two tasks writing the same artifact
- [ ] **Competing-candidate ranking recorded**: any wave admitting more than one ready candidate for the same budget carries a constraint-satisfaction, outranking, and argumentation trail
- [ ] **Orchestration completion-time estimate grounded and current**: the dependency-closed outcome WBS, critical path under evidenced concurrency and capacity, overhead, external waits, verification, rework, contingency, range, confidence, assumptions, and every evidence-triggered reforecast are recorded
- [ ] **Collaboration identity complete when concurrent mutation applies**; authoritative future write scopes, distinct lanes, and exact fences are present without path inference; current local leases are required only for local mutation-capable projections
- [ ] **No live overlapping remote claim exists for the declared scope**; any overlap is resolved upstream through an accepted release, handoff, or reclaim before local mutation, and review state, lease expiry, mergeability, or canonical advancement do not count as release authority
- [ ] **Claim conflict resolution is semantic and dynamic**; the physical ledger head is not treated as a global lock, unchanged conflict sets may re-parent within a declared retry bound, and changed or unknowable relevant evidence returns a typed fail-closed outcome without mutating existing lanes
- [ ] **When additive concurrent authoring is requested, scoped lane admitted and preserved**; joined receipts bind exact source/scope, cloud/local/shared-state digests, target/atomic result, final active claim evidence, zero candidate-caused collateral mutation, `authoringAdmission: admitted`, and claim-plus-local-lease revalidation at first consumption
- [ ] **Reviewed delivery authority is exact when protected integration applies**; one current `delivery-authorized` receipt binds the unchanged reviewed revision, scope, claim, lease epoch, fence, ledger revision, and review/check evidence without reopening authoring or granting deployment authority
- [ ] **All four budgets stated** per task, with a circuit-breaker condition
- [ ] **Capability grants stated** per task at the narrowest sufficient class; write scope declared
- [ ] **Named check stated** per task before dispatch
- [ ] **Property obligations identified** per stated correctness property, with class named

**Per-Task** — verify these facts from existing receipts.
- [ ] Named result covers required checks and affected behavior. Reused evidence matches immutable inputs.
- [ ] Changed artifacts, including incidental edits, consumption against the four bounds and terminal reasons are recorded.
- [ ] The independent Evaluator issued the verdict. Each satisfied VCC links to a result and surface.
- [ ] Diagram checks include node, edge, cluster and zero-cost fields where applicable.
- [ ] Each transition records the responsible role.
**Post-Run** — evaluate only obligations triggered by the sealed closeout outcome and record every other row as `not-applicable`:
- [ ] **Runtime readiness derived** by the deterministic evaluator from one immutable input and joined, layer-specific proof; every missing or stale obligation fails closed
- [ ] **Every task in a terminal state**; no task left `in-progress`
- [ ] **Every `failed`, `blocked`, and `abandoned` task carries a reason**
- [ ] **Rungs re-derived** from the emitted Evidence References; no rung authored by hand
- [ ] **Finding set emitted** across both domains, deduplicated, ordered, with zero counts reported
- [ ] **Finding set compared** to the prior run; any new `blocker` treated as a regression
- [ ] **Run state persisted** such that an independent reader can reconstruct the run
- [ ] **Per-run consumption compared** to the specification's token budget
- [ ] **Autonomous continuation economical**: every safe in-scope dependency-ready step continued without avoidable Operator interruption; machine tokens and idempotent continuations were carried internally, and each actual prompt maps to one unresolved semantic decision
- [ ] **No boundary crossed**: every task ran in the `authoring` lane; every Deploy Boundary still reads `closed` absent an Operator instruction
- [ ] **Integration order closed**: every unit is terminal, dependencies preceded consumers, no equivalent or superseded unit was re-merged, and exact-canonical checks advanced each frontier
- [ ] **Protected review metadata exact**: the repository-owned review-request template is instantiated, the current canonical base revision is recorded, and the declared scope token equals the admitted semantic scope and any projected branch-scope segment
- [ ] **Runtime and release frontiers agree**: every runtime-impacting unit converged before candidate sealing, and the candidate binds the final dependency closure
- [ ] **Authorization prompt runtime-ready**: candidate, source, release run, and controlled review surface are revalidated from the current Runtime Review Receipt; the configured interaction adapter's identity, revision, and evidence are recorded, and the prompt presents the exact decision and consequence
- [ ] **Canonical release owner stable**: from candidate sealing through authorization interaction, one canonical release-owner checkout stays on the exact protected revision used for review; any branch flip or local-ref drift retires or blocks the run until the owner is restored and the receipt chain is refreshed
- [ ] **Receipt chain joined**: Integration, Runtime Review, Candidate, Authorization Interaction, Human Authorization, Deployment, State Reconciliation, Live Verification, Publication, and Rollback receipts join by exact digest where each stage applies
- [ ] **Overlapping work preserved**: every pre-existing non-canonical work item is content-bound and accounted for; overlapping items remain retained with recovery handles, while any restored disjoint item matches its captured state exactly
- [ ] **Atomic convergence closed**: one stable plan and bounded effect authorization own the exact keep / port / drop inventory; authority continuation is atomic, no coordination-only content revision or projection-only recovery blocker remains, and every adapter effect joins the terminal receipt
- [ ] **When scoped lane admission applies, admission preservation closed**: the candidate leaves every existing lane untouched; each peer is unchanged or advances only through separately proven current disjoint authority and a joined typed peer-operation receipt
- [ ] **Candidate closure exact**: canonical source, all transitive dependencies, policy, target, review, artifact, manifest, and candidate digests agree
- [ ] **Human authorization exact**: the interaction receipt proves the configured transport, declared dependencies, exact challenge response, and authenticated actor; the authority adapter records the same human decision for that candidate and target
- [ ] **Terminal prompt handshake exact**: terminal automation captures the printed exact reply, waits for the live prompt, and only then submits that reply; missing challenge capture, missing prompt readiness, or out-of-order input blocks authorization
- [ ] **Controller singular and idempotent**: one target-scoped controller owns deployment; duplicate dispatch resolves to the same result or fails closed
- [ ] **No drift or rebuild**: current evidence still matches the authorized candidate byte-for-byte; otherwise authorization is invalid and forward deployment remains blocked
- [ ] **State reconciled**: state changes are bounded and idempotent, direct readback matches expected counts and content, and code and state rollback dispositions remain separate
- [ ] **Transports proven separately**: immutable origin, required public routes, authoritative state readback, browser behavior, client-cache convergence, and publication each carry their own evidence where applicable
- [ ] **Cleanup ownership proven**: only clean, integrated, completion-proven lanes were removed; active, parked, dirty, divergent, and unrelated work remains preserved
- [ ] **Minimal active set converged**: every non-canonical work unit and projection is classified as `keep`, `port`, `drop`, or `ambiguous`; each retained item has current evidenced purpose, every eligible terminal item has bounded cleanup evidence, and coordination-only state creates no avoidable content revision
- [ ] **Turn ends at canonical or parked state**: completed lane payload is absorbed into the protected canonical frontier and the canonical owner is cleanly parked there, or incomplete work is explicitly parked in its owned lane with canonical remaining clean
## Anti-Pattern Guards

[Execution Anti-Pattern Guards](./adlc-anti-pattern-guards.md) owns the pattern-to-correction map.
## Mantra Application

For an offline daily total, verify that only confirmed entries count after a reload. If the journal owner already proves the calculation, cite that result and pin its revision.
