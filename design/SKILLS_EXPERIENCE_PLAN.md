# Portrait, skills, experience, and projects: layout plan

Branch: `redesign-skills-experience`. `main` is unchanged until this is reviewed.

One idea runs through all four changes: **show the evidence, not the label.** Projects already work because they lead with a real screen. Skills and Experience should do the same with what they have. Palette, typefaces, and page frame stay as they are.

## 1. Portrait

The photo is 1:1, but the frame was 144 × 316px on desktop and 2:3 on phones, so `object-fit: cover` removed the sides of the head. The frame becomes 1:1 at every width.

| Width | Frame |
| --- | --- |
| 860px and up | 320 × 320, sets the height of the header |
| 640 to 859px | 200 × 200, pinned to the top right |
| Below 640px | 104 × 104, pinned to the top right |
| About and Projects pages | 112 × 112 (104 on phones) |
| Print | One inch square, unchanged |

## 2. Technical skills on Main

Before: six boxes of identical chips; nothing says which skills matter. After: the same "featured, then quiet" order as Projects. Four core skills lead, each with the work that used it. The rest is plain text.

```text
| Java           | Spring Boot    | PostgreSQL     | Docker         |
| [logo] Ausan   | [logo] Ausan   | [logo] Ausan   | [logo] Ausan   |
| [logo] Libro   | [logo] Libro   | [logo] Libro   | [logo] Libro   |
| [logo] Kofi    | [logo] FlyRank | [logo] FlyRank | [logo] DevGuild|
|----------------------------------------------------------------- |
| Languages   Python, SQL, Bash                                    |
| Backend     Spring MVC, Spring Data JPA, ...                     |
```

The section becomes full width and moves up to sit after Experience. Education takes the full row at the end, with "Currently learning" beside the degree.

## 3. Technical skills on About

The idea stays (where was each skill used?), but the answer no longer hides behind a click. It becomes a table: skills down the side, projects and roles across the top, a mark where they meet.

```text
              Ausan  Libro  Kofi  Tabang  FaceLog | DevGuild  FlyRank
Backend  Java   #      #     #                    |              #
         Boot   #      #                          |              #
Data     Pg     #      #                          |              #
```

- A native `<table>`, no JavaScript. Marks come from project stacks and write-ups, so they stay current.
- Column names turn vertical on phones so all seven columns fit at 320px.
- Skills with no published project stay in one line under the table.

## 4. Experience

Before: two half-empty columns, with the organization in 12px type far from the role. After: one full row per role, read left to right as who, what, proof.

```text
| [logo]    | Co-Founder                    | Deploy and QA turnaround |
| DevGuild  | What I do                     | Before ############# 7 d |
| Aug 2026- | 30+ developers   3 groups     | After  ####==      2-3 d |
|-----------------------------------------------------------------------|
| [logo]    | Backend AI Engineer Intern    | [Libro screen]           |
| FlyRank   | What I built                  | Libro                    |
| Jul-Sep   | 15+ endpoints                 |                          |
```

The bars are drawn to scale from the recorded figures (seven days to two or three).

## 5. Projects

The layout stays. Less boxed, less forced:

- Stack chips become one plain line; the two bordered buttons become text links.
- Two facts per featured card instead of three.
- The three smaller projects become rows, so the featured pair clearly leads. FaceLog has no logo, so it gets its initial.

## Checks

Both themes; 320, 768, 1024, and 1280px; print; keyboard focus; `npm run check`; `npm run build`.
