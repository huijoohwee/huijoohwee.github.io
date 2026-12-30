#!/usr/bin/env node
// Compare a finished office slide file with the records it was filled from.
//
// Usage: node scripts/check-venture-slides.mjs <deck.pptx> <record.md> [<record.md> ...]
// Pass the same records as venture:joins:check, including the deck source that holds the
// Population Map and the model that holds the Headline Register. In the map, write a table row's
// text as its cells joined by " / ", and a chart series as its name and values joined the same way. Needs the `unzip` command; writes nothing.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { checkFilledSlides, readSlides } from "./lib/venture-slides.mjs";

const MAX_SLIDE_FILE = 100_000_000;
const MAX_RECORD = 499_999;
const MAX_RECORDS = 32;
const stop = message => { console.error(message); process.exit(2); };
const [deck, ...records] = process.argv.slice(2);
if (!deck || !records.length || records.length > MAX_RECORDS || new Set(records).size !== records.length)
  stop(`usage: check-venture-slides <deck.pptx> <record.md> [<record.md> ...] (1–${MAX_RECORDS} distinct records)`);

let slides;
const documents = new Map();
try {
  if (statSync(deck).size > MAX_SLIDE_FILE) stop(`${deck}: exceeds ${MAX_SLIDE_FILE} bytes`);
  const file = resolve(deck);
  const unzip = (...args) => execFileSync("unzip", args, { encoding: "utf8", timeout: 10_000, maxBuffer: 20_000_000, stdio: ["ignore", "pipe", "ignore"] });
  const parts = new Set(unzip("-Z1", file).split("\n"));
  slides = readSlides(name => parts.has(name) ? unzip("-p", file, name) : undefined);
  for (const path of records) {
    if (statSync(path).size > MAX_RECORD) stop(`${path}: exceeds ${MAX_RECORD} bytes`);
    documents.set(path, readFileSync(path, "utf8"));
  }
} catch (error) { stop(`${deck}: cannot be read as an office slide file with its records: ${error.message}`); }

const { failures, rows } = checkFilledSlides(slides, documents);
for (const { type, slide, document, detail } of failures) console.error(`${type}: ${slide ? `slide ${slide}` : document}: ${detail}`);
for (const { number, unread } of slides) if (unread.length) console.log(`slide ${number}: not read, check by eye: ${unread.join(", ")}`);
const unreadParts = slides.reduce((total, { unread }) => total + unread.length, 0);
console.log(`venture slides: ${slides.length} slide(s), ${rows} map row(s), ${failures.length} finding(s), ${unreadParts} kind(s) of content not read; text match only, no semantic verdict`);
process.exit(failures.length ? 1 : 0);
