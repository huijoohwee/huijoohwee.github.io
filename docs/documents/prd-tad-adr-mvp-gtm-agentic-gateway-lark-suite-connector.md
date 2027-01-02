---
title: "Agentic Gateway — Lark Suite Connector"
doc_type: "PRD-TAD-ADR-MVP-GTM"
version: "0.1.0"
date: "2027-01-02"
lang: "en-US"
frontmatter_contract: "required"
owner: "Product function"
continuity_id: "AGW-LARK-CONNECTOR-001"
prd_revision: "0.1.0"
tad_revision: "0.1.0"
adr_revision: "0.1.0"
mvp_revision: "0.1.0"
gtm_revision: "0.1.0"
local_rung: "dev-proven"
delivered_rung: "undocumented"
lane: "integrations"
universal_scope: false
worktree_id: "device-0232231d4a19--lark-connector-e2e"
agent_id: "codex"
lifecycle_status: "proposed"
source_docs:
  - "huijoohwee.github.io@HEAD:guidelines/prd-tad-adr-mvp-gtm-guidelines.md"
  - "agentic-gateway@f8e7a847569f2a2450f9c2120c12c508ed8bde45:connectors/"
  - "msme-launch@63b50e450fbdff86e3847e559b252c09799c0030"
  - "trae-remote-official:lark@1.0.5"
---

# Agentic Gateway — Lark Suite Connector

## Reference implementation — authority, scope and readiness

This is the single joined `AGW-LARK-CONNECTOR-001@0.1.0` specification under [PRD, TAD & ADR Guidelines v3.5.1](../../guidelines/prd-tad-adr-mvp-gtm-guidelines.md). PRD defines the product outcome, TAD its owners/contracts, ADR the choices, and MVP/GTM consume those exact criteria. This artifact owns the bounded Lark Suite Connector product inside `agentic-gateway`; it does not redefine the gateway core, the `msme-launch` host, or the `trae-remote-official:lark` plugin.

**Owner-selected topology.** The connector lives in the `agentic-gateway` repository at `connectors/lark-*.mjs`. The E2E demo surface is `msme-launch`'s FloatingPanel Chat, which calls the connector via the `query_lark_overview` MCP tool. The plugin bridge is `trae-remote-official:lark`'s `lark-cli` binary. No new public route or paid service is introduced.

**Verified implementation.** Local `dev-proven` covers (1) the `lark-doc` connector reading the PMFdb概览 document through the `lark-cli` bridge, (2) the `msme-launch` FloatingPanel Chat trigger returning document metadata (id, character count, line count, head) with no token leakage, and (3) the full gateway test suite (816/816 pass, 110/110 Lark-specific pass). Physical touch, hosted preview, and production authorization remain open.

**Readiness.** Local `dev-proven` covers connector read operations, MCP dispatch, and browser E2E. Hosted preview, current cost and predecessor evidence, and production authorization remain open under VCC-06/07. Delivered remains `undocumented` on owner hold.

**Product scope.** People use the connector to let AI agents and browser chat surfaces read Lark (Feishu) Docs, Sheets, Bitable, and Wiki content through the `agentic-gateway` connector model, using the `lark-cli` OAuth identity bridge. The document names a specific product and delivery route, so its frontmatter retains `universal_scope: false`. The connector contract applies across agent hosts and chat surfaces. The portable requirements are the observable behaviors below.

| Principle | How to verify it |
|---|---|
| Universality | Use the same connector client factory for a Lark Doc, a Sheet range, a Bitable table, and a Wiki node. The surface supplies the document/source id. |
| Neutrality | Describe each capability by what the caller can read and the result they can inspect. A comparison site can suggest a behavior. Product priority comes from an observed agent read task. |
| Runtime and provider agnosticism | Express a read as a typed source id and observable outcome. Run the connector headlessly and through an admitted host (`msme-launch`). Read identity and version from the validated response. Changing the host route must preserve the connector contract. |
| Headlessness | Call the connector factory from a process without a DOM, browser storage, UI or network access beyond the `lark-cli` binary. Create a client, read a document, and inspect the returned snapshot. The browser surface invokes those same commands. |
| Modularity | Qualify each connector (`lark-doc`, `lark-sheets`, `lark-base`, `lark-wiki`) independently with the others absent. Qualify each added connector against its declared inputs, errors, limits and recovery behavior. |

## Reference implementation — PRD: need, experience and criteria

### Users, job and ranked pain

**Target job hypothesis.** An agent or chat user asks for knowledge stored in Lark (Feishu) — a product doc, a spreadsheet metric, a Bitable record, or a wiki page — and receives the content through the gateway's connector model without leaving the agent surface. The owner has selected this product and its delivery topology. Interviews, usage frequency, measured losses and willingness to pay remain unknown.

| Rank / pain evidence | Hook → break → fix → close | Reuse/build and minimum-value rationale |
|---|---|---|
| P1. Agent cannot reach Lark docs; owner request + E2E demo, commercial demand unvalidated | Ask for Lark content in chat → agent has no Lark tool → add the `lark-doc` connector + `query_lark_overview` MCP tool → agent returns document metadata and first lines | Reuse `agentic-gateway` connector model and `lark-cli` bridge; new connector factory only; S1/VCC-01/02 |
| P2. Hardcoded principalId causes `LARK_DATABASE_REQUEST_FAILED`; observed during E2E | Call `client.read()` → principal mismatch → resolve openId dynamically via `lark-cli whoami` → read succeeds | Reuse `lark-cli` identity contract; no credential storage; S2/VCC-03 |
| P3. Pinned gateway revision lacks connectors; msme-launch `owners.json` pins `f8e7a847` | Import connector → module not found → `MSME_GATEWAY_DIR` env var points to local checkout → connectors load with bug fixes | Reuse env-bound override; no vendor fork; S3/VCC-04 |
| P4. Response envelope double-wrapping causes null content; observed in `lark-doc`/`lark-sheets`/`lark-wiki` | Read document → `data.data.valueRange` undefined → unwrap `{code:0, data}` once → content returned | Fix in connector layer only; S4/VCC-05 |

Prioritize the smallest read-operation proof over broad Lark API coverage. The delivery path is owner-selected; write operations and broad Lark API parity each require separate demand evidence. Human assignees remain unassigned; accountable functions are named for each outcome before implementation admission.

### Stories and scope of the first connector release

- **S1:** As a chat user, I can type a Lark trigger word ("lark", "pmf", "overview") and receive the PMFdb概览 document's id, character count, line count, and first lines.
- **S2:** As a connector caller, I can create a `lark-doc` client with a `documentId` and `principalId` resolved from `lark-cli whoami`, then read the document content without storing credentials.
- **S3:** As a host operator, I can point `MSME_GATEWAY_DIR` at a local gateway checkout so the host loads connectors with unreleased bug fixes, instead of the pinned revision.
- **S4:** As a connector maintainer, I can fix envelope unwrapping in the connector layer and verify the full gateway suite (816 tests) still passes.
- **S5:** As an MCP client, I can call `query_lark_overview` with no arguments and receive a structured `{ok, documentId, chars, lines, head}` response with no token leakage.
- **S6:** As a security reviewer, I can confirm no bearer token, app secret, or access token appears in any connector response or chat reply.
- **S7:** As an integrator, I can extend the demo to `lark-base`, `lark-sheets`, and `lark-wiki` by following the same client-factory pattern.

The priority table describes the first connector release. S6 and S7 belong to the successor comparison below.

| Priority | Outcome / pain | Boundary |
|---|---|---|
| Must | `lark-doc` read through `lark-cli` bridge; P1 | `createLarkDocCliClient` factory; no write operations |
| Must | Dynamic principalId resolution from `lark-cli whoami`; P2 | No credential storage; env-bound binary path |
| Must | `MSME_GATEWAY_DIR` override for local connector checkout; P3 | No vendor fork or revision pin change |
| Must | Envelope unwrapping fix in `lark-doc`/`lark-sheets`/`lark-wiki`; P4 | Connector-layer only; no gateway core change |
| Must | MCP tool `query_lark_overview` with no-token response; P1/P6 | Read-only; no arguments |
| Must before delivery | Full gateway suite (816 tests) green, Lark-specific (110) green; VCC-06 | Promotion boundaries stay closed without effect-specific authority |
| Should | Browser E2E through FloatingPanel Chat returns content; S1 | msme-launch dev server; no hosted preview |
| Could | Extend chat triggers to `lark-base`, `lark-sheets`, `lark-wiki`; S7 | Separate acceptance increment per connector |
| Won't this increment | Write operations to Lark, full Lark API parity, event subscriptions, bot identity, multi-user auth, payments, new database/server or registry publication | No silent feature expansion; a later owner/artifact revision must admit each capability |

### Agentic Gateway — Lark Suite Connector feature comparison

Each row defines a connector capability in user terms, its current baseline, and the check for a claim of support. **Planned** means specified for possible implementation. **Deferred** requires a separate scope decision. Product chooses the order using observed need, reuse and cost.

| User capability | Connector today | Target and independent acceptance check |
|---|---|---|
| Read a Lark Doc | `lark-doc` connector reads raw_content via `GET /open-apis/docx/v1/documents/{documentId}/raw_content`. Returns `{documentId, chars, lines, head}`. | **Baseline / VCC-01.** Create client with `documentId` + resolved `principalId`, call `read()`, assert non-empty content and correct character count. No token in response. |
| Read a Lark Sheet range | `lark-sheets` connector exists; envelope fix applied (`data.valueRange`). | **Planned / S7.** Create client with `spreadsheetToken` + `range`, read values, assert 2D array. Verify no `data.data` double-wrap. |
| Read a Lark Bitable table | `lark-base` connector exists; `page_token` fix applied. | **Planned / S7.** Create client with `appToken` + `tableId`, list records, assert record array. Verify `has_more:false` works without `page_token`. |
| Read a Lark Wiki node | `lark-wiki` connector exists; envelope fix applied. | **Planned / S7.** Create client with `spaceId` + `nodeToken`, read node content, assert non-empty. |
| Resolve user identity | `resolveLarkPrincipalId()` calls `lark-cli whoami --json --as user` to get openId. | **Baseline / VCC-03.** Assert returned openId matches `lark-cli whoami` output. Assert no credential stored. |
| Auth via OAuth device flow | `lark-cli auth login` opens browser; user authorizes; token stored in lark-cli keychain. | **Baseline / VCC-02.** Run `lark-cli auth status`, assert `tokenStatus: ready`. Assert no token in connector response. |
| MCP tool dispatch | `query_lark_overview` tool registered in `mcpTools('all')`; `callTool` routes to `#lark-overview`. | **Baseline / VCC-01.** POST `/mcp` `tools/call` `query_lark_overview`, assert `{ok:true, documentId, chars, lines, head}`. |
| Chat trigger dispatch | `place-agent.mjs` `understand()` matches `/\b(?:lark|feishu|pmf|knowledge|overview)\b/` and calls `read('query_lark_overview', {})`. | **Baseline / S1.** Type "pmf overview" in FloatingPanel Chat, assert reply contains "Document:", "Characters:", "Lines:". |
| Local gateway override | `MSME_GATEWAY_DIR` env var makes `readLarkOverview()` import from local checkout instead of pinned revision. | **Baseline / VCC-04.** Set `MSME_GATEWAY_DIR`, assert connector imports from local path. Verify bug fixes present. |
| Write to Lark | No write operations. | **Deferred.** Admit create/update/delete per resource with explicit high-risk approval. Requires separate authority and scope decision. |
| Event subscriptions | No event listeners. | **Deferred.** Admit `lark-event` streaming with separate lifecycle and cost decision. |
| Bot identity | User identity only (`--as user`). | **Deferred.** Admit `--as bot` with separate permission model and scope decision. |

The scope for a parity claim is the named connector, source revision, and device. Open checks stay visible.

### Metrics and economic bounds

Numbers below are acceptance targets/caps unless an evidence reference records a measured result. The E2E demo recorded a chat round-trip of under 2 seconds on local hardware; this is not production performance. A timed clean-environment TTV run, physical-device load result and business/economic sign-off remain pending.

| Metric / feature | Baseline | Target / method |
|---|---|---|
| First Lark doc read, S1 | Implemented; timed run pending | Start dev server → open FloatingPanel Chat → type "pmf" → see document stats; ≤4 user actions / 10 seconds on local hardware |
| Developer first view, S1/S2 | Unknown | Exact checkout → set `MSME_GATEWAY_DIR` + `LARK_CLI_BINARY` → `npm run dev` → open chat; ≤5 manual steps / 5 minutes |
| Connector read latency, S1 | Unknown | `client.read()` p95 ≤500ms across 10 fixture reads on local hardware; disclose device/binary version |
| MCP response size, S5 | Unknown | `query_lark_overview` response ≤2 KB; assert no token field |
| Test suite, S4 | 816/816 pass, 110/110 Lark | Full suite green after any connector change; no regressions |
| Cost, S1/S2 | $0 (FOSS, lark-cli free tier) | Assert no paid API calls; all reads through lark-cli OAuth user token |
| Auth coverage, S2 | 1 user authorized | `lark-cli auth status` returns `tokenStatus: ready`; no hardcoded credentials |

### Personas

| Persona | Key characteristics | Primary device | Primary surface |
|---|---|---|---|
| Agentic developer | Builds AI agents that need Lark data; uses gateway connectors programmatically | Desktop (macOS) | Node.js / MCP client |
| Chat user | Asks questions in FloatingPanel Chat; expects Lark content in replies | Mobile browser | msme-launch FloatingPanel Chat |
| Connector maintainer | Fixes connector bugs; runs gateway test suite | Desktop (macOS) | Terminal + VS Code |
| Security reviewer | Audits for token leakage and credential handling | Desktop | Code review + response inspection |

### Scenarios

#### Scenario 1 (S1, S5, S6): Chat user asks for Lark PMF overview

The chat user opens the msme-launch FloatingPanel Chat tab and types "pmf overview". The place-agent matches the trigger, calls `query_lark_overview`, and the reply shows the document id, character count, line count, and first lines. No token appears in the reply.

**Acceptance:**
- Trigger word "pmf" or "lark" or "overview" invokes the tool.
- Reply contains `Document: ETEFdVOn7ovCqBxnMLElijG1gOg`.
- Reply contains `Characters: 3246` and `Lines: 84`.
- Reply contains the first lines of the PMFdb概览 doc.
- No `Bearer`, `token`, `app_secret`, or `access_token` string appears in the reply.

#### Scenario 2 (S2, S3): Connector caller reads a Lark doc headlessly

A Node.js script sets `MSME_GATEWAY_DIR` and `LARK_CLI_BINARY`, imports `createLarkDocCliClient`, creates a client with `documentId` and resolved `principalId`, and calls `read()`. The returned snapshot contains the document content.

**Acceptance:**
- `resolveLarkPrincipalId(binary)` returns the user openId from `lark-cli whoami`.
- `client.read()` returns `{content, source: {documentId}}`.
- `content` is a non-empty string.
- No exception is thrown.
- No credential is written to disk by the connector.

#### Scenario 3 (S4): Maintainer fixes connector envelope bug

A maintainer changes `data.data.valueRange` to `data.valueRange` in `lark-sheets.mjs`, updates the `revision` hash in `profiles.json`, and runs the full gateway test suite. All 816 tests pass.

**Acceptance:**
- `git hash-object connectors/lark-sheets.mjs` matches the `revision` in `profiles.json`.
- `npm test` exits 0 with 816 passing.
- No connector test is skipped or removed.

## Reference implementation — TAD: owners, contracts, surfaces and data

### Ownership map

| Contract / surface | Module / file | Owner | Lineage |
|---|---|---|---|
| Connector client factory (`lark-doc`) | `agentic-gateway/connectors/lark-doc.mjs` | `lark-doc` connector | New |
| Connector client factory (`lark-sheets`) | `agentic-gateway/connectors/lark-sheets.mjs` | `lark-sheets` connector | New |
| Connector client factory (`lark-base`) | `agentic-gateway/connectors/lark-base.mjs` | `lark-base` connector | New |
| Connector client factory (`lark-wiki`) | `agentic-gateway/connectors/lark-wiki.mjs` | `lark-wiki` connector | New |
| CLI bridge (fetch, reserve, identity) | `agentic-gateway/connectors/lark-cli.mjs` | `lark-cli` bridge | New |
| Wire protocol (read, budget, signal) | `agentic-gateway/connectors/lark-base-database-wire.mjs` | Wire layer | New |
| MCP tool registration + dispatch | `msme-launch/src/agent-tools.mjs` | `agent-tools` | New |
| Chat trigger + agent reply | `msme-launch/src/place-agent.mjs` | `place-agent` | New |
| Gateway import + principal resolver | `msme-launch/scripts/gateway.mjs` | `gateway` binding | New |
| Connector revision hashes | `agentic-gateway/connectors/profiles.json` | Connector profiles | Existing |

### Public contracts

| Name | Kind | Inputs | Outputs | Errors |
|---|---|---|---|---|
| `createLarkDocCliClient(source, options)` | Function | `source: {sourceId, documentId, principalId}`, `options: {binary}` | `{read(): Promise<{content, source}>}` | `LARK_DATABASE_REQUEST_FAILED`, `LARK_CLI_BINARY not set`, `lark-cli user identity unavailable` |
| `createLarkCliFetch({binary, identity})` | Function | `{binary, identity: 'user'\|'bot'}` | `fetch(url, init): Promise<Response>` | Endpoint not in allowlist, lark-cli execution failure |
| `resolveLarkPrincipalId(binary)` | Function | `binary: string` | `Promise<string \| null>` | Returns null on `whoami` failure |
| `readLarkOverview({gatewayDir, binary})` | Function | `{gatewayDir?: string, binary?: string}` | `Promise<{documentId, chars, lines, head} \| {error} \| null>` | `LARK_CLI_BINARY not set`, `lark-cli user identity unavailable`, connector errors |
| `query_lark_overview` MCP tool | MCP tool | `{}` | `{ok: true, documentId, chars, lines, head}` | `{ok: false, reason}` |

### Feature contracts

| Name | Applies to | Summary | Change process |
|---|---|---|---|
| FC-LARK-01: Read-only connector contract | All Lark connectors | Connectors expose `read()` only in this increment; no write methods | Add `write()` only with separate ADR + high-risk approval |
| FC-LARK-02: No token in response | All connector responses | No bearer token, app secret, or access token in any returned object | Grep `connectors/` for token fields; fail CI if found |
| FC-LARK-03: Envelope unwrapping | `lark-doc`, `lark-sheets`, `lark-wiki` | Unwrap `{code:0, data}` exactly once; never access `data.data` | Fix at connector layer; update `profiles.json` revision |
| FC-LARK-04: PrincipalId resolution | `readLarkOverview` and all client factories | `principalId` must match `lark-cli whoami --as user` openId | Never hardcode; always resolve at call time |
| FC-LARK-05: Endpoint allowlist | `createLarkCliFetch` | Only `https://open.larksuite.com/open-apis/*` allowed | Add endpoint only with separate ADR |
| FC-LARK-06: Env-bound binary path | All lark-cli calls | Binary path from `LARK_CLI_BINARY` env var or option | Never hardcode binary path in source |

### Surface map

| Surface | Owner | Exposes | Consumes |
|---|---|---|---|
| `agentic-gateway/connectors/lark-*.mjs` | Connector modules | Client factories, `read()` methods | `lark-cli` binary, Lark Open API |
| `msme-launch/scripts/gateway.mjs` | Gateway binding | `readLarkOverview()`, `bindRoutes()` helpers | `agentic-gateway` connectors, env vars |
| `msme-launch/src/agent-tools.mjs` | Agent tools | MCP tool manifest, `callTool()` dispatch | Gateway bindings |
| `msme-launch/src/place-agent.mjs` | Place agent | Chat `understand()` trigger | `callTool('query_lark_overview')` |
| `msme-launch` FloatingPanel Chat | Chat UI | Message input, reply rendering | `/chat/send` HTTP API |
| MCP `/mcp` endpoint | MCP server | JSON-RPC `tools/list`, `tools/call` | `callTool()` |

### Data model and storage

| Entity | Source | Key fields | Persistence |
|---|---|---|---|
| Lark Doc snapshot | `lark-doc.read()` | `documentId`, `content` (string) | In-memory only; not persisted by connector |
| Lark Sheet values | `lark-sheets.read()` | `spreadsheetToken`, `range`, `values` (2D array) | In-memory only |
| Lark Bitable records | `lark-base.read()` | `appToken`, `tableId`, `records` (array) | In-memory only |
| Lark Wiki node | `lark-wiki.read()` | `spaceId`, `nodeToken`, `content` | In-memory only |
| lark-cli auth token | lark-cli keychain | `accessToken`, `refreshToken`, `tokenStatus` | lark-cli internal; not accessible to connector |
| MCP tool response | `query_lark_overview` | `ok`, `documentId`, `chars`, `lines`, `head` | Ephemeral; returned to caller only |

### Test surface contract

| Layer | Fixture | Assertions | Owner |
|---|---|---|---|
| Connector unit | `agentic-gateway/test/connectors/lark-*.test.mjs` | Read returns expected shape; no token; errors named | Connector maintainer |
| Gateway integration | `agentic-gateway/test/` (816 tests) | All connectors pass; no regressions | Gateway CI |
| MCP parity | `msme-launch/test/mcp-parity.test.mjs` | Tool count = 9; `query_lark_overview` registered | Host CI |
| MCP HTTP | `msme-launch/test/mcp-http.test.mjs` | `tools/list` returns 9 tools; `tools/call` works | Host CI |
| Chat agent | `msme-launch/test/place-agent.test.mjs` | Trigger word invokes tool; reply contains document stats | Host CI |
| Browser E2E | FloatingPanel Chat manual | Type "pmf" → reply shows Lark content; no token | Product function |

## Reference implementation — ADR: connector architecture choices

### ADR-LARK-01: Use `lark-cli` bridge instead of direct Lark API calls

**Status.** Accepted.

**Context.** The connector needs to authenticate with Lark and call the Open API. Two options: (a) call the Lark REST API directly with a stored access token, or (b) shell out to `lark-cli` which manages OAuth, token refresh, and the allowlisted endpoint.

**Decision.** Use the `lark-cli` bridge via `createLarkCliFetch`. The connector never holds a token; `lark-cli` manages the OAuth lifecycle.

**Consequences.**
- (+) No credential storage in the connector; token stays in lark-cli's keychain.
- (+) OAuth device flow handled by lark-cli; connector gets identity via `whoami`.
- (+) Endpoint allowlisting enforced by `createLarkCliFetch`.
- (-) Requires `lark-cli` binary to be installed and authorized.
- (-) One extra process hop per call (measured <500ms locally).

**Alternatives considered.** Direct REST API with stored token (rejected: credential storage risk, token refresh burden).

### ADR-LARK-02: Resolve `principalId` dynamically from `lark-cli whoami`

**Status.** Accepted.

**Context.** The connector's `createLarkCliReserve` requires `principalId` to match the actual user openId. A hardcoded placeholder caused `LARK_DATABASE_REQUEST_FAILED`.

**Decision.** Call `lark-cli whoami --json --as user` at read time to obtain the real openId. Never hardcode a principalId.

**Consequences.**
- (+) Connector always uses the correct authorized user identity.
- (+) No credential or identity stored in source.
- (-) One extra `whoami` call per read (negligible latency).

**Alternatives considered.** Hardcoded principalId (rejected: breaks when user changes). Environment variable `LARK_PRINCIPAL_ID` (rejected: still a credential-like value that can drift).

### ADR-LARK-03: Unwrap `{code:0, data}` envelope exactly once

**Status.** Accepted.

**Context.** The Lark Open API returns `{code: 0, msg: "ok", data: {...}}`. Some connectors were accessing `data.data.*`, which is undefined.

**Decision.** `requestLarkRead` unwraps the envelope once and returns `data` directly. Connectors access `data.valueRange`, `data.content`, etc. — never `data.data`.

**Consequences.**
- (+) Consistent envelope handling across all Lark connectors.
- (+) Bug fixes localized to connector layer.
- (-) Requires updating `profiles.json` revision hashes after connector changes.

**Alternatives considered.** Double-unwrap in some connectors (rejected: inconsistent, error-prone).

### ADR-LARK-04: Use `MSME_GATEWAY_DIR` env var for local connector checkout

**Status.** Accepted.

**Context.** `msme-launch`'s `owners.json` pins `agentic-gateway` at revision `f8e7a847`, which lacks `lark-doc`/`lark-sheets`/`lark-wiki` connectors and has the `lark-base` `page_token` bug.

**Decision.** `readLarkOverview()` checks `MSME_GATEWAY_DIR` and imports from that local path when set, bypassing the pinned revision.

**Consequences.**
- (+) Host can exercise unreleased connector fixes without changing `owners.json`.
- (+) No vendor fork or revision pin churn.
- (-) Requires the operator to set the env var; falls back to pinned (broken) revision if unset.

**Alternatives considered.** Bump the pinned revision (rejected: depends on gateway release cadence). Patch connectors in the host (rejected: duplication, drift).

### ADR-LARK-05: Read-only scope for the first increment

**Status.** Accepted.

**Context.** The connector model supports both read and write, but write operations to Lark are high-risk (data mutation, high-risk-write approval gate).

**Decision.** Expose only `read()` methods in this increment. Write operations require a separate ADR, high-risk approval, and demand evidence.

**Consequences.**
- (+) Safe surface; no accidental data mutation.
- (+) Aligns with lark-cli's high-risk-write gate (exit code 10).
- (-) Cannot demonstrate create/update/delete workflows yet.

**Alternatives considered.** Include write with `--dry-run` (rejected: adds complexity without read proof).

### ADR-LARK-06: Trigger-word dispatch in `place-agent` instead of LLM tool selection

**Status.** Accepted.

**Context.** The chat surface needs to invoke `query_lark_overview` when the user mentions Lark. Two options: (a) regex trigger, or (b) let an LLM decide which tool to call.

**Decision.** Use a regex trigger `/\b(?:lark|feishu|pmf|knowledge|overview)\b/` in `place-agent.understand()`. Deterministic, no LLM cost.

**Consequences.**
- (+) Zero-cost, deterministic dispatch.
- (+) No LLM dependency for the demo.
- (-) Limited to predefined trigger words; won't catch paraphrases.

**Alternatives considered.** LLM tool selection (rejected: adds cost and latency for a demo; can be added later).

## Reference implementation — MVP: acceptance criteria and delivery

### Readiness statement

**Local rung.** `dev-proven`. The `lark-doc` connector reads the PMFdb概览 document through the `lark-cli` bridge and returns the correct content (3246 chars, 84 lines). The `msme-launch` FloatingPanel Chat trigger returns the document metadata with no token leakage. The full gateway test suite passes (816/816, 110/110 Lark-specific).

**Delivered rung.** `undocumented`. No hosted preview, no production authorization, no published route.

**Open VCC items.**
- VCC-06: Hosted preview on a public route; current cost and predecessor evidence.
- VCC-07: Production authorization and live verification.

### Target MVP scenarios

1. **S1: Chat user reads Lark PMF overview** — Type "pmf overview" in FloatingPanel Chat → receive document id, character count, line count, and first lines. No token in reply.
2. **S2: Headless connector read** — `createLarkDocCliClient({documentId, principalId}).read()` returns `{content, source}` with correct content.
3. **S5: MCP tool call** — `POST /mcp` `tools/call` `query_lark_overview` returns `{ok:true, documentId, chars:3246, lines:84, head}`.

### Acceptance cases

| Case | Scenario | Pass condition | Evidence |
|---|---|---|---|
| AC-01 | S1 | Chat reply contains `Document: ETEFdVOn7ovCqBxnMLElijG1gOg`, `Characters: 3246`, `Lines: 84` | Browser screenshot + curl log |
| AC-02 | S1 | No `Bearer`, `token`, `app_secret`, or `access_token` in chat reply | Grep reply output |
| AC-03 | S2 | `client.read()` returns non-empty `content`; `source.documentId` matches input | Node script output |
| AC-04 | S2 | `resolveLarkPrincipalId(binary)` returns openId matching `lark-cli whoami` | Side-by-side output |
| AC-05 | S5 | MCP `tools/call` returns `ok:true` with `chars:3246` | curl response |
| AC-06 | S4 | Full gateway test suite: 816 pass, 0 fail | `npm test` exit 0 |
| AC-07 | FC-LARK-02 | No token field in any connector response source | Grep `connectors/lark-*.mjs` |
| AC-08 | FC-LARK-06 | No hardcoded `lark-cli` path in source | Grep `connectors/` + `msme-launch/scripts/` |

### Deferred to a later increment

- Write operations (create/update/delete) for any Lark resource.
- `lark-sheets`, `lark-base`, `lark-wiki` chat triggers (connectors exist, but no chat dispatch).
- Event subscriptions via `lark-event`.
- Bot identity (`--as bot`).
- LLM-based tool selection (replace regex trigger).
- Caching of `lark-cli whoami` results.
- Hosted preview on a public route.

### Launch readiness criteria

The MVP increments to the next rung only when all of the following hold:

1. All AC-01 through AC-08 pass with recorded evidence.
2. VCC-06 (hosted preview) is resolved or explicitly waived by the owner.
3. VCC-07 (production authorization) is resolved or explicitly waived by the owner.
4. No open `data-leak` or `credential-storage` issues.
5. The `agentic-gateway` revision with all connector fixes is tagged or otherwise identifiable.

## Reference implementation — GTM: positioning, channels and packaging

### Positioning

**For** AI agent builders and chat surface operators **who** need to read Lark (Feishu) Docs, Sheets, Bitable, and Wiki content from their agents, **the** Agentic Gateway — Lark Suite Connector **is a** read-only connector layer **that** lets agents fetch Lark content through the `lark-cli` OAuth bridge without storing credentials. **Unlike** direct Lark API integrations, **our product** reuses the `agentic-gateway` connector model, enforces endpoint allowlisting, and never holds a bearer token.

### Channels

| Channel | Type | Owner | Status |
|---|---|---|---|
| `agentic-gateway` repository | Dev repository | Connector maintainer | Live (local checkout) |
| `msme-launch` FloatingPanel Chat demo | Hosted demo surface | Product function | Local dev only |
| `trae-remote-official:lark` plugin | Plugin distribution | Plugin maintainer | v1.0.5 |
| Internal E2E verification | Documentation | Product function | This document |

### Packaging

| Package | Contents | Version | Route |
|---|---|---|---|
| `agentic-gateway` connectors | `lark-cli.mjs`, `lark-doc.mjs`, `lark-sheets.mjs`, `lark-base.mjs`, `lark-wiki.mjs`, `lark-base-database*.mjs` | f8e7a847+ (local fixes) | `connectors/` in repo |
| `msme-launch` MCP tool | `query_lark_overview` + chat trigger | 0.3.0 (local) | `src/agent-tools.mjs`, `src/place-agent.mjs` |
| `lark-cli` bridge | OAuth + API bridge binary | 1.0.5 | `~/.trae/plugins/trae-remote-official/lark/1.0.5/bin/lark-cli` |

### Pricing and economics

| Item | Model | Evidence |
|---|---|---|
| Connector | Free (FOSS) | No paid dependencies |
| `lark-cli` | Free (plugin) | No paid API calls in this increment |
| Lark Open API | Free tier (user OAuth) | Read operations within free quota |
| `msme-launch` host | Free (FOSS) | Local dev server |

**Current cost.** $0. All reads use the lark-cli user OAuth token against Lark's free-tier Open API.

### Funnel and conversion

| Stage | Description | Metric |
|---|---|---|
| Awareness | Developer sees connector in `agentic-gateway` repo or demo | N/A (internal) |
| Consideration | Developer sets `MSME_GATEWAY_DIR` + `LARK_CLI_BINARY` and runs dev server | Time-to-first-read ≤5 minutes |
| Activation | Chat reply shows Lark content | AC-01 pass |
| Retention | Developer extends to `lark-sheets`/`lark-base`/`lark-wiki` | N/A (deferred) |

### Success metrics

| Metric | Target | Evidence |
|---|---|---|
| Connector read success rate | 100% on authorized identity | AC-03, AC-04 |
| No-token guarantee | 0 token leaks across all responses | AC-02, AC-07 |
| Test suite stability | 816/816 pass after any change | AC-06 |
| Time-to-first-read | ≤5 minutes from env setup to chat reply | Scenario 1 timing |
| Cost | $0 | All operations through free tier |

---

**Document control.** This joined specification is the SSOT for the Agentic Gateway — Lark Suite Connector. Changes to PRD criteria, TAD contracts, ADR decisions, MVP acceptance, or GTM claims require a revision bump and re-approval. The connector code, MCP tool, and chat trigger are the implemented evidence; this document describes the contract they satisfy.
