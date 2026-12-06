---
title: "ADLC Proportionate Closeout"
doc_type: "Guideline Module"
version: "1.3.0"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Convergence controller function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
provider_neutral: true
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Proportionate Closeout

This module selects the least-powerful closeout profile that fully satisfies sealed Operator intent. It scales applicable work, never the rigor of a triggered obligation. The main [ADLC Guidelines](./adlc-guidelines.md) retain protected integration, atomic convergence, preservation, and finding authority; the [Production Release Lifecycle](./adlc-production-release-lifecycle.md) retains delivery and publication authority; the [Rapid MVP Sprint Profile](./adlc-rapid-prd-tad-adr-mvp-gtm-sprint.md) may compress elapsed time but never these obligations.

```text
Closeout Plan = sealed outcome + exact subject set + write scopes + applicable adapters + cleanup effects + evidence keys
Proportionate = omit only non-triggered work; never weaken, skip, or relabel triggered work
```

## Outcome Profiles

| Sealed outcome | Required path | Authority not created |
|---|---|---|
| `review-ready` | Independently verify and preserve one immutable exact-head candidate with its ownership and named-check evidence | No canonical integration, claim retirement, deployment, publication, or cleanup authority |
| `source-integrated` | Complete `review-ready`, protected integration, exact-canonical verification, and claim retirement where a claim applies | No deployment or publication authority |
| `production-released` | Complete `source-integrated` and the full joined Production Release Lifecycle for every triggered target | No authority beyond the authorized target and cleanup effects |

Cleanup is an explicit effect attached to a profile, not a reason to select a stronger profile. A source mutation whose actual integration effect automatically deploys or publishes is production-triggering even if it is labelled source-only; separate the effects or select `production-released`.

## Full END ADLC

`source_complete` closes one lane's source obligations; it is not a product-delivery claim. Full END
ADLC is complete only when these four outcomes join to the same exact lane and candidate:

1. **Source:** the candidate is integrated into the current protected canonical remote frontier, or a policy-approved
   successor disposition is recorded. A supersession receipt records supersession, not a merge.
2. **Development to Production:** when the product has distinct Dev and Prod stages, Dev readback and
   promotion/readback in Prod bind the same candidate digest. A Prod-only deployment or an excluded
   path needs an exact product-owner applicability/no-deploy disposition and reason.
3. **Product delivery:** required live route, runtime and feature/planning handover evidence joins the
   release receipt; the exact rollback predecessor or rollback outcome is recorded.
4. **Workspace cleanup:** stop and unmount every task worktree; verify its exact cleanup/quarantine
   receipt and absent checkout path. Branch, object and byte-deletion choices remain separate
   dispositions; a mounted worktree or pending cleanup keeps full END ADLC open.

Every triggered outcome needs current evidence. Missing, stale or ambiguous evidence keeps END ADLC
open. Mark a stage `not-applicable` only with its exact owner and product-scope reason. See the
[production release lifecycle](./adlc-production-release-lifecycle.md) for receipt and effect details.

## Applicability and Selection

- Seal the requested outcome, exact subjects, effect envelope, destructive reach, externally visible consequences, and requested cleanup before closeout starts
- Select the least-powerful profile satisfying that sealed intent; never infer delivery from a request to review or integrate, and never down-classify an actual delivery or publication effect
- Load runtime, schema, security, cross-repository, deployment, publication, and client-convergence adapters only when the changed surfaces or requested outcome trigger them
- Record every omitted adapter and checklist row as `not-applicable` with the absent trigger; `not-applicable` is neither passed evidence nor permission to omit a triggered obligation
- Treat missing, stale, conflicting, or unclassifiable intent or effect evidence as `blocked`; uncertainty always selects more proof or no mutation, never a weaker profile
- Direct source integration means bypassing irrelevant production ceremony, never bypassing branch protection, required checks, ownership, fencing, independent evaluation, or exact-canonical verification

## Parallel Scheduling and Evidence Reuse

- Let every reviewed, dependency-ready, disjoint lane proceed immediately; unrelated worktrees, claims, reviews, deployments, and cleanup cannot block it
- Serialize only overlapping scopes and updates to the same canonical frontier; continue every other ready unit within recorded evaluator and coordination capacity
- Keep value closure on the critical path and schedule non-blocking housekeeping after it; cleanup remains on the critical path only when the sealed outcome requests it or retained projections consume required capacity
- Reuse immutable evidence only when candidate head and tree, policy revision, dependency closure, named-check and evaluator revisions, and every declared base-sensitive input still match; revalidate the current canonical frontier separately before integration
- Unrelated observations outside the dependency and conflict sets do not invalidate reusable evidence; changed relevant input invalidates only its dependent evidence and downstream joins

## Source-Integration Fast Path

`reviewed exact head → required checks → protected integration → exact-canonical verification → retire claim → optional exact clean worktree removal`

- Every arrow is a receipt-bearing transition owned by the main execution set; the short path changes no gate and creates no deployment authority
- Permit exact worktree removal under the original bounded authorization only when that removal was explicitly requested, the exact subject is unchanged, canonical value closure is proven, and current cleanup eligibility passes
- If optional cleanup fails after proven integration, record `integrated-retained`, preserve the projection and recovery identity, and resume only cleanup; cleanup failure must not invalidate or repeat a proven merge
- `integrated-retained` is a closeout disposition, not a second task success state; requested cleanup remains unresolved and the whole requested closeout is not complete

## Preservation and Maintenance Boundary

- Consume the Atomic Lane Convergence inventory, value-preservation, retirement, and no-discard rules by reference; this module defines no alternate keep, port, drop, or ambiguous classification
- Preserve every dirty, divergent, active, parked, ambiguous, unrelated, or uniquely valuable item in its owner-bound lane or verified immutable recovery object
- Treat exact clean-worktree removal, worktree-registration pruning, remote-tracking metadata pruning, local-branch deletion, remote-branch deletion, recovery-object retirement, reflog expiry, and unreachable-object pruning according to their separately authorized effect classes
- Branch deletion, remote-ref deletion, and object pruning remain separate explicit maintenance effects; a request for exact worktree removal grants none of them

## Receipt and Finding Projection

This module creates no parallel authority or finding vocabulary. Existing task, Integration, atomic convergence, and Production Release receipts remain the single source of truth. Their closeout projection records the sealed outcome, profile-selection basis, applicable and `not-applicable` adapters, new and reused evidence digests, value disposition, canonical proof, claim disposition, cleanup result, retained recovery locators, untouched inventory, evaluator revision, and terminal status.

Use existing findings by violated owner: unrelated disjoint delay is `coordination-revision-churn`; protected-control bypass is `canonical-control-bypass`; reintegration is `duplicate-change-reintegrated`; unsafe cleanup is `cleanup-ownership-unproven`; and premature publication is `publication-before-live-verification`.

## Validation Checklist

- [ ] Sealed outcome and actual effect envelope select the least-powerful sufficient profile
- [ ] Applicable adapters are loaded; every omitted adapter has an evidence-backed `not-applicable` reason
- [ ] Disjoint ready lanes continue; only overlap, dependency, frontier, or evidenced capacity causes serialization
- [ ] Reused evidence matches its complete immutable key and current canonical integration is revalidated separately
- [ ] The selected outcome's protected receipts and exact verification all join
- [ ] Every value-bearing or ambiguous item remains canonically included or recoverably preserved
- [ ] Cleanup uses only its exact authorized effects; retained cleanup never replays integration or hides incomplete requested work
- [ ] Full END ADLC joins source, applicable Dev/Production delivery, product/runtime handover, and requested workspace cleanup for one exact candidate

## Change-Class Fast Path

The source-integration fast path above treats every change class uniformly. A repository profile may declare a change-class fast path that relaxes only the cleanup authority-chain requirement for declared non-runtime documentation change classes, never cleanup mechanics, quarantine, or evidence invariants. When observed lane diffs prove that a completed source integration touched only declared non-runtime documentation surfaces and triggered zero delivery effects, local operator consent is the least-powerful sufficient authority for lane cleanup.

```text
Change-Class Fast Path = sealed non-runtime documentation outcome + observed lane-diff confirmation + local-consent cleanup authority
Proportionate = relax only the cleanup authority chain for the verified change class; never weaken quarantine, receipts, or fail-closed gates
```

### Declared change classes

| Declared class | Observed lane-diff confirmation required | Terminal cleanup authority |
|---|---|---|
| `docs-only` | Every touched path matches the repository profile's declared non-runtime documentation patterns and triggers zero deployment or publication effects | `local-consent` (local operator consent is sufficient; no remote protected-authority chain required for post-integration lane cleanup) |
| `mixed` (default) | No relaxation; the full protected-authority chain applies | `protected` (full remote-authority completion chain) |

When an observed lane diff diverges from a declared `docs-only` class or carries ambiguous effect reach, the controller refuses the fast path and falls back fail-closed to `protected`; forced bypass of a required authority chain remains `canonical-control-bypass`. Uncertainty always selects stronger proof, never weaker authority.

### Bounded stale-projection sweep

Lane projections that are (a) proven integrated into the canonical frontier, (b) past a declared staleness window, and (c) unmounted from every active worktree may be batched into one bounded retirement plan under local operator consent. Sweeps project eligible refs to recoverable quarantine rather than deleting unrecovered bytes, preserving the no-discard invariant, and every candidate still requires explicit per-plan digest authorization and stopped-lane proof before application.

### Derived non-authority fields

Deterministic completion-scaffold tooling may pre-fill locally derivable inventory, expiry, and immutable-revision fields while enumerating derived fields alongside remaining authority placeholders. Local derivation never populates or simulates authenticated remote-authority decisions.

### Invariants never relaxed

These remain mandatory for every change class, including `docs-only`:

- Separate receipts per effect (source, integration, deployment, rollback, cleanup, and sync)
- Recoverable quarantine over unrecoverable byte deletion
- Fail-closed behavior on incomplete or stale evidence (retain projections rather than risking wrong prunes)
- Authenticated human authorization through the configured interaction adapter for production deployment or rollback
- Protected integration controls, required checks, ownership, fencing, and exact-canonical verification

A `docs-only` change whose integration triggers an actual deployment or publication effect is production-triggering regardless of label; separate the effects or select `production-released`.

### Reference implementation — Agentic OS CLI surface

In repositories using the Agentic OS reference implementation:

- `docs-only` confirms every touched path matches `docs/`, `guides/`, `*.md`, or repository-root Markdown files (`providerAuthority: false`, `authorityTerminalState: 'local-consent'`).
- Cleanup planning and status run via `./node_modules/.bin/agentic-os cleanup-user plan --change-class=docs-only`, `./node_modules/.bin/agentic-os cleanup plan --mode=local-consent --change-class=docs-only`, and `npm run completion:status -- --ref=<lane>`.
- Bounded stale sweeps run via `./node_modules/.bin/agentic-os cleanup-user sweep --stale-older-than=<days> [--merged] [--no-active-worktree]` with `--authorize=<plan-digest>` and `--stopped`.
- Deterministic scaffold derivation runs via `npm run completion:scaffold -- --ref=<lane> --derive`, leaving authenticated GitHub Actions authority fields as explicit placeholders.
