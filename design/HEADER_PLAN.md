# Header plan: the project folder

> Superseded in December 2026. The header is now one plain row. Only the project sheets and their colors remain, behind the photo in Main’s introduction; see `DOCUMENTATION.md`.

Status: built on `redesign-about-projects`. Kyle approved all three decisions below, then asked for less green and only the DevGuild role. The built version keeps green on the open tab and the folder edge, uses the theme’s surface colors for the front, and shows the portrait in plain black and white. The mockup and the color section below show the first version.

Mockup: open `design/header-mockup.html` in a browser. It shows Main, About, and a case study. It is a design reference; the site does not load it.

## What is wrong now

| Today | Problem |
| --- | --- |
| `01 / 02 / 03` navigation, `> AKLAN`, blinking caret, a title that types and deletes itself | Terminal styling is a stock developer-portfolio look and says nothing about Kyle |
| The typed status hides one role while showing the other | A visitor has to wait to learn two short facts |
| Bordered box, text left, photo right | The same frame as every other box, now that About and Projects have dropped theirs |
| A subtitle joined with middle dots | Reads as a list of tags, not a person |
| A 1.1s intro covers the page on the first visit | It delays the thing the visitor came to see |

## The idea

Each project is shown as a paper form. The header is the folder those forms live in.

- **Tabs** are the navigation. The active tab is the same green as the folder front, so it is clear which part of the folder is open.
- **Sheets** stick out of the top, one per project, in the same paper colors as the forms. Each is a direct link to that case study.
- **The front** carries the name, a filled-in label, and the portrait printed in black onto the green stock. Kyle is looking to the left of the frame, so with the photo on the right he looks at his own name.

It is flat color and simple shapes: no paper texture, no fake shadows, no tilting.

```
[Main][About][Projects]                       [Ausan][Libro][Kofi][Tabang]
+------------------------------------------------------------------------+
| Aldrin Kyle                                 |                  [theme]  |
| Delfin                                      |                           |
| ------------------------------------------  |    portrait, square,      |
| Work      Backend developer. ...            |    printed on the folder  |
| Now       Co-Founder at DevGuild, ...       |                           |
| Based in  Aklan, Philippines                |                           |
| [Email me]  View resume  LinkedIn  GitHub   |                           |
+------------------------------------------------------------------------+
```

Inner pages use the same folder closed down to one line: tabs, name, email, theme. Case studies also show the sheets, with the open project's sheet pulled up. The portrait and full label appear on Main only.

## Color and type

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--folder` | `#86ab6a` | Front, active tab | 6.9 with ink |
| `--folder-ink` | `#12180d` | Text and portrait ink | |
| `--folder-back` | `#4a653a` | Other tabs | 6.0 with their text |
| `--folder-back-ink` | `#f3f6ec` | Text on other tabs | |
| `--folder-back-hover` | `#54723f` | Hovered tab | 5.0 with its text |

The folder keeps its color in both themes, like the forms. Name, tabs, and labels use Archivo; what is "written" on the label uses Newsreader italic. The header uses no monospace.

## Behavior

| Element | Trigger | Response |
| --- | --- | --- |
| Tab | Hover | Lighter green, 150ms |
| Tab | Keyboard focus | 3px inset ring |
| Tab | Current page | Taller, joined to the front, `aria-current="page"` (`"true"` on case studies) |
| Sheet | Hover or focus | Slides up 10px, 250ms; focus also gets a ring |
| Sheet | Open project | Stays pulled up, `aria-current="page"` |
| Sheets | Main, first view in a tab | File in from behind the folder once, 420ms, 45ms apart. Nothing is covered and nothing waits |
| Theme button | Click | Existing toggle; the label says what it switches to |

Every sheet always shows its name, so nothing depends on hover. Reduced motion removes the movement and keeps the states. All targets are at least 44px high.

## Decisions for Kyle

1. **Retire the first-visit intro and the letter-by-letter name reveal.** Recommended. The sheets filing in replace them without blocking the page. `AGENTS.md` describes the intro as intended behavior, so it needs an explicit yes, and that line must be updated. The page-to-page shutter stays.
2. **Show both roles at once** instead of typing them in turn. Recommended.
3. **Reword the subtitle** as "Backend developer. Spring Boot, cloud, and DevOps." This drops "Enthusiast". `references/INFO.md` lists the current headline as preferred, so this is Kyle's call.

## Build steps

1. **Content.** In `site.md` and `config.ts`: replace `professionalSubtitle` and `status` in the header with `label` rows (`title`, `text`). Keep `professionalSubtitle` where the page shutter or metadata still needs it. Add `projectsAriaLabel`. Add an optional `navTitle` only if a project's `shortTitle` does not fit a sheet.
2. **Shared paper colors.** Move each form's `--paper` and `--print` from `.record.is-*` to shared `[data-form]` rules, so forms and sheets cannot drift apart.
3. **Components.** Split `Header.astro`: `FolderTabs.astro`, `FolderSheets.astro` (from the project collection, in `order`), and the front. `ThemeToggle.astro` keeps its script and gets new styling.
4. **Styles.** Replace the `.toolbar`, `.identity`, `.status`, `.caret`, and `.portrait-scan` rules. Below 1000px the sheets move above the tabs; below 720px the front stacks, with the portrait beside the theme button.
5. **Scripts.** Remove the typing, portrait scanline, and name reveal scripts. If decision 1 is yes, also remove the intro markup, script, and keyframes from `ResumeLayout.astro`.
6. **Headings.** The name stays the `h1` on Main. On inner pages it becomes a link home, and each page's own title becomes the `h1`. Check the heading order and the selectors that depend on `.case-header h2`.
7. **Print.** Keep today's compact black-on-white header: name, label as one line, contact links, small portrait. No tabs, sheets, or green. Main must stay at two pages.
8. **Docs.** Update `DOCUMENTATION.md`, and `AGENTS.md` if decision 1 is yes.

## Checks before it is done

- `npm run check` and `npm run build`
- 320, 375, 640, 768, 1000, and 1280px in both themes, with no sideways scroll
- Portrait square at every size, face never cropped or stretched
- Tab order: tabs, sheets, contact links, theme; every focus ring visible on its own background
- The project title and logo still morph between the list and the case study
- With JavaScript off, everything except the theme button works
- Print for Main, About, Projects, and one case study

## Risks

- **It is loud.** The green front is about 540px tall on a desktop. If it overpowers the projects, reduce its height before muting the color.
- **More projects.** Five sheets fit at 320px with 14px names. A sixth needs a scrolling row or a "more" sheet on phones.
- **On the light theme** the front contrasts only 2.3 with the page. Its text does not depend on that edge, but check that the shape still reads clearly.
