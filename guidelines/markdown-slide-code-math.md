---
title: "Markdown Slide Code & Math Module"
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

# Markdown Slide Code & Math Module

## Scope & Ownership

Owns fenced content: code, charts, diagrams, maps and formulas. Load it on demand from
[Markdown Slide Styling Guidelines](./markdown-slide-styling-guidelines.md), which owns the support table and best practices.

## Code

````markdown
```js {1,3-5}
const a = 1
```
````

Name the language after the fence. `{1,3-5}` marks lines on screen. Stepped marks such as `{1|3-5}` and line-number
options have no effect. The exported file shows plain fixed-width text.

On screen, one **Beside / Inline / Render** switch sets how every block shows its notes or its drawn result.

## Charts

Bar and line charts use one fence. `bar` and `line` rows can be mixed:

````markdown
```mermaid
xychart-beta
title "Revenue, 2026"
x-axis "Quarter" [Q1, Q2, Q3, Q4]
y-axis "USD k" 0 --> 120
bar "Actual" [42, 58, 71, 104]
line "Plan" [40, 60, 70, 90]
```
````

Add `horizontal` after `xychart-beta` for sideways bars. A pie chart lists its parts:

````markdown
```mermaid
pie showData title Use of funds
"Engineering" : 55
"Sales" : 45
```
````

One comment inside the fence changes how the same figures are drawn, on screen and in the exported file:

| Line | Drawing |
|---|---|
| `%% chart: stacked` | Bars or areas on top of each other |
| `%% chart: percent` | The same, filling the whole height |
| `%% chart: area` | Filled lines; add `stacked` or `percent` to pile them up |
| `%% chart: doughnut` | A ring instead of a pie |
| `%% chart: scatter` | Points on two number axes; the `x-axis` list holds numbers |

Other Markdown viewers ignore the comment and draw plain bars, lines or pies.

- The exported chart is native: its numbers sit in a workbook that opens with **Edit data**.
- Name every series and put the unit in the axis title. The title and series names form the text description.
- Bars start at zero unless `y-axis` states a range. Say on the slide when a range does not start at zero.
- A chart takes at most 100 categories and 12 series. A chart the export cannot read keeps its source text and is reported.

## Diagrams and maps

Other `mermaid` diagrams and `geojson` fences are drawn on screen and in the PDF. The exported file shows their source
text with a finding. For an exported deck, use a picture of the diagram with a description.

## Formulas

`$E = mc^2$` in a line and `$$x^2 + y^2$$` on one line are drawn on screen. Keep a formula on one line. The exported file
shows its source text. Write an amount as `USD 5`, since two `$` signs on a line can read as a formula.
