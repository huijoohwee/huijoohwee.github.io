---
title: "Agentic Guidelines & Schema Repository"
doc_type: "Repository Index"
version: "1.0.0"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Website documentation maintainers"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
load_policy: "on-demand"
lifecycle_status: "proposed"
---

# Agentic Guidelines & Schema Repository

This repository owns universal, provider-neutral authoring and execution guidelines (`guidelines/`), declarative JSON-LD reference schemas (`schema/agentic-rag/`), and deterministic source-contract validators (`scripts/`).

- **On-demand loading**: Load only the concern module and section anchor needed for the active stage; do not preload the entire guideline corpus.
- **Evidence boundary**: Repository checks verify source structure, YAML frontmatter, link/anchor closure, and pinned digests only. Runtime readiness and production delivery require separate stage-gate receipts.
- **Workspace routing**: Cross-repository ownership is indexed in [`agentic-os/DOCUMENTS.md`](https://github.com/huijoohwee/agentic-os/blob/main/DOCUMENTS.md); this README routes only repository-local surfaces.

## Guideline Corpus (`guidelines/`)

| Concern | Primary entry point | Scope |
|---|---|---|
| Execution lifecycle (ADLC) | [`guidelines/adlc-guidelines.md`](./guidelines/adlc-guidelines.md) | Roles, mechanical evaluator independence, per-task budgets, scoped lane admission, atomic convergence, release lifecycle, and runtime readiness |
| Product, architecture & venture authoring | [`guidelines/prd-tad-adr-mvp-gtm-guidelines.md`](./guidelines/prd-tad-adr-mvp-gtm-guidelines.md) | PRD/TAD/ADR specification contracts, readiness ladder, verification, Venture Record, Lean Startup, Pitch Deck, Business Plan, and Financial Model |
| Shared semantic grammar | [`guidelines/cid-guidelines.md`](./guidelines/cid-guidelines.md) | Canonical Context–Intent–Directive (CID), Role–Action–Outcome (RAO), and Subject–Verb–Object (SVO) field contract |
| End-to-end artifact continuity | [`guidelines/adlc-artifact-continuity.md`](./guidelines/adlc-artifact-continuity.md) | CID-to-RAO coverage, companion joins, revision freshness, and successor feedback |
| Production release protocol | [`guidelines/adlc-production-release-lifecycle.md`](./guidelines/adlc-production-release-lifecycle.md) | Release Frontier sealing, typed adapter ports, human authorization, transport-separated verification, and rollback |
| Documentation & frontmatter contracts | [`guidelines/documentation-guidelines.md`](./guidelines/documentation-guidelines.md), [`guidelines/runtime-frontmatter-guidelines.md`](./guidelines/runtime-frontmatter-guidelines.md) | Single-source authoring, companion sharding (`< 600` lines), and bounded YAML metadata |

## Declarative JSON-LD Schemas (`schema/agentic-rag/`)

| Surface | Path | Role |
|---|---|---|
| Schema index & sync rules | [`schema/agentic-rag/README.md`](./schema/agentic-rag/README.md) | Directory inventory, JSON-LD projection boundary, and upstream documentation sync rules |
| Base vocabulary context | [`schema/agentic-rag/v1/context.jsonld`](./schema/agentic-rag/v1/context.jsonld) | Published JSON-LD `@context` vocabulary |
| Role → Action → Outcome projection | [`schema/agentic-rag/roles-actions-outcomes-schema.jsonld`](./schema/agentic-rag/roles-actions-outcomes-schema.jsonld) | Declarative RAO/SVO reference serialization bound to `cid-guidelines.md` and `adlc-artifact-continuity.md` |
| Venture evidence profile | [`schema/agentic-rag/venture-evidence.jsonld`](./schema/agentic-rag/venture-evidence.jsonld) | Optional business-signal context separating observed, forecast, and inferred evidence |
| Guideline & document maps | [`schema/agentic-rag/agenticrag-guidelines-and-surfaces-map.graph.jsonld`](./schema/agentic-rag/agenticrag-guidelines-and-surfaces-map.graph.jsonld), [`schema/agentic-rag/agentic-graph-documents-map.graph.jsonld`](./schema/agentic-rag/agentic-graph-documents-map.graph.jsonld) | Structural sync maps joining guidelines, schema surfaces, and upstream documentation |
| Cross-repo source grounding | [`schema/agentic-rag/prd-tad-adr-mvp-gtm-grounding.json`](./schema/agentic-rag/prd-tad-adr-mvp-gtm-grounding.json) | Bounded 7-repository commit and blob SHA-256 snapshot |

## ADLC Operator Loop & Validation (`docs/`)

1. **Start (`START`)**: [`docs/START-WORKFLOW.md`](./docs/START-WORKFLOW.md) — verify `npm run doctor`, then open one isolated scoped lane (`npm run lane -- <scope> --write=<paths>`) from clean canonical `main`.
2. **Verify (`check`)**: [`docs/REPOSITORY-VALIDATION.md`](./docs/REPOSITORY-VALIDATION.md) — run focused checks while editing (`npm run guideline:check`, `npm run agenticrag:guidelines-map:check`, `npm run check`) and `npm test` / `npm run test:source` before integration.
3. **Integrate (`LAND` → `END`)**: [`docs/RELEASE-WORKFLOW.md`](./docs/RELEASE-WORKFLOW.md) — publish the scoped candidate (`npm run land -- --message="<message>"`), pass required check `adlc-policy-contract`, squash-merge, fast-forward canonical `main`, and record exact lane completion.
4. **Deploy (`DEPLOY`)**: [`docs/DEPLOY-WORKFLOW.md`](./docs/DEPLOY-WORKFLOW.md) — `.github/workflows/pages.yml` seals `index.html`, `guidelines/`, and the three published `/schema/agentic-rag/` JSON-LD routes (`v1/context.jsonld`, `venture-evidence.jsonld`, `example-venture-evidence.jsonld`), verifies loopback Development readback, and promotes the identical artifact to Production under explicit candidate-SHA authorization.

Curated references and historical migration notes live in [`docs/reference.md`](./docs/reference.md).
