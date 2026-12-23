# Project Catalog

This document is the canonical source of truth for Kyle’s projects. Portfolio summaries and case studies should be derived from these entries. Add a project here before publishing it elsewhere, and record only capabilities, outcomes, and technologies that can be supported by the project or its repository.

## Ausan Poultry System

| Field | Value |
| --- | --- |
| Category | Stock, delivery, and finance management |
| Repository | <https://github.com/kyledelfin2006/ausan-poultry-system> |
| Client context | Ausan Agri Trading, a trading and ready-to-lay delivery business with Aklan and Antique branches |
| Technologies | Java 25, Spring Boot 4.2, React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, PostgreSQL 17, Flyway, Spring Security (JWT), Spring Data JPA, Docker, Docker Compose, JUnit 5, Testcontainers, ArchUnit, JaCoCo, OpenAPI, GitHub Actions |
| Status | All screens built; no public instance is deployed |

### Summary

The Ausan Poultry System is one shared record of stock, deliveries, and finance for Ausan Agri Trading. It replaces paper logs, notepads, and phone calls.

### Capabilities

- Per-branch stock from an append-only movement ledger, with weighted average cost and low-stock flags
- Paid deliveries that write stock, sale, cost of goods, and payment in one transaction
- Idempotent delivery creation, plus cancel, return, and refund
- Append-only finance ledger, period reports, dashboard, and CSV exports
- Owner and Assistant roles; cost and profit are hidden from assistants
- Audit trail of catalog, user, and price-override changes
- 637 passing tests in the December 23, 2026 `main` CI run: 319 unit, 206 PostgreSQL integration (213 run, 7 skipped), and 112 frontend

### Architecture and data

A modular monolith whose modules communicate only through public `*Api` interfaces, enforced by ArchUnit. Row locks, advisory locks, atomic statements, and constraints protect stock and money, with concurrency tests against real PostgreSQL. One Docker image serves the API and the React UI.

## Libro

| Field | Value |
| --- | --- |
| Category | Full-stack library management system |
| Repository | <https://github.com/kyledelfin2006/libro-library-system> |
| Technologies | Java, Spring Boot, React, TypeScript, PostgreSQL 18, Docker, Maven, Flyway, JUnit, JaCoCo, Docker Compose, Spring MVC, Spring Data JPA, Spring Security, Hibernate, SQL, Git, Mockito, Testcontainers, Postman, OpenAPI, Swagger, GitHub Actions, CI/CD |

### Summary

Libro is a full-stack library management system: a Spring Boot REST API with JWT security and PostgreSQL-backed loan tracking, and a React web UI.

### Capabilities

- Create, read, update, and delete books
- Search, pagination, and sorting
- Range filtering
- Genre analytics and collection statistics
- DTO-driven request validation
- JWT security
- PostgreSQL-backed loan tracking
- Centralized exception handling
- Versioned database migrations with Flyway
- 660 passing automated tests in the December 22, 2026 `main` CI run: 350 unit and MVC, 34 Testcontainers-backed PostgreSQL integration, and 276 UI
- Four roles: student, faculty, administrator (library assistant), and librarian
- 14-day loans, up to three active per borrower, with accruing overdue fines
- One record per physical copy; row locking and a unique index prevent double checkout
- Hibernate schema validation at startup
- Docker Compose environment with health-checked startup, persistent PostgreSQL storage, and environment-based credentials

### Architecture and data

Libro uses explicit DTOs at the API boundary, centralized handling for application failures, PostgreSQL for persistence, and versioned Flyway migrations for schema changes. Hibernate validates the schema at startup. Docker Compose containerizes the Spring Boot API and PostgreSQL with health-checked startup, persistent database storage, and environment-based credentials for reproducible local development.

## BetterAklan Hotlines

| Field | Value |
| --- | --- |
| Category | Emergency and public hotline directory |
| Website | <https://hotlines.betteraklan.org/>, part of <https://betteraklan.org/> |
| Repository | Private; do not link it |
| Technologies | TypeScript, React, GitHub Actions |
| Kyle's part | Developed the Hotlines section and built the GitHub Actions CI pipeline; BetterAklan itself is a team project |

### Summary

A directory of Aklan's major hotlines by agency and municipality, within the volunteer-run BetterAklan portal.

### Capabilities

- 501 phone numbers, 16 categories (datasets), and 17 municipalities, as stated on the site's About page (data updated November 10, 2026; read December 24, 2026)
- Browse by town or category, search offices, and tap a number to call
- Verified badge on checked offices; the site states that most numbers have not been checked yet
- CI with unit-test, e2e-test, and security-scan jobs

## Kofi

| Field | Value |
| --- | --- |
| Category | Point-of-sale and inventory management system for coffee shops |
| Repository | <https://github.com/kyledelfin2006/kofi-pos-and-inventory-system> |
| Technologies | Java, Maven, SQLite |

### Summary

Kofi is a Java-based point-of-sale and inventory management system for coffee shops.

### Capabilities

- Point-of-sale for coffee shops
- Inventory management for coffee shops
- SQLite database

### Architecture and data

Not yet recorded. Add verified details here before expanding the case study.

## Tabang

| Field | Value |
| --- | --- |
| Category | Flood reporting and response |
| Repository | <https://github.com/kyledelfin2006/tabang-hackathon-project> |
| Technologies | TypeScript, Supabase, Vite, Git, REST APIs |
| Event | UPV KomsaiHack 2026 |
| Result | Top 10 finalist among teams from across Western Visayas; 6th place among more than 25 teams |
| Certificate | `certificates/TABANG.RISKREADY.CERTIFICATE.png` (states Top 10 placement) |

### Summary

Tabang is a flood reporting and response application for Aklan. It coordinates incident reporting, requests for help, responder actions, and responder approval.

### Users and workflow

- Residents report flooding and request help.
- Responders claim incidents and mark them resolved.
- Reviewers approve applicants before they become responders.
- Claiming an incident and resolving it are separate steps.

### Context

Tabang was originally built for UPV KomsaiHack 2026. It secured a Top 10 spot among teams from across Western Visayas and placed sixth among more than 25 teams.

## FaceLog

| Field | Value |
| --- | --- |
| Category | Offline attendance desktop application |
| Repository | <https://github.com/DevGuild-ASU/FaceLog> |
| Technologies | Python, SQLite, webcam input, CSV |

### Summary

FaceLog is a local, offline desktop application for face-based attendance. It registers people from a webcam feed, recognizes them during an attendance session, and records each recognized person once per session.

### Capabilities

- Register a person from a webcam feed
- Start and manage an attendance session locally
- Prevent duplicate attendance records within a session
- Persist attendance records in SQLite
- Write one CSV export for each session

### Architecture and data

FaceLog is intentionally a small modular monolith. It runs as one Python desktop process and introduces internal modules only where they improve clarity and maintenance. It does not require a separately deployed service or network connection for its core workflow.

## Adding a project

Copy this structure and replace every placeholder. Omit fields that are not known rather than guessing.

```md
## Project name

| Field | Value |
| --- | --- |
| Category | Short project category |
| Repository | <https://example.com/repository> |
| Technologies | Technology list |
| Date or event | Include only when established |
| Result | Include only when established |

### Summary

What the project is, who it serves, and the problem it addresses.

### Capabilities

- Verified capability

### Architecture and data

Verified implementation decisions, storage, integrations, and deployment model.
```
