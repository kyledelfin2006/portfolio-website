---
category: project
title: Tabang
description: A flood reporting and response application connecting residents, responders, and reviewers in Aklan.
homeSummary: Flood reporting and response for Aklan. [[6th]] of 25+ teams at UPV KomsaiHack 2026.
projectCategory: Flood reporting & response
stack: [TypeScript, Supabase, Vite, Git, REST APIs]
repository: https://github.com/kyledelfin2006/tabang-hackathon-project
certificatePath: certificates/tabang-komsaihack-2026.png
logo:
  path: images/tabang-logo.png
  alt: Tabang flood reporting and response logo
  width: 2000
  height: 2000
record: { form: slip, color: blue, title: Incident report }
order: 4
facts:
  - { value: 6th, label: of 25+ teams }
  - { value: "3", label: user roles }
flow:
  label: From report to resolution
  steps:
    - { title: Report, text: A resident reports a flood or asks for help }
    - { title: Claim, text: An approved responder takes the incident }
    - { title: Resolve, text: The responder marks it resolved }
---

## Key decisions

- **Claiming is not resolving.** Taking responsibility and finishing the work are separate steps.
- **Responders are vetted.** Reviewers approve applicants before they can respond.
