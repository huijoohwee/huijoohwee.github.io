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

These profiles describe the evidence required by the requested outcome; they are not separate END commands.
The pinned lifecycle owner provides one END entry point and applies the repository's committed profile.

| Sealed outcome | Required path | Authority not created |
|---|---|---|
| `review-ready` | Independently verify and preserve one immutable exact-head candidate with its ownership and named-check evidence | No canonical integration, claim retirement, deployment, publication, or cleanup authority |
| `source-integrated` | Complete `review-ready`, protected integration, exact-canonical verification, and claim retirement where a claim applies | No deployment or publication authority |
| `production-released` | Complete `source-integrated` and the full joined Production Release Lifecycle for every triggered target | No authority beyond the authorized target and cleanup effects |

Cleanup is an explicit effect attached to a profile, not a reason to select a stronger profile. A source mutation whose actual integration effect automatically deploys or publishes is production-triggering even if it is labelled source-only; separate the effects or select `production-released`.

## Source END and product completion

`source_complete` means the lane's source obligations are complete. Run the single pinned lifecycle command from
canonical after LAND: `npm run end -- --ref=<lane> --stopped`. END binds the published candidate, checks current
review and required checks, applies authorized source/sync/cleanup effects from the repository profile, and reports
the exact terminal status. Resolve a named blocker and retry the same command; do not repeat completed checks or ask
again for unchanged approval.

Source END is not a product-delivery claim. When the requested outcome triggers deployment, publication, or runtime
handover, complete those owner workflows separately and bind their Dev/Prod readbacks, route/runtime proof, handover,
and rollback predecessor to the same candidate. For no-deploy, record the product owner's reason for the exact
changed paths. A delivery-bound outcome stays open until those receipts join; non-triggered delivery adds no END
step. See the
[production release lifecycle](./adlc-production-release-lifecycle.md) for effect-specific evidence.

## Applicability and selection

- Use the repository's committed profile and the explicit requested outcome to determine applicable effects.
- Run only the checks and evidence required by changed surfaces and triggered obligations; reuse evidence while its exact inputs remain current.
- Do not infer deployment or publication authority from source approval. If the candidate or a required input drifts, refresh only the affected evidence.
- Missing or conflicting evidence blocks the affected effect; it never weakens branch protection, ownership, required checks, or exact-canonical verification.

## Parallel Scheduling and Evidence Reuse

- Let every reviewed, dependency-ready, disjoint lane proceed immediately; unrelated worktrees, claims, reviews, deployments, and cleanup cannot block it
- Serialize only overlapping scopes and updates to the same canonical frontier; continue every other ready unit within recorded evaluator and coordination capacity
- Keep value closure on the critical path and schedule non-blocking housekeeping after it; cleanup remains on the critical path only when the sealed outcome requests it or retained projections consume required capacity
- Reuse immutable evidence only when candidate head and tree, policy revision, dependency closure, named-check and evaluator revisions, and every declared base-sensitive input still match; revalidate the current canonical frontier separately before integration
- Unrelated observations outside the dependency and conflict sets do not invalidate reusable evidence; changed relevant input invalidates only its dependent evidence and downstream joins

## Source-Integration Fast Path

`reviewed exact head → required checks → protected integration → exact-canonical verification → retire claim → profile-selected cleanup`

- Every arrow is a receipt-bearing transition owned by the main execution set; the short path changes no gate and creates no deployment authority
- END performs only profile-authorized cleanup after exact integration and current cleanup eligibility are proven; do not run a second cleanup path for the same lane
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

## Completion check

- [ ] The exact candidate has current review and required-check evidence.
- [ ] END reports the requested source outcome complete, or one named blocker remains.
- [ ] Triggered delivery has its separate owner receipts; unrequested effects and ambiguous bytes remain untouched.

## Profile-selected cleanup

The committed repository profile selects cleanup authority and quarantine behavior. A change-class rule may apply
only when the profile explicitly declares it and the observed diff matches. This affects cleanup eligibility only;
it does not grant integration, branch/ref deletion, byte discard, deployment, or publication authority. END is the
single lane closeout path. Separate stale-inventory maintenance remains outside routine END and follows the owner
cleanup guide when specifically requested.

### Bounded stale-projection maintenance

Stale-projection sweeps are separate maintenance, not END. Use them only for an explicitly requested inventory cleanup
and follow the owning repository's exact plan and recovery rules.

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

### Reference implementation — Agentic OS

Agentic OS consumers use the shared [release workflow](https://github.com/huijoohwee/agentic-os/blob/main/docs/RELEASE-WORKFLOW.md)
for lane closeout and its [cleanup guidance](https://github.com/huijoohwee/agentic-os/blob/main/guides/USER-CLEANUP.md)
only when END reports a cleanup blocker or a separate stale-inventory cleanup was requested. Do not add a local END variant.
