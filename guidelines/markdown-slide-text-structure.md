---
title: "Markdown Slide Text & Structure Module"
doc_type: "Guidelines Module"
version: "2.0.0"
date: "2026-12-31"
lang: "en-US"
frontmatter_contract: "required"
owner: "Technical Writer function"
local_rung: "spec-complete"
delivered_rung: "undocumented"
lane: "authoring"
universal_scope: "true"
parent: "Markdown Slide Styling Guidelines"
parent_version: "2.0.0"
---

# Markdown Slide Text & Structure Module

## Scope & Ownership

Owns what a slide contains: breaks, the document header, headings, text, lists, tables, pictures, video and footnotes. Load it on demand from
[Markdown Slide Styling Guidelines](./markdown-slide-styling-guidelines.md), which owns the support table and best practices.

## Slide breaks

A line that is exactly `---` starts a slide:

````markdown
# First slide

Text

---

# Second slide
````

- Leave a blank line above the break. Text directly above it reads as a heading in other Markdown tools.
- A document without any break starts a slide at each `#` and `##` heading. Once it has one break, headings no longer
  start slides.
- Breaks inside code fences and comments do not count. `***`, `___` and longer dash lines draw a rule instead.
- A slide with no text, notes or settings is dropped, so a trailing break does no harm.

## Document header

A YAML block at the top of the file sets values for the whole deck:

```yaml
---
title: "Board update"
continuity_id: "SAMPLE-VENTURE"
version: "0.2.0"
transition: fade
authors: ["A. Hui", "B. Tan"]
meeting: "Board"
---
```

`continuity_id` and `version` together stamp `SAMPLE-VENTURE@0.2.0` in the footer of every exported slide. Without
both, no stamp appears. The [layout module](./markdown-slide-layout.md#slide-settings) lists the settings a slide can change.

## Headings

The first heading is the slide title. Later headings on the same slide are bold lines. A slide without a heading uses
its first short paragraph as the title.

Heading links use the heading text. A custom ID such as `{#my-id}` is not read by the viewer and shows as text.

## Text styling

`**bold**`, `*italic*`, `~~struck~~`, `==marked==`, `` `code` ``, `H~2~O`, `x^2^` and `[link](https://example.com)` work.
Exported links open only `http`, `https` and `mailto` addresses. Lines without a blank line between them join into one
paragraph; end a line with two spaces to keep the break.

## Lists

```markdown
- Point
  - Detail, indented by two spaces
1. First step
2. Second step
- [x] Done
- [ ] Open
```

## Tables

```markdown
| Measure | Base | Downside |
| :--- | ---: | ---: |
| Runway | 9 months | 6 months |
```

`---:` aligns right and `:---:` centres in the exported file. Write `\|` for a bar inside a cell.

## Pictures

```markdown
![Robot arm sorting parcels](./arm.png)

<img src="./arm.png" alt="Robot arm sorting parcels" width="320" height="180">

<figure>
<img src="./arm.png" alt="Robot arm sorting parcels">
<figcaption>Source: site test, March 2026</figcaption>
</figure>
```

- The text in brackets is the description for people who cannot see the picture. Always write it.
- Paths are relative to the document. An export reads local PNG, JPEG and GIF files below the project folder. It never
  downloads a picture; a missing one shows its description and a finding.
- Set a size with `width` and `height` on `<img>`. Sizes or positions inside the brackets of `![…](…)` are not read.

## Video

```markdown
<video src="./demo.mp4" poster="./frame.png" title="Two-minute demo" controls></video>
```

Add `autoplay`, `loop` or `muted` when needed. `![video Two-minute demo](./demo.mp4)` also works, without a poster. An
online video address on its own line embeds on screen and becomes a link in the exported file.

## Callouts

```markdown
> [!warning] Forecast
> Not yet reviewed.
```

`> [!note+]` opens unfolded on screen and `> [!note-]` opens folded. In an exported file a callout joins the
[evidence label](./markdown-slide-layout.md#evidence-label).

## Footnotes

```markdown
Growth reached 63%[^1].

[^1]: Model, tab "Scenarios", row 14.
```

The note appears on the slide that cites it, wherever the document defines it.
