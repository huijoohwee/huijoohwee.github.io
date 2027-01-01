---
title: "Markdown Slide Animation & Navigation Module"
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

# Markdown Slide Animation & Navigation Module

## Scope & Ownership

Owns time and interaction: speaker notes, click steps, transitions, review comments and keys. Load it on demand from
[Markdown Slide Styling Guidelines](./markdown-slide-styling-guidelines.md), which owns the support table and best practices.

## Speaker Notes (partially supported)

Write a note as an HTML comment on its own line or lines:

```markdown
# Revenue grew every quarter

<!--
Open with the fourth quarter. Do not name the customer.
-->
```

- The note goes to the notes page of the exported file and never onto the slide or into a PDF.
- On screen, press `N` in full screen. Support is partial because notes open on the same display the audience sees; there
  is no separate presenter window.
- `<!-- notes: … -->` works the same way. A visible line that starts with `Notes:` or `Speaker notes:` is kept private
  as well, but the export asks for the comment form.
- `Note:` is ordinary slide text. A comment inside a sentence is hidden and is not a note.
- `<!-- // … -->` is an author reminder. It appears nowhere.

## Click steps

```markdown
<v-click>This line appears on the first click.</v-click>

<v-clicks>

- Then this
- Then this

</v-clicks>
```

- Steps are numbered through the slide. Set a number with `<v-click at="2">`, for example to reveal two lines together.
- `<p class="fragment">…</p>` is a step too.
- Wrap whole lines. A step around part of a line works on screen; the exported file shows that text from the start and
  reports it.
- `fragments: false` in the slide or document settings shows everything at once.
- `effect="zoom"` on `<v-click>` or `<v-clicks>` chooses how a step enters: `appear` (the default), `fade`, `fly-in`,
  `wipe` or `zoom`. An unknown name appears at once.
- Steps only reveal. There are no exit, path or emphasis effects.

## Inline markers

`<v-mark type="underline" color="red">text</v-mark>` marks text on screen. Types are `circle`, `underline` and
`strike-through`; colours are `red` and `yellow`. A marker is a step only when it has `at`. Exported text is plain.

## Transitions

```yaml
---
transition: slide-left
---
```

| Name | Movement |
|---|---|
| `none` | No movement |
| `fade` | Fades in |
| `slide-left`, `slide-right`, `slide-up`, `slide-down` | Enters moving in that direction |
| `zoom` | Grows into place |
| `wipe` | Uncovers the slide from right to left |
| `cover` | Slides in over the last one |
| `split` | Opens from the middle |

The transition plays when the slide opens, in full screen and in the exported file. An unknown name plays as `fade`.
Screens set to reduced motion show no transition or step effect.

`advance: 8` moves on by itself after eight seconds, once every step is shown. Without it the slide waits for a click.

## Hidden slides

`hidden: true` in a slide's settings keeps the slide in the document and the exported file and skips it when presenting.

## Review comments

Use the document's own comment form: a marked range in the text and an entry in the appendix.

```markdown
Growth is `@comment:c-001`strong`@comment:c-001` this year.

<!-- appendix -->
<!-- comment | id: c-001 | author: A. Hui | text: Check against the ledger. -->
<!-- /comment -->
<!-- /appendix -->
```

An export leaves open comments out and says how many. [Include them](./markdown-slide-theming-extensibility.md#export) for
a colleague's review. Comments with `resolved: true` are never exported.

## Keyboard

| Key | Action |
|---|---|
| Right, Page Down, Space | Next step or slide |
| Left, Page Up, Shift+Space | Previous step or slide |
| Home, End | First or last slide |
| F | Full screen |
| N | Speaker notes, in full screen |
| O | Slide list |

Keys typed into a text field do not move the deck.
