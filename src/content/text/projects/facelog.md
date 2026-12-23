---
category: project
title: FaceLog
description: Face-based attendance on the desktop, fully offline.
homeSummary: Face-based attendance on the desktop, fully offline.
projectCategory: Offline attendance
stack: [Python, OpenCV, SQLite, Webcam, CSV]
repository: https://github.com/DevGuild-ASU/FaceLog
record: { form: sheet, title: Attendance sheet }
order: 5
flow:
  label: One attendance session
  steps:
    - { title: Register, text: Add a person from the webcam }
    - { title: Recognize, text: Match faces during a session }
    - { title: Record, text: Mark each person once }
    - { title: Export, text: Write one CSV per session }
---

## Key decisions

- **No repeat check-ins.** A person seen in many frames is still recorded once per session.
- **One process.** A small modular monolith with SQLite needs no server or network.
