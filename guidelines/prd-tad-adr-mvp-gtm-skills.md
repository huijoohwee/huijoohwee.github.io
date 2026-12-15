---
title: "Shared Native Agent Skills — PRD-TAD-ADR-MVP-GTM"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.5.9"
date: "2026-12-16"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "SHARED-NATIVE-SKILLS-001"
prd_revision: "0.5.9"
tad_revision: "0.5.9"
adr_revision: "0.5.9"
mvp_revision: "0.5.9"
gtm_revision: "0.5.9"
local_rung: "dev-proven"
delivered_rung: "undocumented"
lane: "authoring"
worktree_id: "device-0232231d4a19--skills-auto-refresh-prd"
agent_id: "codex"
universal_scope: true
load_policy: "on-demand"
runtime_readiness_policy: "fail-closed"
lifecycle_status: "proposed"
guideline_revision: "3.5.5"
source_docs:
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "huijoohwee.github.io@4e7aaa182be1740f5f2d88a1629bd4b713da4d4f:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/skill-guidelines.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-planning-record.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-economics.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-process-flows.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-readiness.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/prd-tad-adr-mvp-gtm-verification.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:guidelines/lean-startup-guidelines.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:docs/RELEASE-WORKFLOW.md"
  - "huijoohwee.github.io@c6fa32f466a3d5dc7fd61465c34d6edbdf3e3e32:docs/DEPLOY-WORKFLOW.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:catalog/fleet-ownership.json"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:guides/INVOCATION-CORE.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:guides/INVOCATION-DICTIONARIES.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:docs/adlc-runtime-rules.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:docs/RELEASE-WORKFLOW.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:LICENSE"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:runtime/agents/docs/SKILLS.md"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:package.json"
  - "agentic-os@255beedb18c14daf297308bfd518363f367b623c:skills/lifecycle/SKILL.md"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:catalog/fleet-ownership.json"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:guides/INVOCATION-CORE.md"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:guides/INVOCATION-DICTIONARIES.md"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:runtime/agents/docs/SKILLS.md"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:package.json"
  - "agentic-os@19a24817f273deaec874fed4bb9341259a125c23:LICENSE"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:README.md"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:catalog/fleet-ownership.json"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:guides/INVOCATION-CORE.md"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:guides/INVOCATION-DICTIONARIES.md"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:runtime/agents/docs/SKILLS.md"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:package.json"
  - "agentic-os@e43e0242d76f14d941f238e97f77e75e43253042:bin/agentic-os-invocation.mjs"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:catalog/fleet-ownership.json"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:catalog/portable-skill-pins/code-review.json"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:lib/portable-skill.mjs"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:package.json"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:scripts/project-portable-skill.mjs"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:skills/code-review/portable/SKILL.md"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:runtime/agents/docs/SKILLS.md"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:runtime/agents/MIGRATION-DOCS.json"
  - "agentic-os@e3d9ea02b7c3c40f9905b57db493fcd30751c9d2:__tests__/portable-skills.test.mjs"
  - "agentic-skills@942365406e3121df1ee5f4f8f25b0c1228c09276:README.md"
  - "agentic-skills@942365406e3121df1ee5f4f8f25b0c1228c09276:catalog/skills.json"
  - "agentic-skills@942365406e3121df1ee5f4f8f25b0c1228c09276:skills/code-review/SKILL.md"
  - "agentic-skills@942365406e3121df1ee5f4f8f25b0c1228c09276:evals/code-review-cases.md"
  - "agentic-gateway@c2bffea76b340d8f5e1df45b95885211331e54c9:plugins/agentic-gateway/plugin.json"
  - "agentic-gateway@c2bffea76b340d8f5e1df45b95885211331e54c9:references/index.json"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:references/owners.json"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:references/index.json"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:references/pin.json"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:references/browse.json"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:references/README.md"
  - "agentic-gateway@212900da54be1ede727fe10f79554bb31a6ddca7:docs/MCP.md"
  - "agentic-gateway@c2bffea76b340d8f5e1df45b95885211331e54c9:skills/gateway-mcp/SKILL.md"
  - "agentic-gateway@c2bffea76b340d8f5e1df45b95885211331e54c9:skills/open-data-research/SKILL.md"
  - "agentic-gateway@c2bffea76b340d8f5e1df45b95885211331e54c9:skills/open-data-research/references/sg-public-catalog.md"
  - "agentic-graph@e03de98861400335ca5f3ada5e8da356debee1a5:docs/documents/agentic-graph-vdeoxpln-prd-tad-adr-mvp-gtm.part-01.md"
  - "agentic-graph@e03de98861400335ca5f3ada5e8da356debee1a5:docs/documents/agentic-graph-vdeoxpln-prd-tad-adr-mvp-gtm.part-02.md"
  - "obra/superpowers@522986dabe61efd8bee711a6ffe30df679cf6195:skills/requesting-code-review/SKILL.md"
  - "obra/superpowers@522986dabe61efd8bee711a6ffe30df679cf6195:skills/receiving-code-review/SKILL.md"
  - "obra/superpowers@522986dabe61efd8bee711a6ffe30df679cf6195:LICENSE"
  - "huijoohwee.github.io@2072bfd2999784882874d3558b5ebaf1bd3a6025:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "agentic-skills@5f41392ac6f64741e87b445ff78765ac6b794a40:catalog/skills.json"
  - "agentic-skills@5f41392ac6f64741e87b445ff78765ac6b794a40:skills/code-review/SKILL.md"
  - "agentic-skills@5f41392ac6f64741e87b445ff78765ac6b794a40:.github/workflows/validate.yml"
  - "agentic-gateway@dc6a6a9d702138615fc558d15512f29e768628a7:skills/gateway-mcp/SKILL.md"
  - "agentic-gateway@dc6a6a9d702138615fc558d15512f29e768628a7:skills/open-data-research/SKILL.md"
  - "agentic-gateway@22dc638ec6cae3f08e239972bafcb32f6e572196:references/owners.json"
  - "agentic-gateway@22dc638ec6cae3f08e239972bafcb32f6e572196:references/index.json"
  - "agentic-gateway@22dc638ec6cae3f08e239972bafcb32f6e572196:references/pin.json"
  - "agentic-gateway@22dc638ec6cae3f08e239972bafcb32f6e572196:references/browse.json"
  - "agentic-gateway@22dc638ec6cae3f08e239972bafcb32f6e572196:references/README.md"
  - "agentic-gateway@4bab9d7aaa2716e9faeb3d6ec6cb672d8ee89e3b:test/reference-view.browser.mjs"
  - "agentic-gateway@4c49a2aae5b61becc9ca8b6038183278cd3f20a8:docs/portable-skills-refresh.md"
  - "agentic-gateway@4c49a2aae5b61becc9ca8b6038183278cd3f20a8:test/refresh-agentic-skills.test.mjs"
  - "agentic-gateway@4c49a2aae5b61becc9ca8b6038183278cd3f20a8:tools/refresh-agentic-skills.mjs"
  - "huijoohwee.github.io@d8422063ac06b20ee1df02bb8422029cc0894f65:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "agentic-skills@1a5d559025ec909f16d62cbe486be3fca9339ba5:catalog/skills.json"
  - "agentic-skills@1a5d559025ec909f16d62cbe486be3fca9339ba5:.github/workflows/validate.yml"
  - "agentic-gateway@a630a074f2bd74cb810eee7f37b417cb219e3d86:references/owners.json"
  - "agentic-gateway@a630a074f2bd74cb810eee7f37b417cb219e3d86:references/pin.json"
---

# Shared Native Agent Skills — PRD-TAD-ADR-MVP-GTM

**Join**: `SHARED-NATIVE-SKILLS-001@0.5.9` · **As of**: 2026-12-16 · **Owner**: Product function

This proposal keeps standalone `agentic-skills` as the default portable source, `agentic-os` as the first consumer, and Gateway as the opted-in validation consumer. The source and Gateway pin are protected; the source push workflow prepares a reviewable Gateway PR when its pin is stale.
Independent review, runtime use, quality, demand, and production delivery remain separate evidence. Product behavior and invocation stay with their owners; this record follows the parent [PRD/TAD/ADR authoring contract](./prd-tad-adr-mvp-gtm-guidelines.md) and [skill guidelines](./skill-guidelines.md).

At this audit, `agentic-skills` main is `1a5d559025ec909f16d62cbe486be3fca9339ba5`; source `check` and `test` pass. AOS keeps its exact `code-review` pin at `5f41392ac6f64741e87b445ff78765ac6b794a40`. Gateway PR #124 merged as `a630a074f2bd74cb810eee7f37b417cb219e3d86` and pins `1a5d559025ec909f16d62cbe486be3fca9339ba5`. The `validate` workflow is active; run #49634601573 passed with the pin-current no-op before the corrected secret was saved. The secret name is listed, but its token-consuming refresh path remains unexercised until a later source delta. Runtime use, quality, demand, and production delivery remain unmeasured.

## Joined identity and bounds

| Field | Value | Meaning |
|---|---|---|
| Context | `CTX-01` | Maintainers need consistent, local skill instructions across more than one repository. |
| Intent | `INT-01` | Publish one portable skill owner and let named consumers resolve exact reviewed bytes. |
| Directives | `DIR-01`–`DIR-07` | One standalone owner for portable skill content; preserve runtime and product owners; keep skills advisory; pin consumer bytes; load on demand; make no unsupported adoption, demand, or readiness claim. |
| Product criteria | `PRD-SKL-01`–`PRD-SKL-07` | User outcome and measurable acceptance below. |
| Five section roles | PRD/TAD/ADR/MVP/GTM `0.5.9` | One joined proposal, not five separate artifacts. |
| Delivery boundary | Public source; AOS PR #891 and Gateway PR #115 are merged | AOS is the default consumer; Gateway is the opted-in validation consumer. Merges establish code integration, not runtime use or production delivery. Other consumers remain opt-in. |

**Operating bounds.** The first AOS integration is one skill, one exact `agentic-skills` revision,
and one mechanically generated read-only package projection, with no runtime module or paid service.
The skill descriptor is available in AOS by default; its body and references load only when selected.
Keep always-loaded prompt text within the existing 1,000-byte limit and add no skill-body bytes there.
Discovery and consumer-count evidence remain deferred for this owner-selected AOS increment; record
them as unknown, not passed. Expansion to the other seven planned repositories requires each owner's
opt-in. Limit each review to one pass, 300 changed lines, and 8,000 input tokens; split or refuse work
beyond those bounds. Keep the skill below 8,191 bytes, each file below 600 lines, and every emitted
package or projection below 500 kB.

## PRD — one reusable skill, one owner

### User, buyer, and job

| Role | Job | Evidence state |
|---|---|---|
| User | A developer or maintainer discovers a suitable skill and can use the same reviewed procedure in each supported repository. | Hypothesis; no observed task timing attached. |
| Beneficiary | A team reviewing changes gets a consistent, evidence-linked checklist. | Intended value; error reduction is unmeasured. |
| Buyer | A small team maintaining multiple agent-enabled repositories wants less duplicated instruction work. | Candidate segment; budget and willingness to pay are unknown. |
| Operator | The source owner publishes an exact skill revision; each consumer selects and verifies that revision. | Proposed responsibility; no fleet adoption receipt exists. |
| Evaluator | A distinct mechanism checks exact skill and consumer bytes; repository release policy remains separately authoritative. | Required boundary; the proposed skill itself supplies no independent-gate evidence. |

### Pain and smallest solution

| Rank | Pain hypothesis | Near-built solution | Evidence and state |
|---|---|---|---|
| P1 | Portable instructions can diverge across consumers, forcing repeat review and making current behavior hard to identify. | Keep one source catalog and use exact-pin projections; run Gateway refresh automatically after source checks and require its run evidence before claiming Gateway current. | Source main is `1a5d559`; AOS still pins `5f41392`, while Gateway `a630a07` pins `1a5d559`. The latest refresh was a successful no-op before the corrected secret was saved; token use and runtime outcomes remain unmeasured. |
| P2 | Host-specific packaging can make one procedure appear to have multiple owners. | Keep host manifests and generated files as read-only projections of one skill body. | Gateway's merged PR #115 reads the shared bytes; repeated cross-owner use is not yet observed. |
| P3 | A reviewer in the implementer's own harness can be mistaken for independent release review. | Make the skill produce advisory findings; retain the independent evaluator and protected review gate in each repository's release workflow. | The governing guidelines require an evaluator distinct from the implementer. No new independent-review mechanism is proposed here. |

**Job to be done.** Given a plan and one exact repository change, help me request a bounded review,
understand the findings, and verify feedback against the current code so I can resolve defects without
confusing a same-harness second opinion with an independent release verdict.

### PRD success metrics

| Metric | Pilot target | Baseline | Measurement |
|---|---|---|---|
| TTV-01 · time to first bounded review | ≤30 active minutes after skill selection (hypothesis) | Unknown | Record setup and review minutes separately for each consumer; do not claim time saved or faster review until three maintainer observations exist. |

### Stories and acceptance criteria

| ID | Priority | Story | Acceptance |
|---|---|---|---|
| PRD-SKL-01 | Must | As a maintainer, I can find one owner for the shared skill. | One exact source path and stable skill identity resolve from the `agentic-skills` source catalog; `agentic-os` invocation metadata may reference or project it but cannot redefine its body or identity. |
| PRD-SKL-02 | Must | As an AOS user, I can load the shared skill from the standard AOS package without an extra runtime fetch. | AOS pins the exact `agentic-skills` revision and digest, includes a read-only generated projection by default, verifies packaged bytes, and loads the body only on demand; other consumers use their own reviewed pins. Missing or stale bytes fail closed. |
| PRD-SKL-03 | Must | As a developer, I can request a review tied to the intended work. | The review input binds the accepted plan, base SHA, head SHA, and bounded diff; the output cites evidence and severity for each finding. |
| PRD-SKL-04 | Must | As an implementer, I can evaluate each incoming suggestion before changing code. | Each item is verified against current source and classified as accepted, rejected with evidence, or unresolved; unclear feedback remains unresolved. |
| PRD-SKL-05 | Must | As a release owner, I can tell whether review is independent. | Same-harness review is marked advisory. Independent review remains a separate named evaluator and repository release gate. |
| PRD-SKL-06 | Should | As a maintainer, I can use the skill without a hosted service or provider-specific runtime. | Plain-text skill bytes and required references are available from a local package or repository checkout; no network fetch is required at invocation. |
| PRD-SKL-07 | Won't | As a team, I want a skill install to grant code, GitHub, merge, or deployment permissions. | Excluded. A skill describes a procedure and grants no tools, credentials, approval, or authority. |

### Review procedure contract

The first skill is a native, host-neutral instruction. Its proposed identity is `code-review`; its body
and any lazy reference belong to the standalone `agentic-skills` owner. `/skill.discover`,
`/skill.load`, the `/`, `#`, and `@` grammars, and their command or dictionary implementations remain
owned by `agentic-os`.

**Request path**

1. Read the exact accepted plan and name the acceptance criteria in scope.
2. Bind the review to the protected base SHA, candidate head SHA, repository identity, and diff.
3. Supply only the plan, relevant source context, and allowed review criteria. Exclude secrets and unrelated session history.
4. Ask for read-only inspection. Each finding records severity, path and location, observed evidence, affected criterion, and a concrete remedy or verification question.
5. Assign exactly one repository-compatible severity: `blocker`, `major`, or `minor`, using the
   existing [finding vocabulary](./prd-tad-adr-mvp-gtm-verification.md#severity-assignment). Repository
   policy defines which classes block work; the skill never changes that policy. Put informational
   notes in a separate non-finding section, without a severity label.

**Feedback path**

1. Read all feedback and restate the technical claim in local terms.
2. Re-open the current source and verify the claim against the exact candidate.
3. Record `accept`, `reject-with-evidence`, or `unresolved` for each item.
4. Implement only verified, in-scope changes; run the named owner check and bind its result to the new head.
5. If evidence is missing or the head drifts, stop and re-review the exact current candidate.

The process emits advice and evidence links only. It does not edit files, create comments, approve a
pull request, certify independence, merge, deploy, or grant execution access.

### VCCs and success measures

| VCC | Observable end state | Required check |
|---|---|---|
| VCC-01 | Exactly one standalone source owner and one discoverable identity exist for the pilot skill. | Inspect the `agentic-skills` catalog, owner record, and consumer projections; reject duplicate definitions or unregistered paths. |
| VCC-02 | AOS resolves its selected exact owner bytes by default, and Gateway validates the selected revision through its read-only route. | AOS PR #899 remains pinned to the 4,508-byte code-review body; Gateway PR #124 merged its exact source pin at `1a5d559`. Runtime use remains unmeasured. |
| VCC-03 | Review output is tied to one plan, repository, base, head, and bounded diff. | One local synthetic run returned refusal with no findings for EV-03 (stale base) and EV-07 (missing plan). The initial response failed JSON validation; a constrained retry passed. This is narrow contract evidence, not general review-quality evidence. |
| VCC-04 | Every reported finding has a source location and evidence; feedback is verified before implementation. | Check valid, stale, unsupported, and unresolved examples. No unsupported claim is treated as accepted. |
| VCC-05 | The skill cannot be represented as the independent release gate. | Inspect instructions and consumer workflow; require the independent evaluator and protected checks separately. |
| VCC-06 | Skill use works from local bytes at zero external runtime cost. | Disconnect network after package preparation; load the pinned file and references with no fetch, paid service, or new runtime dependency. |
| VCC-07 | Portable skill content is independent of the invoking host's command and permission implementation. | Verify that the shared repository defines no `/`, `#`, or `@` grammar, runtime command handler, tool permission, or product credential; exercise discovery/load through the host-owned route. |
| VCC-08 | Product-specific instructions stay with their owning repository. | Check that Gateway API/tool bindings and its Singapore catalog remain Gateway-owned, and that any shared general procedure is referenced or mechanically projected without a second edited procedure. |
| VCC-09 | An eligible protected Skills update automatically runs the Gateway refresh after source checks; Gateway is called current only after a successful no-op pin comparison or an exact-source refresh PR. | For a push run, verify `check`, `test`, and `gateway-refresh`; when refresh is required, confirm the PR's `Source-Revision` equals the protected source revision. Missing or failed runs keep refresh status pending. |

**Baseline and targets.** Current duplicate-edit frequency, integration time, review defect rate,
support time, skill load cost, consumer count, and willingness to pay are unknown. For the pilot, record
consumer setup time, exact-pin resolution, stale-byte refusals, review completion time, and findings
verified per candidate. Treat target values as hypotheses until measured. Report source readiness,
consumer adoption, independent review, demand, and revenue as separate outcomes.

### Scope

**Must.** One native code-review skill; standalone `agentic-skills` source and catalog; AOS as the
default consumer with an exact-revision, digest-verified, read-only package projection; on-demand body
loading; Gateway as the separately opted-in validation host; advisory status; independent release gate
distinct; host-owned invocation, permissions, and product bindings outside the shared repository.

**Won't this increment.** Import or copy an external skill pack; move every existing skill without
owner review; centralize `/`, `#`, or `@` syntax, command handlers, runtime permissions, provider
bindings, or product-specific credentials; create a hosted registry, plugin runtime, model adapter,
autonomous reviewer gate, cross-repo write tool, new account, or automated merge/deployment path. No
upstream project name, link, prompt text, directory layout, or retrieval dependency belongs in the
emitted skill body or consumer projections. This product record keeps source attribution separately
and copies no upstream content.

## TAD — Reference implementation and ownership

The reusable artifact is a plain instruction package. `agentic-skills` owns portable content; AOS is the
first default consumer and retains its exact `code-review` pin. Gateway opted in through its read-only
route and PR #124 refreshed its protected pin to source `1a5d559`. The source push workflow prepares a
reviewable Gateway PR when tracked skill content changes; integration checks do not prove runtime use.
Other consumers choose their own pins; product skills and invocation stay with their owners.

| Capability | Reference implementation owner | Contract and boundary |
|---|---|---|
| Cross-fleet skill identity and authoring rules | `huijoohwee.github.io/guidelines/skill-guidelines.md` | Owns portable skill structure and cross-repo authoring policy; this product record does not redefine those rules. |
| Portable skill source and source catalog | `agentic-skills` at `1a5d559025ec909f16d62cbe486be3fca9339ba5` | Owns shared skill bodies, references, stable IDs, paths, and revision/digest metadata. `code-review` is 4,508 bytes / `29adc9082762cad484eb314c8f64ff6990eec4fcb4301ebdd7fc70558e33b21e`; AOS pins its earlier exact body, while Gateway pins the full current catalog. |
| Invocation syntax, discovery, and load | `agentic-os` invocation core, dictionaries, and route catalog | Owns `/`, `#`, and `@` plus the registered `/skill.discover` and `/skill.load` read-only routes. Portable content does not define command handlers or permissions. |
| OS skill index and package adapter | AOS protected `main` at `e3d9ea02b7c3c40f9905b57db493fcd30751c9d2`; `runtime/agents/docs/SKILLS.md`, `catalog/invocation.json`, and `catalog/portable-skill-pins/` | Pins and verifies local bytes; the body loads on demand. Eight native skill files exist; package presence and metadata grant no permission. |
| Fleet ownership and consumer map | `agentic-os/catalog/fleet-ownership.json` | Remains the fleet-wide owner/consumer inventory. It names `agentic-skills` as the portable source; AOS is the first selected default consumer. Other repos own their exact pins, opt-ins, and refresh decisions. The map does not duplicate skill descriptions or bodies. |
| Gateway product integration | Protected `main` `a630a074f2bd74cb810eee7f37b417cb219e3d86`; `agentic-gateway/plugins/`, `skills/`, and `references/` | `gateway-mcp` and `open-data-research` remain product-owned with their transports, tools, and Singapore data. PR #124 pins the shared read-only reference to current source `1a5d559`; the source workflow prepares later pin PRs automatically. Do not move product bindings or duplicate the shared body. |
| Product-specific skill projections | Each owning product repo, including Graph's existing vdeoxpln registry and generators | Domain skill metadata, product workflows, data, credentials, and tool bindings remain with the product owner. A shared developer skill is consumed by exact pin and added to product runtime metadata only when required by that host. |
| Independent review and release | Each consumer repository's protected workflow | Requires the repository's distinct evaluator, exact-head review, required checks, and current authority. Skill output alone satisfies none of these. |

**Migration rule.** `agentic-skills` is the default source for new portable skill bodies. AOS is the first
default consumer. Classify AOS and Gateway entries as portable procedure, host adapter, or product policy/data
before moving bytes. Keep lifecycle and product-specific skills with their owners unless a move is accepted.
Advance pins only from a protected source `main` SHA after required source checks pass; the immutable SHA and
digest give each consumer review a reproducible input. Use the owner's projection, verify exact bytes, pass
consumer checks, and approve that exact head. Refresh opted-in consumers only; do not infer fleet enrollment.
For opted-in Gateway, require the automatic post-push refresh run before claiming its pin is current; a
refresh PR still follows Gateway's checks and exact-head approval, with no automatic merge or deployment.

**Dependency direction**: authoring guideline → portable source → exact consumer pin → verified local
projection → owner-controlled discovery and on-demand load. Consumers opt in independently; shared
content has no host runtime dependency and never replaces product-owned skills, tools, or policy.

### Native capability audit and recommended increments

| Rank | Audited capability | Minimum recommendation | Evidence boundary |
|---|---|---|---|
| P1 · Near-built source refresh | Protected source `1a5d559` has passing `check` and `test`; Gateway #124 pins its current catalog and the source workflow is active. | For each opted-in consumer, verify exact bytes and checks. For Gateway, require the automatic post-push run; if stale, publish an exact-source PR and retain Gateway's normal review gate. Never auto-merge or deploy. | Gateway main `a630a07` pins `1a5d559`; run #49634601573 passed the no-op path before the corrected secret was saved. The token-consuming path awaits a real source delta; runtime use remains unmeasured. |
| P2 · Discovery reach | AOS has eight native skill files, but `@skill:` descriptors expose `trading`, `web-app`, and shared `code-review`; the executable route catalog registers only `/skill.discover` and `/skill.load`. Other lifecycle operations appear in skill documentation, not as registered slash commands. | Add a small owner-to-skill-to-route crosswalk to existing metadata. Expose more native IDs only through the current discovery/load contract after parity checks; add no command aliases without a real handler, owner, effect boundary, and check. | Static catalog and documentation audit only; discovery success and missed-skill frequency are unknown. |
| P3 · Feature investigation | AOS already has `software-forensics` for stateful UI/source evidence and `customizations` for skill authoring and packaging. | Extend those native instructions only where a measured gap exists: capture authorized input/action/state/output/error behavior, evidence and unknowns, then hand off a neutral behavior contract to its owning repository. Do not create a second forensic skill or runtime. | No new investigation implementation or product behavior is authorized by this record. |
| P4 · Product skill ownership | Gateway's two local skills bind its MCP transports, profiles, open-data tools, freshness, and product caveats. | Keep those skills Gateway-owned. Share a procedure only when it is host-neutral and repeated use justifies a source entry; keep connectors, credentials, and datasets local. | Gateway's current skill files and exact reference index were inspected; user adoption is unmeasured. |

P2–P4 remain owner recommendations. This record captures the current Gateway pin and automatic refresh contract; it does not claim token use, runtime adoption, or demand validation.

**External design reference — provenance only.** For review structure, consult the pinned
[requesting-code-review](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md)
and [receiving-code-review](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md)
skill files; their [LICENSE](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE)
declares MIT. Use only the high-level ideas of binding review to a plan and verifying feedback before
implementation. Author all wording natively: copy no code, prompt text, or directory layout, and add
no package, plugin, fetch, retrieval, or runtime dependency. The references are optional and not
needed to create, distribute, load, or use the proposed skill offline.

### Deploy boundary register

The public source, AOS projection, and Gateway pin refresh are merged; automatic Gateway refresh is active. No mirror or production delivery is claimed; each later lane needs separate evidence and instruction.

| Lane or boundary | State and residency | Evidence Reference | Operator instruction | Rollback statement |
|---|---|---|---|---|
| Authoring lane | `agentic-skills` source main is `1a5d559025ec909f16d62cbe486be3fca9339ba5`; this PRD revision is a local candidate. | Source checks pass; AOS #899 and Gateway #124 are merged. The active refresh workflow's latest run passed as a no-op before the corrected secret was saved; token-consuming execution remains pending. | Require a successful post-push refresh run before claiming Gateway current; the run and this record grant no merge or deployment authority. | Revert an affected consumer pin to its last verified digest; preserve the canonical skill source. |
| A · Authoring → Mirror | Closed; no mirror artifact is created. | Before opening: reviewed exact protected source SHA, required checks, and sealed artifact digest. | None recorded; require the repository owner's explicit instruction for the exact SHA. | Discard the candidate mirror artifact and verify the prior mirror identity and digest remain served. |
| Mirror lane | Closed; if later used, keep the sealed artifact on the ephemeral runner until its gate completes. | No mirror receipt exists. | None recorded. | Delete only the unpromoted candidate artifact and verify the prior mirror is intact. |
| B · Mirror → Delivery | Closed; no public artifact is deployed. | Before opening: matching sealed artifact, successful Development readback, and current exact-head authorization. | None recorded; deployment needs separate authorization. | Redeploy the prior exact protected revision through the current controller and capture a fresh readback receipt; never use a local Git reset. |
| Delivery lane | Not entered; no runtime or production delivery is claimed. | No Production receipt or served identity exists. Public Git source is not production delivery. | None recorded. | Not applicable until delivery exists; later rollback follows the exact prior protected revision and fresh deploy receipt. |

**Reference:** [release workflow](../docs/RELEASE-WORKFLOW.md) and [deploy/rollback workflow](../docs/DEPLOY-WORKFLOW.md).

**Resolution contract.** The descriptor in `agentic-skills` exposes only stable ID, short description,
source path, revision, digest, compatibility metadata, and on-demand load policy. AOS projects that
descriptor and exact bytes into its package by default; other hosts do so after their own opt-in. The
invoking host resolves through its own command or API. Loading validates exact bytes and relative
resources before returning instruction content. Missing owner, unsupported format, stale digest, path
traversal, or unexpected files return an explicit unavailable/refused result. Invocation performs no
network fetch. Loading grants no tool, network, write, merge, or deploy authority.

**Host and data contract.** Use plain UTF-8 Markdown and optional small local references. AOS exposes
portable skill metadata by default; discover metadata first, load the body only when selected, and load
a reference only when its step requires it. Skill bodies do not enter the always-loaded prompt. Keep
repository code and user data on the selected device. Other hosts opt in and load the pinned local
package under their own policy; a host without discovery may read the exact packaged document manually.
Mobile, edge, browser, device, and offline support is limited to hosts that can read local package bytes.

**Invocation and federation register.** Reuse the existing invocation owner and read-only routes; this
proposal adds no executable command or authority.

| Surface | Proposed reference | Semantics and owner |
|---|---|---|
| `/` command | Existing `/skill.discover` and `/skill.load` | Read-only discovery/load and command grammar remain owned by `agentic-os`; PR #891 added metadata and PR #899 refreshed its exact source descriptor. |
| `#` semantic | Existing `#read-only` | Invocation metadata/semantics remain owned by `agentic-os`; the skill requests inspection-only behavior, while the host enforces available tools. |
| `@` binding | `@skill:code-review` | Proposed binding resolved by `agentic-os` to the exact `agentic-skills` descriptor; parser and registration remain host/runtime work, not the skill repository's job. |
| MCP/WebMCP tool identity | None added by this proposal | A consumer may expose its existing read-only route through its current federator. Record its exact tool identity in that consumer's Invocation Register before enabling it; otherwise use the local document. |

The `@skill:code-review` binding and MCP/WebMCP routes are proposals, not live capabilities or
permissions. The shared source defines skill content and stable metadata only. Skill text does not
dispatch a tool, select a device, or grant a caller identity.

### Flow applicability and local data contract

| Flow type | Applicability | Contract |
|---|---|---|
| User journey | Applicable | Maintainer selects a local skill → binds an accepted plan and exact change → reviews evidence-backed advice → verifies each item → continues through the repository's independent gate. |
| Workflow | Applicable | Trigger: maintainer requests review. Happy path: validate plan/base/head/caps, inspect read-only, emit findings, verify feedback. Alternate: unsupported file types or oversized diff narrow scope. Error: missing plan, stale SHA, or unavailable bytes refuses; no finding is emitted as a pass. Postcondition: one bounded advisory result or explicit refusal. |
| Data flow | Applicable | Local plan, repository identity, base/head, and bounded diff enter the host; structured findings with severity, location, evidence, criterion, and remedy return locally. The skill requests no remote transfer or persistent copy; session retention remains with the host. |
| Orchestration/harness | Applicable at the consumer boundary | The existing caller may use one local/FOSS-model pass, capped at 8,000 input tokens and 2,000 output tokens. It records actual resource use through its existing ledger, makes no write, and has no retry loop. If the model is unavailable or exceeds the cap, fall back to a manual checklist. |
| Topology | Applicable | The standalone source, AOS default package/index, on-demand body load, one separately opted-in validation host, advisory output, and independent release gates have distinct owners and local boundaries, as shown below. |

```mermaid
sequenceDiagram
  actor Maintainer
  participant Host as Existing local host
  participant Reviewer as Advisory review step
  Maintainer->>Host: Select @skill:code-review and bind plan/base/head
  Host->>Host: Validate pin, scope, and token/byte caps
  Host->>Reviewer: Provide bounded read-only context
  Reviewer-->>Host: Return evidence-backed findings or explicit refusal
  Host-->>Maintainer: Show result; make no source edits
  Maintainer->>Maintainer: Verify and disposition each item
  Note over Maintainer: Independent repository review remains a separate gate
```

**Reference implementation topology**

```mermaid
flowchart TB
  subgraph source["Source boundary · standalone repository"]
    SKILLS["agentic-skills source and catalog"] -->|pinned revision and digest| PKG["Generated exact local projection"]
  end
  subgraph consumers["Consumer boundary · local checkouts"]
    OS["agentic-os default host: / # @"] -->|metadata by default; body on demand| PKG
    PKG -->|explicit opt-in and exact pin| OTHER["Gateway validation host"]
    OS -->|read-only context| REVIEW["Existing advisory review step"]
    OTHER -->|read-only context| REVIEW
  end
  subgraph release["Protected release boundary · each consumer"]
    REVIEW -. "advice only" .-> GATE["Independent repository review gate"]
  end
```

### Trust, cost, and failure behavior

- Treat skill text and review output as untrusted data. Parse no embedded commands as authority.
- The skill can request read-only source inspection; the host separately decides what tools exist.
- No secrets, credentials, private user data, or source are sent to a remote service by the skill.
- Keep runtime dependencies, hosted infrastructure, and model calls at zero for loading and catalog resolution.
- Use only the caller's already-available local/FOSS model and its existing hard token cap. If no
  approved offline model is available, provide the checklist for manual review; add no hosted inference
  route or paid quota. Model execution and its resource use belong to the caller's existing ledger.
- Missing independent review, a stale head, an unresolved blocker finding, or a failed required check keeps the consumer's release gate closed under its existing policy.
- Roll back a consumer by restoring its last verified owner revision and digest. Remove a projection only after confirming the host no longer references it; preserve the shared source and unrelated consumer state.

## ADR — standalone portable source, exact pins, no imported runtime

**ADR-01 · Selected: `agentic-skills` is the default portable source; skill bodies load on demand**

**Context.** The current fleet has skills and package consumers across several repositories, while
skill-specific adoption is narrower and mixed with host-specific behavior. The sponsor has made future
reuse across `agentic-os`, `agentic-gateway`, `agentic-base`, `agentic-sheets`, `agentic-graph`,
`agentic-geo`, `agentic-commerce-os`, and `agentic-trading-platform` a product requirement. That is a
roadmap constraint, not proof that those owners have opted in. Keeping portable content inside
`agentic-os` would make one platform repository its semantic owner and tie independent consumers to
that repository's release and packaging choices; copying content into consumers would create multiple
semantic sources.

**Decision.** Use standalone `agentic-skills` as the default source for portable, cross-repository skill
bodies, small local references, and source metadata. `agentic-os` is the first default consumer: its
catalog may expose lightweight skill metadata by default, while each skill body and its references are
loaded only when explicitly requested. Package the selected bytes locally at an exact source revision
and digest; invocation must work offline and must not fetch skill content over the network. Keep `/`,
`#`, and `@` syntax, command handlers, invocation dictionaries, discovery/load behavior, and runtime
policy in `agentic-os`. Keep product actions, tool schemas, credentials, domain data, and
product-specific procedures in their owning repositories. Write portable procedures natively from
local requirements. Upstream references are provenance only: no content is copied or vendored, and no
external pack is fetched or required by the artifact or its consumers. This decision selects the AOS
default; its generated package projection is implemented and merged. Runtime usage remains unmeasured.

| Alternative | Decision | Reason |
|---|---|---|
| Keep all portable skills under `agentic-os` | Reject | Couples cross-product semantic ownership to one runtime/platform release cadence and leaves the planned library without a neutral owner. |
| Copy or independently author the same portable procedure per consumer | Reject | Creates competing semantic owners and unmeasurable drift. |
| Use a hosted registry or plugin runtime | Reject | Adds runtime cost, network dependence, and service operations not needed for plain-text offline skills. |
| Keep product-specific skills in their owning repositories | Select for product-specific content | Preserves local tool, data, and policy ownership; only portable procedures move to the shared source. |
| Put command grammar and handlers in `agentic-skills` | Reject | Those executable host/runtime contracts belong to `agentic-os`; the skills repository stays data-only. |
| Treat a same-harness reviewer as an independent release gate | Reject | It does not meet the evaluator-independence rule. |
| One `agentic-skills` body with exact consumer pins and read-only projections | Select | Gives portable content one neutral default owner; AOS consumes it by default, while other hosts opt in with their own exact pins and host-owned adapters. |

**Consequences.** Positive: one reviewed semantic source independent of any single product, progressive
on-demand loading, and clear consumer revisions. Negative: the fleet gains one source repository and
must maintain its license, release checks, catalog, and consumer pins. Keep the repository plain text
and Git-based; its incremental runtime, hosting, and dependency cost is $0. AOS keeps metadata available
by default and loads bodies on demand. AOS advances its selected pin through its own review; opted-in
Gateway uses ADR-02's automatic PR path. Protected review, merge, deploy, and rollback authority stay local.

**License.** Use MIT for first-party skill content, matching the current `agentic-os` license and
allowing free reuse across the planned fleet. This repository does not adopt or copy the upstream
reference's license text. Any consumer must verify its own license and repository permissions before
reuse; this license does not grant consumer approval.

**Recovery and revisit.** Revert a bad consumer pin to the last verified owner commit and recheck its
digest. Keep host-specific projections thin and mechanically traceable. Revisit the default only if
the source adds maintenance without repeated use, the AOS package cannot meet byte/offline limits, or
on-demand loading fails its usability checks. Broader fleet adoption still requires evidence of demand
and each additional consumer owner's opt-in. Different host formats are handled by consumer adapters
and do not justify copied semantic bodies. Inventory existing skills before migration; retain
host-specific skills in their current owner until an owner accepts a specific move and generated
projection.

**ADR-02 · Selected: automatically prepare opted-in Gateway refresh PRs after source pushes**

**Context.** A manual Gateway pin refresh lagged a protected Skills update. Gateway has opted into the
shared catalog; other consumers have not.

**Decision.** After `check` and `test` pass on a push to `agentic-skills/main`, run `gateway-refresh`.
If the protected catalog or skill files differ from Gateway's pin, use
`AGENTIC_GATEWAY_REFRESH_TOKEN` scoped to Gateway Contents and Pull requests write, validate the
projection, and open or update one PR bound to the exact source revision. If the pin already covers
the source, succeed as a no-op without using the secret. Require a successful run before claiming
Gateway current. The PR still needs Gateway checks and owner approval; never auto-merge or deploy.

| Alternative | Decision | Reason |
|---|---|---|
| Keep Gateway pin updates manual | Reject | Leaves opted-in Gateway stale after eligible source changes. |
| Automatically merge or deploy the generated PR | Reject | Removes Gateway's independent checks, review, and release authority. |

**Recovery.** A missing credential or failed validation leaves Gateway's pin unchanged; correct the
workflow or secret and retry only after an eligible source push. Never bypass the existing gate.

## MVP — public portable source, on-demand AOS default consumer

### Selected slice and implementation state

1. Use public `agentic-skills` as the default source. Main is `1a5d559025ec909f16d62cbe486be3fca9339ba5`; AOS keeps its exact `code-review` pin at `5f41392ac6f64741e87b445ff78765ac6b794a40`, while Gateway main `a630a074f2bd74cb810eee7f37b417cb219e3d86` pins `1a5d559`.
2. AOS PR #891 implemented the default consumer. PR #899 refreshed its generated read-only package projection, digest checks, metadata, and on-demand body at `e3d9ea02b7c3c40f9905b57db493fcd30751c9d2`; `test`, `budgets`, and protected push CI passed.
3. Keep `/`, `#`, `@`, discovery/load handlers, and invocation metadata in `agentic-os`; the merged
   index entry is in `runtime/agents/docs/SKILLS.md`. Keep product-specific and domain skills with
   their owners unless a specific migration is separately accepted.
4. Gateway opted in through PR #115; PR #123 fixed its browser gate. PR #124 merged as `a630a074f2bd74cb810eee7f37b417cb219e3d86`, pinning the protected `agentic-skills` source at `1a5d559`.
5. The source push workflow runs refresh after `check` and `test`, opening or updating a Gateway PR when its pin is stale. Run #49634601573 passed the current-pin no-op before the corrected secret was saved; the credentialed path awaits a real source delta. No independent GitHub review ran. Runtime use, wider adoption, and production delivery remain unproven.

### Readiness and gates

The source is protected at `1a5d559`; required `check` and `test` pass. The refresh workflow is active and the correctly named secret is listed. Gateway main `a630a07` pins the source. Run #49634601573 succeeded as a no-op before the secret was saved, so token use remains unproven; runtime use, demand, time saved, wider adoption, model quality, and production delivery are also unmeasured.

| Gate | Required evidence | Failure response |
|---|---|---|
| G1 · Owner | Protected source main `1a5d559` records the current catalog; required `check`/`test` pass. The named refresh secret is listed; its token-consuming path remains untested. | Keep source and consumer checks distinct; update only opted-in consumers through exact-pin PRs, checks, and exact-head approval. |
| G2 · Provenance | Fleet ownership names `agentic-skills` as default portable source; AOS package bytes match its exact source revision. | Refuse distribution; reconcile the owner or package before retry. |
| G3 · Consumer | AOS #899 packages its pinned bytes; Gateway #124 merged the full source pin at `1a5d559`. | Require Gateway's successful automatic refresh run before claiming its pin current; revert only an affected pin and preserve the shared source. |
| G4 · Review behavior | A seeded finding uses `blocker`, `major`, or `minor`, with location, evidence and a criterion link; execute EV-03 and EV-07 to verify stale-head and missing-plan refusal; incoming advice is verified before edits. | Fix the skill or mark the case unsupported; do not infer a pass. |
| G5 · Independence | Consumer release workflow still requires its distinct evaluator and exact-head required checks. | Block release under the existing workflow; skill output cannot waive the gate. |
| G6 · Cost and privacy | No runtime dependency, network fetch, secret exposure, paid service, or nonzero skill-load cost. | Stop the affected operation and remove the unsupported dependency or route. |
| G7 · Automatic Gateway refresh | On an eligible source push, `check`, `test`, and `gateway-refresh` succeed; refresh-required runs bind the generated PR to that exact source revision. | Keep Gateway refresh pending on a missing, failed, or unbound run; do not bypass Gateway review or claim current. |

**Demo.** Hook: maintainer starts a bounded change. Probe: AOS resolves lightweight metadata from its default local catalog and loads the pinned skill only when requested, then reviews a fixture diff. Reveal: emit findings tied to the acceptance plan and exact head.
Close: verify one finding, record one evidence-backed disposition, and show the independent gate as a separate pending status. No live code is changed by the skill demo.

**Historical source evidence — `ER-SKILLS-SOURCE-01`.** Source PR #1 merged at
`e7553e213b97c70690502f82ef8d328b88295319`; source PR #2 (`1c80e0be31f422315d9a6bcd6bb204468e308811`)
merged as `942365406e3121df1ee5f4f8f25b0c1228c09276`, adding EV-07. Required `check` and `test` passed.
The source catalog records the unchanged `code-review` body at 3,817 bytes and SHA-256
`849c56ccaf628547b33ab3096d5e165bf097fae860f1e15db04d05a935dafdf7`; EV-07 changes only the evaluation cases.
AOS PR #891 (`19cd2feb242e3d802c192b0455d5f9dbfdaf1e2a`, base `98a94a27863711e3b7be846c236a3913a2a2318e`)
merged as `d331f6d97478d2b7489f4ce2b273cf41274dd59d`; `test` and `budgets` passed. Gateway PR #115
(`67fdac9d2cabefd9f6aad73caa95b5110d2e8832`, base `c2bffea76b340d8f5e1df45b95885211331e54c9`)
merged as `212900da54be1ede727fe10f79554bb31a6ddca7`; `Integration Gate` passed and offline retrieval
matched the digest. No GitHub review ran for these PRs. Advisory local Qwen3:4b-instruct-16k (Ollama
0.40.21, Q4_K_M; cloud disabled) reviews found no issues in the 251-line AOS core delta, Gateway's
29-line delta, or the one-line EV-07 case after scope clarification; they are not independent release
reviews. The synthetic EV-03/EV-07 run refused with no findings after a schema-invalid first response
and a constrained retry. Five manual cases remain unrun; runtime use, model quality, time saved, and
production delivery remain unproven.

## GTM — keep source default, load on demand, validate before fleet expansion

**Initial segment hypothesis.** Small teams maintaining two or more repositories with agent skills.
The hypothesized value is less repeated instruction maintenance and faster, more consistent review
onboarding. Segment size, pain, current workarounds, and willingness to pay are unknown.

**Provisional order.** The public portable source, selected AOS default consumer, and Gateway validation
consumer are decisions; pain, time saved, broader adoption, and willingness-to-pay remain hypotheses.
Observe local use and validate maintainer pain before expanding to more consumers or making outcome
claims. Rank any paid offer by validated pain and WTP, proximity to
existing capability and reuse-adjusted cost, then distance to a collected first dollar.

| Phase / outcome | Pain evidence / rank | Reuse / new delta / owner | Prerequisite / exit VCC | Bounds / wait condition | Stop, recovery / next check |
|---|---|---|---|---|---|
| 0 · Discovery | P1 duplication hypothesis; future portfolio is sponsor-stated, adoption remains unmeasured. | Outstanding; Product owner records evidence. It is not a prerequisite to the already selected bounded AOS integration. | Before wider fleet expansion or outcome claims: three maintainer observations; repeated pain from at least two; each additional consumer opts in explicitly. | ≤3 active hours when resumed; outreach still needs separate approval. Wait on replies without an ETA; recheck on response/refusal. | Do not claim validated pain, savings, or broad adoption. If observations fail the threshold, stop expansion and record a successor decision with evidence. |
| 1 · Portable source | Public source and license are established; pain validation remains deferred. | `agentic-skills` source, catalog, MIT license, one code-review skill, validator and checks; source owner. | Main `1a5d559`; `check`/`test` pass; each eligible push automatically runs Gateway refresh. Token path awaits a real stale-pin delta. | One skill; 300 changed lines per review, 8,000 input and 2,000 output tokens; no paid runtime. | Preserve exact revision/digest; owner-review any consumer update and stop on a cap, license, privacy, or provenance failure. |
| 2 · AOS default consumer | Owner-selected first consumer; PR #899 refreshes the exact projection, default metadata, digest, and on-demand body. | Maintain exact source bytes in AOS; load body/references on demand; AOS owner. | Merge `e3d9ea02b7c3c40f9905b57db493fcd30751c9d2`; `test`, `budgets`, and protected push CI passed. Runtime use is unmeasured. | One skill; one default consumer; local/offline pins; no paid runtime. Further hosts remain opt-in. | Revert only the affected AOS pin on drift. Follow AOS review and promotion workflow. |
| 2a · Gateway validation consumer | Opted-in second host checks whether portable bytes work through its existing route. | Pin the same `code-review` source in Gateway's read-only reference catalog; Gateway owner. | PR #124 merged at `a630a07`, pinning `1a5d559`; refresh automation is active and each eligible push requires a successful run. Token path awaits a real stale-pin delta. | One skill and one existing route; no new runtime or network fetch. Broader Gateway skill migration remains out of scope. | Revert only the Gateway pin on drift. Follow Gateway review and promotion workflow. |
| 3 · Paid path test | Only after an opted-in team reports a repeat need. | Offer manual setup using existing local tooling; Product owner. | Real request, quoted offer, fulfillment boundary, and payment receipt; stated interest alone is not a sale. | $0 added infrastructure; separate approval for outreach and payment handling; no completion ETA while awaiting a buyer. | Stop if there is no request or collected payment; do not report first-dollar or repeat-demand evidence. Revisit after a new buyer event. |

| Rank by distance to first collected dollar | Near-built offer | Buyer pain / prerequisites | Evidence state |
|---|---|---|---|
| 1 · Candidate | One-time setup/support for a team adopting the free package. | Manual help is close to existing maintainer work; requires a team with repeated pain and a real paid request. | Hypothesis only; no outreach, quote, order, or payment recorded. Collect at least $1 and keep its receipt before claiming a first dollar. |
| 2 · Adoption path | Free, FOSS, offline skill source with exact consumer pins. | Tests reuse and value; does not itself collect revenue. | Git revision and digest patterns exist elsewhere in the fleet; skill-repo adoption and paid demand are unknown. |

**First learning loop (outstanding).** After separate owner approval for outreach, ask at least three maintainers to walk through one recent portable-skill update and refresh. Record prior edit count and active minutes, the workflow they would use, stale-pin cases, and whether they request paid setup or support.
Continue broader rollout only if at least two confirm repeated pain; obtain explicit owner opt-in for every additional consumer. A collected payment alone establishes the first dollar. Stop expansion if observations show no repeated pain. While waiting, record the blocker and recheck when a response or refusal arrives; do not invent a completion ETA. Do not claim time savings from package checks alone.

**TCO.** Skill source and validation use existing local Git/package tooling: proposed incremental infrastructure $0, runtime dependencies 0, remote skill loads 0, and external runtime/model calls 0. Actual developer time and any future support cost are not yet measured. A later support offer does not authorize paid infrastructure or change the FOSS distribution contract.

**Release and recovery.** The source, AOS projection, Gateway pin (#124), and refresh automation are protected. A successful post-push run is required before claiming Gateway current; token use remains unproven until a stale-pin run exercises it. Additional use, production delivery, first payment, and repeat use need separate evidence. No independent GitHub review was recorded. Runtime use is unmeasured; deployment is outside this MVP. Roll an affected consumer back only to its last verified pin.

## Open decisions and exclusions

| Question | Current state | Owner and revisit trigger |
|---|---|---|
| Which repositories are initial consumers? | AOS is the selected default; Gateway is opted in and PR #124 pins source main `1a5d559`. Automatic refresh is active; the latest run was a no-op before the secret was saved, so token use is unproven. | Measure runtime use and maintainer outcomes before wider rollout; further consumers decide their own pins and opt-in. |
| How will AOS load the pinned local skill bytes? | PR #899 refreshed the exact projection and digest; `test`, `budgets`, and protected push CI pass. The body remains on demand; runtime use is unmeasured. | AOS owner measures discovery/load use under its release policy; Gateway's opt-in stays separately owned. |
| Which FOSS license will the standalone source use? | MIT is selected and present on the public first-party source; not inherited from upstream. | Source owner: review third-party contributions; each consumer verifies compatibility before adoption. |
| What severity blocks work? | The skill reports severity; each repository's existing policy controls blocking. | Repository release owner; do not create a global gate here. |
| Is there paid buyer demand? | Unknown. | Revisit after three maintainer observations and an explicit willingness-to-pay test. |
| Is an always-on catalog summary needed? | No evidence. The default is metadata-first and on-demand. | Revisit only if discovery measurements show a material miss. |

No model/vendor, independent review service, plugin dependency, skill marketplace, hosted service,
or production deployment is selected by this proposal. AOS is the selected first consumer and Gateway
the opted-in validation consumer; their code integrations are merged, while runtime use remains unmeasured.
No other repository is automatically enrolled or migrated.

## C01–C16 coverage and deferred evidence

Coverage status records decisions and gaps, not runtime readiness. Each row joins
`SHARED-NATIVE-SKILLS-001@0.5.9` and the exact source revisions in `source_docs` above.

| Domain | Disposition | Evidence or explicit gap | Owner and next check |
|---|---|---|---|
| C01 · Purpose, customer, pain | covered | Small teams maintaining multiple agent-enabled repositories; duplicated edits are a hypothesis. Current manual-copy and host-native review workarounds need observation. | Product owner: record three maintainer observations before wider fleet expansion or outcome claims; bounded AOS default integration is already selected. |
| C02 · Market and timing | deferred | No geography, TAM/SAM/SOM, two market estimates, timing evidence, or segment size is grounded. | Product owner: collect two independent estimates if discovery confirms repeated pain and before any audience plan. |
| C03 · Offer and alternatives | covered | Free local package is the reuse offer; manual duplication and each host's built-in review are the do-nothing alternatives. Paid setup remains a hypothesis. | Product owner: compare the offer after three observations; keep payment and stated WTP separate. |
| C04 · Product and experience | covered | The procedure is on-demand, local, and read-only with a manual fallback. Accessibility and device-specific discovery are host-owned gaps. | Consumer owners: inspect mobile/browser/offline and accessibility behavior before adoption. |
| C05 · Architecture and data | covered | AOS #899 packages its exact pin; Gateway #124 pins source main `1a5d559`. Refresh is active; the last no-op preceded secret setup, so token use remains untested. | Verify the next eligible run and its exact-source PR when the pin is stale; observe local use separately. |
| C06 · Quality, security, and AI | deferred | Risk and privacy rules are defined; only the narrow synthetic EV-03/EV-07 refusal check ran. No approved product model, quota proof, or broader quality/security evaluation exists. | OS and consumer evaluators: verify local model/token cap, security cases, and evaluation before distribution. |
| C07 · Decisions and tradeoffs | covered | ADR-01 selects `agentic-skills` as default source, AOS as first default consumer, on-demand bodies, and no global enrollment. ADR-02 selects review-gated automatic refresh for opted-in Gateway; auto-merge and deploy are rejected. | Product owner: revisit at ADR-01/02 triggers. |
| C08 · Smallest validated slice | covered | Source, AOS pin, Gateway pin, and automatic refresh workflow are protected. Nine VCCs are defined; runtime use, independent review, six of eight manual cases, and a token-consuming refresh remain open. | AOS and Gateway owners: record the next eligible refresh run; obtain opt-ins only for later consumers. |
| C09 · Acquisition and retention | deferred | No channel, sales cycle, activation, conversion, repeat use, or support evidence exists. | GTM owner: revisit after consumer trials and a paid setup request. |
| C10 · Business operations | deferred | No support capacity, incident workflow, supplier, or continuity plan exists; pilot cap is one engineer-day. | Operator: define only if a team requests paid setup or production support. |
| C11 · Organization and obligations | deferred | MIT first-party source is public, but third-party contribution review, jurisdiction, per-consumer license compatibility, and further repository permissions/opt-ins remain unverified. | Repository owners: verify FOSS compatibility and exact consumer authority before each additional adoption. |
| C12 · Financial viability | deferred | Runtime load target is $0 with no paid service; developer time, local inference cost, support cost, cash timing, and scenarios are unmeasured. | Product/finance owner: measure local resource use during the pilot; build a model only if a paid path advances. |
| C13 · Capital and milestones | covered | Bootstrap only; no funding ask or paid infrastructure is required for the proposed pilot. Gates G1–G7 are the milestones. | Product owner: revisit only if verified demand requires capital or a service budget. |
| C14 · ADLC execution | covered | AOS #899 and Gateway #123/#124 merged with green required checks and protected push CI. Refresh is active; the latest run was a no-op before secret setup, so token use remains untested. No independent GitHub review ran. | Verify the next eligible refresh run; record independent review and manual-case evidence before quality claims. |
| C15 · Audience projections | not-applicable | No deck, business plan, or financial model is proposed; there is no investor or external audience handoff. | Product owner: revisit before any funding or audience action. |
| C16 · Learning and next increment | covered | Three observations, repeated-pain threshold, per-consumer opt-in, one-day cap, and explicit stop rules govern expansion; they are not claimed complete and do not block the selected AOS default integration. | Product owner: record results before expanding the consumer set or claiming validated outcomes. |

Coverage is dispositioned for 16/16 domains: 9 covered, 6 deferred, and 1 not applicable. Covered
applicable domains are 9/15. Deferred rows are explicit gaps, not readiness claims.
