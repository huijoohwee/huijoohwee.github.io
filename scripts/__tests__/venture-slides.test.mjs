import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkFilledSlides, readSlides } from "../lib/venture-slides.mjs";

const STAMP = "PLAN-X@1.0.0";
const front = `---\ncontinuity_id: "PLAN-X"\nversion: "1.0.0"\n---\n`;
const model = `${front}| HL-id | Row | Display | Period / window |\n|---|---|---|---|\n| HL1 | runway | 9 months / 6 months / 14 months | from 2027-01 |\n`;
const map = rows => `${front}| Slide | Placeholder | Register row | Source | Display text | On-slide label |\n|---|---|---|---|---|---|\n${rows.map(row => `| ${row.join(" | ")} |\n`).join("")}`;
const stampRow = ["all", "footer", "—", "manifest", STAMP, "—"];
const runwayRow = ["2", "title", "10", "HL1", "Runway is 9 months in Base", "forecast"];

const paragraph = text => `<a:p><a:r><a:t>${text}</a:t></a:r></a:p>`;
const table = rows => `<a:tbl>${rows.map(cells => `<a:tr h="1">${cells.map(c => `<a:tc><a:txBody>${paragraph(c)}</a:txBody></a:tc>`).join("")}</a:tr>`).join("")}</a:tbl>`;
const rel = (id, type, target) => `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${target}"/>`;
// Slides are stored in reverse file order, so numbering must follow the presentation, not the file name.
function parts(slides, extraRels = {}) {
  const out = {
    "ppt/presentation.xml": `<p:presentation><p:sldIdLst>${slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 1}"/>`).join("")}</p:sldIdLst></p:presentation>`,
    "ppt/_rels/presentation.xml.rels": `<Relationships>${slides.map((_, i) => rel(`rId${i + 1}`, "slide", `slides/slide${slides.length - i}.xml`)).join("")}</Relationships>`,
  };
  slides.forEach((body, i) => {
    const file = `slide${slides.length - i}.xml`;
    out[`ppt/slides/${file}`] = `<p:sld>${body}</p:sld>`;
    out[`ppt/slides/_rels/${file}.rels`] = `<Relationships>${rel("rId1", "slideLayout", "../slideLayouts/slideLayout1.xml")}${extraRels[i + 1] ?? ""}</Relationships>`;
  });
  return out;
}
const cover = paragraph(STAMP);
const good = [cover, paragraph("Runway is 9 months in Base") + paragraph("forecast") + paragraph(STAMP)];
const read = (slides, extra) => readSlides(name => parts(slides, extra)[name]);
const check = (slides, rows = [stampRow, runwayRow], records = {}) =>
  checkFilledSlides(read(slides), new Map(Object.entries({ deck: map(rows), model, ...records }))).failures;
const found = failures => failures.map(f => [f.type, f.slide ?? null]);

test("a faithful filled file has no findings", () => {
  assert.deepEqual(check(good), []);
});

test("slides are numbered in presentation order", () => {
  assert.deepEqual(read(good).map(s => [s.number, s.units[0]]), [[1, STAMP], [2, "Runway is 9 months in Base"]]);
});

test("a re-rounded, merged or decorated value is a mismatch and uncovered text", () => {
  for (const shown of ["Runway is 10 months in Base", "Runway is 6–9 months in Base", "Runway is ~9 months in Base"]) {
    assert.deepEqual(found(check([cover, good[1].replace("Runway is 9 months in Base", shown)])),
      [["status-conflict", 2], ["pitch-claim-unsourced", 2]], shown);
  }
});

test("a value is not matched inside a longer number", () => {
  const rows = [stampRow, ["2", "callout", "10", "HL1", "9 months", "—"]];
  for (const shown of ["19 months", "1.9 months", "−9 months", "3–9 months", "$9 months"])
    assert.ok(check([cover, paragraph(shown) + paragraph(STAMP)], rows).some(f => f.type === "status-conflict"), shown);
  assert.deepEqual(check([cover, paragraph("9 months") + paragraph(STAMP)], rows), []);
});

test("map text that departs from the Headline Register is a mismatch", () => {
  const text = "Runway is 10 months in Base";
  const failures = check([cover, good[1].replace("Runway is 9 months in Base", text)], [stampRow, runwayRow.with(4, text)]);
  assert.deepEqual(found(failures), [["status-conflict", 2]]);
  assert.match(failures[0].detail, /HL1/);
});

test("a value shown under the wrong scenario is a mismatch", () => {
  const row = text => ["2", "title", "10", "HL1", text, "—"];
  const verdict = text => found(check([cover, paragraph(text) + paragraph(STAMP)], [stampRow, row(text)]));
  for (const text of ["Runway is 6 months in Base", "Runway: 9 months (Downside)", "Base case: 14 months", "9 months in Base and 14 months under the Downside"])
    assert.deepEqual(verdict(text), [["status-conflict", 2]], text);
  for (const text of ["9 months in Base and 6 months in Downside", "Upside: 14 months", "Runway of 6 months", "Based on 6 months of cash"])
    assert.deepEqual(verdict(text), [], text);
});

test("a table value sits under its own scenario column", () => {
  const body = cells => [cover, table([["Measure", "Base", "Downside"], cells]) + paragraph(STAMP)];
  const rows = cells => [stampRow, ["2", "table row 1", "10", "manifest", "Measure / Base / Downside", "—"], ["2", "table row 2", "10", "HL1", cells.join(" / "), "—"]];
  const right = ["Runway", "9 months", "6 months"], wrong = ["Runway", "6 months", "9 months"];
  assert.deepEqual(check(body(right), rows(right)), []);
  assert.deepEqual(found(check(body(wrong), rows(wrong))), [["status-conflict", 2]]);
});

test("a label the register puts on a headline must reach the slide", () => {
  const labelled = model.replace("| Period / window |\n|---|", "| Period / window | Label |\n|---|---|").replace("from 2027-01 |", "from 2027-01 | unverified |");
  const records = { model: labelled };
  const failures = check(good, undefined, records);
  assert.deepEqual(found(failures), [["pitch-claim-unsourced", 2]]);
  assert.match(failures[0].detail, /HL1.*"unverified"/);
  assert.deepEqual(check([cover, good[1] + paragraph("unverified")], undefined, records), []);
});

test("a number beside a headline that no cited row owns is unsourced", () => {
  const text = "Runway is 9 months with 40 customers";
  const slides = [cover, good[1].replace("Runway is 9 months in Base", text)];
  assert.deepEqual(found(check(slides, [stampRow, runwayRow.with(4, text)])), [["pitch-claim-unsourced", 2]]);
  assert.deepEqual(check(slides, [stampRow, runwayRow.with(4, text).with(3, "HL1; traction record")]), []);
  const dated = "Runway is 9 months from 2027-01";
  assert.deepEqual(check([cover, good[1].replace("Runway is 9 months in Base", dated)], [stampRow, runwayRow.with(4, dated)]), []);
});

test("text no row covers, including leftover template guidance, is unsourced", () => {
  for (const extra of ["Trusted by 40 teams", "[Insert chart here]"]) {
    const failures = check([cover, good[1] + paragraph(extra)]);
    assert.deepEqual(found(failures), [["pitch-claim-unsourced", 2]], extra);
    assert.ok(failures[0].detail.includes(extra), extra);
  }
});

test("a missing on-slide label leaves the claim unlabelled", () => {
  const failures = check([cover, good[1].replace(paragraph("forecast"), "")]);
  assert.deepEqual(found(failures), [["pitch-claim-unsourced", 2]]);
  assert.match(failures[0].detail, /label "forecast"/);
});

test("a table row is matched as its cells joined in order", () => {
  const rows = [stampRow, ["2", "table row 1", "10", "HL1", "Runway / 9 months", "—"]];
  assert.deepEqual(check([cover, table([["Runway", "9 months"]]) + paragraph(STAMP)], rows), []);
  assert.equal(check([cover, table([["9 months", "Runway"]]) + paragraph(STAMP)], rows)[0].type, "status-conflict");
});

test("split runs, line breaks, entities, curly quotes and slide numbers are read as shown", () => {
  const body = `<a:p><a:r><a:t>It’s R&amp;</a:t></a:r><a:r><a:t>D</a:t></a:r><a:br/><a:r><a:t>first</a:t></a:r></a:p>`
    + `<a:p><a:fld id="{1}" type="slidenum"><a:t>2</a:t></a:fld></a:p>${paragraph(STAMP)}`;
  assert.deepEqual(check([cover, body], [stampRow, ["2", "title", "4", "manifest", "It's R&D first", "—"]]), []);
});

test("verbose editor markup reads the same as plain markup", () => {
  const run = text => `<a:r><a:rPr lang="en-US" sz="1800" b="1" dirty="0"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill></a:rPr><a:t>${text}</a:t></a:r>`;
  const verbose = text => `<a:p><a:pPr marL="0" lvl="1"><a:buNone/></a:pPr>${run(text)}<a:endParaRPr lang="en-US" dirty="0"/></a:p>`;
  const cell = text => `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>${text ? verbose(text) : '<a:p><a:endParaRPr lang="en-US"/></a:p>'}</a:txBody><a:tcPr marL="1"/></a:tc>`;
  const body = `<p:sp><p:txBody><a:bodyPr/><a:lstStyle/><a:p/>${verbose("Runway is 9 months in Base")}${verbose("forecast")}</p:txBody></p:sp>`
    + `<a:tbl><a:tblPr firstRow="1"/><a:tblGrid><a:gridCol w="1"/></a:tblGrid><a:tr h="370840">${cell("Runway")}${cell("")}${cell("9 months")}</a:tr></a:tbl>${verbose(STAMP)}`;
  assert.deepEqual(read([cover, body])[1].units, ["Runway is 9 months in Base", "forecast", STAMP, "Runway / 9 months"]);
});

test("a row naming no slide in the file is unresolvable", () => {
  for (const slide of ["7", "[n]"])
    assert.ok(found(check(good, [stampRow, runwayRow, runwayRow.with(0, slide)])).some(([type]) => type === "unresolvable-reference"), slide);
});

test("a cover without the record's revision is not bound to it", () => {
  const failures = check([paragraph("PLAN-X@0.9.0"), good[1]], [["1", "footer", "—", "manifest", "PLAN-X@0.9.0", "—"], stampRow.with(0, "2"), runwayRow]);
  assert.deepEqual(found(failures), [["artifact-naming-noncompliant", 1]]);
});

test("a record set with no Population Map or broken joins fails", () => {
  const { failures } = checkFilledSlides(read(good), new Map([["model", model]]));
  assert.ok(failures.some(f => f.type === "unimplemented-guideline"));
  assert.ok(check(good, undefined, { model: model.replace("1.0.0", "1.1.0") }).some(f => f.type === "status-conflict" && !f.slide));
});

test("content outside slide text is listed as not read", () => {
  const slides = read(good, { 2: rel("rId2", "chart", "../charts/chart1.xml") + rel("rId3", "notesSlide", "../notesSlides/notesSlide1.xml") });
  assert.deepEqual(slides.map(s => s.unread), [[], ["chart", "notesSlide"]]);
});

test("a chart is read as its title, categories and series", () => {
  const cache = values => values.map((value, at) => `<c:pt idx="${at}"><c:v>${value}</c:v></c:pt>`).join("");
  const series = (name, values) => `<c:ser><c:idx val="0"/><c:tx><c:strRef><c:strCache>${cache([name])}</c:strCache></c:strRef></c:tx><c:cat><c:strRef><c:strCache>${cache(["Base", "Downside"])}</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:numCache>${cache(values)}</c:numCache></c:numRef></c:val></c:ser>`;
  const chart = values => `<c:chartSpace><c:chart><c:title><c:tx><c:rich>${paragraph("Runway by case")}</c:rich></c:tx></c:title><c:plotArea><c:barChart>${series("Months", values)}</c:barChart><c:catAx><c:title><c:tx><c:rich>${paragraph("Case")}</c:rich></c:tx></c:title></c:catAx></c:plotArea></c:chart></c:chartSpace>`;
  const file = values => ({ ...parts(good, { 2: rel("rId2", "chart", "../charts/chart1.xml") }), "ppt/charts/chart1.xml": chart(values) });
  const slides = values => { const source = file(values); return readSlides(name => source[name]); };
  assert.deepEqual(slides([9, 6])[1].units.slice(-3), ["Runway by case", "Case / Base / Downside", "Months / 9 / 6"]);
  assert.deepEqual(slides([9, 6])[1].unread, []);
  const rows = [stampRow, runwayRow, ["2", "chart title", "10", "manifest", "Runway by case", "—"], ["2", "chart categories", "10", "manifest", "Case / Base / Downside", "—"], ["2", "chart series", "10", "manifest", "Months / 9 / 6", "—"]];
  const verdict = values => found(checkFilledSlides(slides(values), new Map([["deck", map(rows)], ["model", model]])).failures);
  assert.deepEqual(verdict([9, 6]), []);
  assert.deepEqual(verdict([9, 7]), [["status-conflict", 2], ["pitch-claim-unsourced", 2]], "a changed chart value is caught");
});

test("speaker notes are listed only when they hold text", () => {
  const notes = body => ({ ...parts(good, { 2: rel("rId2", "notesSlide", "../notesSlides/notesSlide1.xml") }), "ppt/notesSlides/notesSlide1.xml": `<p:notes>${body}</p:notes>` });
  const unread = body => { const file = notes(body); return readSlides(name => file[name])[1].unread; };
  assert.deepEqual(unread(`<a:p/><a:p><a:fld id="{1}" type="slidenum"><a:t>2</a:t></a:fld></a:p>`), []);
  assert.deepEqual(unread(paragraph("Runway is 24 months.")), ["notesSlide"]);
});

test("a presentation part outside the slide folder is refused", () => {
  const hostile = parts(good);
  hostile["ppt/_rels/presentation.xml.rels"] = hostile["ppt/_rels/presentation.xml.rels"].replace("slides/slide2.xml", "../../etc/*.xml");
  assert.throws(() => readSlides(name => hostile[name]), /unexpected slide part/);
});

test("the command reads a real slide file end to end", () => {
  const dir = mkdtempSync(join(tmpdir(), "venture-slides-"));
  try {
    for (const [name, xml] of Object.entries(parts(good))) {
      mkdirSync(join(dir, "src", dirname(name)), { recursive: true });
      writeFileSync(join(dir, "src", name), xml);
    }
    execFileSync("zip", ["-q", "-r", join(dir, "deck.pptx"), "ppt"], { cwd: join(dir, "src") });
    writeFileSync(join(dir, "deck.md"), map([stampRow, runwayRow]));
    writeFileSync(join(dir, "model.md"), model);
    const command = fileURLToPath(new URL("../check-venture-slides.mjs", import.meta.url));
    const run = (...args) => spawnSync(process.execPath, [command, ...args.map(name => join(dir, name))], { encoding: "utf8" });
    const pass = run("deck.pptx", "deck.md", "model.md");
    assert.equal(pass.status, 0, pass.stderr);
    assert.match(pass.stdout, /2 slide\(s\), 2 map row\(s\), 0 finding\(s\)/);
    writeFileSync(join(dir, "model.md"), model.replace("9 months", "8 months"));
    const stale = run("deck.pptx", "deck.md", "model.md");
    assert.equal(stale.status, 1);
    assert.match(stale.stderr, /status-conflict: slide 2/);
    assert.equal(run("deck.pptx").status, 2);
    assert.equal(run("deck.md", "model.md").status, 2);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
