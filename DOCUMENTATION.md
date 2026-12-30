# Portfolio developer and maintainer manual

This repository implements Aldrin Kyle Delfin’s dark-first cyber-brutalist Main page, About page, and Markdown project case studies. The site is static, immediately readable, and usable without JavaScript. Its optional browser scripts handle the light/dark toggle, one-time project and achievement scroll reveals, and internal page transitions.

## 1. Architecture and decisions

### Stack

| Package | Purpose |
| --- | --- |
| Astro 5 | Generate HTML for every route at build time; no application server is required. |
| TypeScript 5 | Strict component props and generated Markdown content types. |
| `@astrojs/check` (development only) | Required to run the blueprint’s `astro check` validation. |

Astro and TypeScript are the complete application dependency list. The checker is the single development dependency because Astro delegates its diagnostics to that package. Native CSS handles the reset, themes, layout, Markdown presentation, responsive behavior, and print output. `package-lock.json` pins the resolved dependency tree; use `npm ci` for reproducible installs.

### Rendering and content flow

1. `references/INFO.md` and `references/PROJECTS.md` are the factual sources of truth for personal and project claims. Update them before publishing a new claim.
2. `src/content/text/` is the source of truth for the visitor-facing wording derived from those facts.
3. Astro validates every publishable Markdown file against the strict, category-discriminated Zod schema in `src/content/config.ts`.
4. Page Markdown lists its visible sections in order; `src/content/sections.ts` validates the available IDs, and `ContentSection.astro` renders each section. Components query repeatable categories, sort entries by numeric `order` and filename, and render Markdown bodies natively.
5. `[slug].astro` creates one static case-study route per file in `src/content/text/projects/`; the filename is the route slug.
6. Required singleton files are loaded by exact ID and fail the build with a named-file error when missing.
7. `ResumeLayout.astro` supplies the common document and presentation while its metadata, header, controls, and footer labels come from Markdown.

No React, component library, global state manager, backend, contact form service, animation library, analytics, remote font requests, or generated illustration is used. Navigation uses native anchors with a progressive CSS/JavaScript shutter for internal page links; without JavaScript or session storage, links navigate immediately. Main-page project and achievement rows use a native `IntersectionObserver` reveal that leaves content visible without JavaScript, with reduced motion, and in print. Contact opens the visitor’s email client.

### Theme and accessibility

The HTML starts with `class="dark"`. A small inline script reads the saved `theme` preference before body rendering to avoid a light-theme flash. The button writes only `dark` or `light` to local storage. Storage failures are caught; the toggle still works for the current page. The button is hidden when JavaScript is unavailable, while all content and navigation remain available.

Theme changes use a temporary `theme-transition` class for a 180ms CSS cross-dissolve and palette transition. Rapid clicks are parity-queued, and an `animationend` listener with a bounded fallback always clears the temporary state. The portrait uses `grayscale(1) contrast(1.08)` in both screen themes and `grayscale(1)` in print. Visitors who prefer reduced motion receive the final theme immediately with animation and transitions disabled.

With a mouse or trackpad the pointer takes four themed shapes: a flat arrow, a green arrow with a bar over links and buttons, an I-beam over copy, and a magnifier over gallery screenshots. They are inline SVG `cursor` values (`--cursor-*` in `global.css`, one set per theme), so the system draws them with no script or added motion. Touch screens and forced-colors mode keep the system cursor.

An eligible same-origin page link closes an editorial split shutter over 150ms, then performs a normal browser navigation. The shutter sweeps horizontally in the reading direction (forward through Main, About, Projects, case study; reversed going back, and by `rel="prev"`/`"next"` on the case-study pager) through the `--route-dir` property, and its label shows the destination (`About`, `Projects / libro`) on both the closing and opening sides; labels come from `site.navigation` in `ResumeLayout.astro`. Moving between a project list (Main or Projects) and a case study skips the shutter in browsers with cross-document view transitions (`@view-transition`, `pageswap`/`pagereveal`): the project title and logo are tagged with temporary `view-transition-name`s on both pages and morph into place, with a short root crossfade; other browsers keep the shutter. A one-use, URL-matched session-storage marker opens the shutter over 250ms on the destination, for about 400ms of motion plus any network/load time. The overlay uses existing theme colors and an acid-green seam, is decorative and noninteractive, and leaves the page rendered underneath. Modified clicks, new tabs, downloads, same-page anchors, assets, back/forward history, reduced motion, unavailable storage, disabled JavaScript, and print retain native behavior. Escape cancels a pending exit; a bounded timer clears a failed arrival.

The header is one row on every page: the full name (a link home), Home, About, and Projects, and the theme button. Below 560px the links move to a second row. The current page is underlined in green. The theme button is an 18px sun or moon icon with a 44px target; it shows the theme it switches to, and its `aria-label` and tooltip say so.

Main opens with an introduction (`HomeIntro.astro`): the statement (that page’s `h1`), a short paragraph, Email me as the one filled button, View resume, and profile links. From 720px the photo sits to the right with one sheet per featured project behind it, each linking to its case study. On phones the photo is 112px above the statement and the sheets are left out, because the project cards follow directly. The section links under it are plain text links, and the sections themselves have no outer frames.

On the first Main page view in a tab, the statement rises into place (520ms) while the sheets file in from behind the photo (480ms each, 55ms apart, after 120ms). Nothing covers the page or blocks input, and reduced motion skips it. A project title that is off screen fades instead of morphing, because a sheet can open a project whose card is far down the page.

The toggle has a descriptive accessible name and `aria-pressed` state, both synchronized as soon as the theme changes. The page includes a keyboard skip link, visible focus outlines, semantic sections, image alternative text, and an active navigation indication. Links that open a new tab use `noopener noreferrer`. The portrait reserves its dimensions to prevent layout shift.

## 2. Repository anatomy

```text
portfolio-website/
├── DOCUMENTATION.md               This maintainer manual
├── AGENTS.md                      Repository guidance for coding agents
├── README.md                      Quick start
├── .gitignore                     Excludes dependencies, builds, local settings, and QA scratch files
├── package.json                   Dependencies and four npm commands
├── package-lock.json              Reproducible dependency versions
├── astro.config.mjs               Static output, base path, and site origin
├── tsconfig.json                  Strict Astro TypeScript settings
├── assets/                        Immutable owner-supplied source media
│   ├── DELFIN_DWIA_AWARD.jpg      Original DWIA award photo
│   ├── CYBERGUILD2.jpg            Original HackForGov5 team photo
│   ├── HACK4GOV.png               Original HackForGov5 fifth-place graphic
│   ├── DWIA_PICTURE_POSTER.jpg    Original Python training photo
│   ├── libro_logo.jpeg            Current Libro logo
│   ├── TABANG_LOGO.png            Original Tabang logo
│   ├── Tabang-Finalist.jpg        Original finalist graphic
│   └── Tabang.jpg                 Original team photo
├── references/                    Canonical personal/project facts and evidence
│   ├── INFO.md                    Personal identity, roles, skills, and learning goals
│   ├── PROJECTS.md                Extensible catalog of verified project facts
│   ├── certificates/              Original certificate PDFs and images used as evidence
│   └── 1x1.png                    Original supplied portrait
├── public/
│   ├── favicon.svg, favicon.ico, apple-touch-icon.png   "K" monogram, outlined from Newsreader Bold (the former body face); keep all three in step
│   ├── 1x1-bw.jpg                  Clean black-and-white portfolio portrait
│   ├── certificates/              Public certificate PDFs and compact page previews linked from content
│   ├── images/                    Publishable copies of supporting content images
│   └── resume.pdf                  Exact public copy of the supplied current resume
├── src/
│   ├── content/
│   │   ├── config.ts              Strict schemas for every text category
│   │   ├── load.ts                Required singleton and ordered-entry lookups
│   │   ├── evidence.ts            Finds the projects and roles that used a skill
│   │   ├── sections.ts            Supported section IDs for each page
│   │   └── text/                  All publishable visitor-facing text
│   │       ├── site.md            Shared identity, navigation, controls, and link labels
│   │       ├── pages/             Required home, About, and projects page copy
│   │       ├── about/             About statement and contact
│   │       ├── honors/            One honor per Markdown file
│   │       ├── education/         Ordered education entries
│   │       ├── experience/        Ordered experience entries
│   │       ├── skills/            Ordered skill groups
│   │       ├── workshops/         Ordered workshops and certifications
│   │       └── projects/          Ordered summaries and full case studies
│   ├── components/
│   │   ├── Header.astro           Name, main navigation, theme button
│   │   ├── FolderSheets.astro     One sheet per featured project, linking to its case study
│   │   ├── ThemeToggle.astro      Optional theme preference control
│   │   ├── SectionNavigator.astro Main page anchor navigation
│   │   ├── ContentSection.astro  Main and Projects section renderer
│   │   ├── HomeIntro.astro        Main statement, detail, contact links, photo and sheets
│   │   ├── AboutIntro.astro       About statement, team photo, and biography
│   │   ├── AboutContact.astro     Email, resume, and profile links
│   │   ├── Timeline.astro         Awards and roles placed on a month calendar
│   │   ├── Record.astro           A project drawn as its paper form
│   │   ├── Honors.astro           Main-page honors cards
│   │   ├── AboutSkills.astro      About-only table of skills by project and role
│   │   ├── SectionHeading.astro   Shared title and thin rule
│   │   ├── Education.astro        Major and degree beside learning goals linked to roles
│   │   ├── Experience.astro       Ordered experience entries and optional organization logos
│   │   ├── Projects.astro         Featured projects with screens, then form-led projects
│   │   ├── Facts.astro            Figure-and-label strip
│   │   ├── ScreenGallery.astro    Case-study screens and viewer
│   │   ├── Skills.astro           Core skills with their projects, then plain lines
│   │   ├── SourceLogo.astro       Small project or organization logo, or its initial
│   │   └── Workshops.astro        Shared workshop rendering
│   ├── layouts/
│   │   ├── ResumeLayout.astro     HTML document, SEO, theme, page transitions, footer
│   │   └── BlogPostLayout.astro   Project heading, source link, Markdown prose
│   ├── pages/
│   │   ├── index.astro            Main page
│   │   ├── about.astro            Statement, timeline, skills, certifications, contact
│   │   └── projects/
│   │       ├── index.astro        Project index
│   │       └── [slug].astro       Statically generated case studies
│   └── styles/
│       └── global.css             Design tokens, document layout, mobile and print rules
├── .astro/                        Generated content types and cache; ignored
├── node_modules/                  Installed packages; ignored
├── dist/                          Deployable output; ignored
└── tmp/qa/                        Local verification script, results, screenshots; ignored
```

## 3. Content editing

All published copy lives in `src/content/text/` as Markdown. Never add biography, labels, metadata descriptions, skills, bullets, or other editorial text to Astro or TypeScript files.

### Categories and required frontmatter

| Directory/file | `category` | Required fields beyond `category` |
| --- | --- | --- |
| `site.md` | `site` | `fullName`, `shortName`, `intro` (`statement` and `detail`, the opening of Main), `email`, `portraitAlt`, `navigationAriaLabel`, `sheetsAriaLabel`, `navigation`, `profiles`, `theme`, `skipLink`, `contactActions`, `downloadResume`, `viewer`, `projectLinks`, `credentialLink` |
| `pages/home.md` | `page-home` | `title`, `description`, `sectionOrder`, `sections` labels |
| `pages/about.md` | `page-about` | `title`, `description`, ordered `sections`, `timelineHeading`, `timelineNow`, `technicalSkillsHeading`, `technicalSkills`, `workshopsHeading`, `workshopsAriaLabel` |
| `pages/projects.md` | `page-projects` | `title`, `description`, ordered `sections`, `sectionHeading` (the visible page heading), `sectionAriaLabel` |
| `about/*.md` | `about` | `title`; optional `contactProfileLabels` and captioned `image`; `introduction.md` uses its title as the page statement, its image as the photo, and its body as the biography |
| `honors/*.md` | `honor` | `title`, `order`, `month` (`YYYY-MM`, places it on the timeline), `badge`, `summary`; optional `meta`, `certificatePath`, and `images` with `path`, `alt`, `width`, `height` |
| `education/*.md` | `education` | `title` (school), `order`, `meta` (year), `subtitle` (degree), `major`, `learningLabel`, `learning` (each `goal`, `role`, `practice`); optional `training`. `role` is an `experience/` filename and `training` a `workshops/` filename; an unknown name fails the build. The body is not shown |
| `experience/*.md` | `experience` | `title`, `order`, `organization`, `period` (`from` and optional `to`, both `YYYY-MM`; leave `to` out while ongoing); optional `organizationFullName` (shown under the short name), `date`, `facts`, `stack` (tools used, marked in the About skills table; not shown elsewhere), `project` (a project slug, shown as a linked screen), `turnaround` (before and after durations, drawn to scale), and `logo` with `path`, `alt`, `width`, and `height`; body contains bullets |
| `skills/*.md` | `skill` | `title`, `order`; body contains the skill list |
| `workshops/*.md` | `workshop` | `title`, `order`, `issuerOrOrganizer`; optional `date`, `certificatePath`, and `certificateImages` with image details and PDF paths; body contains takeaways |
| `projects/*.md` | `project` | `title`, `order`, `description`, `homeSummary`, `projectCategory`, `stack`, `record` (`form`: `ledger`, `card`, `receipt`, `slip`, `sheet`, or `directory`; `color`: `red`, `green`, `yellow`, `brown`, or `blue`; `title`; optional `rows`, which default to the `flow` steps); `repository`, `website`, or both (leave out a private repository); optional `client` (`name` and `url` of the business using it), `shortTitle` (used in the skills sections), `featured`, `facts` (1–4 `value`/`label` pairs), `screens` (image fields plus `caption`), `screensNote`, `flow` (`label` and 2–5 `title`/`text` steps), `date`, `certificatePath`, and `logo` with `path`, `alt`, `width`, and `height`; body is the short case study |

URLs must be absolute and valid. Orders are nonnegative integers. Required strings and content arrays cannot be empty; page section lists may be empty. Unknown optional facts should be omitted, not represented by empty strings. Invalid fields, misspelled categories, incompatible frontmatter, and missing singleton files fail `npm run check` or `npm run build`.

### Add, edit, reorder, rename, or delete

- Edit shared identity, navigation, theme, footer, contact, and reusable action labels in `site.md`. Edit a page singleton for its title, SEO description, introduction, or section labels.
- Reorder or hide page sections by editing `sectionOrder` in `pages/home.md` or `sections` in `pages/about.md` and `pages/projects.md`. Remove an ID from the list to hide that section without deleting its content; add it back to show it. These lists can be empty. Main orders Selected Projects, Experience, Technical Skills, Activities & Achievements, and Education; each spans the full row. About contains the opening statement, the timeline (the same honors and experience entries as Main), its own Technical Skills catalog, Certifications & Workshops, and Resume & Contact.
- The supported IDs live in `src/content/sections.ts`, and `ContentSection.astro` maps them to their renderers. Adding a new kind of section requires an ID, a validated content category where needed, and a renderer. Existing section types need only a page-list change to move or show them.
- Add repeatable content by copying a file in the appropriate directory, giving it a lowercase kebab-case filename, changing its content, and setting `order`. No component or TypeScript edit is needed.
- Give every project a one-line `homeSummary`. Main and the Projects index share one component, with 96px between projects. Main lists only `featured: true` projects, in the section and in the sheets, so Experience follows sooner; the Projects index lists all of them. Featured projects (Ausan Poultry System, Libro, and BetterAklan Hotlines) show their first `screens` image with their form overlapping it, their first two `facts`, and five stack names; every second one is mirrored. The others stand on their form alone, with three stack names, three to a row (two when three would leave a gap). Every project has a `record` form filled with its real workflow steps; never put invented records or numbers on one. See `design/ABOUT_PROJECTS_PLAN.md`.
- `skills.core` in `pages/home.md` names up to four lead skills, spelled exactly as in `skills/*.md`; an unknown name fails the build. Projects and roles beside each skill, and the marks in the About table, come from project `stack` lists and write-ups and from experience `stack` lists, facts, and write-ups (`src/content/evidence.ts`). About skills with no match go in the line below the table.
- Prefer `facts`, `flow`, and `screens` over prose. Keep case-study bodies to the problem and key decisions. Test counts in `facts` come from the dated CI runs recorded in `references/PROJECTS.md`; update both together.
- Reorder an item by changing `order`. Equal orders use filenames as a deterministic tie-breaker.
- Delete an item by deleting its Markdown file. Its rendered entry disappears automatically.
- Rename any repeatable file to change its stable content identifier. For projects, the filename is also the route slug: `projects/my-project.md` produces `/projects/my-project/`. Renaming or deleting it removes the old route at the next build, so arrange a host redirect for an already-published URL when needed.

After every content change, run `npm run check` and `npm run build`. For projects, verify the generated route and both project lists. For resume entries, inspect mobile wrapping and print pagination.

### Grounding decisions

The source notes confirm the second-year degree status, internship title, DevGuild Co-Founder role, 25+ community size, scholarship, project capabilities, completion of DICT Region VI’s 40-hour Python Programming Essentials Training, and the Most Analytical Programmer award. They do not provide employment dates, scholarship dates, completed DataCamp tracks, individual verification URLs, GPA, or academic distinctions. Those claims are omitted. The sample scholarship dates and completion claim in the blueprint were placeholders, not verified personal records.

The Tabang tags describe its responsibilities rather than inventing a framework stack. Case-study explanations expand the supplied capabilities with engineering rationale; they do not claim repository code inspection, performance benchmarks, or production adoption. Add deeper implementation details when the owner supplies evidence.

## 4. Assets and PDF maintenance

### Portrait and on-page image treatment

Replace `public/1x1-bw.jpg` with an authentic black-and-white portrait. Keep it square: the frame is 1:1 at every width so the face is never cropped. It appears on Main only: up to 300px beside the introduction from 720px, and 112px above it on phones. On paper it is 25.4 × 25.4mm, or one inch square. Keep explicit width and height attributes in the header.

Every photograph rendered inside the site has a CSS filter. The exact screen and print rules are:

| Image | Light screen | Dark screen | Print |
| --- | --- | --- | --- |
| Main portrait (`.home-photo`) | `grayscale(1) contrast(1.08)` | Same | `grayscale(1)` |
| Honors photos (`.honor-figure img`) | `saturate(.88) contrast(1.04)` | `brightness(.86) saturate(.8) contrast(1.08)` | Hidden with the Honors gallery |
| Project logos (`.project-logo img`) | No filter | `brightness(.9) saturate(.9)` | `grayscale(1)` |

The Honors figures also have a subtle scanline overlay. Project logos are images rather than photographs, so their filter varies by theme. Certificate previews in Workshops & Certifications use the same theme filters as Honors photos and open the full PDF when selected. The unused duplicate portrait copy was removed. About skills are a table of skills by project and role, separate from Main-page skills; it prints as plain lines.

### Honors and project evidence

Each file under `src/content/text/honors/` keeps one honor’s summary, media, and certificate together. Completed training stays under Workshops & Certifications. Public paths are relative to Astro’s configured base path. Keep originals immutable and publish copies under `public/`:

- `assets/DELFIN_DWIA_AWARD.jpg` → `public/images/dwia-most-analytical-programmer.jpg`
- `assets/HACK4GOV.png` → `public/images/hackforgov5-cyberguild-fifth-place.png`
- `assets/CYBERGUILD2.jpg` → `public/images/hackforgov5-cyberguild-team.jpg`
- `assets/DWIA_PICTURE_POSTER.jpg` → `public/images/dwia-python-training-poster.jpg`
- `assets/libro_logo.jpeg` → `public/images/libro-logo.jpeg`
- `assets/TABANG_LOGO.png` → `public/images/tabang-logo.png`
- `assets/Tabang-Finalist.jpg` → `public/images/tabang-finalist.jpg`
- `assets/Tabang.jpg` → `public/images/tabang.jpg`
- `assets/RSTW.jpeg` → `public/images/rstw-award.jpeg`
- `assets/rstw-finalist.jpg` → `public/images/rstw-team.jpg`
- `assets/DEVGUILD_LOGO.png` → `public/images/devguild-logo.png`
- `assets/AUSAN_LOGO.png` → `public/images/ausan-logo.webp` (512px WebP copy)
- `public/images/screens/ausan-*.webp`: captured from the Ausan repository’s demo mode (synthetic data) at 1280 × 800; `libro-*.webp`: WebP copies of `assets/screens/` in the Libro repository
- `assets/BETTERAKLAN_LOGO.webp` → `public/images/betteraklan-logo.webp` (512px square WebP copy, padded with white so the wide mark is not cropped)
- `public/images/screens/hotlines-*.webp`: captured from <https://hotlines.betteraklan.org/> at 1280 × 800 on December 24, 2026
- `assets/KOFI_LOGO.png` → `public/images/kofi-logo.png`
- `assets/FLYRANK_LOGO.png` → `public/images/flyrank-logo.webp` (the source contains WebP data despite its `.png` filename)
- `references/certificates/DWIA-MOST-ANALYTICAL-PROGRAMMER.pdf` → `public/certificates/DWIA-MOST-ANALYTICAL-PROGRAMMER.pdf` (full PDF) and `public/certificates/dwia-most-analytical-programmer.png` (compact first-page preview)
- `references/certificates/DWIA-CERT-AKLAN_DELFIN.pdf` → `public/certificates/DWIA-CERT-AKLAN_DELFIN.pdf` (full PDF) and `public/certificates/dwia-python-programming-essentials.png` (compact first-page preview)
- `references/certificates/TABANG.RISKREADY.CERTIFICATE.png` → `public/certificates/tabang-komsaihack-2026.png`

Honors entries are ordered by their numeric `order`: the October 2026 RSTW award appears first, followed by the 2026 HackForGov5 fifth-place entry, the June award, and the April finalist entry. The HackForGov5 entry records CyberGuild’s fifth-place result, team name, and focus on ethical hacking and cybersecurity principles. The RSTW Paindis-Indis It Inobasyon entry leads with Poultri, the agritech startup founded by Aldrin Kyle Delfin, and records its second-place finish among eight Western Visayas finalists, the ₱20,000 prize, incubation with TechNest TBI, and the ABL Sports Complex venue in the source references. Main shows the first photo of each award, cropped to a square card with its `badge`, date, and title. About hangs each award from its month on the timeline with the summary: two photos when it is the only award that month (one on phones), otherwise its first. Main prints the summary too. They use the Honors photo filters listed above. The figures and certificate actions are omitted from print.

When replacing supporting media, update the immutable source first, copy it to the documented public path without cropping or recompression, retain explicit intrinsic dimensions and descriptive alternative text in content, then check both themes and narrow layouts. Project `logo` and `certificatePath` are optional; experience and project logos are optional, and entries that omit a logo render without a placeholder. To add a future experience logo, publish its source under `public/images/` and add `logo: { path, alt, width, height }` to that experience entry’s frontmatter.

Project logos are fully contained in square framed `surface-strong` panels: 64px on featured projects (44px below 1000px), 44px on the others, and 128px on case studies (96px below 640px). They are hidden in the printed project list. The hard rule, restrained dark-theme filter, and grayscale print treatment follow the site’s existing visual system; logos are never cropped, stretched, linked, or used in place of project titles.

Experience logos use a 64 × 64px framed tile, below the organization name and date from 640px and beside them on phones. They retain their source colors in both themes, use `object-fit: contain`, and are hidden in print. Organization names remain visible whether or not a logo is supplied.

### Generate or replace the PDF

`public/resume.pdf` is the exact delivery copy of the user-supplied `references/CURRENT_RESUME.pdf`. Rebuilding the website does **not** regenerate it. The homepage’s **View resume** button and the **Resume PDF** footer link open this PDF in the browser so its native print command prints the supplied resume; printing the portfolio page itself still prints the website layout.

To replace it, the owner must supply or explicitly authorize a new master resume. Copy that file unchanged to `public/resume.pdf`; do not export the portfolio page as a substitute. Rebuild so the PDF is copied into `dist/`, then check the homepage link and generated `/resume.pdf` asset.

For automated exports, use a local Chromium printing tool with `preferCSSPageSize: true`, print media, and `printBackground: true`. Browser automation is a QA tool, not an application dependency. The included export removes localhost link targets while preserving external contact links. Generate from the final deployment origin if you need internal project links to remain clickable in a future PDF.

## 5. Development and checks

Use Node.js 22.12+ (validated with 24.15) and npm. In the repository root:

```sh
npm ci
npm run dev
```

Follow the local URL printed by Astro, normally `http://localhost:4321/`. The development toolbar is disabled to keep the preview aligned with the document design.

| Command | Result |
| --- | --- |
| `npm run dev` | Local server with live reload. |
| `npm run check` | Astro diagnostics and strict TypeScript validation. |
| `npx astro check` | Equivalent direct checker invocation. |
| `npm run build` | Static production HTML and assets in `dist/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |

`build` does not replace the separate type check. Run both before deployment. Do not edit `dist/` directly.

If a restricted environment blocks Astro’s telemetry configuration directory, disable telemetry for that shell:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = '1'
```

On POSIX shells use `export ASTRO_TELEMETRY_DISABLED=1`. A Windows `spawn EPERM` from Vite indicates a subprocess permission problem; allow the normal build tools to execute rather than editing content to work around it.

### Verification completed

On December 23, 2026, after adding the Ausan Poultry System and the visual-first layout:

- `npm run check` reported 0 errors, and `npm run build` generated all eight routes.
- Browser checks at 320, 768, 860, 1024, and 1280px found no horizontal overflow. Card links, the screen viewer, and the no-JavaScript image links worked. Both themes were reviewed.
- Main prints on two A4 pages and the Ausan case study on one.

On October 3, 2026, after shortening page switches to about 400ms:

- `npm run check` and `npm run build` passed; the UIAudit detector found no issues in the changed UI files.
- Production-preview checks confirmed both transition phases and navigation at desktop and 320px widths.

On October 3, 2026, after the 1.1-second page-switch shutter:

- `npm run check` passed with 0 errors, 0 warnings, and 0 hints across 20 files; `npm run build` generated all six routes. The UIAudit detector returned no findings for the changed UI files.
- Production-preview browser checks confirmed the close and open phases on internal links, keyboard activation, Escape cancellation, native back navigation, light and dark panel colors, and no horizontal overflow at 320px or desktop width. Reduced motion, JavaScript failure, and print are handled by code-level fallbacks and stylesheet rules.

On October 3, 2026, after the Resume reveal and route-motion refinement:

- `npm run check`: 0 errors, 0 warnings, and 0 hints across 20 Astro/TypeScript files; `npm run build` generated all six routes.
- The UIAudit detector reported no findings in the changed UI files. Browser review confirmed both themes, 44px-high primary controls and no horizontal overflow at 320px, native navigation through About, Projects, and a case study, no stuck reveal after the first Resume visit, and a theme toggle that runs only its cross-dissolve.

On September 18, 2026, after the Libro logo refresh:

- The current `assets/libro_logo.jpeg` source is published as `public/images/libro-logo.jpeg` and referenced by the Libro project metadata.
- The old Libro PNG source and public copy are removed so generated resume, project index, and Libro case-study pages use the new logo.

On September 9, 2026, after correcting the project stack accent:

- Project stacks render with the requested `rgb(109, 179, 63)` directly on dark panels at 7.28:1 contrast. Light mode uses the related `#3f6f24` at 5.88:1 contrast without a background field.
- Dark mode uses the primary acid accent for the professional subtitle and project names while project descriptions return to warm-white ink; light mode keeps its restrained hierarchy.
- Desktop and 320px browser review covered the project list and case-study header in dark and light themes with no clipping, horizontal overflow, or browser errors. Print maps stack text to black.

On September 9, 2026, after the semantic neon text refinement:

- `astro check`: 0 errors, 0 warnings, and 0 hints across 19 Astro/TypeScript files; the static build generated all six HTML routes.
- Dark and light browser review confirmed acid project signals, chartreuse descriptions, and green technology stacks remain distinct without recoloring body copy or changing hierarchy.
- Contrast across the three project-text accents measured from 6.38:1 to 16.54:1 on their themed panel surfaces; the 320px project list and case-study layout had no horizontal overflow.
- Print maps every accent-text token to black, and the production preview reported no browser warnings or errors.

On September 9, 2026, after the project visual refinement:

- `astro check`: 0 errors, 0 warnings, and 0 hints across 19 Astro/TypeScript files; the static build generated all six HTML routes.
- Published Libro and Tabang logo files matched their immutable sources byte for byte and rendered at their declared intrinsic dimensions.
- Browser review at 320px and desktop widths confirmed framed, uncropped logos on both project surfaces, no horizontal overflow, readable accent text in both themes, and static case-study content.
- Native/CSS fallback transitions remain dependency-free and are scoped away from reduced-motion and print output.

On September 9, 2026, after the cyber-brutalist redesign:

- `astro check`: 0 errors, 0 warnings, and 0 hints across 19 Astro/TypeScript files; the static build generated all six HTML routes.
- Resume, About, Projects, all three case studies, and `resume.pdf` returned HTTP 200 from the production preview.
- Browser review at 320px and desktop widths found no horizontal overflow; resume, About, and project case-study navigation exposed the correct non-color-only active state.
- Theme toggling and persistence across reload passed, with no browser console errors.
- Automated WCAG contrast calculations for ink, muted text, and accent text ranged from 6.85:1 to 18.20:1 across light and dark panel surfaces.
- The print stylesheet was reviewed to confirm screen texture, navigation, accent fills, controls, and panel decoration are removed while A4 sizing, monochrome text, portrait, reading order, and break rules remain.

On September 8, 2026:

- `astro check`: 0 errors, 0 warnings, 0 hints across 19 Astro/TypeScript files.
- Static build: all six expected HTML routes generated.
- Browser checks: six routes at 360, 375, 414, 768, 1440, and 3840px; no horizontal overflow.
- Theme defaults, toggle, persistence through reload/navigation, and blocked storage behavior passed.
- Content and native navigation worked with JavaScript disabled.
- All nine distinct local navigation/asset targets passed HTTP checks; no page JavaScript errors.
- GitHub Pages base-path build: six pages and 58 local references passed prefix, target-file, and canonical-origin checks.
- Dark resume, light About, case-study, mobile, and saved PDF output visually reviewed.
- Print controls hidden, black ink on white, portrait visible, one-page A4 resume.

Temporary QA outputs are in ignored `tmp/qa/` locally. Future editors should repeat relevant checks after content or layout changes; they need not add a browser testing dependency to the production project.

### Dependency audit

The September 8, 2026 dependency refactor removed Tailwind, its Astro integration, its Typography plugin, and 73 transitive packages. `npm audit` then reported zero known vulnerabilities. Re-run the audit when dependencies change; do not assume that result remains current.

## 6. Design and print standards

The site uses a restrained cyber-brutalist/editorial resume system: a dark-first charcoal canvas, warm off-white text, muted metadata, and a Spring Boot green accent family. The Main page uses green and adjacent lighter/darker greens against neutral surfaces. Labels and grouping carry meaning independently of color. Small green text exceeds WCAG AA's 4.5:1 minimum on panel surfaces: primary green is 6.83:1 dark / 5.83:1 light; skill-label green is 7.88:1 dark / 5.59:1 light. Text on green fills is 11.12:1 dark / 12.55:1 light, and chip borders contrast with green fills at 5.79:1 dark / 4.95:1 light, above WCAG's 3:1 non-text contrast minimum. About and Projects keep Spring Boot green for project categories and descriptions. Print returns accent text to black. Exposed grids, modular panels, hard rules, quiet metadata, and a faint CSS scanline layer clarify structure without competing with the CV content. Avoid neon glows, gradients, rainbow or per-project color cycling, glossy 3D, holographic effects, stock imagery, decorative AI artwork, and excessive glitch noise. Keep the document-like hierarchy and A4 print behavior.

Navigation stays limited to Main, About, and Projects, labelled Home, About, and Projects in the header, with the current one underlined, `aria-current="page"`, and all destinations reachable from every route. A project case study marks Projects active. Hover, focus, pressed, and theme feedback is brief and purposeful; no essential information depends on hover. Do not add simulated loading, scroll-jacking, remote fonts, runtime UI dependencies, or motion without a reduced-motion fallback.

The Main page provides a plain-text native-anchor section navigator and one-time reveals for project and achievement rows. The navigator links directly to each section and is hidden in print. Project case studies with at least three existing Markdown level-two headings render a screen-only table of contents from those headings; the article remains complete and navigable without JavaScript.

### Exact tokens

| Token | Dark | Light | Print |
| --- | --- | --- | --- |
| Canvas | `#10120f` | `#f1efe8` | `#ffffff` |
| Panel surface | `#171a16` | `#faf8f1` | `#ffffff` |
| Strong surface | `#20241e` | `#e8e5da` | `#ffffff` |
| Main ink | `#eeece3` | `#1a1b17` | `#000000` |
| Muted text | `#aeb2a4` | `#62665c` | `#333333` |
| Rules | `#62695b` / `#d4d3c8` | `#858a7c` / `#282a23` | `#777777` / `#000000` |
| Accent fill / ink | `#293522` / `#f1eee4` | `#e3eedc` / `#1d2a18` | removed |
| Spring Boot reference green | `#6db33f` | `#6db33f` (reference only) | removed |
| Accent text | `#6db33f` | `#3e6c2d` | `#000000` |
| Project description | `#eeece3` | `#416f2e` | `#000000` |
| Stack text | `#83bd63` | `#416f2e` | `#000000` |

The whole site uses one self-hosted family, Archivo (variable weight and width, Latin subset, SIL OFL), with `"Helvetica Neue", Arial, sans-serif` as fallback. Width carries the hierarchy: 75% (`--narrow`; 66% for the name on Main) for headings, names, tabs, form titles, and figures; normal width for everything read or pressed. Do not add a second family, italics, or uppercase labels; use size, weight, width, and `--muted` instead. The smallest screen text is 14px. The `woff2` file lives in `src/fonts/` and is bundled by Vite through the `@font-face` rule at the top of `global.css` (`font-display: swap`, base-path safe). The arrows `→` and `←` and the peso sign are outside the subset and use the fallback. No remote font requests are made. The screen container is capped at 1240px (widened from 1080px); panels use square corners, flat fills, and centralized spacing and rule tokens in `src/styles/global.css`.

| Element | Screen typography |
| --- | --- |
| Main resume body | 16px, line-height 1.5 |
| About and case-study prose | 16px, line-height 1.65–1.68 |
| Name | Archivo at 66% width: fluid up to 164px on Main, 56px at the smallest; 30px on inner pages (26px on phones) |
| Header label rows | Muted 16px label and 19px medium entry (14px and 16px on phones), normal width |
| Section title | 30px Archivo at 75% width (36–64px on About and Projects), sentence case, with an optional 15px muted description (`description` per section in `pages/home.md`); a 40px green rule and a 1px neutral rule sit under it. Print keeps the uppercase 11pt heading and hides the description. |
| Role title | 17px bold |
| Project title | 60px featured (36px below 1000px), 36px others |
| Facts | 30px narrow figure (36px on case studies, 24px below 640px) with a 14px label. In Experience, figures sit in three equal columns shared by every role from 640px, and in a 56px column beside their labels on phones; keep each role to three or fewer |
| Dates, links, metadata | 14–15px, normal width |
| Eyebrow | 14px, sentence case |
| Case-study title | fluid 38–64px |
| Case-study introduction | 19px, line-height 1.55 |
| Case-study section heading | 24px bold, narrow |

Green is reserved for meaning: the short heading rule, the section in view in the jump strip (a 2px underline on a neutral strip), links, skill chips, the current page, and the **Email me** button on Main, which is the only solid green field. Project stack chips are neutral. The scroll bar is 2px in a softened green. Sections are 24px apart with 24px padding; entries are divided by solid 1px rules.

Main page sections use a responsive grid: Experience, Projects, and Activities & Achievements span both columns at 860px and above, as do Technical Skills and Education; below that breakpoint, sections stack in reading order. At 1200px and above, skill groups use three columns to reduce the lower row's height. Education sets the major at 40–56px beside two current-learning goals from `references/INFO.md`, each linked to the role where it was used (`#role-<filename>` in Experience), and a link to the training certificates on About. Print keeps the degree, goals, and training as plain lines. Sections have 64px gaps and no outer frames; entries have 24px gaps. Main-page accents use Spring Boot green and adjacent greens for structure, projects, skills, and achievements; About and Projects keep the shared green palette. Rules are 1px. Link feedback uses colored fills, underline changes, and a 1px pressed offset. Readability pass: metadata, entry subtitles, and tag chips are 11–13px; headings use `text-wrap: balance` and paragraphs `pretty`; Main-page bullets cap at 75ch; `prefers-contrast: more` darkens muted text and rules; the section navigator marks the section in view with `aria-current="true"` through a small `IntersectionObserver` script, with plain anchors as the fallback. Case studies show a reading-time estimate (body words ÷ 200) and previous/next project links ordered by `order`; labels live in `site.md` under `projectLinks`. A 3px scroll-progress bar uses CSS `animation-timeline: scroll()` where supported and is hidden otherwise, with reduced motion, and in print. The header shows a screen-only "Now" status line from `status` in `site.md` (only claims grounded in `references/INFO.md`) with a blinking caret that stops under reduced motion. Link arrows nudge 2px on hover and focus. Motion pass (all gated by reduced motion and removed in print): the name reveals letter by letter once per tab (`name-intro`, after the opening reveal on first Main visit; letters are `aria-hidden` under an `aria-label` on the `h1`); section heading rules and `//` markers draw in, both via `animation-timeline: view()` with the static border and hover rail as fallbacks; figures authored as `<span class="stat">15+</span>` in Markdown or `[[192]]` in frontmatter strings (rendered by `src/content/stats.ts`) become small accent figures with a dotted underline (deliberately unlike the filled stack chips) that count up once when visible, keep the final value in a screen-reader-only span, and show the final value in print; skill chips lift on hover and dim sibling groups on hover-capable devices; the portrait shows a scanline overlay that follows the pointer; document titles use terminal paths (`~/main`, `~/about`, `~/projects`, `~/projects/<slug>`, prefix in `site.md` `projectLinks.titlePath`). Project cards are one large link target (the title link is stretched over the card, with Source above it) and answer hover or keyboard focus with a green border. Case-study screens open in a native `dialog` with previous, next, arrow-key, and Escape controls; without JavaScript they open as images. The theme marker rotates with the selected theme. Theme cross-dissolve is 180ms and does not move the document. On the first Main page visit in a tab, the decorative 1.1s editorial reveal holds the name and role while its green seam draws as a progress rule, then the panels split above the already-rendered page; session storage prevents replay and interaction dismisses it. Project and achievement rows reveal as they enter the viewport using CSS scroll-driven `animation-timeline: view()` (opacity and `translate`, so hover transforms still work); browsers without it fall back to a one-time `IntersectionObserver` reveal; content remains visible without JavaScript, with reduced motion, and in print. Internal page switches use the same split material as a 150ms close and 250ms open. Case studies follow one order: header and facts, screens, flow, then short prose; the full stack sits behind a native `details` control and prints in full.

Below 720px the introduction is one column, and below 560px the navigation takes its own row. Main’s contact and section links wrap. Split rows and skill grids become a single column so labels and metadata cannot collide. At larger widths row metadata aligns right. Content and navigation are tested against a 320px minimum viewport without intentional horizontal scrolling.

### Print engine

The `@media print` block in `global.css` overrides both themes with a white canvas and black text. It removes the scanline layer, navigation, project sheets, accent fills, panel backgrounds, screen-only controls, outer padding, and most panel borders. On Main it leaves out the large statement and prints the name, detail, and contact lines beside the one-inch portrait. It preserves the authentic portrait, restores horizontal split rows, and removes link decoration. `@page` sets A4 and 12mm top/bottom, 14mm side margins.

Print body type is 10pt with 1.25 line height; section headings are 11pt, the name is 22pt, and metadata is 9pt. Section gaps reduce to 4mm and entry gaps to 2.5mm. Main page sections and entries avoid internal page breaks; headings avoid separation from following content. Blog articles remain allowed to span pages. Paragraphs and list items use two-line widow/orphan control.

## 7. Deployment and CI/CD

This implementation supplies a local working site and deployment instructions. No remote deployment or repository push is needed for the blueprint’s implementation phases. Publish the generated `dist/` directory when a hosting destination is selected.

### Origin and base path

`astro.config.mjs` reads two build-time environment variables:

- `SITE_URL`: your actual origin, such as `https://kyledelfin2006.github.io`. Enables canonical and Open Graph URL metadata. Omitted locally to avoid an invented production URL.
- `BASE_PATH`: `/` by default; use `/portfolio-website/` for a GitHub project site.

All application-owned internal navigation, photo, and PDF URLs use `import.meta.env.BASE_URL`. Keep leading and trailing slashes when configuring a subdirectory. Markdown-authored internal links need the same care.

Example PowerShell build for a GitHub project site:

```powershell
$env:SITE_URL = 'https://kyledelfin2006.github.io'
$env:BASE_PATH = '/portfolio-website/'
npm run check
npm run build
npm run preview
```

Open the prefixed path printed by preview. Clear those environment variables, or set `BASE_PATH` back to `/`, before building for a root-domain host.

### GitHub Pages

1. Push the source, public assets, and lockfile to the intended GitHub repository.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. Use the workflow from the [official Astro GitHub Pages deployment guide](https://docs.astro.build/en/guides/deploy/github/). Configure its production branch to match the repository.
4. Set `SITE_URL` and `BASE_PATH` as above in the build job environment. A user site or custom domain uses `/` as the base.
5. Ensure the build job runs `npm ci`, `npm run check`, and `npm run build`, then uploads `dist/` with the Pages artifact action. The deployment job needs `pages: write` and `id-token: write` permissions and the `github-pages` environment.
6. Trigger checks on pull requests; restrict the deployment job to the chosen production branch or a manual dispatch. This avoids publishing a PR build by accident.
7. Open the deployed resume, About page, every project route, and PDF. Verify deep-link refreshes and prefixed assets. The provided configuration emits directory `index.html` files with trailing-slash navigation.

### Cloudflare Pages

1. Connect the repository in Cloudflare Pages and select the production branch.
2. Use the Astro framework preset, repository root as the build root, `npm run check && npm run build` as the build command, and `dist` as the output directory.
3. Set `NODE_VERSION` to `24.15.0` (or another compatible supported version), `SITE_URL` to the actual Pages/custom origin, and `BASE_PATH` to `/`.
4. Let Git integration rebuild on production pushes and use preview deployments for other branches.
5. Verify all routes and assets on the deployed origin. Set a custom domain through the host’s domain settings when desired.

No Cloudflare adapter, Worker, database, or runtime secret is required for this static output. See the [official Cloudflare Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/).

### Release checklist

Run the checker and production build, update the PDF if resume content changed, inspect a narrow viewport and print preview, verify local links and the hosting base path, and review dependency advisories. Publish only the intended static output; never upload `references/`, `node_modules/`, or temporary QA files as website assets.

## About page (statement, timeline, skills)

About uses no JavaScript of its own beyond the certificate viewer. Its sections sit on the page without boxes.

- **Header** (`Header.astro`): one row with the name, navigation, and theme button. Green marks the current page only.
- **Project sheets** (`FolderSheets.astro`): sit behind the photo on Main and link to case studies. The paper colors (`[data-color]`) are toned-down versions of each project’s logo colors: Ausan red, Libro green, BetterAklan sun yellow with navy ink, Kofi brown, Tabang blue. They are the same in both themes. Only featured projects get a sheet. Up to five fit the 272px column; a sixth needs a wider column or shorter labels.
- **Page titles**: Main’s `h1` is the name. On other pages it is the page’s own title.
- **Statement** (`AboutIntro.astro`): the title of `about/introduction.md` at 44–88px, then the team photo beside the biography from 860px and above it below that. The photo uses the Honors photo filters and is left out of print.
- **Timeline** (`Timeline.astro`): one list in date order. From 1000px, a grid with one column per month places each entry; roles are bars from `period.from` to `period.to`, and an open role runs into the last column (`timelineNow`). An award card may extend over the empty months after it. Below 1000px and in print it is a plain dated list. The month range comes from the content, so new entries extend it; past about ten months the columns get narrow and the layout needs another look.
- **Technical Skills** (`AboutSkills.astro`): a table of skills by project and role. Evidence comes from project and experience `stack` fields and write-ups; skills with no evidence collect in one "Also in my toolkit" row.

## Certifications & Workshops

Credentialed workshops lead with badge labels (from `certificateImages[].label`), larger certificate cards, and an in-page `<dialog>` viewer (Escape, backdrop click, and close button; the PDF link stays inside; modified clicks open the PDF natively). Entries with no certificate, currently the DataCamp scholarship, render as a quieter card below the credentials with a `tag`. A data-derived summary line above the cards counts certificates and scholarships; its wording lives in `site.md` under `workshops`.
