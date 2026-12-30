import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const folder = new URL("../../guidelines/", import.meta.url);
const read = (name) => readFileSync(new URL(name, folder), "utf8");
const guides = readdirSync(folder).filter((name) => name.startsWith("markdown-slide-"));
const example = "scaffolding-implementation-guidelines-md-slide-demo.md";
const fences = (text) => [...text.matchAll(/^(`{3,})(\w*)\n([\s\S]*?)\n\1$/gm)].map((match) => match[3]).join("\n");

test("no guide teaches a form that shows private notes or has no effect", () => {
  for (const name of [...guides, example]) {
    const taught = fences(read(name));
    for (const [form, pattern] of [
      ["a visible note line", /^\s*(?:Note|Notes|Speaker notes?):/im],
      ["a layout or column comment", /<!--\s*(?:slide-)?(?:layout\s*:|column\s*-->|_\w+\s*:)/i],
      ["a size or position in picture brackets", /!\[(?:bg|w:|h:|width:|height:)/i],
      ["an export command that does not exist", /\bexport --format\b|--with-clicks/],
      ["an unquoted colour", /^background:\s*#/m],
      ["a component tag", /<(?:ChartJS|Icon|QRCode|Tweet)\b/],
    ]) assert.ok(!pattern.test(taught), `${name} teaches ${form}`);
  }
});

test("the index links every module and holds one support table", () => {
  const index = read("markdown-slide-styling-guidelines.md");
  for (const name of guides.filter((name) => name !== "markdown-slide-styling-guidelines.md")) assert.ok(index.includes(`](./${name})`), `the index does not link ${name}`);
  assert.equal(guides.filter((name) => read(name).includes("| On screen | PDF | PowerPoint")).length, 1);
});

test("the worked example uses each main form once and keeps every slide titled", () => {
  const body = read(example).replace(/^---\n[\s\S]*?\n---\n/, "");
  for (const form of [/^<!--$/m, /^::right::$/m, /^xychart-beta$/m, /^<v-clicks>$/m, /^layout: center$/m, /^- \*\*[^*]+\*\*: /m, /^> /m]) assert.match(body, form);
  assert.equal((body.match(/^#{1,2} /gm) ?? []).length, 6);
});
