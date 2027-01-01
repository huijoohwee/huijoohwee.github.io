---
title: "Markdown Slide Styling Guidelines"
graphId: "md:markdown-slide-styling-guidelines"
doc_type: "Guidelines"
version: "2.1.0"
date: "2027-01-01"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
lane: "authoring"
universal_scope: true
---

# Markdown Slide Styling Guidelines

One Markdown source gives the on-screen deck, the PDF, the PowerPoint file and the Google Slides copy. This set
documents only syntax that the native slide reader accepts. A form that is not listed here has no effect.

## Modules

| Module | Owns |
|---|---|
| [Text and structure](./markdown-slide-text-structure.md) | Slide breaks, document header, headings, lists, tables, pictures, video, footnotes |
| [Layout](./markdown-slide-layout.md) | Slide settings, layouts, columns, metric cards, evidence labels, backgrounds, header and footer |
| [Animation and navigation](./markdown-slide-animation.md) | Speaker notes, click steps, transitions, review comments, keyboard |
| [Code and math](./markdown-slide-code-math.md) | Code, charts, diagrams, maps, formulas |
| [Theming and export](./markdown-slide-theming-extensibility.md) | Themes, export commands, template filling, limits |

The [worked example](./scaffolding-implementation-guidelines-md-slide-demo.md) uses these forms in one short deck.

## Support by output

| Form | On screen | PDF | PowerPoint and Google Slides |
|---|---|---|---|
| Slide breaks, slide settings, layouts, columns | yes | yes | yes |
| Text styling, links, lists | yes | yes | yes |
| Tables | yes, always left-aligned | same as screen | native table with column alignment and styled cells |
| Metric cards | shown as a list | same as screen | native cards |
| Evidence label (`>` line) | quote in place | same as screen | label at the bottom of the slide |
| Bar, line, pie, stacked, area, ring and scatter charts | drawn | drawn | native chart that can be edited |
| Other diagrams, maps | drawn | drawn | source text, with a finding |
| Pictures | yes | yes | PNG, JPEG and GIF files |
| Local video | player or still, by media setting | still | MP4 in the file; Google may drop it |
| Online video, audio, web pages | embedded | still | link, with a finding |
| Code | coloured, with marked lines | same as screen | plain fixed-width text |
| Formulas | drawn | drawn | source text |
| Backgrounds | colour, gradient, picture | same as screen | colour, linear gradient, picture file |
| Speaker notes | full screen, key `N`, same display | never | notes page |
| Click steps and their effects | yes | everything shown | whole lines, list items and cards |
| Transitions, timed advance | full screen only | none | yes |
| Hidden slides | skipped when presenting | shown | kept and skipped when presenting |
| Review comments | marked text | marked text | left out unless asked for |
| Header fields | header and footer | same as screen | footer |
| Revision stamp | no | no | footer of every slide |

An export prints a finding for each thing it could not carry. A finding names the slide; read them before delivery.

## Best Practices

**Content**

- Put one claim on a slide and state it as the title. Give every slide a title.
- Use at most six bullets. The export reports a list of more than seven.
- Prefer one chart, table or picture over text.

**Code**

- Keep a block under 15 lines and name its language. Mark the lines that matter.

**Accessibility**

- Keep text contrast at 4.5:1 or higher and avoid text below 14 points.
- Describe every picture, video and chart. A chart's title and series names become its description.
- Never use movement or colour alone to carry meaning. The deck must read correctly without steps or transitions.

**Privacy**

- Write private remarks only as [speaker notes](./markdown-slide-animation.md#speaker-notes-partially-supported). A
  line such as `Note: …` is ordinary slide text and everyone sees it.
