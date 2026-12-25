---
category: project
title: BetterAklan Hotlines
shortTitle: Hotlines
description: Aklan’s major hotlines in one directory, by agency and municipality. Part of BetterAklan, a volunteer-run community portal.
homeSummary: Aklan’s major hotlines in one directory, by agency and municipality.
projectCategory: Emergency & public hotlines
stack: [TypeScript, React, REST APIs, GitHub Actions, CI/CD, Git, Linux, Postman, OpenAPI, Swagger]
website: https://hotlines.betteraklan.org/
logo: { path: images/betteraklan-logo.webp, alt: BetterAklan logo, width: 512, height: 512 }
record: { form: directory, color: yellow, title: Hotline directory }
order: 2
featured: true
facts:
  - { value: "501", label: phone numbers }
  - { value: "17", label: municipalities }
  - { value: "16", label: hotline categories }
screens:
  - { path: images/screens/hotlines-directory.webp, caption: Directory, alt: "Aklan Hotlines home page with a town picker, office search, and hotline categories.", width: 1280, height: 800 }
  - { path: images/screens/hotlines-town.webp, caption: One town, alt: "Kalibo page with call buttons for its police and fire stations.", width: 1280, height: 800 }
  - { path: images/screens/hotlines-towns.webp, caption: Browse by town, alt: "List of the 17 municipalities of Aklan, each linking to its own hotlines.", width: 1280, height: 800 }
flow:
  label: From town to phone call
  steps:
    - { title: Town, text: Pick one of 17 municipalities }
    - { title: Agency, text: "Police, fire, rescue, or health" }
    - { title: Call, text: Tap the number to dial }
---

## My part

BetterAklan is a team project. I developed the Hotlines section and built the GitHub Actions CI pipeline, which 10+ developers use.

## How it works

- **By agency and municipality.** People can start from their town or from the kind of help they need.
- **Unchecked numbers say so.** The site marks verified offices and tells callers to dial 911 if a number does not connect.
- **Every change is checked.** The pipeline runs unit-test, e2e-test, ui-test, and security-scan jobs.
