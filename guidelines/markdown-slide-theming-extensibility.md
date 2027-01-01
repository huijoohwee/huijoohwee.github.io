---
title: "Markdown Slide Theming & Extensibility Module"
doc_type: "Guidelines Module"
version: "2.1.0"
date: "2027-01-01"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: "true"
parent: "Markdown Slide Styling Guidelines"
parent_version: "2.1.0"
---

# Markdown Slide Theming & Extensibility Module

## Scope & Ownership

Owns the look of the deck as a whole, export, template filling and limits. Load it on demand from
[Markdown Slide Styling Guidelines](./markdown-slide-styling-guidelines.md), which owns the support table and best practices.

## Themes

| Setting | Effect on screen |
|---|---|
| `theme: academic` | Taller header and footer, always shown. `neversink` is an old name for it. Any other name is the default. |
| `class: text-center` | Adds a class that the application's stylesheet already holds |
| `frame: default`, `borderless`, `minimal` or `dark`; `framePadding: 24` | Border, shadow and padding around the slide |

The exported file always uses the shared design tokens for its colours and one font that every slide editor has. Colours or
fonts for one deck belong in a branded template, not in the Markdown.

## Export

In the application, choose **Export → PowerPoint (.pptx)** or **PDF — Landscape**. In a checkout of the slide owner,
`agentic-graph`, this command works offline and needs no account:

```bash
npm run export:deck -- --source deck.md --out deck.pptx --preview preview
```

`--comments` includes open review comments. `--preview` writes one picture per slide. Publishing to a cloud account is a
separate, credentialed command; its runbook lives with that owner.

## Open and edit a PowerPoint file

In the application, import a `.pptx` or `.potx` file like any document. It opens as slide Markdown with its pictures inside.
The slide bar above the Presentation view adds, copies, moves, hides and deletes slides, and changes layout, transition,
timing and notes in the source. In a checkout:

```bash
npm run export:deck -- --source deck.pptx --out deck.md --preview preview
npm run export:deck -- --source deck.pptx --out short.pptx --slides 1,4-6
npm run export:deck -- --source deck.pptx --check
```

- `--slides` keeps those slides in that order and leaves everything in them as it was.
- `--check` names what PowerPoint would repair.
- Markdown has no place for exact positions, sound, 3D, path or exit effects. The command names what it left out; the
  original file still has it. To keep a design as it is, cut it down with `--slides` or fill it as a template.

## Fill a branded template

Keep a finished PowerPoint file as designed and change only what is named:

```json
{
  "values": { "Company": "Northwind Robotics" },
  "shapes": [{ "slide": 2, "shape": "Title 1", "text": "Revenue grew every quarter" }],
  "pictures": [{ "slide": 3, "shape": "Picture 4", "file": "./team.png", "alt": "The team in March" }]
}
```

```bash
npm run export:deck -- --template brand.pptx --fill values.json --out deck.pptx
```

- `values` fill `{{Company}}` marks anywhere in slide or notes text, even when the editor has split a mark.
- `shapes` and `pictures` use the names in PowerPoint's Selection Pane. A new picture is cropped to the old frame.
- The command lists each mark left empty and each value that matched nothing. Macro-enabled files are refused.

## Limits

| Item | Limit |
|---|---|
| Document | 256,000 characters; 4,096 on one line |
| Slides | 100, with 200 lines each and 240 characters in a title |
| Media | 64 files; 50 MB each, 100 MB together; 5 MB for a deck sent to Google |

An export that passes a limit stops and names the line or slide.

## Not supported

These have no effect in any output: aspect ratio other than 16:9, custom fonts, scoped styles, plug-ins, chart or icon
tags, QR codes, drawing mode, right-to-left layout, custom heading IDs, class or colour comments, and sizes inside picture
brackets.
