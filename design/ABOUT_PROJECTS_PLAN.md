# About and Projects plan

Branch: `redesign-about-projects`

## What was wrong

- About was six identical bordered boxes. The biography, the least visual part, came first.
- Awards and roles all happened between April and October 2026, but nothing showed that.
- On Projects, two projects had screens and the other three were plain table rows with no picture.
- One serif did every job, so headings had little presence.

## The idea

Each project handles work that usually lives on a paper form. So each one is shown with its form: a delivery ledger, a borrowing card, a receipt, an incident slip, an attendance sheet. The rows on the form are the project's real workflow, from the same Markdown as the case study. No invented records, names, or numbers.

The forms carry the only new colors: the stock of multi-part carbon forms. Everything around them stays quiet.

| Form | Paper | Print ink |
| --- | --- | --- |
| Ledger (Ausan) | `#dbe5cc` | `#2c5a34` |
| Card (Libro) | `#ecd6a0` | `#8a2f23` |
| Receipt (Kofi) | `#f4f2ea` | `#33332f` |
| Slip (Tabang) | `#f1c0ae` | `#8e2a12` |
| Sheet (FaceLog) | `#c8dae5` | `#1f4c69` |

## Type

- **Archivo** (variable width, SIL OFL, self-hosted): headings and printed form labels, set narrow and bold.
- **Newsreader**: body text, the name, and, in italic, what is "written" on the forms.
- **IBM Plex Mono**: navigation and small data only.

## Projects

```
Practical software for real workflows.            (page heading)

+----------------------------------+   Ausan
|  real screen                     |   Poultry System
|                    +-----------+ |   summary, facts, stack
|                    | ledger    | |   Case study  Source
+--------------------| rows      |-+
                     +-----------+
(Libro mirrors this: text left, screen right)

+-----------+  +-----------+  +-----------+
|  receipt  |  | incident  |  | attendance|     trays share a base line
+-----------+  +-----------+  +-----------+
Kofi           Tabang         FaceLog
```

On phones: screen, form, then text, one project at a time. Text comes first in the markup, so screen readers meet the project name before its form.

## About

```
Simple systems with
clear boundaries.                                 (statement, full width)
biography                    | how I build

2026, month by month
Apr     May     Jun     Jul     Aug     Sep     Oct     Now
                        [FlyRank              ]
                                [DevGuild                   >
[photo  photo]  [photo   photo ]                [photo      ]
6th place       Award                           2nd place
                                                5th place
```

The timeline is one ordered list in date order. The month grid is only placement, so phones and print get a simple dated list. Skills, certificates, and contact follow without boxes.

## Limits

No new packages and no new JavaScript. Motion is limited to the existing reveals and a form lifting on hover. Dark, light, 320px, keyboard focus, and A4 print all stay supported.
