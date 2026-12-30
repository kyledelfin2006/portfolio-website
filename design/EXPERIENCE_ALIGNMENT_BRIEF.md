# Experience: alignment and UI brief

Status: implemented in `src/styles/global.css` on December 31, 2026. The "What is wrong" section describes the site before the change.

## Goal

Someone hiring should be able to run an eye down the section and compare three roles: where, what, how much, proof. Today each role sets its own columns, so the eye restarts at every row.

Scope is the Experience section on Main. Copy, palette, typeface, the 200px / flexible / 340px frame, and print output stay as they are.

## What is wrong

Measured on the current site at 1280px unless noted.

| Problem | Evidence | Cause |
| --- | --- | --- |
| Figures do not line up between roles | Columns start at 0 / 143 / 317px in DevGuild and 0 / 174 / 348px in BetterAklan | `.facts` is a wrapping flex row, so each label's length sets the next column |
| Figures break unevenly on tablets | At 768px, BetterAklan's third figure drops to a second line while DevGuild's stays on one | Same flex row, with a 150px cap per item |
| Phone labels are ragged | At 320px, labels start 42, 19, and 42px from the edge | Each label starts where its own figure ends |
| Organization and role title do not share a line | The name starts 76px below the title | The logo sits above the name |
| Separate achievements read as one paragraph | 4px between items, against a 25.5px line height | The global `li + li` margin, with no bullet markers |
| Project captions differ | BetterAklan stacks title and category; Libro puts them at opposite ends | The caption wraps only when its text is too long |

## Design

**One idea: a shared set of columns.** Every role uses the same starting lines, and the first line of text in the left and middle columns sits on one baseline. No new boxes, dividers, icons, colors, or motion.

```text
640px and up (proof moves to the right column from 1000px)

DevGuild            Co-Founder                                 +-----------------+
ASU Developers'...  Lead and mentor student developers...      | Deploy and QA   |
Aug 2026 - Present                                             | Before ##### 7  |
[logo]              40+            3              10+          | After  ##   2-3 |
                    student        groups on      projects     +-----------------+
                    developers     shared Docker
--------------------------------------------------------------------------------
BetterAklan         Software Developer                         +-----------------+
Oct 2026 - Present  Built the GitHub Actions CI pipeline...    | [screen]        |
[logo]                                                         |                 |
                    Work on DevSecOps...                       | Title           |
                                                               | Category        |
                    10+            4              500+         +-----------------+
                    ^ same three lines in every role
```

```text
Below 640px

[logo]  DevGuild
        August 2026 - Present
Co-Founder
Lead and mentor...

40+    student developers
3      groups on shared Docker workflows
10+    projects
       ^ labels share one edge
```

### Rules

1. **Alignment:** everything is left-aligned. No centered or justified text, and no right-aligned figures.
2. **Figures:** three equal columns from 640px. A role with one figure keeps the first column and leaves the others empty; do not stretch it. Below 640px, a 56px figure column followed by the label.
3. **Baseline:** organization name (24px) and role title (28px) share a baseline from 640px. The logo moves below the date. On phones it stays beside the name.
4. **Spacing shows grouping:** 8px from title to text, 12px between achievements, 24px before the figures, and 24px before the proof panel when it is stacked.
5. **Labels:** balanced line breaks, so no single word is left on the last line.
6. **Project captions:** title above category, always.

Type sizes and colors do not change.

### Considered and left out

- **Bullet markers.** The 12px gap already separates the achievements, and markers would push the text off the title's left edge.
- **Boxes or dividers around figures.** The shared columns do that job, and the proof panel should stay the only framed element.
- **Pairing each figure with one achievement.** It suits BetterAklan, but DevGuild has three figures and one sentence.

## Implementation

CSS only, in `src/styles/global.css`. Add this after the existing `.role` rules (currently ending at line 289):

```css
/* Experience: every role shares the same column lines. Screen only, so print keeps its own layout. */
@media screen {
  .role-body ul:not(.facts) li + li { margin-top: var(--space-3); }
  .role .facts { margin-top: var(--space-5); }
  .role .facts span { text-wrap: balance; }
  .role-project-label { flex-direction: column; gap: var(--space-1); }
}
@media screen and (max-width: 639px) {
  .role .facts li { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr); }
}
@media screen and (min-width: 640px) {
  .role { align-items: baseline; }
  .role-logo { order: 1; }
  .role .facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .role .facts li { max-width: none; }
}
@media screen and (min-width: 640px) and (max-width: 999px) {
  .role { row-gap: var(--space-5); }
}
```

- **Keep the `.role` prefix.** `Facts.astro` is also used by project cards and case studies, which should not change.
- **Keep `screen` on every query.** The achievement-gap selector is more specific than the print `li + li` rule and would loosen the A4 page.
- **Tidy while there:** remove the old `.role .facts` margin rule (line 273) and the unused `align-items`, `justify-content`, and `gap` values in `.role-project-label` (line 286).
- **Logo order is visual only.** The logos have empty `alt` text and cannot be focused, so reading and tab order are unaffected.
- **Limit:** the schema allows four figures per entry. A fourth would start a second row. Keep Experience entries to three.

Then update `DOCUMENTATION.md`: the logo position (line 224) and the Facts row in the type table (line 373).

## Acceptance checks

| Check | Expected | Result |
| --- | --- | --- |
| Figure columns, 1280px | Same in every role | 0 / 199 / 397px in both three-figure roles |
| Figure columns, 768px | Same, on one row | 0 / 161 / 323px |
| Figure columns, 640 and 1000px | Same, no clipped labels | 0 / 123 / 245px and 0 / 115 / 229px, none clipped |
| Name and title baselines, 640px and up | Equal | Equal in all three roles |
| Phone label edge, 320px | One edge, no sideways scroll | 64px for every label, no overflow |
| Light and dark themes | Both correct | Checked at 1280 and 768px in both; at 320px in light |
| A4 print | Identical to before | Main, About, Projects, and two case studies: PDFs byte-identical apart from timestamps |
| Project cards and case studies | Unchanged | Every element on Main outside Experience, Projects, About, and three case studies keeps its styles and size at 1280, 768, and 500px |
| `npm run check` and `npm run build` | Pass | Pass: 0 errors, 8 pages |

Cost: at 1280px, DevGuild grows by 3px and the other two roles by about 25px each.
