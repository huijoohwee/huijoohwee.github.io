// Compares a filled slide file with the Population Map and Headline Register it was filled from.
//
// It reads the finished file, not the filler's report. Matching is on text: every map row must
// appear exactly, and every piece of slide text must belong to a map row. A chart is read as text too:
// its title, its categories, and each series as its name and values joined by " / ". It does not read
// pictures or notes, see whether text overlaps or is legible, or judge whether a claim is true.

import { posix } from "node:path";
import { tableCells } from "./git-guidelines/content.mjs";
import { scanFrontmatter } from "./planning-frontmatter.mjs";
import { recordText, validateRecordJoins } from "./venture-record-joins.mjs";

const MAX_SLIDES = 200;
const SILENT_RELATIONSHIPS = new Set(["slideLayout", "hyperlink"]);
const NO_LABEL = /^(?:—|-|none|n\/a)?$/iu;
const HAS_CONTENT = /[\p{L}\p{N}]/u;

const ENTITIES = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };
const decode = xml => xml.replace(/&(?:#x([\da-f]+)|#(\d+)|(lt|gt|quot|apos|amp));/giu, (_, hex, dec, name) =>
  name ? ENTITIES[name.toLowerCase()] : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec)));
// Slide editors curl quotes and add non-breaking spaces; neither changes what a claim says.
const normalize = text => text.replace(/[‘’]/gu, "'").replace(/[“”]/gu, '"').replace(/\s+/gu, " ").trim();
const elements = (xml, name) => [...xml.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?(?<!/)>([\\s\\S]*?)</${name}>`, "gu"))].map(match => match[1]);
const attribute = (tag, name) => new RegExp(`\\s${name}=(["'])(.*?)\\1`, "u").exec(tag)?.[2] ?? null;

function paragraphs(xml) {
  return elements(xml, "a:p").map(body => {
    const shown = body.replace(/<a:fld\b[^>]*\btype=(["'])slidenum\1[\s\S]*?<\/a:fld>/gu, "").replace(/<a:br\b/gu, "<a:t> </a:t>$&");
    return normalize(decode(elements(shown, "a:t").join("")));
  }).filter(Boolean);
}

const relationships = xml => [...(xml ?? "").matchAll(/<Relationship\s[^>]*>/gu)].map(([tag]) => ({
  id: attribute(tag, "Id"), type: posix.basename(attribute(tag, "Type") ?? ""), target: attribute(tag, "Target") ?? "" }));

// Returns the figures a chart draws, or null when the part holds no series this check can read.
function chartUnits(xml) {
  const series = elements(xml ?? "", "c:ser").map(body => {
    const values = name => elements(elements(body, name)[0] ?? "", "c:v").map(value => normalize(decode(value)));
    return { name: values("c:tx").join(" "), categories: values("c:cat"), values: values("c:val") };
  });
  if (!series.length || series.some(({ values }) => !values.length)) return null;
  const axis = elements(elements(xml, "c:catAx")[0] ?? "", "c:title").flatMap(paragraphs)[0] ?? "";
  const titles = elements(xml, "c:title").flatMap(paragraphs).filter(title => title !== axis);
  return [...titles, [axis, ...series[0].categories].filter(Boolean).join(" / "),
    ...series.map(({ name, values }) => [name, ...values].filter(Boolean).join(" / "))].filter(Boolean);
}

// readPart(name) returns the XML text of one part of the file, or undefined when it is absent.
export function readSlides(readPart) {
  const targets = new Map(relationships(readPart("ppt/_rels/presentation.xml.rels")).map(rel => [rel.id, rel.target]));
  const order = [...(readPart("ppt/presentation.xml") ?? "").matchAll(/<p:sldId\s[^>]*>/gu)].map(([tag]) => attribute(tag, "r:id"));
  if (!order.length || order.length > MAX_SLIDES) throw new Error(`expected 1–${MAX_SLIDES} slides, found ${order.length}`);
  return order.map((id, index) => {
    const target = targets.get(id) ?? "";
    const part = target.startsWith("/") ? target.slice(1) : posix.join("ppt", target);
    if (!/^ppt\/slides\/[\w-]+\.xml$/u.test(part)) throw new Error(`unexpected slide part: ${target || id}`);
    const xml = readPart(part);
    if (xml === undefined) throw new Error(`missing slide part: ${part}`);
    const rows = elements(xml, "a:tbl").flatMap(tbl => elements(tbl, "a:tr"))
      .map(row => elements(row, "a:tc").map(cell => paragraphs(cell).join(" ")).filter(Boolean).join(" / "));
    // Some editors attach an empty notes page to every slide; listing those would hide the ones that matter.
    const emptyNotes = ({ type, target }) => {
      const notes = posix.join("ppt/slides", target);
      const body = type === "notesSlide" && /^ppt\/notesSlides\/[\w-]+\.xml$/u.test(notes) ? readPart(notes) : undefined;
      return body !== undefined && paragraphs(body).length === 0;
    };
    const linked = relationships(readPart(`ppt/slides/_rels/${posix.basename(part)}.rels`));
    const charts = linked.filter(rel => rel.type === "chart").map(({ target }) => {
      const chart = posix.join("ppt/slides", target);
      return /^ppt\/charts\/[\w-]+\.xml$/u.test(chart) ? chartUnits(readPart(chart)) : null;
    });
    const unread = linked.filter(rel => !SILENT_RELATIONSHIPS.has(rel.type) && !emptyNotes(rel)
      && (rel.type !== "chart" || charts.includes(null))).map(rel => rel.type);
    return { number: index + 1, unread: [...new Set(unread)],
      units: [...paragraphs(xml.replace(/<a:tbl>[\s\S]*?<\/a:tbl>/gu, "")), ...rows.filter(Boolean), ...charts.flatMap(units => units ?? [])] };
  });
}

// Whole-value match: "9 months" is not found in "19 months", "~9 months", "6–9 months" or "$9 months".
const whole = text => new RegExp(`(?<![\\p{L}\\p{N}~≈<>≤≥±+\\-−–$€£¥]|\\p{N}[.,])${text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}(?![\\p{L}\\p{N}%]|[.,\\-–]\\p{N})`, "gu");
const shows = (text, value) => whole(value).test(text);
const without = (text, values) => [...values].sort((a, b) => b.length - a.length)
  .reduce((rest, value) => rest.replace(whole(value), " "), text);

// Display lists Base, Downside and Upside in that order. A value named under a scenario must be that scenario's.
const SCENARIOS = ["base", "downside", "upside"];
const NAMED_AFTER = /^ ?\(?(?:(?:in|under|for|at) )?(?:the )?(base|downside|upside)\b/iu;
const NAMED_BEFORE = /\b(base|downside|upside)(?: case| scenario)?(?: is|[:,])? $/iu;
function wrongScenario(text, values, columns) {
  if (values.length !== SCENARIOS.length) return null;
  const differs = (value, name) => name && values[SCENARIOS.indexOf(name.toLowerCase())] !== value ? `${value} as ${name}` : null;
  const cells = text.split(" / ");
  if (columns?.length === cells.length)
    for (const [at, cell] of cells.entries()) if (values.includes(cell) && differs(cell, columns[at])) return differs(cell, columns[at]);
  for (const value of new Set(values)) for (const match of text.matchAll(whole(value))) {
    const name = NAMED_AFTER.exec(text.slice(match.index + value.length))?.[1] ?? NAMED_BEFORE.exec(text.slice(0, match.index))?.[1];
    if (differs(value, name)) return differs(value, name);
  }
  return null;
}

function recordRows(text, required) {
  const parsed = scanFrontmatter(text);
  const lines = recordText(parsed.readState === "ok" ? parsed.body : text).split("\n");
  const cellsOf = line => tableCells(line ?? "").map(cell => normalize(cell.replace(/\\\|/gu, "|")));
  return lines.flatMap((line, index) => {
    const header = cellsOf(line);
    if (!required.every(name => header.includes(name))) return [];
    const rows = [];
    for (let at = index + 2; ; at += 1) {
      const cells = cellsOf(lines[at]);
      if (!cells.length) return rows;
      rows.push(Object.fromEntries(header.map((name, column) => [name, cells[column] ?? ""])));
    }
  });
}

// slides: readSlides() output. documents: Map<name, markdown text>, the same record set the join check takes.
export function checkFilledSlides(slides, documents) {
  const failures = [...validateRecordJoins(documents).failures];
  const add = (type, slide, detail) => failures.push({ type, ...(slide ? { slide } : { document: "record set" }), detail });
  const texts = [...documents.values()];
  const rows = texts.flatMap(text => recordRows(text, ["Slide", "Placeholder", "Source", "Display text", "On-slide label"]));
  const headlines = new Map(texts.flatMap(text => recordRows(text, ["HL-id", "Display"])).map(row => [row["HL-id"], row]));
  if (!rows.length) add("unimplemented-guideline", null, "no Population Map rows supplied");

  const covered = new Map(slides.map(slide => [slide.number, new Set()]));
  const columns = new Map();
  for (const row of rows) {
    const { Slide: where, Source: source, "Display text": text, "On-slide label": label } = row;
    const on = where === "all" ? slides : slides.filter(slide => String(slide.number) === where);
    if (!on.length || !text) { add("unresolvable-reference", null, `map row "${where} · ${row.Placeholder}" names no slide or no display text`); continue; }
    for (const slide of on) {
      if (slide.units.some(unit => shows(unit, text))) covered.get(slide.number).add(text);
      else add("status-conflict", slide.number, `"${text}" is mapped but not shown exactly`);
      if (NO_LABEL.test(label)) continue;
      if (slide.units.some(unit => shows(unit, label))) covered.get(slide.number).add(label);
      else add("pitch-claim-unsourced", slide.number, `label "${label}" is missing for "${text}"`);
    }
    const scenarioCells = text.split(" / ").map(cell => SCENARIOS.includes(cell.toLowerCase()) ? cell : null);
    if (scenarioCells.length > 1 && scenarioCells.some(Boolean)) columns.set(where, scenarioCells);
    const cited = [...new Set(source.match(/\bHL\d+\b/gu) ?? [])].filter(id => headlines.has(id));
    const parts = cited.map(id => { const { Display: display } = headlines.get(id); return [id, [display, ...display.split(" / ")].filter(Boolean)]; });
    for (const [id, values] of parts) {
      if (!values.some(value => shows(text, value))) add("status-conflict", on[0].number, `"${text}" shows none of ${id}'s Display text "${values[0] ?? ""}"`);
      const wrong = wrongScenario(text, values.slice(1), columns.get(where));
      if (wrong) add("status-conflict", on[0].number, `"${text}" shows ${id}'s ${wrong}`);
      const required = headlines.get(id).Label ?? "";
      if (!NO_LABEL.test(required) && required !== label) for (const slide of on) {
        if (slide.units.some(unit => shows(unit, required))) covered.get(slide.number).add(required);
        else add("pitch-claim-unsourced", slide.number, `${id} is labelled "${required}" in the register, but the slide does not show it`);
      }
    }
    // Another cited source may own the remaining numbers; with headlines alone, nothing else can.
    if (cited.length && !HAS_CONTENT.test(source.replace(/\bHL\d+\b/gu, "")) && parts.every(([, values]) => values.some(value => shows(text, value)))) {
      const periods = cited.map(id => headlines.get(id)["Period / window"]).filter(Boolean);
      const extra = without(text, [...parts.flatMap(([, values]) => values), ...periods]).match(/\p{N}[\p{N}.,]*/gu);
      if (extra) add("pitch-claim-unsourced", on[0].number, `"${text}" adds ${extra.join(", ")}, which ${cited.join(", ")} does not own`);
    }
  }
  if (rows.length) for (const slide of slides) for (const unit of slide.units) {
    if (HAS_CONTENT.test(without(unit, covered.get(slide.number)))) add("pitch-claim-unsourced", slide.number, `"${unit}" has text no map row covers`);
  }

  const { continuity_id: id, version } = scanFrontmatter(texts[0] ?? "").frontmatter;
  if (id && version && !slides[0].units.some(unit => shows(unit, `${id}@${version}`)))
    add("artifact-naming-noncompliant", 1, `cover does not show ${id}@${version}`);
  return { failures, rows: rows.length };
}
