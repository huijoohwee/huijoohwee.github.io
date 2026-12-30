---
title: "Pitch-deck tool binding"
doc_type: "Reference Notice"
version: "0.2.0"
date: "2026-12-31"
lang: "en-US"
frontmatter_contract: "required"
owner: "Guideline maintainers"
local_rung: "undocumented"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: false
load_policy: "on-demand"
---

# Pitch-deck tool binding — reference implementation

This record names the tools that can build or fill a deck under the
[template population profile](../guidelines/pitch-deck-guidelines.md#template-population-profile). The guidelines
name no tool. Where a tool and the guidelines differ, the guidelines win. This record grants no authority to
send, publish or spend.

## Default: the native deck tools

`agentic-graph` owns them. They run offline and need no account, paid service or office suite.

| Task | Command in that repository |
|---|---|
| Build a deck from its Markdown source | `npm run export:deck -- --source deck.md --out deck.pptx --preview preview` |
| Fill a finished brand template | `npm run export:deck -- --template brand.pptx --fill values.json --out deck.pptx` |

The portable procedure is the `presentation` skill in `agentic-skills`. Slide syntax is in the
[slide guidelines](../guidelines/markdown-slide-styling-guidelines.md).

To fill a template, turn the Population Map into the fill file: one `values` entry for each `{{mark}}`, or one
`shapes` entry for each named placeholder, holding the exact Display text. The tool changes only what the file
names and lists every mark left empty and every value that matched nothing.

**Status:** both commands are tested in `agentic-graph` on sample decks. No branded template from a real audience
has been filled.

## Check the finished file

1. Run `npm run venture:slides:check -- <deck.pptx> <deck source> <model>`, adding any other record those two cite.
   It needs Node.js and `unzip`.
2. Look at every slide as rendered, and at every picture and note the check lists as not read. In the trial,
   evidence labels that overlapped other text passed the check and could not be read on the slide.
3. Open the file in the slide editor the audience will use.

The check was tried on a six-slide sample deck by breaking copies of it:

| Slide file written by | Broken copies caught | Not caught, but listed as not read |
|---|---|---|
| `python-pptx`, on a plain base template | 17 of 18 | speaker notes |
| Google Slides, exported as `.pptx` | 16 of 17 | speaker notes |

## Optional: an external skill

Someone who already uses the `pitch-deck` skill from the `pitch-agent` plugin 0.1.1 can fill a template with it. It is
not a dependency, and it has been reviewed by reading, not run. The `investment-banking` plugin 0.2.1 ships the same
bytes, so identify it by digest:

| File | SHA-256 |
|---|---|
| `SKILL.md` | `118318d96bb794a42604c5899f3bb7db2692c23112f434d28b94a6c77a0313a6` |
| `reference/calculation-standards.md` | `0100c51eecd0269ade54ad26f2459921d084cbdcee7ceb0965a8e1124091ac52` |
| `reference/formatting-standards.md` | `f732c4004315174dba77e4ab9851cc71940c9a0bbf6dc9ae7d542d7c95a15116` |
| `reference/slide-templates.md` | `c0a0056745f2b576b7472ee8b6bad2ff88f4ceb1911ea23e25464c682c0577a4` |
| `reference/xml-reference.md` | `7129951657df5795aa08a22d81cffc5cd1c35a21180aeb31273fcfbc99d487de` |

If a digest differs, review the skill again first. Its manifest states no licence, so link to it and do not copy its
text here. Give it the template and the Population Map as its only data source, with these overrides:

| The skill's instruction | Do this instead |
|---|---|
| Round by its own table, for example market share to the nearest 5% | Copy Display text exactly |
| Combine several market estimates into a low–high "consensus" | Show both sizing methods and the reconciled figure from the plan |
| Edit populated slides directly | Change the manifest or model, then fill again |
| Search for more sources when data is missing | Return the gap to its owner |
| Leave no bracketed text, or mark a section "Data not available" | Show a labelled gap with its owner and next check |
| Ship a "logo not provided" marker | Hold the file until the logo is supplied or its placeholder is removed |
| Put sources in 8–9pt footnotes and table text at 9–11pt | Meet the accessibility minimum, with the evidence label beside the claim |
| Mark figures only as historical or projected | Also keep recognized revenue, collected cash and bookings apart |
| Compare named competitors | Include doing nothing and the manual workaround |

Its content guidance covers register roles 3, 8, 9 (actuals only) and 10. Fill the other roles from the Population Map
alone. It does not mention alt text, reading order, speaker notes, the revision stamp or the confidentiality class.
