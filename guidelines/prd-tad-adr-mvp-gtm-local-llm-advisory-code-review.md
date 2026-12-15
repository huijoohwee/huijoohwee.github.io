---
title: "Local LLM Advisory Code Review"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.0"
revision: "0.1.0"
date: "2026-12-15"
lang: "en-US"
frontmatter_contract: "required"
owner: "Developer tooling function"
continuity_id: "LOCAL-ADVISORY-REVIEW-001"
prd_revision: "0.1.0"
tad_revision: "0.1.0"
adr_revision: "0.1.0"
mvp_revision: "0.1.0"
gtm_revision: "0.1.0"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
runtime_readiness_policy: "fail-closed"
demand_status: "unvalidated"
lifecycle_status: "proposed"
guideline_revision: "3.5.5"
---

# Local LLM Advisory Code Review

This is one joined record at `LOCAL-ADVISORY-REVIEW-001@0.1.0`. The product contract is a portable,
optional local inference adapter for a bounded, read-only code review. A host may add a local runtime
without changing the shared review procedure. Local findings remain advisory and never become an
independent reviewer identity, approval, merge gate, or proof of correctness.

## Reference Implementation — Non-Binding

The following source observations ground this record. They are not consumer pins, runtime receipts,
adopted dependencies, or authority to change the referenced repositories.

| Source and revision status | Observed owner and evidence | Gap for this record |
|---|---|---|
| `agentic-os@67dc84e98aa13d38482a9a5b8f159daf018be882:guides/LOCAL-REVIEW.md` and `src/local-review.mjs` | Existing host command performs an exact-diff, read-only, advisory review; verifies model bytes and license; caps input, output, time, and findings. | Its current inference endpoint and model manifest are tied to Ollama, and its internal findings use `P1/P2/P3` while the portable procedure uses `blocker/major/minor`. This record requires an explicit, tested host-side translation. No performance or offline runtime proof was run here. |
| `agentic-skills@5f41392ac6f64741e87b445ff78765ac6b794a40:skills/code-review/SKILL.md` | The shared procedure owns review semantics, exact plan/base/head binding, read-only behavior, finding shape, and feedback disposition. Its current limits are 300 changed lines, 8,000 input tokens, and 2,000 output tokens. A local fallback is not independent. | The host must consume this procedure and its future revisions rather than copying the review policy or inventing a second severity vocabulary. |
| Optional runtime/model reference: [Apple MLX](https://github.com/ml-explore/mlx), [MLX-VLM](https://github.com/Blaizzy/mlx-vlm), and the mutable Hugging Face page for [`mlx-community/Qwen3.5-9B-4bit`](https://huggingface.co/mlx-community/Qwen3.5-9B-4bit) | The model page documents loading this MLX checkpoint through MLX-VLM and currently lists Apache-2.0 and approximately 6 GB of weights. This is a candidate for an Apple Silicon proof, not a selected dependency. | The page's current branch is not an immutable pin. No model revision, digest, license receipt, compatibility result, or benchmark is selected by this record. Pin and verify before use. Other FOSS local runtimes and model sources remain possible through the same adapter contract. |

The first reference implementation may use MLX-VLM with a model artifact explicitly obtained once
from Hugging Face, but review-time inference must load verified local bytes. It must not fetch weights,
contact a hosted model, or silently select another runtime or remote provider. This choice is
replaceable and does not constrain the portable skill or another consumer. Existing MCP/WebMCP and
`/`, `#`, `@` invocation routes may reuse this contract; this record adds none.

## PRD

### Problem Statement

Developers who need to keep source code on their device need a low-cost, private way to request a
bounded second opinion from a local model. Runtime-specific implementations are difficult to reuse
across hosts without changing the review procedure. The pain, frequency, and willingness to pay are
hypotheses; no user study or model-quality baseline is recorded.

### Personas and Journey Stage

| Persona | Job to be done | Stage |
|---|---|---|
| Code author or maintainer | Get a local advisory pass on the exact candidate diff without sending source elsewhere | Prepare and review a change |
| Repository owner | Keep review inputs bounded, read-only, and tied to an accepted plan and exact revisions | Govern a change |
| Runtime maintainer | Add or replace a local model adapter without changing review semantics | Install or update a compatible runtime |

### User Journey and Stories

1. Select an accepted plan, repository, exact base and head, and an already installed model.
2. The host checks ancestry, scope, byte/token/time limits, model digest, license, runtime support,
   and available resource headroom; any missing or stale input returns a typed refusal before inference.
3. The adapter sends only the bounded untrusted review input to a local runtime, performs at most one
   pass, validates the response, and emits findings or an explicit refusal.
4. The caller labels the result `local advisory` or `in-place fallback`; the caller verifies every
   finding and uses the repository's independent review gate separately.

**As a code author**, I want one optional local pass over an exact, bounded diff so I can inspect
possible defects while keeping the source on my device.

**As a repository owner**, I want an unavailable, stale, oversized, or under-resourced request to
refuse visibly so it cannot silently switch runtimes, broaden scope, or appear independent.

### Acceptance Criteria and VCCs

| ID | Acceptance criterion | VCC |
|---|---|---|
| LAR-01 | The request binds repository identity, accepted plan/criteria, exact full base and head IDs, and one bounded diff. Stale or missing bindings refuse before a model call. | Verify a stale head and a missing plan each return a typed refusal and an instrumented fake adapter records zero calls. |
| LAR-02 | Review-time source and prompt data stay on the device. No remote inference, telemetry, auto-download, model discovery, or fallback occurs. | Run with outbound networking denied after model setup; verify one local result or refusal, zero non-local connections, and zero network model calls. |
| LAR-03 | The operation makes no repository, Git, review-service, or other external writes. | Compare repository tree, refs, index, and configured review-service state before and after; all are byte-identical. |
| LAR-04 | The host reuses the portable review procedure's result fields and severity vocabulary, with exact changed-line evidence. Any legacy host format is translated by one explicit, tested consumer mapping; unknown values refuse. | Contract fixtures accept valid shared-format findings, verify the declared host mapping, and refuse malformed, unsupported-severity, stale-line, and non-quoted findings. |
| LAR-05 | Each runtime has a declared FOSS license, pinned model revision, verified digest, local artifact path, supported platform, and resource limits. | A license, digest, platform, or headroom mismatch refuses before inference; no unknown license or limit is treated as zero-cost or supported. |
| LAR-06 | The runtime adapter is independently replaceable; adding an adapter changes no portable review skill and creates no second prompt, model, or finding registry. | A fake adapter and one selected reference adapter pass the same contract suite; the skill revision and review result schema remain unchanged. |
| LAR-07 | The run is single-pass, cancellable, time-bounded, and reports measured tokens, elapsed time, model digest, and available resource metrics without raw source text. | Timeout/cancellation stops the process; one request yields no second call; receipt contains only approved metadata. |
| LAR-08 | Empty findings never imply correctness; local output cannot satisfy a policy requiring independent review. | The result schema always identifies local advisory origin and `authorizesEffects: false`; an empty report is not mapped to approval or a green release state. |
| LAR-09 | Model usefulness is evaluated on a version-bound, local labeled set before the adapter is called usable. | Across 10 known-defect and 10 clean diffs, flag at least 8 known defects and emit at most 1 unsupported finding on clean diffs; report counts and exact model/runtime revisions. |

### Success Metrics

All values are targets or gaps, not observed performance or demand.

| Metric | Baseline | Target | Window |
|---|---|---|---|
| Source egress during review | Unmeasured | 0 non-local requests | Every MVP run |
| Repository or external writes | Unmeasured | 0 | Every MVP run |
| Review result binding | Existing implementation is exact-diff based; current provider is coupled | 100% of reports carry exact plan/base/head and model digest | Every MVP run |
| Warm-run latency at the accepted input cap | Unknown | P95 ≤180 seconds on the declared reference device; revise only from measured evidence | 30 local fixture runs |
| Cold readiness after verified weights are present | Unknown | First result ≤5 minutes on the declared reference device | 3 local runs; model download excluded |
| Peak memory and energy | Unknown | Stay within declared per-device headroom; measure energy before making a TCO claim | Every benchmark profile |
| Defect detection and false findings | No labeled evaluation set | ≥8/10 known defects flagged and ≤1 unsupported finding across 10 clean diffs; run the predeclared 20-case set once and report exact counts | One version-bound evaluation |
| Provider/model spend | 0 by product policy; local electricity unknown | $0 external inference spend; no paid plans, add-ons, or overages | Every run and release |
| Time to first value | Unknown | ≤1 invocation and ≤5 minutes after a compatible model is installed | First successful local run |
| Demand, WTP, collected revenue, repeat use | Unknown | No target until discovery is authorized and observed | Revisit at GTM gate |

### Agent Experience Assessment

Unassessed. No compatible runtime was installed or benchmarked for this record. Before advancing
readiness, record the four maturity ratings, exact environment, named check/results, rationale, gap
owner, and next check under the existing maturity rubric. Quality ratings do not prove WTP or revenue.

### MoSCoW, Rationale, and Reuse

| Tier | Scope | ROI / rationale |
|---|---|---|
| Must | Exact-input binding; local-only, read-only inference; verified FOSS model; typed refusal; shared finding contract; hard per-device budgets; advisory identity | ROI unmeasured. Highest priority because it protects source custody and avoids false independence. |
| Should | One local runtime adapter; cold/warm measurements; fixture evaluation; cancellation and resource headroom checks | No user-value or time savings are claimed before measurement. |
| Could | Additional FOSS runtime adapters and an on-device browser invocation when a compatible model and safe custody boundary are proven | Defer until a second consumer or observed buyer pain justifies the extra modules. |
| Won't this increment | Hosted inference, paid services, automatic model/package downloads, source edits, tool use, approvals, merges, deployments, or a second review procedure | These expand trust, cost, or ownership without evidence for this outcome. |

**Chosen reuse:** the host extends its existing bounded local executor and exact-diff path through a
small runtime adapter. The shared procedure remains the owner of review rules. Do not copy the skill,
add another model registry, or make runtime-specific rules part of the portable interface. The
current runtime-specific adapter is not a fallback.

### TCO Impact

| Dimension | Chosen: self-managed local inference | FOSS alternative: deterministic checks and existing independent review | Delta / 12 months |
|---|---|---|---|
| External inference and egress | $0 by requirement; 0 source egress | $0 model spend; reviewer labor remains unpriced | Unknown |
| Storage | One verified local model artifact; exact size depends on selected model | No model artifact | Model storage increases; bytes not yet measured |
| Time and operations | Install/verify once; per-run inference and hashing cost unknown | Existing checks plus independent-review availability | Unknown pending timed runs |
| Energy and hardware | Device electricity and headroom unmeasured | Existing device use unmeasured | Unknown |
| License and vendor risk | FOSS runtime/model only; pin and verify each artifact; adapter remains replaceable | No new runtime/model dependency | No savings claimed |

There is no managed or serverless variant. No zero-TCO claim includes hardware, electricity, or
maintainer time; unknown costs remain unknown.

### Consequences, Dependencies, and Open Questions

- **Positive:** local source custody, reusable review semantics, provider replacement without skill
  changes, and an explicit refusal path.
- **Negative:** a compatible model consumes disk, memory, CPU/GPU, and setup time; local quality may
  be low or inconsistent; digest verification may dominate latency.
- **Dependencies:** accepted plan and exact Git revisions; shared review contract; an installed,
  supported local runtime; verified model bytes/license; available resource headroom.
- **Open:** Which model and context window meet the fixed evaluation threshold? What digest-verification
  method preserves integrity without making repeat runs too slow? Is there a safe browser/device-local
  route with enough headroom? Does any reachable buyer value setup support enough to pay for it?

## TAD

### Architecture and Ownership

The caller owns request authorization and exact revisions. A host request gate validates the accepted
plan, diff, budgets, and model profile. The existing diff reader remains read-only. A replaceable local
adapter loads verified local weights and returns a typed response. A response validator checks schema,
severity, and exact changed-line evidence before the caller prints the advisory report. No new database,
network service, or portable skill variant is introduced.

| Component | Single responsibility | Input → output | Failure behavior |
|---|---|---|---|
| Existing invocation owner | Start one explicitly requested review | Request → result | Existing command remains available; unsupported local mode refuses |
| Request gate | Bind plan, repository, base/head, scope, and limits | Typed request → accepted envelope | Refuse before inference on any missing or stale value |
| Diff reader | Read the exact bounded Git diff without modifying Git | Two commits → bounded diff | Refuse on invalid ancestry, empty text diff, or limit excess |
| Local inference adapter | Verify and invoke one selected local runtime | Envelope → bounded text response | Refuse on license, digest, platform, memory, timeout, or runtime failure |
| Output validator | Enforce the shared result shape and changed-line evidence | Model text → typed findings/refusal | Refuse malformed, stale, or unsupported output |
| Reporter | Emit local advisory plus non-sensitive measurements | Valid result → stdout/return value | Never writes review service state or grants authority |

### Journey, Workflow, Data, Harness, and Topology Flows

| Flow type | Applicability and contract |
|---|---|
| User journey | Select exact candidate → check local profile → request one review → inspect advisory → separately satisfy the repository's required review gate. |
| Workflow | Validate request → read diff → verify local model → invoke once → validate output → return or refuse. No retry loop; one cancellation boundary. |
| Data flow | Plan metadata and bounded diff enter memory as untrusted data; local runtime returns text; validated findings and measurements leave through stdout. Raw prompts/diffs are not persisted. |
| Orchestration / harness | One executor and at most one model call. System instruction ≤1,000 UTF-8 bytes with LF; context and diff are separate typed, untrusted input. Honor the shared skill's 300-line, 8,000-input-token and 2,000-output-token limits. |
| Topology | Caller, adapter, model process, and model files remain on the same device. Each device independently verifies the same pinned model; source and prompts are never synchronized. Edge-hosted inference is out of scope. Any loopback transport is confined to loopback and the runtime itself must have non-local egress denied. An in-process or supervised local process is preferred when it can satisfy the same contract. |
| Deployment / value movement | Not applicable: this feature moves no funds, creates no public service, and does not deploy repository changes. The deployment boundary stays closed. |

### Interfaces and Safety Boundaries

- **Review request:** repository identity; accepted plan and criteria; full base/head IDs; bounded diff;
  cancellation; explicit profile. The portable review procedure remains the semantic schema owner.
- **Adapter request:** verified model digest; separate system instruction and untrusted content;
  supported input/output limits; timeout; no tool definitions or callable effects.
- **Adapter response:** text plus reported usage and timing. The host normalizes the result into the
  shared review schema through one explicit consumer-owned mapping, refuses unknown values, and
  attaches local origin, exact candidate, model digest, and `authorizesEffects: false`. The mapping
  never turns a finding into approval or release authority.
- **Model supply:** import is an explicit setup action from a public FOSS source. Pin immutable
  revision, digest, declared license, and artifact size. Review-time code loads only a local path and
  never resolves a mutable model name over the network.
- **Privacy and security:** deny non-local egress for the inference process; treat source text and
  model output as untrusted; parse structured output strictly; never execute model output. Do not log
  raw source, prompt, secrets, or path contents. Refuse on an unverifiable runtime or artifact.
- **Resource and economics:** one pass, hard input/output and elapsed-time ceilings, user-configured
  per-device memory headroom, and a FOSS-only runtime/model. Spend cap is $0. Unknown memory,
  licensing, or provider spend blocks invocation; electricity and maintainer time remain unmeasured.
- **Performance:** verify model bytes once per invocation unless an integrity-preserving immutable
  artifact store is proven. Measure hashing, load, prefill, generation, peak memory, and energy
  separately. Do not trade away digest integrity for a faster unverified cache.
- **Fallback:** missing model, unsupported platform, timeout, cancellation, invalid response, or
  insufficient headroom returns a typed refusal. There is no remote, vendor-specific, or silent
  alternate-runtime fallback. A local result requested in place of an unavailable independent
  reviewer must be explicitly authorized and labeled `in-place fallback`.

### Reuse and Invocation

| Capability | Owner | Decision |
|---|---|---|
| Review plan, finding format, severity, and incoming-feedback rules | Shared portable review procedure | Consume its exact revision; do not copy or fork it. |
| Diff selection, Git identity, local executor, CLI, and receipts | Host repository | Extend the current owners; do not create another Git reader, cost ledger, or model registry. |
| Runtime-specific loading and process control | One adapter module per supported runtime | Lazy-load only after explicit invocation; adding a runtime must not alter the portable skill. |
| Existing CLI and tool-protocol routes | Existing invocation registry | Reuse the host's current review invocation; no new route in the MVP. |
| `/`, `#`, `@` and mobile browser routes | Existing invocation registry | No new route in the MVP. Browser/mobile invocation is deferred until source access and inference both remain on-device. |

The five flow types are specified above; no extra diagram is needed for this single local sequence.
No always-load prompt or service is added. Runtime instructions and platform-specific setup remain
on demand; source changes declare their byte/module delta in the implementation plan.

### Quality Attributes and Deployment Boundary

| Attribute | Requirement | Validation |
|---|---|---|
| Correctness | Exact candidate, accepted plan, and changed-line evidence | Stale-input and output-contract fixtures |
| Security and privacy | Local-only, read-only, no tool execution or data persistence | Offline process/network inspection and before/after tree/ref snapshots |
| Reliability | Typed refusal on all unavailable or invalid conditions | Failure fixtures for license, digest, resource, timeout, cancellation, and malformed output |
| Performance | Meet the declared input budget and provisional latency target | Timed cold/warm benchmark with exact hardware/model/runtime revisions |
| Portability | Stable adapter contract; no runtime name in shared procedure | Fake adapter plus each supported runtime's contract suite |
| Cost | $0 external provider spend; no paid dependency | License/provenance review and per-run spend receipt |

No mirror or production projection is in scope. Authoring → mirror and mirror → delivery boundaries
remain `closed`; any future publication or deployment needs its own exact source, authority, and receipt.

## ADR

### ADR-01: Keep review semantics separate from local inference

**Status:** Proposed · **Date:** 2026-12-15

**Context:** A local model is useful only if source custody, review identity, bounded inputs, and
finding semantics remain stable while runtimes change.

**Decision:** Keep the portable procedure as the semantic owner and place runtime selection, model
verification, process lifecycle, resource checks, and response conversion behind a host-owned
`LocalInferenceAdapter`. The adapter is optional and local-only. The initial concrete adapter is
identified only in the non-binding reference implementation block above. No specific model is
selected until its immutable revision, license, digest, resource needs, and evaluation results exist.

| Alternative | Advantages | Disadvantages / decision |
|---|---|---|
| Bind the shared procedure to one runtime | Small first change | Couples every consumer and future model to one provider; rejected. |
| Send review input to a hosted model | Lower local resource need | Violates source-custody and $0 constraints; rejected. |
| Embed inference inside the procedure/skill | One apparent entrypoint | Mixes policy with host code and cannot be reused neutrally; rejected. |
| Deterministic checks plus existing independent review | FOSS, local, and no model resource use | No local model second opinion; retained as the no-model alternative and failure fallback. |

**Consequences:** consumers keep one review contract; local model availability and quality vary by
host; adapter conformance and model licensing become required; local output remains advisory. A failed
adapter disables only the local advisory path and never weakens independent review.

**Recovery and revisit:** disable the adapter and retain deterministic checks plus existing review.
Revisit only after measured incompatibility, a second real consumer with a distinct runtime need, a
license change, or evaluation results below the predeclared threshold. Migration removes replaced
runtime-specific code only after all current callers pass the same contract suite.

## MVP

**Projects:** PRD criteria LAR-01–LAR-08 · TAD adapter and safety boundaries · ADR-01 at
`LOCAL-ADVISORY-REVIEW-001@0.1.0`.

| Must | VCC | Evidence Reference | Local rung | Delivered rung |
|---|---|---|---|---|
| One bounded local advisory review | LAR-01, LAR-04, LAR-08, LAR-09: exact input and line evidence, shared schema, explicit local origin, minimum evaluation target | Planned contract fixtures and local labeled evaluation; results pending | undocumented | undocumented |
| Device-local read-only execution | LAR-02, LAR-03: no non-local egress or writes | Planned offline/network and snapshot checks; result pending | undocumented | undocumented |
| Verified, resource-bounded runtime | LAR-05, LAR-07: verified model and license, measured limits, cancellation | Planned artifact and resource checks; result pending | undocumented | undocumented |
| Replaceable runtime seam | LAR-06: fake and reference adapter share one contract | Planned adapter-conformance check; result pending | undocumented | undocumented |

**Demo skeleton:** Hook (privacy-bound review) → Probe (show exact base/head and limits) → Reveal =
LAR-02 (offline source custody) → Domain action (inspect one finding) → Close (show advisory label
and separate independent-review status), 60 seconds. This is a proposed demo, not observed evidence.

**Domain-object rubric:** unassessed. Blocker for rating: no installed-runtime evaluation or observed
developer workflow. **Minimum scope:** one host-owned invocation, one compatible FOSS local runtime,
one pinned model, one pass, strict output validation. **Won't:** hosted inference, automatic downloads,
tool calls, source edits, new review routes, or release/deployment.

### Roadmap and Bounds

| Phase / outcome | Evidence / prerequisite | Reuse or delta | Active-time cap and bounds | Stop / recovery / next check |
|---|---|---|---|---|
| 1. Contract and local model evaluation | Exact model/license/digest; at least 20 locally labeled diffs; threshold written before run | Reuse the portable procedure and existing executor; no skill change | ≤2 active hours; ≤1 candidate model; ≤10 GiB artifact; $0 | Stop on license, digest, network, or headroom failure; return typed refusal |
| 2. One adapter and conformance | Phase 1 passes; selected host/runtime revision fixed | ≤1 adapter module and ≤1 focused contract suite; ≤4 source paths; lazy-load | ≤8 active hours; shared limits 300 changed lines / 8k input / 2k output; $0 | Stop if threshold fails or benchmark exceeds caps; disable adapter and retain existing review |
| 3. Consumer proof | Exact candidate, green source checks, required independent review | Reuse the existing host invocation; no deployment | ≤2 active hours; one exact consumer and one model/runtime profile | External checks wait on their owner with blocker and recheck; no ETA |

Total planned active cap: 12 hours across phases, refreshed when evidence changes. The generated
document remains under 600 lines and 64 KiB. No model download or implementation is performed by
this document-authoring increment.

### Deferred Ideas

Mobile browser invocation, a second runtime, model auto-discovery, public distribution, and paid
support remain deferred. Revisit mobile only when the browser can access the repository and execute
inference entirely on the same device without remote code transfer. Revisit a second adapter only
when a consumer provides an exact compatibility need and the existing adapter cannot meet it.

## GTM

### Segment, Offer, and Learning Loop

| Stream | Segment exists now | Distance to first dollar | Mechanism | Demand | Collected revenue |
|---|---|---|---|---|---|
| Free, local advisory review | Solo developers and small teams with source-custody or offline constraints; segment size unmeasured | First successful review after a compatible model is installed | FOSS host adapter; no paid plan, hosted inference, or overage | Hypothesis only; no interviews or trials recorded | None |
| One-time setup/integration help | Teams unable to configure a verified local runtime; existence and WTP unknown | One scoped setup after a repeated, observed blocker | Optional fixed-scope service; no product lock-in or paid runtime | Deferred pending buyer evidence | None |

**First-dollar hypothesis:** if several teams independently request help configuring a compliant local
runtime, offer one fixed-scope integration service while keeping the software, model source options,
and inference local. Do not build payments, subscriptions, telemetry, or a hosted review service.

**Experiment:** with separate outreach authorization, ask three reachable maintainers to describe
their current review workflow and source-custody constraint. Do not send repository contents. Continue
only if at least two independently report recurring pain and one requests a priced setup proposal; this
is a proposed threshold, not demand evidence. A failed threshold keeps the feature free and internal.

**Learn loop:** observed setup time, refusal causes, review usefulness, repeat invocation, and support
time → successor at `LOCAL-ADVISORY-REVIEW-001@revision`. Payment, WTP, repeat demand, and TCO each
need their own evidence. No external outreach is authorized by this record.

## C01–C16 Coverage

| ID | Decision | Source section | Evidence or gap | Owner | Next check / trigger |
|---|---|---|---|---|---|
| C01 Purpose, customer, pain | covered | PRD | Developer pain is a hypothesis; frequency and impact are unmeasured | Product owner | Authorized discovery interview |
| C02 Market and timing | deferred | GTM | No market sizing or timing evidence | GTM owner | Two sizing methods after segment discovery |
| C03 Offer and alternatives | covered | PRD / GTM | Free local tool and deterministic-review alternative stated; WTP unknown | Product owner | Before any pricing claim |
| C04 Product and experience | covered | PRD / MVP | Exact local/offline journey and VCCs specified; mobile-browser and edge-hosted paths deferred because they cannot yet prove same-device source custody | Product owner | Compatible on-device browser runtime appears |
| C05 Architecture and data | covered | TAD | Ownership, local data flow, adapters, and dependency boundaries specified; runtime proof pending | Technical owner | Adapter contract check |
| C06 Quality, security, and AI | covered | TAD / MVP | Threats, privacy, license, evaluation, and refusal controls specified; no runtime result yet | Security owner | Before model use |
| C07 Decisions and tradeoffs | covered | ADR-01 | Alternatives, consequence, and recovery specified | Architecture owner | Model pin/evaluation changes |
| C08 Smallest validated slice | covered | MVP | One local pass with four VCC groups; evidence is pending | Product owner | Local acceptance checks pass |
| C09 Acquisition through retention | deferred | GTM | No channel, activation, or repeat-use evidence | GTM owner | Authorized pilot |
| C10 Business operations | deferred | TAD / GTM | Support capacity, incident process, and model updates unobserved | Operations owner | First permitted user trial |
| C11 Organization and obligations | deferred | TAD | Jurisdiction, organizational duties, and model-license review remain open | Legal/operations function | Before distributing a model profile |
| C12 Financial viability | deferred | PRD / TAD | Cash cost, electricity, hardware, and unit economics unknown | Finance owner | Timed local benchmark and cost review |
| C13 Capital and milestones | deferred | GTM | Bootstrap is the default; no ask or funding evidence | Venture owner | Revisit only if validated demand requires capital |
| C14 ADLC execution | covered | MVP / ADR | Future code changes require scoped START, exact checks, independent review, and separate deploy authority | Repository owner | At implementation admission |
| C15 Audience projections | not-applicable | GTM | Internal discovery spec; no audience decision needs a deck or financial projection. Reviewed by Product owner. | Product owner | Reassess at external funding or partner decision |
| C16 Learning and next increment | covered | MVP / GTM | Thresholds and revisit triggers named; observations not yet collected | Product owner | After first authorized local trial |

**Coverage:** 16/16 dispositioned; 9/15 applicable covered; 6 deferred; 1 not applicable.
**Readiness:** local `spec-complete` for this record only; product implementation `undocumented`;
delivered `undocumented`. Demand and runtime readiness remain unvalidated.
