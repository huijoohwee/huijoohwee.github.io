---
title: "Documentation Guidelines"
doc_type: "Guidelines"
version: "2.2.3"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Documentation governance function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: true
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
---

# Documentation Guidelines

## Scope & Neutrality Contract

The universal, neutral, agnostic and modular contract is owned by [codebase neutrality](./codebase-neutrality-guidelines.md). Documentation standards derive from document content and parsed frontmatter only, never from file names, directory layout or downstream mirrors; examples use placeholders (`[...]`).

---

## Document Routing and Ownership

An index routes readers; a dictionary defines terms; a guideline defines common
authoring rules; a product contract defines local behavior and validation.
Assign each concern one authoritative owner. References may cross repositories;
copied editable definitions must not become competing authorities.

Maintain one workspace routing entry point and reuse existing local indexes.
Choose its filename for the repository's conventions; names such as `DOCUMENTS.md`
or `INDEX.md` do not determine authority. Declare scope and owner in the content.
Do not create both for the same audience and inventory. A local README may link
to the workspace entry and enumerate only its own product documents.

Keep complete inventories, schema meanings, version pins and check commands at
their existing registry owners. The routing page links those registries instead
of copying their rows. Resolve directory inventories on demand; do not add a
recursive workspace scan or load the full corpus into every agent session.

Shared dictionaries retain one editable source. Compatibility projections require
the [shared frontmatter guideline's distribution contract](runtime-frontmatter-guidelines.md#validation-and-distribution).
Local terminology and product schemas stay with their behavior owner. Common
semantic fields reuse their shared definitions; local profiles may narrow them.

Use explicit repository/path links for discovery. Mutable branch links are not
revision evidence: validation records bind the selected source revision separately.
Offline resolution uses explicitly selected local sources or locked assets;
missing sources remain unavailable. Index entries never confer runtime authority.
When moving a source, repair inbound links and remove replaced definitions in
the owning migration; preserve only required, validated compatibility surfaces.

Keep an editable product specification, including its PRD, TAD, ADR, MVP, GTM,
and demo requirements, in the repository that owns the implementation. Follow
that owner's existing document layout and stable naming convention. Join a
separate demo script or companion by continuity ID and exact source revision;
keep runnable demo code and fixtures with their runtime owner. Create a
dedicated demo directory only when an independently runnable example needs it.

Keep shared authoring guidelines at their shared owner and product-specific
rules with the product. A personal draft must identify its intended owner and
provisional status; it does not grant a second editable product authority.
Use source history for ordinary earlier versions. If a separate historical
snapshot is retained, mark it immutable and record its source repository,
path, revision, digest, and successor. A published copy must identify the same
source and revision, remain read-only, and pass the applicable publication
gate; its directory name does not establish live deployment or readiness.

### Reference implementation

The [workspace document owners][workspace-document-owners] page routes seven
repositories to their existing concern owners. Its repository choices are an
example, not a requirement of this universal guideline.

[workspace-document-owners]: https://github.com/huijoohwee/agentic-os/blob/main/DOCUMENTS.md

---

## Markdown YAML Frontmatter Enforcement

Use [conventions and syntax](conventions-and-syntax-guidelines.md) to select the
applicable language, namespace and product profile without duplicating its rules.
Apply the [shared runtime frontmatter contract](runtime-frontmatter-guidelines.md)
for YAML syntax, metadata ownership, provenance and validation boundaries.
Local documentation and schema profiles declare their additional fields below.

## Directive Grammar (CID)

The Context/Intent/Directive grammar is owned by [shared contract](./cid-guidelines.md).

The sections below are stubs that keep their anchors stable for inbound references.

## Required Document Sections

Owned by [Documentation Sections & Templates Module](./documentation-sections-templates.md).

## Component Documentation Template

Owned by [Documentation Sections & Templates Module](./documentation-sections-templates.md).

## Flow Patterns Documentation

Owned by [Documentation Sections & Templates Module](./documentation-sections-templates.md).

## Provenance and Traceability

Owned by [Documentation Provenance & Quality Module](./documentation-provenance-quality.md).

## Quality Metrics Documentation

Owned by [Documentation Provenance & Quality Module](./documentation-provenance-quality.md).

## Schema and API Documentation

Owned by [Documentation Provenance & Quality Module](./documentation-provenance-quality.md).

## Maintenance Documentation

Owned by [Documentation Provenance & Quality Module](./documentation-provenance-quality.md).

## Anti-Pattern Guards

Owned by [Documentation CID Matrix & Guards Module](./documentation-cid-matrix.md).

## Documentation Validation Checklist

### Pre-Commit (Required)

- [ ] Zero hardcoded project, dataset, or vendor names in rules and examples
- [ ] All schemas include CID annotations
- [ ] SVO structure validated in all directives
- [ ] Configuration parameters have impact descriptions and default values
- [ ] Algorithm descriptions use universal, domain-agnostic operations
- [ ] YAML frontmatter is valid and complete

### Code Review (Required)

- [ ] No domain-specific examples or coupled documentation
- [ ] Structure-semantic separation maintained throughout
- [ ] Provenance mechanisms documented (source tracking, extraction method, confidence)
- [ ] Quality metrics defined with computation methods
- [ ] Anti-patterns explicitly listed with corrections

### Post-Documentation (Required)

- [ ] Domain blindness tests documented; ≥ 3-domain validation specified
- [ ] All transformation patterns use From-To format
- [ ] All parameters logged for reproducibility
- [ ] VCCs derived from every acceptance criterion
- [ ] Topology documented for every system with ≥ 3 components
- [ ] Token budgets documented for every AI-powered pipeline
- [ ] Schema versioned and migration scripts provided for breaking changes
- [ ] Automation contracts documented; no manually maintained generated artifacts

Document locators and format follow the [shared naming profile](conventions-and-syntax-guidelines.md#document-locators-and-format); timestamps belong to immutable records, while living owners retain stable links.
