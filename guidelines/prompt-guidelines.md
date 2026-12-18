---
title: "Prompt Guidelines"
doc_type: "Guidelines"
date: "2026-12-18"
lang: "en-US"
frontmatter_contract: "required"
version: "1.2.0"
---

# Prompt Guidelines

This file is the canonical prompt-authoring guide and reusable task-template source. The skeleton
below is a fill-in template; it does not grant authority or replace owner-defined runtime rules.

## Core Principles

**Metadata-First**: Auto-detect schema/domain/context -> embed in YAML frontmatter or header -> enable traceability

**GFM-Enhanced, CommonMark-Safe**: Design for visual richness (tables, task lists, collapsibles) -> ensure graceful degradation -> test without extensions

**Domain-Agnostic Templates**: Use `{{ semantic_placeholders }}` -> zero hardcoding -> universal algorithms -> schema-driven detection

## Reusable Task Templates

Use the skeleton below for bounded agent work. It does not define standing instructions, product
behavior, or runtime authority. [ADLC Guidelines](./adlc-guidelines.md) own task admission, budgets,
execution, and release; [Verification & Conformance](./prd-tad-adr-mvp-gtm-verification.md) own
finding types and evidence rules. Load only the sections needed for the task.

### Task-template contract

- State one observable outcome, included and excluded scope, owner, authorized capability, and exact
  write paths before procedure. A template never grants authority.
- State applicable limits in exact units and name each enforcing owner mechanism. Use only limits
  the host can observe or enforce; mark advisory limits clearly. Require a verified hard USD 0 cap
  or denial at quota for external effects. Unknown cost or headroom blocks; paid plans, add-ons, and
  overages are out of scope.
- Name capabilities by function. Keep vendor or model names in a labelled reference implementation,
  never as runtime requirements. Reuse the task owner's invocation contract instead of adding a
  parallel route or alias.
- For product work, follow [Selection Criteria](./prd-tad-adr-mvp-gtm-selection.md) and
  [Economics](./prd-tad-adr-mvp-gtm-economics.md): prioritize buyer pain, near-built minimum-change
  paths, and a first-dollar outcome. Keep demand unvalidated until observed.
- Link standing rules to their owner. Name the owner-defined checks and required result at each
  gate; the executor does not grade its own output.
- Bind each run to the exact template version and source revision. Report measured results and
  identify unknown or unmeasured evidence. Do not claim savings, readiness, or demand without
  evidence.

### Template anatomy

| Part | Required content | Omit when |
|:--|:--|:--|
| Outcome | One observable result | Never |
| Scope | Included and excluded paths, repositories, and behavior | Never |
| Authority | Owner, capability, write scope, and excluded effects | Never |
| Budget | Applicable time, byte, module, and cost limits with enforcement source | Never |
| Capabilities | Required tools or environment, named by function | A fixed host defines them |
| Rules | Protected constraints linked to their owner | Never |
| Steps | Small ordered steps with checks at relevant boundaries | One-step task |
| Validation | Existing owner checks and pass conditions, kept distinct by stage | Never |
| Finish | Stop conditions and owner-defined handoff | Never |
| Report | Evidence, remaining gaps, and unmeasured fields | Never |

Put outcome, scope, authority, and budget first so a truncated prompt still shows the run's limits.
Keep optional material on demand and within the host's enforced prompt-size limit; a word or token
estimate does not replace a byte limit.

### Risk and evidence

- Reuse owner checks. Add an evaluator, dependency, or workflow only after a reproduced failure, an
  inadequate native option, and owner approval.
- Match validation to risk and the owning workflow. A document check, behavior check, protected
  integration, and deployed revision prove different things.
- Compare equivalent before and after inputs for resource-improvement claims. Otherwise report the
  result as unmeasured; label insufficient evidence unknown.
- Keep authority, source integration, runtime readiness, deployment, and rollback as separate owner
  decisions and receipts.
- Stop on a reached limit, input drift, or missing required evidence. Report the blocker and
  recheck condition without inventing an ETA.

### Reusable task-template skeleton

```text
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
```

### Template review

- [ ] Outcome, scope, authority, and applicable budgets precede procedure.
- [ ] Write paths and excluded effects are explicit; no authority is inferred.
- [ ] Limits identify exact units and their enforcement mechanism.
- [ ] Rules link to their owner; no conflicting copy or override is introduced.
- [ ] Validation names owner checks and keeps proof stages distinct.
- [ ] The run binds to an exact template version and source revision.
- [ ] Resource and readiness claims have evidence; missing measurements are labelled.
- [ ] The template is on demand and within the host's enforced prompt-size limit.

## Markdown YAML Frontmatter Enforcement

- Canonical prompt docs and prompt-ready Markdown artifacts start with a valid YAML frontmatter block as the first block in the file.
- Frontmatter is the SSOT for metadata, prompt variables, provenance, active variants, and reusable context keys resolved by `{{ placeholders }}`.
- Canonical authored prompts use plain YAML for frontmatter and body-adjacent schema blocks; do not default to typed wrapper syntax in normal prompt authoring.
- Normalized `{key, type, value}` wrappers are allowed only in dedicated validation fixtures that explicitly test prompt ingestion or graph payload fidelity.
- Quote YAML scalars that contain reserved punctuation so strict parsers can read prompt metadata deterministically.
- Malformed frontmatter is a source defect, not an acceptable fallback path; fix the YAML instead of depending on silent parser recovery.

---

## Quick Reference

### Hierarchy (Max 4 Levels)
```markdown
# Component (1/doc)
## Section (3-7/doc)  
### Subsection (group related)
#### Detail (minimize)
```

### Element Matrix

| Content Type | GFM-First | CommonMark Fallback | When to Use |
|:-------------|:----------|:--------------------|:------------|
| **Structured data** | Aligned tables | Nested lists | Schemas, comparisons |
| **Progress/status** | `- [ ]` / `- [x]` | ✓/○ indicators | Checklists, validation |
| **Callouts** | `> ℹ️ **Note**:` | `**Note**:` | Warnings, tips |
| **Deep content** | `<details>` | Appendix sections | Optional depth |
| **Separation** | `---` (HR) | `---` | Major sections |

### Code Pattern
````markdown
```pseudocode
FUNCTION {{ operation }}({{ input_schema }}) -> {{ output_schema }}
  FOR EACH {{ entity }} WHERE {{ condition }}:
    {{ transformation }}
  RETURN {{ result_set }}
END
```
````

---

## Detection -> Template Flow

**Pattern**:
```markdown
## {{ Auto_Detected_Type }}

**Schema** (Inferred):
- `{{ field_name }}`: {{ type }} | {{ role }} | {{ constraint }}

**Suggested Operations**:
- [ ] {{ op_1 }} via {{ algorithm }} [O({{ complexity }})]
- [ ] {{ op_2 }} with {{ approach }}
```

### Transformation Patterns

| Type | Template | Example |
|:-----|:---------|:--------|
| **Aggregate** | `{{ fn }}({{ measure }}) GROUP BY {{ dim }}` | `AVG(score) GROUP BY category` |
| **Filter** | `WHERE {{ attr }} {{ op }} {{ val }}` | `WHERE confidence > 0.85` |
| **Join** | `{{ entity_a }} ⋈ {{ entity_b }} ON {{ key }}` | `orders ⋈ users ON user_id` |
| **Transform** | `{{ out }} = {{ fn }}({{ in_1 }}, {{ in_2 }})` | `profit = revenue - cost` |

---

## Provenance Tracking

```markdown
| Stage | Operation | Input | Output | Status |
|:------|:----------|:------|:-------|:-------|
| 1 | {{ transform_1 }} | {{ src }} | {{ mid }} | ✓ |
| 2 | {{ transform_2 }} | {{ mid }} | {{ out }} | ✓ |
```

**Quality Gates**:
- Schema compliance: 100%
- Confidence: {{ metric }} ≥ {{ baseline }} + 5%
- Latency: p99 < {{ threshold }}ms

---

## Anti-Patterns (Forbidden)

- Hardcoded: paths, names, thresholds, field values  
- Project-specific: company names, internal jargon  
- Structure: >4 nesting levels, tables with components  
- Brittleness: missing fallbacks, dataset dependencies

---

## Validation Checklist

**Structure**:
- [ ] Hierarchy ≤4 levels with clear headers
- [ ] GFM features have CommonMark alternatives
- [ ] Horizontal rules separate major sections

**Content**:
- [ ] All entities use `{{ template_syntax }}`
- [ ] Algorithms are domain-agnostic
- [ ] Schema-driven (not dataset-driven)
- [ ] Zero hardcoded assumptions

**Quality**:
- [ ] Provenance chain documented
- [ ] Metrics/validation defined
- [ ] Renders in GFM ✓ CommonMark ✓

---

## S-V-O Responsibility Pattern

**Compact S-V-O core:** `[component] -> [action] [object] via [method] -> delivers [artifact] for [consumer role]`

**Example:** `DataProcessor -> transforms raw_events via streaming_pipeline -> delivers normalized_records for AnalyticsEngine`

This compact form remains valid for a single, clear responsibility. The supplemental handoff-chain
form below makes the same responsibility's limit, recipient, verification, and failure route
explicit when those details are needed.

### Handoff-chain form

Read left to right in time: limits, component, mechanism, action, output, recipient, verification,
then failure path. The leading `within` bound and `via` method scope the whole chain. The trailing
`on failure` path applies to any unsuccessful hop, including a failed check. Each optional hop is
keyword-led, so it can be omitted as a unit without shifting the meaning of later hops.

```text
within <bound> | <component> | via <method> | transforms <input> | delivers <output> | to <consumer> | checked by <check> | on failure <next>
```

**Example**

```text
within 5m | DataProcessor | via streaming_pipeline | transforms raw_events | delivers normalized_records | to AnalyticsEngine | checked by schema_validator | on failure retry_queue
```

**Mermaid mapping:** `checked by` and `on failure` become additional edges off the main chain.
Mermaid has no native bound concept, so place the bound in a node label or class. Include the
verification node's failure edge when the same chain-wide fallback handles a failed check.

```mermaid
flowchart LR
  raw_events -->|"transforms via streaming_pipeline"| DataProcessor["DataProcessor<br/>within 5m"]
  DataProcessor -->|delivers| normalized_records -->|to| AnalyticsEngine
  normalized_records -->|checked by| schema_validator
  DataProcessor -.->|on failure| retry_queue
  schema_validator -.->|on failure| retry_queue
```
