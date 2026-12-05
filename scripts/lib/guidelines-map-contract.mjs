import assert from "node:assert/strict";
import { readdir, readFile, stat, realpath } from "node:fs/promises";
import path from "node:path";

function stripMarkdownCode(source) {
  const lines = source.split(/\r?\n/);
  const kept = [];
  let fence = null;
  for (const line of lines) {
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1][0];
      const width = match[1].length;
      if (!fence) fence = { marker, width };
      else if (fence.marker === marker && width >= fence.width) fence = null;
      continue;
    }
    if (!fence) kept.push(line.replace(/`[^`\n]+`/g, ""));
  }
  return kept.join("\n");
}

function markdownHeadingSlugs(source) {
  const slugs = new Set();
  let fence = null;
  for (const line of source.split(/\r?\n/)) {
    const fm = line.match(/^\s*(`{3,}|~{3,})/);
    if (fm) {
      const marker = fm[1][0];
      const width = fm[1].length;
      if (!fence) fence = { marker, width };
      else if (fence.marker === marker && width >= fence.width) fence = null;
      continue;
    }
    if (fence) continue;
    const hm = line.match(/^#{1,6}\s+(.+?)\s*$/);
    if (!hm) continue;
    let raw = hm[1];
    const cid = raw.match(/\{#([A-Za-z0-9_-]+)\}\s*$/);
    if (cid) {
      slugs.add(cid[1].toLowerCase());
      raw = raw.slice(0, cid.index).trim();
    }
    const plain = raw.replace(/`([^`]*)`/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_~]/g, "");
    slugs.add(plain.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-"));
  }
  return slugs;
}

// Paths describe references; they never authorize reading outside this repository.
async function requireLocalFile(root, reference, from = "schema map") {
  const target = path.resolve(root, reference);
  assert(target.startsWith(`${path.resolve(root)}${path.sep}`), `${from}: path escapes repository: ${reference}`);
  const physical = await realpath(target).catch(() => null);
  assert(!physical || physical.startsWith(`${await realpath(root)}${path.sep}`), `${from}: symlink escapes repository: ${reference}`);
  assert((await stat(target).catch(() => null))?.isFile(), `${from}: missing local file: ${reference}`);
  return target;
}

export async function validateGuidelinesMap(map, root) {
  const graph = map["@graph"];
  assert(Array.isArray(graph), "guideline map must contain @graph");
  const ids = new Set();
  for (const item of graph) {
    assert(typeof item["@id"] === "string" && !ids.has(item["@id"]), "map IDs must be present and unique");
    ids.add(item["@id"]);
  }
  for (const item of graph) {
    if (item["@type"] === "kg:Edge") {
      assert(ids.has(item.source) && ids.has(item.target), `${item["@id"]}: unresolved edge endpoint`);
    }
    if (item.properties?.repo === "huijoohwee.github.io" && item.properties.relPath) {
      await requireLocalFile(root, item.properties.relPath);
    }
  }
  const index = graph.find((item) => item["@id"] === "node:site:guidelines:index");
  assert(index, "map must identify the active guideline corpus separately from archives");
  assert.deepEqual(index.properties, {
    repo: "huijoohwee.github.io", relDir: "guidelines", inventoryPattern: "*.md", loadPolicy: "on-demand",
  }, "active corpus must use a live inventory and on-demand loading");
  const slugCache = new Map();
  async function requireAnchor(reference, anchor, from) {
    if (!anchor || !reference.endsWith(".md")) return;
    if (!slugCache.has(reference)) {
      slugCache.set(reference, markdownHeadingSlugs(await readFile(path.join(root, reference), "utf8")));
    }
    assert(slugCache.get(reference).has(anchor.toLowerCase()), `${from}: missing anchor #${anchor} in ${reference}`);
  }
  const files = (await readdir(path.join(root, "guidelines"), { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => `guidelines/${entry.name}`).sort();
  assert(files.length > 0, "active guideline corpus is empty");
  let references = 0;
  async function validateMarkdownLinks(file, checkAnchors = false) {
    await requireLocalFile(root, file);
    const source = stripMarkdownCode(await readFile(path.join(root, file), "utf8"));
    // Check authored document/schema links; media examples and external URLs are separate surfaces.
    for (const match of source.matchAll(/\]\(<?([^\s)>]+)>?(?:\s+"[^"]*")?\)/g)) {
      const [beforeHash, anchor = ""] = match[1].split("#", 2);
      const link = beforeHash.split("?")[0];
      if (/^[a-z][a-z\d+.-]*:/i.test(link)) continue;
      if (!link && anchor) {
        if (checkAnchors) await requireAnchor(file, decodeURIComponent(anchor), file);
        continue;
      }
      if (!(link.includes("schema/") || link.endsWith(".md"))) continue;
      const resolved = decodeURIComponent(link.startsWith("/") ? link.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(file.replaceAll("\\", "/")), link)));
      await requireLocalFile(root, resolved, file);
      if (checkAnchors) await requireAnchor(resolved, decodeURIComponent(anchor), file);
      references++;
    }
  }
  for (const file of files) {
    await validateMarkdownLinks(file, path.basename(file).startsWith("adlc-"));
  }
  if ((await stat(path.join(root, "README.md")).catch(() => null))?.isFile()) {
    await validateMarkdownLinks("README.md", true);
  }
  // Schema documents already carry their own guideline source references. Validate those
  // references directly, without adding a second generated copy of the guideline inventory.
  async function inspect(directory) {
    for (const entry of await readdir(path.join(root, directory), { withFileTypes: true })) {
      const file = path.posix.join(directory.replaceAll("\\", "/"), entry.name);
      if (entry.isDirectory()) { await inspect(file); continue; }
      if (entry.name.endsWith(".md")) {
        await validateMarkdownLinks(file, true);
        continue;
      }
      if (!/\.json(ld)?$/.test(entry.name)) continue;
      await requireLocalFile(root, file);
      const source = await readFile(path.join(root, file), "utf8");
      // This is reference validation, not a replacement for each schema owner's parser.
      for (const match of source.matchAll(/"((?:\.\.\/)*\/?guidelines\/[^"\n]+\.md(?:#[^"\n]*[a-z0-9])?)"/g)) {
        const raw = JSON.parse(match[0]);
        const [rawPath, anchor = ""] = raw.split("#", 2);
        const reference = rawPath.startsWith("../")
          ? path.posix.normalize(path.posix.join(path.posix.dirname(file), rawPath))
          : rawPath.replace(/^\//, "");
        await requireLocalFile(root, reference, file);
        await requireAnchor(reference, anchor, file);
        references++;
      }
    }
  }
  await inspect("schema");
  return { files: files.length, references };
}
