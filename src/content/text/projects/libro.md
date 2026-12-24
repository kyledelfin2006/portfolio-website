---
category: project
title: Libro
description: "A full-stack library system: catalog, loans, fines, and staff tools."
homeSummary: "A full-stack library system: catalog, loans, fines, and staff tools."
projectCategory: Library management
stack: [Java 25, Spring Boot, React, TypeScript, PostgreSQL 18, Docker, Flyway, Spring Security, Spring Data JPA, Spring MVC, Hibernate, REST APIs, SQL, TanStack Query, JUnit 5, Testcontainers, JaCoCo, OpenAPI, GitHub Actions, CI/CD, Maven, Docker Compose, Git, Mockito, Postman, Swagger]
repository: https://github.com/kyledelfin2006/libro-library-system
logo:
  path: images/libro-logo.jpeg
  alt: Libro library system logo
  width: 1349
  height: 1166
record: { form: card, color: green, title: Borrowing card }
order: 1
featured: true
facts:
  - { value: "540+", label: tests passing in CI }
  - { value: "4", label: user roles }
  - { value: "15+", label: API endpoints }
screens:
  - { path: images/screens/libro-dashboard.webp, caption: Staff dashboard, alt: "Libro staff dashboard with loan totals, overdue loans, and collection charts.", width: 1280, height: 800 }
  - { path: images/screens/libro-catalog.webp, caption: Catalog, alt: "Libro catalog grid with search, filters, and availability labels.", width: 1280, height: 800 }
  - { path: images/screens/libro-book.webp, caption: Borrow a copy, alt: "Book detail page with copy status, a borrow button, and loan slots.", width: 1280, height: 800 }
  - { path: images/screens/libro-loans.webp, caption: Overdue loans, alt: "Staff loan list filtered to overdue loans with accruing fines.", width: 1280, height: 800 }
  - { path: images/screens/libro-audit.webp, caption: Audit log, alt: "Audit log listing recent account and catalog events.", width: 1280, height: 800 }
screensNote: Screens show demo data.
flow:
  label: A loan, start to finish
  steps:
    - { title: Find, text: "Search, filter, and sort" }
    - { title: Borrow, text: "14 days, three loans at most" }
    - { title: Track, text: Overdue loans accrue fines }
    - { title: Return, text: The copy is available again }
---

## The problem

A library needs to know where each physical copy is, who has it, and when it is due. Libro tracks one record per copy, so loan history stays accurate.

## Key decisions

- **One copy, one borrower.** Row locks and a unique index stop two people from checking out the same copy.
- **Migrations own the schema.** Flyway changes it, and Hibernate validates it at startup.
- **Errors look the same everywhere.** DTO validation and central exception handling give one error format.
- **Real database tests.** Testcontainers runs integration tests against PostgreSQL.
