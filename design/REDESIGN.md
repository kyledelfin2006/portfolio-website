# Portfolio redesign: audit, system, plan

Direction chosen: **refine the current identity** (dark-first, Spring Boot green, serif + mono). Primary action: **get hired / interviews**. Must survive: light + dark themes, green accent, serif/mono pairing. Scope: audit, spec, plan, and a standalone preview. Nothing in `src/` was changed.

Live preview file: [redesign-preview.html](redesign-preview.html) (open directly in a browser, AFTER only).

Measurements below come from the production build at 1440×900. Ones marked (code) come from reading the source.

## 1. Audit

| # | Area | Problem | Sev | Why it hurts "get hired" | One-line fix |
|---|------|---------|-----|--------------------------|--------------|
| 1 | Hierarchy | No primary CTA. Email is a 12px mono line; the resume link is 11px, sits at y=4637 of 4714, and reads "Open provided resume PDF to print or download". | P0 | A recruiter must hunt for the only conversion action. | Hero CTA group: Email me (primary), Resume (secondary), GitHub/LinkedIn (quiet). Repeat the primary at the end of the projects list. |
| 2 | Hierarchy | Hero says who, not why. The subtitle is a keyword string with middots; no sentence a recruiter can quote. | P1 | A skim yields "Spring Boot, Cloud, DevOps enthusiast" and no proof. | One-sentence lede plus a proof line using verified facts only. |
| 3 | Layout | Content starts at y=444 of a 900px viewport: toolbar, identity block, and a jump strip stack before the first section. | P1 | Half the first screen is chrome. | Drop the jump strip on Main (five anchors on a page that scrolls about five screens is excise); merge nav into a single thin bar. |
| 4 | Layout | Honors section is 2,260px tall (y=1849→4110), about 48% of the page, so Education, Skills, and the resume link end up last. | P1 | Evidence of skill is buried under photos. | Cap Main to a compact honors list with small thumbnails; full gallery stays on About. |
| 5 | Layout | Section order is Experience → Projects → Honors. For a student candidate, projects are the strongest proof. | P2 | The top proof is second. | Trade-off: recruiters scan Experience first by habit, so keep it short (2 roles) and move Projects directly under the hero. Test both. |
| 6 | Visual | Boxes in boxes: page frame, header panel, jump strip, each section panel, then bordered buttons, chips, and logo tiles. | P1 | Every element reads as equally important. | Keep one page frame; separate sections with a rule and space; reserve borders for controls. |
| 7 | Visual | Green does at least eight jobs (subtitle, project names, experience titles, honor meta, bullets, chips, links, current state) (code). | P1 | Accent stops signalling "interactive". | Green = links, current page, focus. Titles go to ink. |
| 8 | Visual | Metadata is uppercase mono at 11–12px (nav, meta, chips, buttons, section strip). | P1 | Harder to scan; 11px is below a comfortable floor. | 12px floor, 13px labels, sentence case. |
| 9 | Components | Each project carries up to three equal bordered buttons (9 on Main). Title link and "Read case study" go to the same URL. | P1 | No visual cue for the one next step; duplicate tab stops. | One secondary button ("Case study") + one quiet "Source" link; stretch the title link over the row. |
| 10 | Interaction | The status line types and deletes text forever, plus a blinking caret (code). | P1 | Looping motion over 5s with no pause control fails WCAG 2.2.2 and pulls the eye off the CTA. | Static status line; no loop. |
| 11 | Interaction | Motion budget is high: split reveal, letter-by-letter name, typewriter, pointer-follow scanline, count-ups, scroll-driven reveals, shutter on every internal link. | P2 | Decoration competes with the one thing to do; 400ms added to each navigation on a 3-page site. | Keep one load moment (hero rule draw) and user-triggered feedback. Make the rest opt-out or remove. Needs your call: these are documented features in `AGENTS.md`. |
| 12 | Interaction | Project row lifts 2px on hover (code). | P2 | Text shifts under the cursor and re-triggers hover near edges. | Tint plus title underline, no movement. |
| 13 | A11y | Three links read "Read case study →" and three "Source code ↗" in a link list, with no project name (code). | P1 | Fails WCAG 2.4.4 in a link-list context. | Visually hidden project name inside each link (done in preview). |
| 14 | A11y | Text under 12px: chips, nav numerals, jump strip, project buttons. | P2 | Below comfortable size; fails user-scaled layouts first. | Raise tokens to `--step--2` (12px) minimum. |
| 15 | Content density | Highlights, stack lists, and badges repeat across Main, Projects, About, and case studies. Libro lists 22 stack labels. | P2 | Dilutes the strongest facts. | Main shows 3 chips and one proof fact per project. |

What already works and should not regress: skip link, visible focus ring, `aria-current`, print path, 320px layout, no-JS content, theme persistence, token contrast (all text pairs ≥ 5.5:1).

## 2. Design system

Reasoning, in one place: the brief is "get hired," so the system spends its contrast budget on one thing, the primary button, and quiets everything else. It stays square-cornered and mono-labelled so the existing identity survives.

### Type

| Token | Size | Use | Why |
|-------|------|-----|-----|
| `--step-4` | 40→68px fluid | Name | Existing size; keeps the editorial anchor |
| `--step-2` | 25px | Lede, section heading | Readable second voice |
| `--step-1` | 20px | Project/role titles (was 17–19) | Titles must beat body at a glance |
| `--step-0` | 16px | Body, serif, 1.55 line height, 68ch measure | Serif gets extra leading |
| `--step--1` | 13px | Mono metadata, nav, buttons | Was 11–12 |
| `--step--2` | 12px | Chips | New floor |

Mono is sentence case. Uppercase and numbered markers are removed: navigation and project lists are not sequences.

### Color

Dark-first, unchanged hues. All figures are WCAG ratios computed from the hex values.

| Token | Dark | Light | Key contrast |
|-------|------|-------|--------------|
| `--canvas` | #10120f | #f1efe8 | ink 15.9 / 15.1 |
| `--surface` | #171a16 | #faf8f1 | muted 8.1 / 5.5 |
| `--muted` | #aeb2a4 | #62665c | |
| `--rule` | #62695b | #858a7c | 3.3 / 3.1 (non-text ≥ 3) |
| `--accent` | #6db33f | #3e6c2d | 6.8 / 5.8 on surface |
| `--cta` / `--cta-ink` | #6db33f / #10120f | #2f5a1f / #faf8f1 | 7.3 / 7.6 |
| `--focus` | #9bd46a | #2f5a1f | 10.8 / 7.0 on canvas |

The primary button is the only large green field on the screen. That is the one deliberate "loud" element.

### Space, shape, elevation, motion

- Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96. Gutter `clamp(16px, 4vw, 32px)`.
- Radius: 0 for panels, 2px for controls and chips. No shadows; elevation is a border change and a 1px lift on buttons only.
- Motion: 80ms press, 150ms hover, 250ms theme swap, 450ms for the single load moment (hero rule draws, `ease-out`). All durations collapse under `prefers-reduced-motion`. No infinite animation.

### Interaction states (per `design-skills:interaction-design`)

| Element | Default | Hover | Focus-visible | Pressed | Disabled |
|---------|---------|-------|---------------|---------|----------|
| Primary button | green fill | lighter green | 2px ring, 3px offset | 1px down, 80ms | avoid; hide instead |
| Secondary button | 1px hard border | raised fill + green border | ring | 1px down | n/a |
| Quiet link | underline in accent | accent text, 2px underline | ring | n/a | n/a |
| Project row | open | surface tint + title underline | whole-row ring when the title link has focus | n/a | n/a |

Keyboard: one tab stop per project row for the title link, then Case study and Source. Theme toggle keeps its `aria-pressed` pattern.

## 3. Implementation plan

Files refer to the existing Astro project.

| Phase | Change | Files | Effort | Risk | Verify |
|-------|--------|-------|--------|------|--------|
| 0 Tokens | Add the type, spacing, motion, and `--cta*`/`--focus` tokens; raise the 11px sizes; add `--rule` contrast check | `src/styles/global.css` (`:root`, `:root.dark`) | S | Low: variables only | `npm run check`, `npm run build`, diff screenshots in both themes |
| 1 Layout | Hero CTA group and lede; remove jump strip on Main; flatten section panels to rule-separated sections | `Header.astro`, `SectionNavigator.astro`, `ContentSection.astro`, `index.astro`, `global.css` | M | Medium: print and 320px layouts share these selectors | 320px, 768, 1440; A4 print preview |
| 2 Components | Project row with one secondary button, one quiet link, stretched title link; compact honors list | `Projects.astro`, `Honors.astro`, `site.md` labels | M | Medium: touches content contract (`projectLinks` labels) | Link list in a screen reader or the accessibility tree; hover/focus states |
| 3 Interaction | Replace the status typewriter with static text; keep one load moment; drop row lift; decide fate of letter reveal, pointer scanline, and count-ups | `Header.astro` script, `global.css`, `ResumeLayout.astro` | S–M | Medium: conflicts with documented behavior in `AGENTS.md`, so needs your approval | Reduced-motion on; no looping animation in DevTools |
| 4 A11y | Hidden project names in links; sentence-case labels; verify 2.2.2, 2.4.4, 1.4.4 (zoom to 200%) | `Projects.astro`, `global.css` | S | Low | axe or the accessibility tree; keyboard-only pass |
| 5 Polish | Real portrait and logos; copy approval; check print | content in `src/content/text/` | S | Low | `npm run check`, `npm run build`, print to PDF |

### Safe rollout

- **Incremental, ship one at a time:** Phase 0 (invisible), Phase 4 link names, Phase 3 status-line fix, Phase 2 button hierarchy.
- **Larger, ship together:** Phase 1 (hero + flattening) because header, section panels, and print selectors are coupled.
- **Not recommended as a big bang:** anything touching the page-transition shutter. Treat it as a separate decision.

## 4. Preview contents and status

| Item | Status |
|------|--------|
| Tokens, type scale, buttons, chips, project row, motion tokens, reduced-motion and forced-colors guards | Production-ready, lift from the CSS comments |
| Logos (letter tiles) and portrait (AKD tile) | **Placeholder**, swap for `public/images/*` and `public/1x1-bw.jpg` |
| Lede ("Backend developer building Spring Boot services that are tested, containerized, and easy to run.") | **Placeholder**, proposed wording built from verified facts; needs owner approval |
| Closing band ("Looking for a backend intern or junior developer?") | **Placeholder**; makes no availability claim, but confirm you want it |
| Resume and social hrefs | **Placeholder** `#` anchors; production uses `public/resume.pdf` and `site.md` profiles |
| Before/after toggle | Not provided; AFTER only |

## 5. Open questions and risks

1. The load-time motion (split reveal, letter reveal, shutter) is documented in `AGENTS.md` as part of the site. Removing or reducing it is a product decision for you. The audit only flags cost versus the hiring goal.
2. Moving Projects above Experience is a hypothesis, not a fact; test with a couple of recruiters.
3. The hero lede and closing line are copy. Facts used are from `references/INFO.md` and `references/PROJECTS.md` (30+ students, FlyRank internship, 192 tests, RSTW second place, Tabang 6th). Confirm each before publishing.
4. Print: the hero CTA buttons need `.no-print`; not verified in this preview.
5. CSS budget: current `global.css` is about 45KB, so the <100KB target has room, but not verified after the redesign.
6. The preview uses `:has()` and container queries (supported in current evergreen browsers). Production CSS can use media queries instead.

## 6. New sectioning (preview v2)

The preview is now the whole Main page. Sections changed from boxed panels to **rail sections**: a hard rule, then a left rail (heading plus one line of context, sticky on wide layouts) beside the content. The rail stacks above the content at 900px and below.

| Order | Section | Layout | Change from today |
|-------|---------|--------|-------------------|
| 1 | Hero | Name, lede, proof line, CTA group, portrait | Adds the primary action |
| 2 | Selected projects | Rows: logo, title, summary, 3 chips, Case study + Source | Moved above Experience; 4 projects, one secondary action each |
| 3 | Experience | Logo, role, date, bullets | Same content; no panel border |
| 4 | Awards and competitions | Date + title + one line ledger | Replaces the photo gallery on Main (photos stay on About) |
| 5 | Skills | Definition grid of six groups, plain text | Chips removed here so chips only mean "project stack" |
| 6 | Education | Short block | Separate from Skills |
| 7 | Closing band + footer | Repeat of Email me | New |

Measured in the preview at 1440: the page is about 3,340px tall versus 4,714px today. Phase 1 should port this structure.

## 7. Typography and styling update (preview v3)

| Change | Before | After | Why |
|--------|--------|-------|-----|
| Serif | Times New Roman | Newsreader (variable, optical sizes), weight 560 at display size | A screen-drawn text serif; hairlines stay crisp at 80px and sturdy at 17px |
| Mono | Cascadia Mono | IBM Plex Mono | Warmer, sits better beside a serif; ships a slashed zero for dates and versions |
| Base size | 16px / 1.5 | 17px / 1.6, 64ch measure | Serif body reads better slightly larger with more leading |
| Lede | Upright | Italic | Separates the claim from the proof line without a color change |
| Titles | 17–19px bold | 28px semibold (projects), 21px (roles, awards) | Titles now clearly outrank body |
| Chips | Green fill | Neutral outline, ink text | Green now means links, current page, and the primary button only |
| Numerals | Proportional | Tabular + lining in mono labels | Dates and counts line up |

Fonts: the preview loads both from Google Fonts for convenience. Production must self-host the `woff2` files under `public/fonts` with `font-display: swap` (the repo forbids remote fonts), and keep the Times/Cascadia stack as the fallback. Budget: Newsreader variable (roman + italic) plus three Plex Mono weights is roughly 150–200KB of font files; subsetting to Latin cuts this a lot. This is a new dependency decision for you to confirm. It is not applied to `src/`.
