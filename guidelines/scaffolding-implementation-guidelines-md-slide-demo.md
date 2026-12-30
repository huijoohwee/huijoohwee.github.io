---
title: "Scaffolding Implementation Slide Example"
doc_type: "Example"
version: "2.0.0"
date: "2026-12-31"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
runtime_readiness_policy: "fail-closed"
graphId: "md:scaffolding-implementation-slide-example"
continuity_id: "EXAMPLE-SCAFFOLDING-SLIDES"
theme: "academic"
transition: "fade"
---

# Scaffold to production

Worked example of the native slide forms

> Sample figures. Not measured.

<!--
This deck shows the syntax in the slide guidelines. The implementation guide owns the phases.
-->

---

## Each phase ends with one check

- [Read the phases](./scaffolding-implementation-guidelines.md)
- [Open the diagrams](./scaffolding-implementation-diagram.md)
- [Look up slide syntax](./markdown-slide-styling-guidelines.md)

---
transition: slide-left
---

## Checks grow with scope

- Start with one test
- Add a contract at each seam

::right::

```mermaid
xychart-beta
title "Checks per phase"
x-axis "Phase" [Scaffold, Build, Release]
y-axis "Checks"
bar "Sample" [4, 11, 18]
```

> Sample figures. Not measured.

---

## Three limits hold the plan

- **Lines per file**: 600
- **New services**: 0
- **Spend**: USD 0

---

## Decide in this order

<v-clicks>

1. Name the owner
2. Write the check
3. Build the smallest slice

</v-clicks>

---
layout: center
background: '#14213d'
class: text-white
---

## Start with the check

Then write the code that passes it.
