---
title: "Knowledge Graph JSON-LD Schema v1.0.0 - Pipeline and Renderer Guidelines Companion Continuation"
doc_type: "Schema Index Companion"
version: "1.0.1"
date: "2026-12-06"
lang: "en-US"
frontmatter_contract: "required"
owner: "Schema maintainers"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
load_policy: "on-demand"
lifecycle_status: "proposed"
semantic_owner: "../../guidelines/cid-guidelines.md#shared-field-contract"
---

# Knowledge Graph JSON-LD Schema v1.0.0 - Pipeline and Renderer Guidelines Companion Continuation

> Continuation from [`README.pipeline-and-renderer-guidelines.md`](./README.pipeline-and-renderer-guidelines.md) (root index: [`README.md`](./README.md)).

## 📚 Resources

- **Example Data:** See [`example-graph.jsonld`](./example-graph.jsonld) and [`example-lean-startup-layer-modes.jsonld`](./example-lean-startup-layer-modes.jsonld)
- **Renderer Palette:** See [`colors.jsonld`](./colors.jsonld) (Lean Startup MVP node/edge palette shared across layer modes)
- **Authoring & Execution Owners:** See [`cid-guidelines.md`](../../guidelines/cid-guidelines.md) and [`adlc-guidelines.md`](../../guidelines/adlc-guidelines.md)

---

## 🤝 Contributing

### **Adding Language Support**
1. Open a scoped lane in the owning repository (`npm run lane -- <scope> --write=<paths>`)
2. Add `@language` entries to `rdfs:label` and `rdfs:comment`
3. Update `@context` default language if needed
4. Verify with `npm run test:source` and `python3 schema/agentic-rag/sync_map.py --mode check`

### **Extending Schema (Backward Compatible)**
1. Add new optional fields to [`v1/context.jsonld`](./v1/context.jsonld)
2. Increment minor `schemaVersion` (`1.0.0` → `1.1.0`)
3. Document in schema `changeLog` metadata and [`README.md`](./README.md)
4. Never make new fields required within the same major version

---

## ⚖️ License

MIT License - Use freely in commercial and open-source projects

---

## 📞 Support

- **Issues:** [huijoohwee.github.io/issues](https://github.com/huijoohwee/huijoohwee.github.io/issues)
- **Discussions:** Agentic GraphRAG and ADLC schema patterns
- **Maintainer:** Schema maintainers

**Status:** Declarative schema specification (source checks only; runtime and deployment readiness require separate stage receipts)
