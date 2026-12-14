#!/usr/bin/env node
// Policy check for the PRD, TAD & ADR guideline set.
//
// Enforces the structural rules the set claims for itself: single responsibility
// per file, a 600-line and 64-KiB ceiling, explicit directive classification and
// stable Rule IDs. Also verifies that every
// section anchor the set publishes still resolves in the index document, so splitting
// a module never silently breaks an inbound reference.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isAbsolute, resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFrontmatter } from "./lib/git-guidelines/fm-reader.mjs";

import { readMaturityRubric, validateMaturityAssessment } from "./lib/maturity-rubric.mjs";

import { validateDesignConsistency } from "./lib/design-consistency.mjs";
import { validateRecordSchemas } from "./lib/venture-record-joins.mjs";
import { inspectPlanningArtifacts } from "./lib/planning-artifact-conformance.mjs";

const dir = "guidelines";
const read = (name) => readFileSync(join(dir, name), "utf8");

const INDEX = "prd-tad-adr-mvp-gtm-guidelines.md";
const RECORDS = ["prd-tad-adr-mvp-gtm-agentic-app-building.md"];

const MODULES = [
  "prd-tad-adr-mvp-gtm-maturity.md",
  "prd-tad-adr-mvp-gtm-codebase-grounding.md",
  "prd-tad-adr-mvp-gtm-economics.md",
  "prd-tad-adr-mvp-gtm-process-flows.md",
  "prd-tad-adr-mvp-gtm-readiness.md",
  "prd-tad-adr-mvp-gtm-verification.md",
  "prd-tad-adr-mvp-gtm-templates.md",
  "prd-tad-adr-mvp-gtm-cid-matrix.md",
  "prd-tad-adr-mvp-gtm-planning-record.md",
  "prd-tad-adr-mvp-gtm-selection.md",
  "pd-bp-fm-guidelines.md",
  "prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md",
  "prd-tad-adr-mvp-gtm-diagram-canvas-render.companion.md",
  "prd-tad-adr-mvp-gtm-diagram-templates.companion.md",
  "prd-tad-adr-mvp-gtm-harness-git-continuity.companion.md",
  "pitch-deck-guidelines.md",
  "lean-startup-guidelines.md",
  "business-plan-guidelines.md",
  "financial-model-guidelines.md",
];

// Anchors the set publishes. Inbound references rely on these resolving in the index.
const PUBLISHED_ANCHORS = [
  "scope--neutrality-contract",
  "module-index",
  "rule-identity--classification",
  "markdown-yaml-frontmatter-enforcement",
  "overview",
  "solo-dev-ai-native-orientation",
  "directive-grammar-cid",
  "from-0-to-1-prd--tad-creation-process",
  "flow-patterns",
  "time-to-value",
  "readiness-ladder",
  "agent-platform-readiness",
  "lane-topology--deploy-boundary",
  "agent-harness--git-seam",
  "autonomous-implementation-verification",
  "cid-directive-matrix",
  "core-templates",
  "prd-tad-adr-mvp-gtm-planning-record",
  "venture-record-pitch-deck-business-plan--financial-model",
  "adlc-execution-seam",
  "platform-specific-selection-criteria--multi-agent-reasoning-pipeline",
  "architecture-diagram-standards",
  "prd--tad-integration",
  "anti-pattern-guards",
  "conformance-findings",
  "validation-checklist",
  "roleactionoutcome",
  "mantra-application",
];

const REQUIRED_KEYS = [
  "title",
  "doc_type",
  "version",
  "date",
  "lang",
  "frontmatter_contract",
  "owner",
  "local_rung",
  "delivered_rung",
  "lane",
  "universal_scope",
];

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 \-]/g, "")
    .replace(/ /g, "-");

const files = [INDEX, ...MODULES, ...RECORDS];
const LINE_BUDGET = 600;
const BYTE_BUDGET = 64 * 1024;
const report = [];

for (const name of files) {
  const text = read(name);
  const lines = text.split("\n");

  assert.ok(text.startsWith("---\n"), `${name}: frontmatter must be the first block`);
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  assert.ok(fm, `${name}: frontmatter must terminate`);
  for (const key of REQUIRED_KEYS) {
    assert.match(fm[1], new RegExp(`^${key}:`, "m"), `${name}: frontmatter must declare ${key}`);
  }
  assert.doesNotMatch(fm[1], /^status:/m, `${name}: forbid a blended status key`);

  const count = lines[lines.length - 1] === "" ? lines.length - 1 : lines.length;
  assert.ok(count < LINE_BUDGET, `${name}: must remain below ${LINE_BUDGET} lines (found ${count})`);
  const bytes = Buffer.byteLength(text, "utf8");
  assert.ok(bytes < BYTE_BUDGET, `${name}: must remain below ${BYTE_BUDGET} UTF-8 bytes (found ${bytes})`);
  report.push(`${name} ${count} lines/${bytes} B`);
}

for (const name of RECORDS) {
  const text = read(name);
  const { data } = readFrontmatter(text);
  assert.equal(data.doc_type, "PRD-TAD-ADR-MVP-GTM", `${name}: must be a joined product record`);
  assert.match(data.version, /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/u,
    `${name}: version must be semantic`);
  assert.equal(data.revision, data.version, `${name}: revision must equal version`);
  assert.match(data.continuity_id, /^[A-Z0-9][A-Z0-9._-]{1,63}$/u, `${name}: continuity_id must be stable and bounded`);
  for (const key of ["prd_revision", "tad_revision", "adr_revision", "mvp_revision", "gtm_revision"])
    assert.equal(data[key], data.revision, `${name}: ${key} must join the current revision`);
  for (const role of ["PRD", "TAD", "ADR", "MVP", "GTM"])
    assert.match(text, new RegExp(`^## ${role}(?:\\s|$)`, "m"), `${name}: missing ${role} section`);
}

// Every published anchor still resolves as a `##` heading in the index.
const indexText = read(INDEX);
assert.match(indexText, /^title: "PRD, TAD & ADR Guidelines"$/m);
assert.ok(indexText.includes('`doc_type: "PRD-TAD-ADR-MVP-GTM"`'), "planning metadata must have one canonical document type");
const headings = [...indexText.matchAll(/^## (.+)$/gm)].map((m) => slug(m[1]));
for (const anchor of PUBLISHED_ANCHORS) {
  assert.ok(headings.includes(anchor), `${INDEX}: published anchor #${anchor} no longer resolves`);
}

// Every module is reachable from the index, so no module is orphaned.
for (const name of MODULES) {
  assert.ok(indexText.includes(`./${name}`), `${INDEX}: must link the ${name} module`);
}

// The index and extracted capability/reuse companion own explicit, stable directive IDs.
// Every artifact-bearing directive must name an enumerated finding; advisory guidance carries none.
const DIRECTIVE_FILES = [INDEX, "prd-tad-adr-mvp-gtm-harness-git-continuity.companion.md"];
const directiveIds = new Set();
for (const name of DIRECTIVE_FILES) {
  const lines = read(name).split("\n");
  for (let i = 0; i < lines.length; i++) {
    const header = /^\*\*(Artifact-bearing directives|Advisory guidance)\*\*:$/.exec(lines[i]);
    assert.doesNotMatch(lines[i], /^\*\*Directives\*\*:?$/,
      `${name}:${i + 1}: classify each directive block`);
    if (!header) continue;
    const kind = header[1];
    let count = 0;
    for (let j = i + 1; j < lines.length && lines[j].startsWith("- ");) {
      let bullet = lines[j];
      const id = /^- \*\*(PAG-\d{3})\*\* — /.exec(lines[j]);
      if (kind === "Artifact-bearing directives") {
        assert.ok(id, `${name}:${j + 1}: artifact-bearing directive needs a written PAG Rule ID`);
        assert.ok(!directiveIds.has(id[1]), `${name}:${j + 1}: duplicate Rule ID ${id[1]}`);
        directiveIds.add(id[1]);
      } else {
        assert.ok(!id, `${name}:${j + 1}: advisory guidance must not carry a Rule ID`);
      }
      j++;
      while (j < lines.length && lines[j] && lines[j].startsWith("  ")) {
        bullet += `\n${lines[j]}`;
        j++;
      }
      if (kind === "Artifact-bearing directives")
        assert.match(bullet, /—(?:\s+otherwise)?\s*`[a-z][a-z0-9-]*`/,
          `${name}:${j}: artifact-bearing directive needs a finding`);
      count++;
    }
    assert.ok(count > 0, `${name}:${i + 1}: directive block must contain at least one rule`);
  }
}

// Delegating sections must name their module rather than restating it.
const DELEGATIONS = {
  "solo-dev-ai-native-orientation": "prd-tad-adr-mvp-gtm-economics.md",
  "from-0-to-1-prd--tad-creation-process": "prd-tad-adr-mvp-gtm-process-flows.md",
  "readiness-ladder": "prd-tad-adr-mvp-gtm-readiness.md",
  "autonomous-implementation-verification": "prd-tad-adr-mvp-gtm-verification.md",
  "core-templates": "prd-tad-adr-mvp-gtm-templates.md",
  "cid-directive-matrix": "prd-tad-adr-mvp-gtm-cid-matrix.md",
  "prd-tad-adr-mvp-gtm-planning-record": "prd-tad-adr-mvp-gtm-planning-record.md",
  "platform-specific-selection-criteria--multi-agent-reasoning-pipeline": "prd-tad-adr-mvp-gtm-selection.md",
  "venture-record-pitch-deck-business-plan--financial-model": "pd-bp-fm-guidelines.md",
  "adlc-execution-seam": "adlc-guidelines.md",
};

// Every Venture Record finding the module raises is enumerated by the verification module first.
const VENTURE_FINDINGS = [
  "pitch-claim-unsourced",
  "market-size-single-method",
  "financial-assumption-unsourced",
  "revenue-recognized-unpaid",
  "scenario-set-incomplete",
  "adlc-cost-unledgered",
];
const verificationText = read("prd-tad-adr-mvp-gtm-verification.md");
const ventureText = read("pd-bp-fm-guidelines.md");
for (const type of VENTURE_FINDINGS) {
  assert.match(verificationText, new RegExp(`^\\| Venture Record \\| \`${type}\` \\| \`(blocker|major|minor)\` \\|$`, "m"),
    `verification module must enumerate ${type} before the venture module raises it`);
  assert.ok(ventureText.includes(`\`${type}\``), `venture module must raise ${type}`);
}
// The pitch deck module consumes the Slide Register and raises only enumerated finding types.
const pitchText = read("pitch-deck-guidelines.md");
assert.ok(pitchText.includes("./pd-bp-fm-guidelines.md#slide-register"), "pitch deck module must consume the Slide Register");
assert.ok(ventureText.includes("./pitch-deck-guidelines.md"), "venture module must route deck delivery to the pitch deck module");
const enumerated = new Set([...verificationText.matchAll(/^\| [^|\n]+ \| `([a-z-]+)` \| `(?:blocker|major|minor)` \|$/gm)].map(m => m[1]));
// Venture and projection modules consume their owners, are routed from them, and keep their
// Conformance Findings section in lockstep with enumerated types actually raised in their body.
for (const [name, consumed, routedFrom] of [
  ["pd-bp-fm-guidelines.md", null, indexText],
  ["pitch-deck-guidelines.md", "./pd-bp-fm-guidelines.md#slide-register", ventureText],
  ["lean-startup-guidelines.md", "./pd-bp-fm-guidelines.md#assumption-register", indexText],
  ["business-plan-guidelines.md", "./pd-bp-fm-guidelines.md#section-contract", ventureText],
  ["financial-model-guidelines.md", "./pd-bp-fm-guidelines.md#financial-model", ventureText],
]) {
  const text = read(name);
  if (consumed) assert.ok(text.includes(consumed), `${name} must consume ${consumed}`);
  assert.ok(routedFrom.includes(`./${name}`), `${name} must be routed from its owner`);
  const [bodyBeforeFindings, afterHeading] = text.split("\n## Conformance Findings\n");
  const findings = afterHeading?.split("\n---\n")[0];
  assert.ok(findings, `${name} must publish its conformance findings`);
  for (const [, type] of findings.matchAll(/`([a-z]+(?:-[a-z]+)+)`/g)) {
    assert.ok(enumerated.has(type), `${name} raises unenumerated finding ${type}`);
    assert.ok(bodyBeforeFindings.includes(`\`${type}\``), `${name} declares unraised finding ${type}`);
  }
}
// Every module in the set pins its declared parent's current version, every non-fenced local
// Markdown link and #anchor in the set resolves, and shared venture record shapes stay aligned.
const indexVersion = /^version: "([^"]+)"$/m.exec(indexText)[1];
const diagramVersion = /^version: "([^"]+)"$/m.exec(read("prd-tad-adr-mvp-gtm-diagram-guidelines.companion.md"))[1];
const parentVersions = new Map([
  ["PRD, TAD & ADR Guidelines", indexVersion],
  ["PRD, TAD & ADR Diagram Guidelines (Companion)", diagramVersion],
]);
const stripFencedCode = (s) => s.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
const anchorCache = new Map();
const anchorsFor = (filePath) => {
  if (!anchorCache.has(filePath)) {
    const targetText = stripFencedCode(readFileSync(filePath, "utf8"));
    anchorCache.set(filePath, new Set([...targetText.matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1]))));
  }
  return anchorCache.get(filePath);
};
for (const name of files) {
  const text = read(name);
  const fmData = readFrontmatter(text).data;
  if (fmData.parent && parentVersions.has(fmData.parent)) {
    assert.equal(fmData.parent_version, parentVersions.get(fmData.parent),
      `${name}: parent_version must match ${fmData.parent}`);
  }
  const prose = stripFencedCode(text).replace(/(`+)(?!`)[^\n]*?(?<!`)\1(?!`)/g, "");
  for (const [, rawTarget] of prose.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g)) {
    if (/^(?:https?:|mailto:)/iu.test(rawTarget)) continue;
    const [relPath, fragment] = rawTarget.split("#");
    const targetPath = relPath ? resolve(dir, relPath) : resolve(dir, name);
    assert.ok(existsSync(targetPath), `${name}: unresolved local link ${rawTarget}`);
    if (fragment && targetPath.endsWith(".md")) {
      assert.ok(anchorsFor(targetPath).has(fragment), `${name}: unresolved anchor ${rawTarget}`);
    }
  }
}
assert.deepEqual(validateRecordSchemas(read), [], "learning and venture record schemas drifted");
// Coverage decisions and model semantics are authored by their existing modules. These checks
// protect their navigable structural contract; they do not grade an instantiated business plan.
const coverageSection = indexText.split("### From-0-to-1 coverage contract\n")[1]?.split("\nA gate that")[0];
assert.ok(coverageSection, "index must publish the from-0-to-1 coverage contract");
const coverageIds = [...coverageSection.matchAll(/^\| (C\d{2}) \|/gm)].map(match => match[1]);
assert.deepEqual(coverageIds, Array.from({ length: 16 }, (_, index) => `C${String(index + 1).padStart(2, "0")}`),
  "coverage domains must appear exactly once in order, C01 through C16");
for (const heading of ["Measurement basis and horizon", "Driver schedule",
  "Reconciliation and edge-case checks", "Free-core and cost classification"])
  assert.ok(ventureText.includes(`### ${heading}\n`), `venture contract missing ${heading}`);
for (const name of [INDEX, "pd-bp-fm-guidelines.md", "prd-tad-adr-mvp-gtm-cid-matrix.md",
  "prd-tad-adr-mvp-gtm-process-flows.md"])
  assert.doesNotMatch(read(name), /recognize revenue only from collected payment|revenue (?:is collected money only|rows (?:carry|contain) collected payment only)|forbid revenue from anything but collected payment/i,
    `${name}: cash-only revenue rule contradicts the declared measurement basis`);
for (const name of ["pitchdeck-prd-tad-adr-mvp-gtm-template.md", "pitchdeck-prd-tad-adr-mvp-gtm-template-lite.md"]) {
  const template = readFileSync(join("template", name), "utf8");
  assert.ok(template.trimEnd().split("\n").length < 600, `${name}: must remain below 600 lines`);
  for (const heading of ["PRD", "TAD", "ADR", "MVP", "GTM", "Pitch Deck", "Business Plan",
    "Financial Model", "Coverage and ADLC Handoff"])
    assert.ok(template.includes(`## ${heading}\n`), `${name}: missing ${heading} section`);
  // Resolve the newly introduced cross-owner joins instead of checking link text alone.
  for (const match of template.matchAll(/\]\(\.\.\/guidelines\/(prd-tad-adr-mvp-gtm-[a-z-]+\.md)#([a-z0-9-]+)\)/g)) {
    assert.ok(anchorsFor(resolve(dir, match[1])).has(match[2]), `${name}: unresolved source join ${match[1]}#${match[2]}`);
  }
}
console.log("Venture coverage: 16 domain IDs, financial contract sections and full/lite source joins checked; semantic venture evidence not evaluated");
const sections = indexText.split(/^## /m);
for (const [anchor, mod] of Object.entries(DELEGATIONS)) {
  const body = sections.find((s) => slug(s.split("\n")[0]) === anchor);
  assert.ok(body, `${INDEX}: section #${anchor} missing`);
  assert.ok(body.includes(`./${mod}`), `${INDEX}: section #${anchor} must delegate to ${mod}`);
}

const recordPath = "schema/agentic-rag/prd-tad-adr-mvp-gtm-grounding.json";
const maintenanceTemplate = readFileSync("template/document-maintenance-template.md", "utf8");
const maintenanceMeta = readFrontmatter(maintenanceTemplate).data;
assert.equal(maintenanceMeta.doc_type, "Template");
assert.equal(maintenanceMeta.frontmatter_contract, "required");
assert.equal(maintenanceMeta.universal_scope, true);
for (const marker of ["<!-- agentic-os:doc-sync:start -->", "<!-- agentic-os:doc-sync:end -->"]) {
  assert.equal(maintenanceTemplate.split(marker).length, 2, `template: exactly one ${marker}`);
}
assert.ok(maintenanceTemplate.indexOf("<!-- agentic-os:doc-sync:start -->")
  < maintenanceTemplate.indexOf("<!-- agentic-os:doc-sync:end -->"));
const documentationSchema = JSON.parse(readFileSync("schema/agentic-rag/documentation.jsonld", "utf8"));
assert.equal(documentationSchema.markdown_template_maintenance.managed_region.cardinality,
  "exactly one ordered pair in an enrolled document");
const recordBytes = readFileSync(recordPath);
assert.ok(recordBytes.length < 65_536, "grounding record exceeds 64 KiB");
const grounding = JSON.parse(recordBytes.toString("utf8"));
const meta = readFrontmatter(read("prd-tad-adr-mvp-gtm-codebase-grounding.md")).data;
assert.equal(meta.schema, "prd-tad-adr-codebase-grounding/v1");
assert.equal(meta.parent, "PRD, TAD & ADR Guidelines");
assert.ok(read("prd-tad-adr-mvp-gtm-codebase-grounding.md").includes("../" + recordPath));
assert.equal(grounding.schema, "prd-tad-adr-codebase-grounding/v1");
assert.equal(grounding.semantic_owner, "../../guidelines/cid-guidelines.md#shared-field-contract");
assert.equal(grounding.continuity_owner, "../../guidelines/adlc-artifact-continuity.md");
assert.equal(grounding.load_policy, "on-demand");
assert.equal(grounding.production_ready, false);
const repoIds = ["agentic-os", "huijoohwee.github.io", "agentic-commerce-os", "agentic-canvas-os",
  "huijoohwee", "agentic-graph", "GameXR"];
assert.deepEqual(grounding.repositories.map(row => row.id).sort(), [...repoIds].sort());
const args = process.argv.slice(2);
assert.ok(args.length <= 2 && args.every(arg => arg.startsWith("--codebase-root=") || arg.startsWith("--artifact-root=")),
  "expected --codebase-root=/absolute/workspace and/or --artifact-root=/absolute/repository");
assert.equal(new Set(args.map(arg => arg.split("=")[0])).size, args.length, "duplicate check option");
const codebaseArg = args.find(arg => arg.startsWith("--codebase-root="));
const artifactArg = args.find(arg => arg.startsWith("--artifact-root="));
const codebaseRoot = codebaseArg ? codebaseArg.slice("--codebase-root=".length) : null;
if (codebaseRoot !== null) assert.ok(isAbsolute(codebaseRoot), "codebase root must be absolute");
if (artifactArg) {
  const report = inspectPlanningArtifacts(artifactArg.slice("--artifact-root=".length));
  console.log(JSON.stringify({ schema: "planning-artifact-conformance/v1", ...report }));
  assert.equal(report.findings.length, 0, "planning artifacts contain invalid readiness values");
}
let artifacts = 0;
for (const row of grounding.repositories) {
  assert.equal(row.repository, "github.com/huijoohwee/" + row.id);
  assert.match(row.revision, /^[0-9a-f]{40}$/u);
  assert.ok(typeof row.owns === "string" && row.owns.length > 0);
  assert.ok(Array.isArray(row.artifacts) && row.artifacts.length > 0 && row.artifacts.length <= 8);
  assert.equal(new Set(row.artifacts.map(item => item.path)).size, row.artifacts.length);
  assert.ok(Array.isArray(row.checks) && row.checks.length > 0 && row.checks.length <= 16);
  for (const script of row.checks) assert.match(script, /^[A-Za-z0-9:_-]+$/u);
  let pkg;
  for (const item of row.artifacts) {
    assert.match(item.path, /^[A-Za-z0-9_.\/-]+$/u);
    assert.ok(!isAbsolute(item.path) && !item.path.split("/").some(part => !part || part === ".." || part === "."));
    assert.match(item.sha256, /^[0-9a-f]{64}$/u);
    artifacts++;
    if (codebaseRoot === null) continue;
    const bytes = execFileSync("git", ["-C", resolve(codebaseRoot, row.id), "cat-file", "blob",
      row.revision + ":" + item.path], { timeout: 5000, maxBuffer: 500_000 });
    assert.equal(createHash("sha256").update(bytes).digest("hex"), item.sha256,
      row.id + "/" + item.path + ": source digest mismatch");
    if (item.path === "package.json") pkg = JSON.parse(bytes.toString("utf8"));
  }
  assert.ok(row.artifacts.some(item => item.path === "package.json"));
  if (codebaseRoot !== null) for (const script of row.checks)
    assert.ok(typeof pkg.scripts?.[script] === "string", row.id + ": missing owner check " + script);
}
assert.ok(Array.isArray(grounding.findings) && grounding.findings.length > 0 && grounding.findings.length <= 64);
assert.equal(new Set(grounding.findings.map(row => row.id)).size, grounding.findings.length);
for (const row of grounding.findings) {
  assert.ok(["confirmed", "contradicted", "absent", "unverified"].includes(row.disposition));
  for (const key of ["id", "claim", "limit"]) assert.ok(typeof row[key] === "string" && row[key].length > 0);
  assert.ok(Array.isArray(row.evidence) && row.evidence.length > 0
    && row.evidence.every(id => repoIds.includes(id)));
}
console.log(`PRD/TAD/ADR guideline contract ok (${files.length} files; ${report.join("; ")})`);
console.log(`Grounding: ${repoIds.length} repositories, ${artifacts} artifacts; ${codebaseRoot === null
  ? "structure checked; source bytes not read" : "exact historical source bytes and declared check names verified"}; no runtime or deployment verdict`);

const rubricText = read("prd-tad-adr-mvp-gtm-maturity.md");
assert.equal(grounding.rubric_source.owner, "../../guidelines/prd-tad-adr-mvp-gtm-maturity.md");
assert.match(grounding.rubric_source.sha256, /^[0-9a-f]{64}$/u);
assert.ok(rubricText.includes(grounding.rubric_source.sha256), "rubric provenance mismatch");
const maturity = validateMaturityAssessment(readMaturityRubric(rubricText), grounding.maturity, grounding.repositories);
console.log(`Maturity: ${maturity.assessed}/4 assessed; evidence structure only, no experience or readiness verdict`);

validateDesignConsistency(path => readFileSync(path, "utf8"));
console.log("Design coherence: local links, guideline and role revisions, native concern owners checked; no runtime verdict");
