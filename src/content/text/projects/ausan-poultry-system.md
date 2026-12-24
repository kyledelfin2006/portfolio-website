---
category: project
title: Ausan Poultry System
shortTitle: Ausan
description: Stock, deliveries, and finance in one shared record for a two-branch poultry supplier.
homeSummary: One shared record of stock, deliveries, and money for a two-branch poultry supplier.
projectCategory: Stock, delivery & finance
stack: [Java 25, Spring Boot, React, TypeScript, PostgreSQL 17, Docker, Flyway, Spring Security, Spring Data JPA, Spring MVC, Hibernate, REST APIs, SQL, TanStack Query, JUnit 5, Testcontainers, JaCoCo, OpenAPI, GitHub Actions, CI/CD, Maven, Docker Compose, Git, Tailwind CSS, ArchUnit]
repository: https://github.com/kyledelfin2006/ausan-poultry-system
client: { name: Ausan Agri Trading, url: https://www.facebook.com/ausanfarm }
logo: { path: images/ausan-logo.webp, alt: Ausan Poultry System logo, width: 512, height: 512 }
record: { form: ledger, color: red, title: Delivery ledger }
order: 0
featured: true
facts:
  - { value: "534+", label: tests passing in CI }
  - { value: "2", label: "branches, one record" }
  - { value: "1", label: transaction per sale }
screens:
  - { path: images/screens/ausan-dashboard.webp, caption: Dashboard, alt: "Ausan dashboard with a sales and collections chart, items needing attention, and delivery status.", width: 1280, height: 800 }
  - { path: images/screens/ausan-new-delivery.webp, caption: New delivery, alt: "Create delivery screen with a branch chosen, one Small package added, and the total to collect.", width: 1280, height: 800 }
  - { path: images/screens/ausan-stock.webp, caption: Stock by branch, alt: "Stock table showing quantities at the Aklan and Antique branches with one low-stock alert.", width: 1280, height: 800 }
  - { path: images/screens/ausan-delivery.webp, caption: Delivery record, alt: "A completed delivery with its items, timeline, cost, and profit.", width: 1280, height: 800 }
  - { path: images/screens/ausan-reports.webp, caption: Reports, alt: "Monthly report with sales, collections, cash movement, and profit.", width: 1280, height: 800 }
screensNote: Screens show demo data.
flow:
  label: One sale, one transaction
  steps:
    - { title: Order, text: Pick a branch and packages }
    - { title: Stock out, text: Contents leave the branch }
    - { title: Ledger, text: "Sale, cost, and payment" }
    - { title: Saved, text: "All of it, or none of it" }
---

## The problem

Ausan Agri Trading kept stock, deliveries, and money in paper logs, notepads, and phone calls. Staff could not easily verify stock or trace a delivery.

## Key decisions

- **History is never edited.** Stock and finance are append-only ledgers; mistakes are fixed with new entries.
- **Retries are safe.** An idempotency key stops a dropped connection from creating a second delivery.
- **Overlapping requests stay correct.** Database locks and constraints guard stock and money, proven by race tests on real PostgreSQL.
- **Modules stay separate.** They talk only through public interfaces, and ArchUnit fails the build if that breaks.
- **Costs stay private.** Owners see cost and profit; assistants do not.
