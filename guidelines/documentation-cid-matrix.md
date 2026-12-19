---
title: "Documentation CID Matrix & Guards Module"
doc_type: "Guidelines Module"
version: "1.0.1"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
parent: "Documentation Guidelines"
parent_version: "2.2.3"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Documentation CID Matrix & Guards Module

## Scope & Ownership

Owns the prohibited-pattern guards.

This module is loaded on demand from [Documentation Guidelines](./documentation-guidelines.md), which keeps the binding rules. It carries one responsibility and stays under the 600-line file budget.

---

## Anti-Pattern Guards

**Documentation Content**:
❌ Hardcoded project names, dataset labels, or vendor-specific identifiers in rules or examples
→ ✅ Use placeholders (`[...]`); keep all examples domain-agnostic

❌ Vague or non-observable acceptance criteria ("documentation is complete", "system is working")
→ ✅ Every criterion expressible as a VCC: one measurable end state + a stated check + scope constraints

❌ Flat documentation without layer flows or component specs
→ ✅ Structure documentation with transformation flows; layer flows with component specs

❌ Component documentation with no stated responsibility
→ ✅ Every component documented with an SVO responsibility statement

❌ Configuration parameters with no impact description or default value
→ ✅ Every parameter documented with default, min, max, interval, and impact description

**Schema and API**:
❌ Schema contracts with implicit or undocumented fields
→ ✅ All required and optional fields documented; vocabulary mappings explicit

❌ Query interfaces with no traversal strategy or intent classification documentation
→ ✅ Query logic documented with intent-to-strategy mappings

❌ Export formats with undocumented field mappings
→ ✅ All export field mappings specified; metadata preservation documented

**AI Pipelines**:
❌ AI pipelines documented only as data flows with no harness contract
→ ✅ Every AI pipeline has an Orchestration/Harness Flow with dispatcher, executor, observer, and consumer roles named

❌ Agentic loops with no max-iteration bound or circuit-breaker condition
→ ✅ Every loop specifies max iterations and a circuit-breaker exit condition; token spend is bounded and observable

❌ Token cost treated as invisible; no prompt/completion budget documented
→ ✅ Token budget estimated and documented per pipeline; actuals tracked and compared to estimates

**Provenance and Versioning**:
❌ Output artifacts with no extraction method label or source tracking
→ ✅ Every artifact tagged with extraction method and source provenance

❌ Schema changes without version bump or migration script
→ ✅ Semantic versioning applied; breaking changes accompanied by migration scripts

❌ Confidence scores with no decay rule or propagation documentation
→ ✅ Confidence propagation and decay rules stated explicitly

**Maintenance and Automation**:
❌ Documentation artifacts maintained manually when they can be generated
→ ✅ Automation contracts documented; generated artifacts regenerated via scripted workflows

❌ Status coverage matrices using domain-specific symbols or individual names
→ ✅ Neutral indicators (`[x]` / `[ ]`); role-based stewardship columns
