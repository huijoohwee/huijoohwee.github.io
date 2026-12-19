---
title: "Project Rules"
doc_type: "Guidelines"
version: "1.1.0"
date: "2026-09-10"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
runtime_readiness_policy: "fail-closed"
---

# Project Rules

## Scope and Ownership

This entry routes project-wide concerns to their existing owners. Load only the module needed for
the current task. Product-specific requirements and budgets belong in the product's PRD/TAD/ADR;
these guidelines do not establish production readiness or deployment authority.

| Concern | Single normative owner | Load when |
|---|---|---|
| Convention selection and syntax boundaries | [Conventions and syntax](./conventions-and-syntax-guidelines.md) | Choosing naming, formatting, token or serialization profiles |
| Shared CID, RAO and SVO meanings | [Shared contract](./cid-guidelines.md) | Joining requirements, actions and evidence |
| Buyer problem, scope and design decisions | [PRD/TAD/ADR](./prd-tad-adr-mvp-gtm-guidelines.md) | Defining or changing a product contract |
| Lifecycle, execution and release evidence | [ADLC](./adlc-guidelines.md) | Starting, validating or handing off work |
| Resource selection and cost | [Token and performance economics](./token-performance-economics-guidelines.md) | Choosing checks, tools or runtime resources |
| Reusable implementation boundaries | [Codebase maintainability](./codebase-maintainability-guidelines.md) | Changing source modules |
| Schema representation | [Schema guidelines](./schema-guidelines.md) | Changing serialized data contracts |
| Human/agent interaction | [User rules](./user-rules.md) | Clarifying intent or reporting results |

## Directives

Prioritize evidenced buyer pain, then the smallest complete journey that tests the value hypothesis,
and record assumptions apart from observations. The admission test for what to enforce is
[LEAN-AUDIT](https://github.com/huijoohwee/agentic-os/blob/c7818f015e1a2f880743f7ac28804304fc8fb684/guides/LEAN-AUDIT.md).
An MVP still handles failures that threaten its accepted journey, security, data integrity or
payment correctness. Its scope may be small; its acceptance criteria must be explicit.

Start containers, VMs, browsers, network tools and model calls only when a selected check needs them;
reuse suitable running resources and release only resources owned by the task.
A missing required capability blocks that check; it does not turn it into a pass. Resource and cost limits follow
[ADLC runtime rules](https://github.com/huijoohwee/agentic-os/blob/c7818f015e1a2f880743f7ac28804304fc8fb684/docs/adlc-runtime-rules.md).
A local check is not production runtime proof. ML metrics and latency examples are not universal gates.
MCP, graph processing, distributed tracing and a particular UI framework apply only to surfaces that use them. Preserve authored work, bound retries and make invalid
input or incomplete evidence visible at its boundary.

## Validation Checklist

Run the owning repository's checks (`npm test`, `npm run check`). Report passed, failed and blocked
boundaries separately with the exact candidate revision.
