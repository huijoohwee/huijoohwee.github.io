---
title: "Prompt Template Guidelines"
doc_type: "Guidelines Module"
date: "2026-12-18"
lang: "en-US"
frontmatter_contract: "required"
version: "1.0.0"
owner: "Technical Writer function"
local_rung: "undocumented"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
load_policy: "on-demand"
parent: "Prompt Guidelines"
parent_version: "1.1.0"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Prompt Template Guidelines

## Scope and ownership

This module covers reusable prompts that delegate bounded work to an agent. It does not own
standing instructions, product behavior, or runtime authority.

[Prompt Guidelines](./prompt-guidelines.md) owns prompt metadata, YAML frontmatter, placeholders,
provenance, and Markdown conventions. The [ADLC Guidelines](./adlc-guidelines.md) own task
admission, budgets, execution, and release. [Verification & Conformance](./prd-tad-adr-mvp-gtm-verification.md)
owns finding types and evidence rules. Load only the sections needed for the current task.

## Contract

A reusable task template must:

- State one observable outcome and its in-scope and excluded work before procedure.
- Name the owner, authorized capability, and exact write scope. A template never grants authority.
- State applicable limits in exact units and name the owner mechanism that enforces each limit.
- Respect the host's cost policy. Require a verified hard USD 0 cap or denial at quota for external
  effects. Never use paid plans, add-ons, or overages; unknown cost or headroom blocks.
- Name required capabilities by function. Put vendor or model names only in a labelled
  reference implementation, never as a runtime requirement.
- Use the task owner's existing invocation contract; do not invent a parallel route or alias.
- For product work, follow [Selection Criteria](./prd-tad-adr-mvp-gtm-selection.md) and
  [Economics](./prd-tad-adr-mvp-gtm-economics.md): prioritize buyer pain, near-built minimum-change
  paths, and a first-dollar outcome. Keep demand unvalidated until observed.
- Link standing rules to their owner instead of restating them or creating an override.
- Name the owner-defined validation set and the result required for each gate. Do not let the
  executor grade its own output.
- Keep optional material on demand and use the host's prompt-size limits. A word or token estimate
  does not replace an enforced byte limit.
- Bind each run to the template's exact version and source revision.
- Report measured results and identify unknown or unmeasured evidence. Do not claim savings,
  readiness, or demand without supporting evidence.

## Template anatomy

| Part | Required content | Omit when |
|---|---|---|
| Outcome | One observable result | Never |
| Scope | Included and excluded paths, repositories, and behavior | Never |
| Authority | Owner, capability, and write scope; excluded effects | Never |
| Budget | Applicable time, byte, module, and cost limits with enforcement source | Never |
| Capabilities | Required tools or environment, named by function | A fixed host defines them |
| Rules | Protected constraints, linked to their owners | Never |
| Steps | Small ordered steps with a check at the relevant boundary | One-step task |
| Validation | Existing owner checks and pass conditions, kept distinct by stage | Never |
| Finish | Stop conditions and owner-defined handoff | Never |
| Report | Evidence, remaining gaps, and unmeasured fields | Never |

Put the outcome, scope, authority, and budget first. A truncated prompt must still show the run's
limits. Use only budget units the host can observe or enforce; otherwise label the limit advisory.

## Risk and evidence

- Reuse existing owner checks. Add no evaluator, dependency, or workflow without a reproduced
  failure, an inadequate native option, and owner approval.
- Match validation to risk and the owning workflow. A document check, behavior check, protected
  integration, and deployed revision prove different things.
- Use comparable before and after inputs for a resource-improvement claim. Otherwise label it
  unmeasured; label insufficient evidence unknown.
- Keep authority, source integration, runtime readiness, deployment, and rollback as separate
  owner decisions and receipts.
- Stop when a limit is reached, an input drifts, or required evidence is unavailable. Report the
  blocker and recheck condition without inventing an ETA.

## Skeleton

    OUTCOME: [one observable result]
    SCOPE: [included and excluded paths, repositories, and behavior]
    AUTHORITY: [owner, capability, exact write scope, excluded effects]
    BUDGET: [applicable limits, exact units, enforcement source]
    CAPABILITIES: [required capabilities by function]
    RULES: [protected constraints with links to their owner]
    STEPS: [small ordered steps; name relevant checks]
    VALIDATION: [owner checks and required result for each stage]
    FINISH: [stop conditions and owner-defined handoff]
    REPORT: [evidence, risks, unknown and unmeasured fields]

## Review checklist

- [ ] Outcome, scope, authority, and applicable budgets precede procedure.
- [ ] Write paths and excluded effects are explicit; no authority is inferred.
- [ ] Limits identify exact units and the mechanism that enforces them.
- [ ] Rules link to their owner; no conflicting copy or override is introduced.
- [ ] Validation uses named owner checks and keeps proof stages distinct.
- [ ] The run binds to an exact template version and source revision.
- [ ] Resource or readiness claims have evidence; missing measurements are labelled.
- [ ] The template remains on demand and within the host's prompt-size limit.
