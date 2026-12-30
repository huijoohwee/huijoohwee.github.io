---
title: "Markdown Slide Layout Module"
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

# Markdown Slide Layout Module

## Scope & Ownership

Owns where things sit on a slide: settings, layouts, columns, metric cards, evidence labels, backgrounds, header and footer. Load it on demand from
[Markdown Slide Styling Guidelines](./markdown-slide-styling-guidelines.md), which owns the support table and best practices.

## Slide settings

Put YAML directly after a slide break and close it with a second break:

````markdown
---
layout: center
transition: zoom
---

# The ask
````

The block belongs to the slide that follows and never shows. Between two breaks it must hold only known settings, so
ordinary text such as `Price: 12` stays a slide. `---` twice in a row opens a block that may hold any key.

| Setting | Values |
|---|---|
| `layout` | `default`, `cover`, `intro`, `center`, `two-cols` |
| `transition` | [Transition names](./markdown-slide-animation.md#transitions) |
| `background`, `backgroundSize`, `backgroundPosition` | [Backgrounds](#backgrounds) |
| `fragments` | [Click steps](./markdown-slide-animation.md#click-steps) |
| `class`, `theme`, `frame`, `framePadding` | [On-screen look](./markdown-slide-theming-extensibility.md#themes) |
| `authors`, `institution`, `meeting`, `date`, `venue`, `url` | [Header and footer](#header-and-footer) |

A slide's own value wins over the document header. A document-level `cover` or `intro` layout applies to the first slide
only.

## Layouts

| Layout | Use |
|---|---|
| `default` | Title above content. Text sits beside a chart or picture, and below a table, in the exported file. |
| `cover`, `intro` | Opening slide: large title and subtitle, no header or footer on screen |
| `center` | Centred title and text for a section or a single statement |
| `two-cols` | Two equal columns |

Without a setting, the first slide exports as a cover when it holds a title and at most two short lines. Any other name
falls back to `default` with a finding.

## Columns

````markdown
## Before and after

- Manual sorting

::right::

- Automatic sorting
````

`::right::` on its own line starts the second column and implies `two-cols`. Each column may hold text, a chart, a table or a picture.

## Metric cards

```markdown
## Key figures

- **Revenue**: USD 1.2M
- **Runway**: 9 months
```

Two to eight lines of this form, with nothing else on the slide, export as cards. The label may hold 36 characters and
the value 48.

## Evidence label

```markdown
> Forecast. Source: model 0.2.0, base case.
```

In the exported file every `>` line on a slide joins the label at its bottom. Use it for the source and for
actual, forecast or assumption.

## Backgrounds

```yaml
---
background: '#14213d'
---
```

Use a hex, `rgb()` or `hsl()` colour, a `linear-gradient(…)`, or a picture path. Quote any value that contains `#`;
unquoted, YAML drops it as a comment. A dark colour or gradient turns exported text light. On screen, set light text with
`class`. Other gradient types show on screen but not in the exported file.

## Header and footer

`authors`, `institution`, `meeting`, `date`, `venue` and `url` fill the on-screen header and footer. All but `url` join
the exported footer after the revision stamp. Page numbers appear in both.
