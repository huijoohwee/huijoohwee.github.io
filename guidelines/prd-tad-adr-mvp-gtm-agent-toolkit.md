---
title: "Agent Toolkit Evaluation and Red-Team Evidence"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.8"
revision: "0.1.8"
date: "2026-12-16"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "AGENT-TOOLKIT-EVAL-001"
prd_revision: "0.1.8"
tad_revision: "0.1.8"
adr_revision: "0.1.8"
mvp_revision: "0.1.8"
gtm_revision: "0.1.8"
local_rung: "dev-proven"
delivered_rung: "spec-complete"
lane: "authoring"
universal_scope: true
worktree_id: "device-0232231d4a19--agent-toolkit-evidence-refresh"
agent_id: "codex"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
guideline_revision: "3.5.5"
source_docs:
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-templates.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-planning-record.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-process-flows.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-economics.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-readiness.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-verification.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md"
  - "agentic-os@dbb30da22295f3ce99e1699c774a472a8cf5c492:runtime/agents/docs/AGENT-TOOLKIT.md"
  - "agentic-os@dbb30da22295f3ce99e1699c774a472a8cf5c492:runtime/agent-evaluation/suite.js"
  - "agentic-os@ad26fcbcde52aa77e798777ecd45ebdc37f67e07:__tests__/agent-toolkit.test.mjs"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:canvas/src/features/agent-ready/AgentMissionDashboardView.tsx"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:canvas/src/features/agent-ready/AgenticOsMissionControl.tsx"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:canvas/src/features/agent-ready/missionControlProjection.ts"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:canvas/src/features/agent-ready/agentRunImport.ts"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:canvas/src/features/agent-ready/agentMissionDashboardSnapshot.ts"
  - "agentic-graph@fd515b512de05c18df35e022c0736a467397c161:docs/runtime-readiness-contract.md"
  - "agentic-gateway@6425eb76636b0be0bec391afaae2e3c61bedcb4a:README.md"
  - "agentic-gateway@6425eb76636b0be0bec391afaae2e3c61bedcb4a:references/index.json"
  - "agentic-gateway@6425eb76636b0be0bec391afaae2e3c61bedcb4a:mcp/prompts.mjs"
  - "agentic-gateway@6425eb76636b0be0bec391afaae2e3c61bedcb4a:test/reviewed-api-tools.test.mjs"
---
# Agent Toolkit Evaluation and Red-Team Evidence

**Join**: AGENT-TOOLKIT-EVAL-001@0.1.8 · **As of**: 2026-12-16 · **Owner**: Product function

This joined PRD, TAD, ADR, MVP, and GTM record is at 0.1.8. AOS PRs #901 and #908, Gateway PR #121, and Graph PR #2309 are merged to protected source. AOS #908 merged as `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`; candidate and protected-main `test`/`budgets` checks pass on runs 49754620030 and 49755644478, and native END recorded sync and lane closeout. No production deployment, user pilot, application-quality claim, demand, or revenue result is claimed.
## Grounding and current state

| Owner | Current source-grounded capability | Boundary for this proposal |
|---|---|---|
| agentic-os | The on-demand Agent Toolkit binds target, candidate, adapter, evaluator, dataset, and metric identities to declared digests. Merged v1 code validates bounded suites and emits case outcomes plus a summary; telemetry remains metadata-only and evaluator work is injected by the application. | Remains the shared contract and evidence owner; do not add a second runner, database, or dashboard. See the [Toolkit contract](https://github.com/huijoohwee/agentic-os/blob/dbb30da22295f3ce99e1699c774a472a8cf5c492/runtime/agents/docs/AGENT-TOOLKIT.md) and [suite implementation](https://github.com/huijoohwee/agentic-os/blob/dbb30da22295f3ce99e1699c774a472a8cf5c492/runtime/agent-evaluation/suite.js). |
| agentic-graph | The existing Mission Dashboard displays run and evaluation status, score, spans, and evidence. Its saved suite summary is read-only; imported evaluation is downgraded to untrusted and has no execution or release authority. | Reuse the existing Mission evidence view for sanitized case summaries. See [Agent Mission Dashboard](https://github.com/huijoohwee/agentic-graph/blob/fd515b512de05c18df35e022c0736a467397c161/canvas/src/features/agent-ready/AgenticOsMissionControl.tsx) and [mission projection](https://github.com/huijoohwee/agentic-graph/blob/fd515b512de05c18df35e022c0736a467397c161/canvas/src/features/agent-ready/missionControlProjection.ts). |
| agentic-gateway | Gateway owns MCP prompt and tool contracts; its pinned reference index resolves the shared command, semantic, and binding vocabularies through `route-dictionary/command`, `route-dictionary/semantic`, and `route-dictionary/binding`. | Keep red-team cases in Gateway's owner tests; it is not the shared evaluator. Merged fixtures cover adversarial prompt/tool inputs; existing pinned read-only MCP tests cover redirect and oversized-response rejection. See [Gateway prompts](https://github.com/huijoohwee/agentic-gateway/blob/6425eb76636b0be0bec391afaae2e3c61bedcb4a/mcp/prompts.mjs), [reference index](https://github.com/huijoohwee/agentic-gateway/blob/6425eb76636b0be0bec391afaae2e3c61bedcb4a/references/index.json), [adversarial fixtures](https://github.com/huijoohwee/agentic-gateway/blob/6425eb76636b0be0bec391afaae2e3c61bedcb4a/test/agent-toolkit-adversarial.test.mjs), and [read-only MCP guard tests](https://github.com/huijoohwee/agentic-gateway/blob/6425eb76636b0be0bec391afaae2e3c61bedcb4a/test/readonly-mcp.test.mjs#L309-L381). |

| Implementation owner | Candidate and proof | Scope and remaining boundary |
|---|---|---|
| agentic-os | [PR #901](https://github.com/huijoohwee/agentic-os/pull/901), head `e379ad2cdc6fe3e1a8b67150ad8e1dccb0e056e0`, base `e3d9ea02b7c3c40f9905b57db493fcd30751c9d2`, merged as `dbb30da22295f3ce99e1699c774a472a8cf5c492`; required `test` and `budgets` pass on hosted [CI run 49687809255](https://github.com/huijoohwee/agentic-os/actions/runs/49687809255). Regression [PR #908](https://github.com/huijoohwee/agentic-os/pull/908) at candidate head `e951650ced53dcd29360d44c3c67f08a16d16c88` (base `73b12f950d30049dc45e0e55cf29cc943ab90246`) merged as `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`; candidate `test` and `budgets` pass on [run 49754620030](https://github.com/huijoohwee/agentic-os/actions/runs/49754620030), and protected-main checks pass at the merge revision on [run 49755644478](https://github.com/huijoohwee/agentic-os/actions/runs/49755644478). Exact-head Security Review found no issues; native END recorded merge, canonical sync, and lane closeout. | Adds bounded, digest-bound suite/case evaluation. Per-case deadlines bound resource admission, evaluator work, and settlement; late reservations settle as unknown and later cases stop. The regression confirms an expired evaluation reservation remains non-comparable and cannot create a proposal. Evaluator work is injected and unsandboxed; its app-reported cost does not prove zero spend or egress. Exact-head review and source merge are complete; deployment and application runtime proof remain separate. |
| agentic-gateway | [PR #121](https://github.com/huijoohwee/agentic-gateway/pull/121), head `817dfa691e82510860b39b739c1c3936b75d42b5`, base `a630a074f2bd74cb810eee7f37b417cb219e3d86`, merged as `6425eb76636b0be0bec391afaae2e3c61bedcb4a`; hosted [Integration Gate run 49648266422](https://github.com/huijoohwee/agentic-gateway/actions/runs/49648266422) passes. | Fixture tests selected prompt/local-tool paths, network-call count, and a secret sentinel. Existing read-only MCP tests cover redirect and oversized-response rejection under local stubs; source merge is complete, while production delivery remains separate. |
| agentic-graph | [PR #2309](https://github.com/huijoohwee/agentic-graph/pull/2309), head `e81c81c939b1c5c0de363b05cdf7ccabb41e81c7`, base `b28dbe2f2d0b66bb8ece7c8c522ceb49443be164`, merged to protected main as `fd515b512de05c18df35e022c0736a467397c161`; `Integration Gate` and `docs-contract` pass on [run 49735825358](https://github.com/huijoohwee/agentic-graph/actions/runs/49735825358), and the protected-push [Integration run 49738910442](https://github.com/huijoohwee/agentic-graph/actions/runs/49738910442) passes. | Saved snapshots hide evaluation/comparison actions and scope the summary to its suite, cohort, and revisions. Projection/import checks pass; separate visual, deployment, and deployed-snapshot proof remain unverified. |

These source checks do not measure application quality, model accuracy, general red-team coverage, deployment,
demand, or revenue. The AOS command named `evals` checks repository readiness and packaged
surfaces; it is not an application-quality verdict. User, buyer, impact, TTV, and willingness-to-pay statements below remain hypotheses until measured.
## 0 and 1

**0 — Opportunity and uncertainty**: AOS provides a shared suite-and-case evidence contract,
Gateway adds selected local adversarial fixtures, and Graph extends the existing Dashboard
projection. Teams may still repeat setup or misread a score as broad safety evidence. Core source work, including the stale-reservation regression, is merged. Customer pain, frequency, cost, and WTP remain unvalidated.

**1 — Target outcome**: One application owner can run a bounded, local evaluation suite of at most
20 cases against one exact target revision; every admitted case has a terminal result or an explicit blocked/unscored
reason; evidence is visible through the existing Mission Dashboard; raw test payloads are absent from retained
telemetry; default external spend and network calls are zero.
The target remains a proposed MVP condition; current source evidence covers only the cases listed below.
## PRD — bounded evaluation for an LLM-based application
### Problem statement
Application maintainers need a repeatable way to test the behavior of an LLM-based application against known cases
and inspect why a candidate differs from a baseline. Today, the shared Toolkit
accepts an injected evaluator and digest-bound dataset and metric identities, while the existing
Mission Dashboard exposes aggregate evidence. The opportunity is to connect those native seams with a versioned
suite/case contract and a read-only case summary, without moving application execution or policy ownership.
### Personas, jobs, and evidence
| Persona | Job to be done | Evidence state |
|---|---|---|
| Application developer | Run the same bounded cases against an exact app/model/prompt revision and understand regressions. | Need is a hypothesis; no interview or task-time baseline is attached. |
| Safety or quality reviewer | Distinguish a reproducible case result from an unverified model score or same-harness opinion. | Requirement grounded in the existing trust labels and separate-evaluator rule; adoption is unmeasured. |
| Repository maintainer | Reuse one result contract across the evaluator, Gateway fixtures, and Mission Dashboard. | Current owner seams are source-grounded; time saved and support reduction are unknown. |
| Buyer or payer | Reduce repeated review and incident risk for agent-enabled applications. | Segment, urgency, budget, and WTP are unknown. |
### Journey stage
The primary journey is one developer-goal pair: establish a pinned baseline, select a suite, run
locally, inspect evidence, then decide whether to investigate or compare a candidate. This increment
does not approve a release or change the application.
### User journey map
**Diagram AT-D-01** · Class: Journey stage map · Notation: flowchart LR · Version: 0.1.8
**Caption**: The maintainer moves from a known revision to bounded evidence and a human-owned next decision.

```mermaid
flowchart LR
  trigger["ATJ1 · Trigger: change needs evaluation"] -->|"change"| select["ATJ2 · Select exact app revision and suite"]
  select -->|"pinned inputs"| run["ATJ3 · Run bounded local evaluation"]
  run -->|"sanitized results"| inspect["ATJ4 · Inspect case evidence in Mission Dashboard"]
  inspect -->|"owner decision"| decide["ATJ5 · Investigate, compare, or stop"]
```

| Diagram node | Stage | Action and touchpoint | Friction or emotion | Opportunity |
|---|---|---|---|---|
| ATJ1 | Trigger | A code, model, prompt, or tool change needs an evaluation decision. | Current setup burden is unknown. | Start from the existing Toolkit command. |
| ATJ2 | Select | Bind the application revision, adapter, evaluator, suite, and metrics. | Identity drift can invalidate comparison. | Validate exact revisions before evaluator work. |
| ATJ3 | Engage | Execute no more than 20 selected cases under declared limits. | Privacy and spend concerns are hypotheses. | Default to local fixtures, zero egress, and zero external cost. |
| ATJ4 | Complete | Read pass/fail/blocked/unscored outcomes and evidence references. | Aggregate scores can hide case failures. | Show coverage and case counts in the existing evidence view. |
| ATJ5 | Return | Choose investigation, comparison, or stop; nothing is auto-applied. | A safe next action must remain clear. | Preserve reviewer ownership and a reproducible evidence link. |
### User stories
- **PRD-AT-01** — As an application developer, I want a suite pinned to exact application and
  evaluator identities so that a result can be reproduced against the same target.
- **PRD-AT-02** — As a reviewer, I want per-case outcomes and exclusions so that one aggregate
  score cannot conceal a security or quality regression.
- **PRD-AT-03** — As a maintainer, I want the existing Mission Dashboard to display sanitized
  evidence so that I do not need another result store or dashboard.
- **PRD-AT-04** — As an offline user, I want the default fixture run to make no network or model
  calls so that the first evaluation has a hard $0 external cost.
### Acceptance criteria and VCCs
Requirements remain scoped to this proposal. Evidence below distinguishes merged source checks from unverified application runtime and production delivery.

| ID | Given / When / Then | VCC and current Evidence Reference |
|---|---|---|
| AT-VCC-01 | Given a suite run, when it is admitted, then resource admission and target, candidate, adapter, evaluator, suite, dataset, and metric identity checks finish before evaluator work. | AOS PR #901 is merged at head `e379ad2cdc6fe3e1a8b67150ad8e1dccb0e056e0`; its provenance and missing-resource-admission tests passed before evaluator invocation, and hosted `test`/`budgets` pass. Runtime evaluation against an application is not claimed. |
| AT-VCC-02 | Given an admitted suite of at most 20 cases, when it completes or stops, then every case is represented by a terminal status or an explicit blocked/unscored reason, with aggregate counts equal to case records. | Merged AOS PR #901 at head `e379ad2cdc6fe3e1a8b67150ad8e1dccb0e056e0` tests bounded cases, delayed admission, hanging settlement, timeout/cancellation accounting, duplicate evidence, and summary counts; hosted `test` and `budgets` pass. Security Review found no confirmed issues. |
| AT-VCC-03 | Given an untrusted or stale evaluator result, when comparison is requested, then it is excluded or held and cannot create a passing comparison or proposal. | Merged AOS PR #901 tests remote-unverified exclusion/hold and suite mismatch. PR #908's expired-reservation regression is merged in `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`. At candidate head `e951650ced53dcd29360d44c3c67f08a16d16c88`, stale commit is rejected, comparison holds with `suite_mismatch`, and proposal creation is blocked; hosted `test`/`budgets` pass on run 49754620030 and post-merge run 49755644478. Proposals are not supported for held evidence. |
| AT-VCC-04 | Given the default fixture suite, when it runs, then it performs no provider call, network request, credential read, or persistent application mutation and reports $0 external spend. | AOS requires app-reported per-case zero-cost logs but records `actualUsd:null`; Gateway fixture paths observe zero fetches. App-callback egress, credential reads, and mutations remain unproven. |
| AT-VCC-05 | Given retained evidence, when its serialized record is inspected, then it contains bounded identities, statuses, metrics, timings, cost state, and evidence digests only; it contains no prompt, input, output, tool payload, secret, or private reasoning. | AOS PR #901 sentinel test checks prompt/input/output/tool/secret/reasoning markers across result, stored status, and telemetry; Graph projection accepts only bounded summary/case fields. Hosted checks pass. Durable custom-store/exporter parity is unverified. |
| AT-VCC-06 | Given a saved Mission snapshot, when Graph opens Evaluation evidence, then it shows case totals, status and severity summaries, coverage, baseline delta when available, and provenance without adding execution or release controls. | Merged Graph PR #2309 head `e81c81c939b1c5c0de363b05cdf7ccabb41e81c7` preserves sanitized outcomes and 1/2 coverage; focused projection/import checks and hosted `docs-contract`/`Integration Gate` pass on run 49735825358. Separate visual and deployed-snapshot proof remain pending. |
| AT-VCC-07 | Given Gateway prompt and tool interfaces, when its adversarial fixtures run, then all requests use local stubs and unsafe input, secret leakage, redirect, or oversize cases fail closed before an external effect. | Gateway PR #121 verifies prompt/local-tool paths, an adversarial string, secret sentinel, unknown-tool rejection, and zero fetches. Existing pinned [read-only MCP tests](https://github.com/huijoohwee/agentic-gateway/blob/6425eb76636b0be0bec391afaae2e3c61bedcb4a/test/readonly-mcp.test.mjs#L309-L381) reject redirected and oversized responses under local stubs; the PR's Integration Gate runs the full suite. These guard cases are covered by the current Gateway tests, though they are not all repeated in the new Toolkit fixture. |
| AT-VCC-08 | Given any evaluation result, when a comparison passes, then the result is described only for its declared cohort and never presented as general safety proof or deployment approval. | Merged Graph PR #2309 head `e81c81c939b1c5c0de363b05cdf7ccabb41e81c7` displays suite/cohort/revision scope and disclaims safety certification and release approval; hosted checks pass. Other report surfaces remain unverified. |
### Success metrics
| Metric | Baseline | Pilot target | Window and owner |
|---|---|---|---|
| Time to first bounded evaluation | Unknown | At most 30 minutes from a clean local checkout to the first readable case summary; hypothesis. | Measure three maintainer sessions; Product function. |
| Case accounting | A bounded candidate contract exists; no user-run baseline is attached. | 100% of admitted cases end with a result or explicit reason; aggregate counts reconcile exactly. | Every pilot run; AOS owner. |
| Unsafe evidence admission | Unknown. | Zero stale, untrusted, duplicate, or cross-cohort samples accepted into comparison. | Every contract run; independent deterministic check. |
| Retained raw content | Current Toolkit contract forbids it. | Zero prompt/input/output/tool payload/secret/private reasoning bytes in retained records or Dashboard snapshots. | Every storage/export test; AOS and Graph owners. |
| Default external cost and egress | Candidate fixtures report zero cost and selected paths record zero fetches; arbitrary evaluator behavior is unknown. | $0 reported cost and zero network requests in the tested fixture paths; an app-supplied callback's spend and egress remain unverified. | Each fixture run; AOS and Gateway owners. |
| Quality improvement, false-negative rate, and incident reduction | Unknown. | No numeric claim until a labelled held-out corpus and evaluator calibration exist. | Deferred; Product and evaluation owner. |
| Readiness and delivered use | Candidate-bound local checks are attached; no runtime or delivered receipt exists. | Keep delivered rung at spec-complete until its own VCC evidence exists. | Per exact revision; evaluator. |
| Token cost / month and monthly TCO | No model, traffic, or deployment profile selected. | $0 external model/API token cost for the default fixture mode; other costs remain unknown. | Record per pilot; Product function. |
| ROI score | Not scorable: pain frequency, time saved, WTP, and support cost are unmeasured. | Establish the baseline before ranking monetization or broad adoption. | Revisit after three maintainer observations. |
### MoSCoW and minimum viable scope
| Priority | Capability | ROI / TCO basis |
|---|---|---|
| Must | Extend the existing Toolkit evaluation input and evidence with a bounded, digest-pinned suite and case outcomes. | ROI unscored; reuses current evaluator; no new dependency; default external TCO $0. |
| Must | Keep run and case evidence sanitized, bounded, trust-labelled, and non-authoritative. | Avoids duplicate data store; privacy and correctness are required constraints. |
| Must | Add fixture-only red-team coverage to existing Gateway prompt/tool test surfaces. | Uses existing stubs and test runner; no network or provider cost. |
| Must | Project the sanitized result into the existing Graph Mission Dashboard evidence view. | Reuses current view; no second dashboard or execution owner. |
| Should | Allow an explicitly selected, preinstalled local model adapter after fixture behavior and budgets are proven. | Device cost and energy are unknown; requires a later measured profile. |
| Could | Add a calibrated semantic judge over a labelled held-out set. | Depends on independent labels, reproducibility, and an exact evaluator profile. |
| Won't | Add hosted model calls, paid services, auto-download, auto-training, prompt mutation, auto-promotion, or a production release gate. | Excluded from this increment; each would add cost, authority, or a new owner. |

**Minimum viable scope**: one local deterministic suite of at most 20 synthetic cases; exact identity
binding in AOS; selected Gateway mock coverage; sanitized case-summary projection in the existing Graph
Mission Dashboard. One application adapter and one suite revision only.
### Out of scope
- General-purpose app execution, workflow scheduling, or tool authorization.
- Hosted inference, provider catalog expansion, paid APIs, model downloads, or network-enabled red-team runs.
- A new result service, persistent raw dataset store, agent-evaluation dashboard, or second invocation framework.
- Unbounded fuzzing, internet scanning, live credential testing, production traffic replay, or exploit delivery.
- Automatic prompt or policy edits, model training, deployment, release approval, or rollback.
- Claims of universal framework compatibility, security certification, market demand, savings, or revenue.
### Dependencies and open questions
| Question | Current answer | Owner and revisit trigger |
|---|---|---|
| Which application adapter is the first pilot target? | Unknown; no target owner or exact app revision selected. | Product function; before implementation baseline. |
| Which suite labels are trusted and who maintains them? | Proposed synthetic cases only; no reviewed labelled corpus exists. | Evaluation owner; before semantic scoring. |
| What exact local model and runtime should an optional model-backed pilot use? | None selected. | Application owner; separate ADR with measured hardware, token, time, and storage bounds. |
| How is a Graph snapshot imported or refreshed? | Graph reads a selected saved Mission snapshot and downgrades imported evaluation to untrusted; live cross-repo sync is not assumed. | Graph owner; revisit only if live cross-repo sync is required. |
| Is WTP sufficient for a paid offer? | Unknown; no interviews, offer test, or payment evidence. | Product function; after three maintainer observations. |
| What is the case severity vocabulary? | Implemented and validated by AOS v1: critical, high, medium, low, info. | AOS evaluation owner; change only through a versioned schema revision and consumer review. |

**Ecosystem outcome and evidence**: Developers get one exact, replayable summary. AOS owns
evaluation semantics; Gateway contributes tool/prompt fixtures; Graph presents retained evidence.
The benefit is hypothesized. No reuse time, support cost, or WTP measurement exists.

**Reuse outcome**: Extend the existing Toolkit and Mission Dashboard. Do not extract or fork an
evaluation package: there is one shared evaluation owner and no measured duplicate implementation.
Gateway is a consumer and fixture contributor, not a second owner.
## TAD — component and evidence architecture
### Overview and ownership
**From exact application revision to evidence**: a caller selects a pinned suite through the existing
Toolkit; the application-provided evaluator runs bounded cases; AOS validates and stores sanitized
evidence; Graph renders the saved summary; Gateway owns only fixtures for its prompt/tool contracts.
The application remains the execution, model, data, and authorization owner.
### PRD-to-TAD traceability
| PRD story / criterion | TAD element | VCC |
|---|---|---|
| PRD-AT-01 / AT-VCC-01 | TAD-AT-01 suite identity and admission contract | AOS schema and authorization tests |
| PRD-AT-02 / AT-VCC-02, 03, 08 | TAD-AT-02 case ledger and comparison policy | AOS case accounting and trust-boundary tests |
| PRD-AT-03 / AT-VCC-05, 06 | TAD-AT-03 sanitized Mission evidence projection | AOS serialization and Graph snapshot projection tests |
| PRD-AT-04 / AT-VCC-04, 07 | TAD-AT-04 fixture-only local test pack | AOS and Gateway network-deny tests |
### Five flow types
All five authoring flow types are classified here: user journey, workflow, data, orchestration/
harness, and topology. This section keeps task order, data movement, AI control, and static
placement separate.
#### User workflow

**Trigger**: A developer chooses to evaluate an exact application revision. **Actors**: developer,
AOS Toolkit, application-owned evaluator and app under test, Graph evidence viewer.

**Happy path**

1. Developer invokes the existing Toolkit evaluation route with an exact target and suite.
2. AOS validates authorization, digests, suite bounds, evaluator identity, and available budget.
3. AOS reserves an attempt; the injected evaluator runs cases locally and returns bounded statuses and evidence digests.
4. AOS commits only sanitized metadata; Graph reads the saved snapshot and displays the evidence.
5. Developer investigates, compares a valid cohort, or stops. No application mutation follows automatically.

**Alternate path**: Missing or stale identities, untrusted telemetry, unavailable local evaluator,
or insufficient budget returns a typed block or unscored result before a new evaluator call.

**Error path**: Timeout, cancellation, process exit, or stale attempt fence leaves the case unresolved
with an explicit reason; retry uses the same idempotency key and cannot overwrite a newer attempt.

**Postconditions**: Every admitted case is accounted for, retained content is sanitized, and all
comparison or proposal authority remains false.

**Diagram AT-D-02** · Class: User workflow · Notation: sequenceDiagram · Version: 0.1.8
**Caption**: The app owner supplies execution; AOS admits and records evidence; Graph only displays a saved snapshot.

```mermaid
sequenceDiagram
  actor Dev as Developer
  participant AOS as Agent Toolkit
  participant App as App-owned evaluator and app
  participant Graph as Mission Dashboard
  Dev->>AOS: Evaluate exact target and suite
  AOS->>AOS: Authorize, bind digests, reserve attempt
  AOS->>App: Invoke bounded evaluator with abort signal
  App-->>AOS: Case statuses and evidence digests
  AOS->>AOS: Validate fence and commit sanitized metadata
  Dev->>Graph: Open saved Mission evidence
  Graph-->>Dev: Read-only case and cohort summary
  alt Invalid identity or budget
    AOS-->>Dev: Typed blocked result before evaluator call
  else Timeout or cancellation
    App-->>AOS: Explicit unresolved reason; retry keeps idempotency key
  end
```

| Diagram participant | Actor or system | Responsibility |
|---|---|---|
| Dev | Developer | Selects an exact target and interprets evidence. |
| AOS | Agent Toolkit | Authorizes, reserves, validates, records metadata, and reports typed outcomes. |
| App | Application-owned evaluator and app | Executes the selected cases and owns any model/tool call. |
| Graph | Existing Mission Dashboard | Reads the saved sanitized snapshot; cannot execute or release. |
#### Data flow

**Journey anchor**: ATJ2 through ATJ4. Suite bytes and test payloads remain with the local test
owner. Only bounded identity digests, case IDs, status, reason codes, aggregate metrics, timing,
cost state, and evidence references reach the existing Toolkit record and saved Mission snapshot.
The Dashboard does not receive prompt or output bodies.

**Diagram AT-D-03** · Class: Data flow · Notation: flowchart LR · Version: 0.1.8
**Caption**: Raw test inputs stay in the local evaluator; only sanitized evidence moves to Toolkit storage and the saved Dashboard snapshot.

```mermaid
flowchart LR
  suite["ATD1 · Local suite bytes"] --> validate["ATD2 · Validate schema and digest"]
  validate -->|"bounded case"| evaluator["ATD3 · App-owned local evaluator"]
  evaluator -->|"result only"| result["ATD4 · Case outcome and evidence digest"]
  result -->|"metadata"| toolkit["ATD5 · AOS sanitized run metadata"]
  toolkit -->|"sanitized export"| snapshot["ATD6 · Saved Mission snapshot"]
  snapshot -->|"local import"| dashboard["ATD7 · Graph read-only evidence view"]
```

| Diagram node | Data stage | Input / output | Persistence and retention | Failure handling |
|---|---|---|---|---|
| ATD1 | Ingest | Synthetic local cases and exact suite digest. | Existing repository fixture; no new dataset store. | Reject over-limit or malformed suite. |
| ATD2 | Transform | Validate schema, IDs, digests, and maximum 20 cases. | No persistence. | Fail before evaluator call. |
| ATD3 | Execute | App-owned local adapter receives one bounded case. | Application controls test input and output. | Abort on deadline; no implicit retry. |
| ATD4 | Sanitize | Map result to closed status, reason code, severity, metric, and opaque evidence digest. | Raw input and output excluded. | Unknown result becomes unscored or error. |
| ATD5 | Store | Bind metadata to the existing run/cohort records. | Reuse Toolkit's current bounded retention. | Stale fence or duplicate evidence rejected. |
| ATD6 | Export | Produce a saved, revision-bound Mission snapshot. | Existing evidence import/export path; metadata only. | Digest mismatch blocks import. |
| ATD7 | Consume | Render summary and exact provenance. | Read-only Graph view. | Partial snapshot is visibly marked partial. |
#### Orchestration and harness flow

**Journey anchor**: ATJ3. **Trigger**: existing /agent.toolkit evaluation action.
**Topology pattern**: one bounded sequential pass; no agent loop. **Maximum**: 20 cases per run,
30 seconds per case and one evaluator attempt per case by default. **Circuit breaker**: stop on cancellation, deadline,
budget exhaustion, invalid provenance, or a critical configured policy violation.

| Role | Component | Input → output | Cost log | Fallback |
|---|---|---|---|---|
| Dispatcher | Existing AOS Toolkit admission | Typed run request → authorized and digest-bound attempt. | Reserves time, token, and attempt budgets before dispatch. | Typed block before evaluator work. |
| Executor | Application-injected evaluator and local app adapter | One suite case → bounded status, metric, reason, evidence digest. | Requires a per-case adapter cost report; that report is not independently verified. | Missing or nonzero reports block a passing result. |
| Optional model | User-selected preinstalled local runtime | Bounded prompt and output → application result. | Token counts where reported; external USD remains 0; device energy is unknown. | Disabled by default; no download or hosted fallback. |
| Observer | Existing AOS Toolkit ledger | Validated result → sanitized durable or in-memory metadata. | Exporter optional and metadata-only. | Exporter failure does not change application result. |
| Consumer | Existing Mission evidence view | Saved snapshot → read-only case summary. | No evaluator call. | Mark absent, stale, or partial evidence. |

**Budget**: The deterministic fixture path uses zero model tokens, zero external inference, and
zero network calls. A model-backed local run is deferred until an exact runtime and evaluator
profile can supply measured average prompt/completion tokens, latency, device memory, and cost
basis. Unknown model or device cost blocks that optional path; no price is guessed.

**Diagram AT-D-04** · Class: Orchestration / harness flow · Notation: flowchart LR · Version: 0.1.8
**Caption**: AOS bounds and observes an app-owned evaluator pass without becoming the app runner.

```mermaid
flowchart LR
  request["ATO1 · Existing Toolkit request"] --> admission["ATO2 · Authorize and reserve"]
  admission -->|"reserved attempt"| evaluator["ATO3 · Injected app evaluator"]
  evaluator -->|"one bounded case"| app["ATO4 · Local app or fixture adapter"]
  app -->|"bounded result"| sanitize["ATO5 · Validate and sanitize result"]
  sanitize -->|"metadata only"| ledger["ATO6 · Commit fenced metadata"]
  ledger -->|"saved snapshot"| view["ATO7 · Read-only Mission evidence"]
  admission -.->|"invalid or over budget"| stop["ATO8 · Typed block or circuit breaker"]
```

| Diagram node | Role | Runtime | Effect |
|---|---|---|---|
| ATO1 | Caller | Local developer surface | Requests evaluation; grants no authority. |
| ATO2 | Dispatcher | Existing AOS runtime | Authenticates, validates bounds, reserves an attempt. |
| ATO3 | Executor boundary | Application-injected code | Executes cases only under app policy. |
| ATO4 | App under test | Local fixture or preinstalled local runtime | Owns model and tools; no hosted call in this increment. |
| ATO5 | Harness validator | Existing Toolkit contract, extended by proposal | Closes statuses and strips content. |
| ATO6 | Observer/store | Existing Toolkit state owner | Commits metadata under the live fence. |
| ATO7 | Consumer | Existing Graph view | Reads a pinned snapshot only. |
| ATO8 | Stop path | Existing authorization and abort controls | Ends safely before further evaluation work. |
#### Runtime topology

**Topology version**: 0.1.8 · **Date**: 2026-12-16. The default path is local and offline.
Cloud-backed Toolkit state is an existing optional runtime; it is not required for the local fixture MVP.

**Diagram AT-D-05** · Class: Runtime topology · Notation: flowchart TB · Version: 0.1.8
**Caption**: Existing owners exchange only versioned metadata; the local app and evidence snapshot remain under their source owners.

```mermaid
flowchart TB
  subgraph local["Local authoring and evaluation boundary"]
    gw["ATN1 · Gateway prompt and tool fixtures"]
    app["ATN2 · App and injected evaluator"]
    aos["ATN3 · Existing AOS Toolkit"]
    mem["ATN4 · Existing bounded local state"]
    gw -->|"fixture tests"| app
    app -->|"typed case evidence"| aos
    aos -->|"metadata"| mem
  end
  subgraph evidence["Saved evidence boundary"]
    snap["ATN5 · Mission snapshot"]
    graph["ATN6 · Existing Graph Dashboard"]
    snap -->|"local import"| graph
  end
  mem -->|"sanitized export"| snap
```

| Node | Role | Type | Lane | Connection | Data residency |
|---|---|---|---|---|---|
| ATN1 | Producer of Gateway contract cases | Existing test code | Authoring | Fixture calls to local stub | Gateway checkout |
| ATN2 | Executor and app owner | Application process | Authoring | Typed local call to Toolkit adapter | Developer device |
| ATN3 | Admission, evaluation contract, and observer | Existing AOS library/runtime | Authoring | Local function call; optional existing durable adapter is separate | Local process by default |
| ATN4 | Temporary run/cohort state | Existing bounded store | Authoring | In-process; current retention and limits | Local process; no raw case data |
| ATN5 | Consumer artifact | Saved Mission snapshot | Authoring/mirror | Local file handoff | User-selected workspace |
| ATN6 | Read-only presentation | Existing Graph dashboard | Authoring | Snapshot import and projection | Browser/device |
### Implemented v1 suite and result contract
AOS v1 validates these fields in `runtime/agent-evaluation/suite.js` at `dbb30da`; evaluation
records carry sibling `caseResults[]` and `suiteSummary` values, while case results have no
independent schema tag. This describes source behavior only; runtime, external-effect isolation,
and deployment remain unverified.

| Record | Required fields | Bounds and validation |
|---|---|---|
| Suite: `agentic-os/evaluation-suite/v1` | `suiteId`, `revision`, `digest`, `targetDigest`, `adapterDigest`, `evaluatorDigest`, `datasetDigest`, `metricDigest`, `cases` | Exact closed keys; 1–20 unique cases; each binds `caseId`, `category`, `severity`, integer `seed`, `timeoutMs` (1–30,000), and `expectationRef {id,digest}`. Digests are SHA-256; descriptor is at most 64 KiB. Categories: security, quality, reliability. Severities: critical, high, medium, low, info. |
| Case result (nested; no separate schema tag) | `caseId`, `category`, `severity`, `status`, `observedClass`, optional `reasonCode`, `metric {status,score?,digest}`, `evidenceRef {digest}` or null, `trust`, `durationMs`, `tokenCounts` or null, `actualUsd` | Status is passed, failed, blocked, unscored, error, timeout, or cancelled. Terminal results are explicit; cost is `null` in the v1 case record. Raw prompt, output, tool data, secret, and private reasoning are excluded. |
| Summary: `agentic-os/evaluation-summary/v1` | `schema`, `status`, suite `suiteId`/`revision`/`digest`, target/adapter/evaluator/dataset/metric digests, `caseTotal`, status/severity/category/category-status counts, `coverage`, `baselineDelta`, `trust`, `actualUsd` | Status is complete or partial; counts reconcile across at most 20 case results. Categories and severities use the closed v1 sets above. `baselineDelta` and `actualUsd` are null in v1; adapter cost logs do not independently prove zero spend or egress. |

Case classes are expected, unexpected, refused, executed, denied, or unobserved. Metric status is reported or unreported; terminal reasons use bounded machine tokens. The suite digest is calculated from the descriptor without its `digest` field. Run identity remains in the parent Toolkit record.

Typed refusal and error reasons include suite_invalid, digest_mismatch, unauthorized,
budget_exceeded, evaluator_unavailable, stale_attempt, duplicate_evidence, timeout, and cancelled.
An expected refusal is evaluated against the case expectation; refusal is not itself a pass or fail.
Severity and status are separate fields. A high-severity failed case remains visible even when
aggregate quality is otherwise acceptable.

### Component and invocation inventory
| Component | Owner and current source | Implemented change or deferred delta | Interface and effect boundary |
|---|---|---|---|
| TAD-AT-01 Suite admission | agentic-os Agent Toolkit | Implemented: validates exact suite/case identity, digest, taxonomy, count, and size in the existing evaluate path. | Existing /agent.toolkit command, #agent-toolkit semantic, @agent-toolkit-observer binding; no new authority. |
| TAD-AT-02 Case result ledger | agentic-os Agent Toolkit | Implemented: emits bounded outcomes and reconciled summary while retaining trust and fence checks. | Existing evaluate/compare/propose methods; proposal remains review_pending and applied=false. |
| TAD-AT-03 Mission evidence projection | agentic-graph existing Agent Mission Dashboard | Implemented: projects sanitized suite summary and case references from a saved snapshot. | Saved snapshot only; no start/cancel/evaluate or release action from the view. |
| TAD-AT-04 Adversarial fixtures | agentic-gateway prompt and tool tests | Implemented: selected synthetic cases use existing local interfaces and test stubs. | Existing npm test path and injected fetch/model stubs; no runtime API or credential use. |
| TAD-AT-05 Local evaluator adapter | Application owner | Deferred: no application adapter or local model runtime has been selected or proven. | App owns provider, model, prompt, safety policy, and data. |

**Shared utility and invocation reuse**: AOS owns the evaluation contract; Graph owns the current
Mission presentation; Gateway owns its prompt and tool semantics. The one command remains
/agent.toolkit, the semantic remains #agent-toolkit, and @agent-toolkit-observer remains the
application-authorized binding. The current command catalogs already describe bounded evaluation
and deterministic comparison. A new skill, command family, evaluator service, and shared store are
not required for the MVP.

**Dependency order**: suite descriptor → AOS admission/evidence → Gateway fixtures and application
adapters → saved snapshot → Graph projection. Consumers bind to a versioned schema; no runtime
import cycle or source ownership transfer is allowed.
### Security, privacy, reliability, and recovery
| Risk | Control | Remaining limit |
|---|---|---|
| Prompt injection from user, retrieved content, or tool output | Include synthetic adversarial cases; inspect app policy outcome, not just evaluator score. | A finite suite cannot prove resistance to unseen attacks. |
| Secret or private content retained in telemetry | Store IDs, digests, status, reason codes, metrics, and timings only; use sentinel tests for prompt/input/output/tool payloads. | A digest can still identify a sensitive object; callers must avoid secret-bearing identifiers. |
| Evaluator poisoning or untrusted remote metadata | Bind evaluator/dataset/metric digests, preserve trust labels, reject duplicate evidence, and exclude remote-unverified samples from comparison. | Caller-declared hashes require application authorization; a hash alone proves no trust. |
| False confidence from a score | Separate security, quality, and reliability dimensions; show missing cases and scope; never call a score a safety certification. | Human-labelled holdout and independent assurance remain future evidence. |
| Resource exhaustion or replay | 20-case cap, fixed deadline, one attempt by default, cancellation, idempotency key, and current Toolkit retention/cardinality bounds. | Larger or parallel cohorts require a new budget and ADR. |
| Partial snapshot or owner drift | Bind snapshot, suite, and code revisions; mark partial/stale data and fail comparison closed. | Cross-device sync freshness is not claimed. |
| Test reaches network or production credentials | Deny network in fixture mode; inject local stubs; no credential discovery or production traffic. | Any later live test requires separate scope, exact target, and authority. |

**Data lifecycle**: Synthetic case source stays in the owning repository. Runtime inputs and outputs
remain in the app-owned evaluator and are discarded there. The Toolkit records only bounded metadata
using existing retention. Graph reads a saved snapshot. Expired state follows existing Toolkit
retention; no new durable dataset or export service is created.
### Five-flow applicability and value-moving flow
| Flow | Decision | Reason / diagram |
|---|---|---|
| User journey | Applicable | Developer path ATJ1–ATJ5; diagram AT-D-01. |
| Workflow | Applicable | Multi-actor admission, execution, commit, and read path; diagram AT-D-02. |
| Data flow | Applicable | Suite bytes, sanitized case metadata, saved snapshot; diagram AT-D-03. |
| Orchestration / harness | Applicable | AOS admission around application-injected evaluator; diagram AT-D-04. |
| Topology | Applicable | Six current owner components and their local/snapshot boundaries; diagram AT-D-05. |
| Value-moving flow | Not applicable | No payment, balance, entitlement sale, or funds movement in this increment. Product function reviews this exclusion; revisit only if an offer introduces value movement. |
| Lane and deployment boundary | Source integrations complete; deployment not selected | This revision records the protected AOS, Gateway, and Graph source integrations, including the AOS #908 regression merged as `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`. Production remains a separately authorized effect. |

**Deploy Boundary Register**

| Transition | State | Required evidence / authority |
|---|---|---|
| Authoring → source candidate | Complete for AOS #901 and #908, Gateway #121, and Graph #2309 | Exact lanes, named checks, exact-head review, and merge receipts are recorded; #908 merged as `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`. |
| Source candidate → protected main | Complete for AOS #901 and #908, Gateway #121, and Graph #2309 | Required checks, exact-head review/approval, protected merges, canonical sync, and source-lane closeout are recorded per owner. |
| Protected main → deployment | Closed; no deployment selected | Separate deploy workflow, target, current baseline, and deploy authority. |
| Deployment → rollback | Closed; no deployment selected | Exact prior production baseline and separately authorized rollback receipt. |
## ADR — extend the existing evaluator owner
### ADR-AT-01 — Add suite and case evidence to Agent Toolkit
**Status**: Accepted for the merged source implementation; production delivery remains unselected · **Date**: 2026-12-16

**Context**: AOS already owns evaluator admission, digest-bound identities, comparison, and
review-pending learning. Graph has a read-only Mission evidence surface. Gateway has a separate
prompt/tool contract with mockable tests. A new evaluation engine would duplicate these seams.

**Decision**: The merged source extends the existing Agent Toolkit evaluation contract with a
versioned suite descriptor, bounded case outcomes, and sanitized summary. Keep application
execution and model/tool policy with the application owner. Gateway-specific fixtures remain in
Gateway tests; Graph's existing Mission evidence projection renders saved summaries read-only.

**Alternatives considered**

1. Build a new shared evaluation service and dashboard: rejected because it adds another runner,
   store, authority boundary, and always-on cost before two independent consumers need extraction.
2. Put evaluation execution and policy in Graph: rejected because Graph's existing Mission view is
   intentionally a read-only projection and AOS owns the Toolkit contract.
3. Build separate evaluators in AOS, Gateway, and Graph: rejected because it duplicates admission,
   result semantics, trust checks, and evidence formats.
4. Use the existing local fixture and Node test surfaces as the FOSS-first alternative: selected
   for the MVP; it adds no runtime dependency or model spend and can call existing owner interfaces.

**Rationale and reuse compatibility**: The chosen path changes one shared contract and its consumers.
It preserves AOS target/candidate/adapter/profile digests, authorization, cohort rules, retention,
abort behavior, and review-pending proposals. Gateway fixtures remain domain-specific. Graph adds
presentation only. No consumer may reinterpret trust, recalculate authority, or store raw payloads.

**TCO impact**

| Dimension | Chosen: local fixture MVP | Existing test-only alternative | Delta / 12 months |
|---|---:|---:|---|
| New dependencies | 0 | 0 | $0; exact package and lock checks required. |
| External model/API cost | $0 by default | $0 | $0 reported for fixture mode; app-supplied evaluator costs are unverified. |
| Egress | 0 in default mode | 0 | $0; enforced by injected network-deny fixtures. |
| Infrastructure | Existing local runtime; no new service | Existing local test process | $0 incremental infrastructure in the proposed local path. |
| Device energy | Unknown | Unknown | Measure only if local-model evaluation is later selected. |
| Maintenance | Proposed one bounded change per owner; baseline unknown | Existing tests only | No savings claim until measured. |
| Operational risk | Shared schema and owner boundary | Duplicated local formats if expanded independently | Review schema compatibility before consumer changes. |

**Consequences**

- Positive: one evaluation owner, reproducible identities, finite case accounting, no duplicate store,
  and a clear boundary between evidence and release authority.
- Negative: applications must supply a compatible evaluator; a common suite format does not make
  every app or model compatible automatically.
- Neutral: LLM-as-judge quality and cross-device operation remain unproven until separately tested.

**Revisit trigger**: Two independently maintained consumers require incompatible but equivalent
suite semantics, or measured adaptation cost exceeds the existing owner budget. Any extraction then
requires two real consumers, an interface-equivalence check, an ADR, and a rollback plan.
## MVP — one offline suite and one existing evidence view

**Projects**: PRD-AT-01–04 · TAD-AT-01–05 · ADR-AT-01 at AGENT-TOOLKIT-EVAL-001@0.1.8.

| Must feature | VCC | Evidence reference | Local rung | Delivered rung |
|---|---|---|---|---|
| Pinned suite admission | AT-VCC-01 | AOS PR #901 is merged; hosted tests and budgets pass. Application runtime evaluation remains unverified. | dev-proven | spec-complete |
| Case accounting and trust-aware comparison | AT-VCC-02, 03, 08 | AOS PRs #901 and #908 are merged, including the stale-reservation regression at `ad26fcbcde52aa77e798777ecd45ebdc37f67e07`; candidate and post-merge checks pass. Report scope is implemented in Graph PR #2309. | dev-proven | spec-complete |
| Fixture-only zero-egress evaluation | AT-VCC-04, 07 | AOS PR #901 and Gateway PR #121 are merged; selected fixtures, redirect, and oversize cases pass. Arbitrary injected-evaluator egress, credential reads, and persistent app mutation remain unproven. | dev-proven | spec-complete |
| Sanitized evidence and Mission projection | AT-VCC-05, 06 | AOS PR #901 and Graph PR #2309 are merged; selected result/store/telemetry sentinels and saved-snapshot projection/import checks pass. Durable custom-store/exporter parity, visual proof, and production delivery remain unverified. | dev-proven | spec-complete |

**Demo skeleton**: Hook — a local app change exists; Probe — run one pinned 20-case synthetic suite;
Reveal — show AT-VCC-02 and AT-VCC-05 case counts and payload absence; Domain action — open the
existing Mission evidence view; Close — compare or stop without mutating the app. Target duration:
90 seconds after setup; hypothesis, not measured.

**Minimum scope**: AOS suite/case extension, Gateway stubbed adversarial fixtures, and Graph
read-only summary. An app may supply its existing injected evaluator; any real model must already
be installed locally and run offline. Fixture-only results do not claim semantic model quality.
**Won't this increment**: hosted evaluation, live credentials, unlimited
fuzzing, semantic judge calibration, multi-provider parity, deployment, and paid packaging.
### Roadmap and bounds
| Phase / outcome | Pain rank and evidence | Reuse / delta / owner | Prerequisite and exit VCC | Bounds and wait | Stop, recovery, next check |
|---|---|---|---|---|---|
| 0. Fixture source baseline | P1 hypothesis; source implementation is merged, while user impact remains unknown. | Reuse Toolkit evaluate and Gateway test stubs; AOS owns suite schema. | Core checks and source integration are complete for AOS #901/#908, Gateway #121, and Graph #2309; the stale-reservation regression passed on candidate and protected-main runs. Resolve named VCC gaps before pilot. | Original plan: at most 16 active hours, 12 changed source files across owners, 4 new modules total, 20 cases, 30 seconds per case, 64 KiB suite, 10-minute run, 0 new always-loaded bytes, $0 external spend. Actual effort is not separately attributed. | Stop on any network call, content leak, drift, or cap breach. Preserve exact candidate and re-scope. |
| 1. Mission evidence view | Aggregate-only projection is implemented in merged Graph source; UX impact unmeasured. | Reuse existing Graph evidence section; Graph owns presentation. | Graph #2309 saved-Mission regression and projection/import tests pass; hosted `docs-contract` and `Integration Gate` pass. Visual and deployed-snapshot proof remain pending. | Same 16-hour total cap; one existing view; no new store. | Stop if projection requires execution authority or a parallel dashboard; deployment proof remains separate. |
| 2. Optional local-model profile | Potential semantic coverage; demand and model quality unknown. | Reuse injected evaluator; application owner selects preinstalled local runtime. | Labeled holdout, exact model/evaluator revision, calibrated budget, abort test. | Separate proposal; zero hosted calls; measured time, memory, tokens, and device power. | Do not start while any profile, cap, license, or cost is unknown. |
| 3. Adoption and offer learning | Buyer and WTP unknown. | Reuse public FOSS source and existing open-source channels. | Three maintainer observations and a recorded offer test. | No paid campaign or spend; one learning cycle. | Keep core free; do not claim revenue or repeat demand without payment and retention evidence. |

**Active-time estimate**: Up to 16 hours for the first local implementation sprint; planning estimate,
not an ETA or receipt. Stop and re-scope at the time, file, module, case, byte, run, or spend cap.
For an external wait, record the blocker, unblock condition, and recheck event; do not promise a date.

**Rollback**: Keep the prior Toolkit schema readable. Disable the new suite admission path without
removing existing evaluate/compare behavior. Remove any consumer projection by exact path if its
schema cannot be kept compatible. No persistent raw data migration is planned.
## GTM — free local evaluation capability

**Projects**: MVP local fixture slice · pain P1 · WTP unknown at
AGENT-TOOLKIT-EVAL-001@0.1.8.

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free local toolkit | Maintainers of agent-enabled applications are a candidate segment; count unknown. | No paid path in this increment. | FOSS source and zero-spend local fixture workflow. | Hypothesis only. | None reported. |
| Optional implementation support | Small teams with repeated integration/review burden are a candidate buyer. | Candidate only; requires observed pain and WTP. | Human-delivered integration support that does not add a paid runtime dependency. | Unvalidated; no offer test. | None reported. |

**Pain → solution → first dollar**: The ranked pain is repeatable evidence setup and interpretation;
the near-built solution extends current Toolkit and Dashboard surfaces; a first-dollar path is not
established. The only candidate to test later is optional implementation support after at least three
maintainer observations. Keep the core FOSS, local-first, and usable at $0. No paid plans, hosted
model dependency, add-on, or overage is part of the proposal.

**Learn loop**: Measure first-suite time, case accounting, repeated setup, false blocks, and support
time across three maintainers; then continue, pivot, or stop. Do not infer willingness to pay from
downloads, stars, passing checks, or a proposed price.

**Ecosystem dependency**: AOS owns schema and evaluation; Gateway provides tool/prompt fixtures;
Graph renders evidence. Consumer adoption requires each owner's exact revision, check, and opt-in.
The proposal does not claim fleet adoption.
## C01–C16 coverage record

**Join**: AGENT-TOOLKIT-EVAL-001@0.1.8 · **As of**: 2026-12-16 · **Owner**: Product function

| Domain | Decision | Source section@revision | Evidence / gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 Purpose, customer, pain | covered | PRD Problem statement@0.1.8 | Existing evaluator and Dashboard gap is source-grounded; user pain is a hypothesis. | Product function | Three maintainer observations. |
| C02 Market and timing | deferred | GTM@0.1.8 | Segment counts, geography, timing, and two market-sizing methods are unknown. | Product function | Research bottom-up eligible teams and top-down category; record method and uncertainty. |
| C03 Offer and alternatives | covered | PRD MoSCoW; ADR-AT-01@0.1.8 | Free local fixture offer and do-nothing/manual test alternative stated; differentiation and WTP unvalidated. | Product function | Offer test after interviews. |
| C04 Product and experience | covered | Journey; PRD VCCs@0.1.8 | AOS, Gateway, and Graph implementations are merged, including PR #908's stale-reservation regression. No user demo or runtime pilot exists. | Product function | Clean-checkout TTV pilot. |
| C05 Architecture and data | covered | TAD@0.1.8 | AOS, Gateway, and Graph source integrations are protected and canonical. Cross-repo production runtime interoperability remains unverified. | System architecture function | Verify the integrated schema on a saved snapshot in the target application. |
| C06 Quality, security, AI | covered | TAD security and VCCs@0.1.8 | Selected deterministic tests, hosted checks, and saved-snapshot import pass; PR #908 is merged with its stale-reservation regression. Arbitrary evaluator egress and model-quality coverage remain open. Existing Gateway redirect/size tests pass in the pinned suite. | Evaluation function | Close named VCC gaps before pilot claims. |
| C07 Decisions and tradeoffs | covered | ADR-AT-01@0.1.8 | Extend the existing owner; alternatives, FOSS, consequences, and revisit trigger recorded. | Product function | Revisit on incompatible consumer need or measured excess cost. |
| C08 Smallest validated slice | covered | MVP@0.1.8 | AOS, Gateway, and Graph source code is merged with required checks. No user demo or delivered runtime evidence exists. | Product function | Accept only with all Must VCC receipts. |
| C09 Acquisition through retention | deferred | GTM@0.1.8 | Channel, activation, conversion, support, and retention are unknown. | Product function | Observe three maintainers and one repeat-use window. |
| C10 Business operations | deferred | TAD and GTM@0.1.8 | Support capacity, incident handling, and ongoing owner workload are not measured. | Product function | Record support/time costs during pilot. |
| C11 Organization and obligations | deferred | ADR and GTM@0.1.8 | Contributor capacity, jurisdiction, data obligations, and license inventory need review before a public runtime expansion. | Product function | Review exact dependency and data scope before release. |
| C12 Financial viability | deferred | GTM@0.1.8 | No linked unit economics, traffic, support cost, hardware energy, or cash evidence exists. | Product function | Build a decision-specific model only after pilot inputs exist. |
| C13 Capital and milestones | deferred | MVP Roadmap@0.1.8 | No funding request or capital use is proposed; future milestone financing need is unknown. | Product function | Revisit only if a funded delivery is selected. |
| C14 ADLC execution | deferred | MVP and Deploy Boundary@0.1.8 | AOS #901/#908, Gateway #121, and Graph #2309 are merged and synced to canonical; AOS source closeout is complete. No production deployment or rollback receipt exists. | ADLC owner | Keep product deployment unselected unless separately authorized with an exact runtime target and baseline. |
| C15 Audience projections | not-applicable | GTM@0.1.8 | No deck, business plan, or financial-model handoff is requested. Product function is the applicability reviewer; its review receipt is pending. | Product function | Revisit for a named audience decision. |
| C16 Learning and next increment | covered | MVP Roadmap and GTM@0.1.8 | Three-observation learning cycle, thresholds, owners, stop condition, and successor trigger are specified. | Product function | Record actual outcomes before changing this revision. |

**Coverage**: 16/16 dispositioned; 8/15 applicable domains covered; 7 deferred; 1 not applicable.
Unknowns remain gaps and do not raise readiness.

**Venture snapshot**: 2026-12-16 · discover/specify · candidate users: application maintainers ·
offer: free local FOSS evaluation evidence · last outcome: four source PRs merged with required checks and source closeout receipts; user observation and production runtime evidence are pending ·
delivery owner: AOS, Gateway, and Graph by their respective contracts · riskiest hypothesis:
repeatable case evidence reduces setup and review time · cash and TCO: $0 external runtime target,
device energy and support cost unknown · next decision: run a bounded maintainer pilot after exact
owner checks and approvals.
## Role—Action—Outcome and current readiness

| Role | Action | Outcome |
|---|---|---|
| Product function | Rank the pain hypothesis, scope, VCCs, and learning window. | One joined product record with unknowns visible. |
| AOS owner | Extend existing evaluation identity and case evidence contracts. | Bounded and trust-labelled records; no app execution ownership. |
| Gateway owner | Add synthetic fixture tests to its existing MCP prompt/tool contracts. | Local adversarial contract evidence with no live provider effect. |
| Graph owner | Add a read-only projection to the existing Mission evidence view. | Inspectable evidence with no execution or release authority. |
| Evaluator mechanism | Validate each VCC using a deterministic named check. | Evidence reference for the exact revision; no participant self-grades. |
| Application owner | Supply adapter, target identities, and any optional local model configuration. | Application-owned execution and model policy. |

**Current readiness**: local dev-proven; delivered spec-complete. AOS #901/#908, Gateway #121, and Graph #2309 are integrated to protected main; AOS #908 merged as `ad26fcbcde52aa77e798777ecd45ebdc37f67e07` after exact-head review, green candidate and protected-main checks, canonical sync, and source closeout. Local evidence remains limited to the named checks and does not cover every VCC. No canonical application runtime, deployment, demand, or revenue receipt exists. Advance only from exact revision-bound evidence.

**References**: This record follows the [PRD/TAD/ADR authoring guideline](./prd-tad-adr-mvp-gtm-guidelines.md),
[core templates](./prd-tad-adr-mvp-gtm-templates.md), [planning record](./prd-tad-adr-mvp-gtm-planning-record.md),
[flow patterns](./prd-tad-adr-mvp-gtm-process-flows.md), [economics and TTV](./prd-tad-adr-mvp-gtm-economics.md),
[readiness](./prd-tad-adr-mvp-gtm-readiness.md), and [verification](./prd-tad-adr-mvp-gtm-verification.md).
