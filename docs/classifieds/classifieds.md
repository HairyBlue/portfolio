# Technical Classifieds & Skill Index
**Broadsheet Section: `[ CLASSIFIEDS ]`**  
*The Hairyblue Chronicle · Comprehensive Directory of Languages, Frameworks, Architecture & Tooling*  
*Curator: Nicki Marty Pecision · Mindanao, Philippines*

---

## Overview

The **Technical Classifieds & Skill Index** catalogs the languages, frameworks, runtime environments, storage engines, and DevOps tooling deployed across production applications, government web infrastructure, and agentic orchestration workflows.

## Live 4-Column Technical Classifieds (`/story#classifieds`)

The live application (`app/pages/story.vue`) presents a streamlined 4-column plain-text directory:

| OPS & TECH VA | AI & AUTOMATION | WEB & FRONTEND | BACKEND & INFRA |
|---|---|---|---|
| Notion Workspaces & SOPs | ACON Control Plane | Vue 3 & Nuxt 4 | Laravel & PHP |
| Inbox & Calendar Ops | AORG Templates | TypeScript & JavaScript | Node.js & REST APIs |
| Async Client Reporting | Prompt Pipelines | Semantic HTML & Vanilla CSS | MySQL & PostgreSQL |
| Documentation & Handoffs | OpenBot & Agent Workflows | Inertia.js & Filament | Docker & Bash Scripting |
| Process Audits | WSL2 Linux Tooling | Responsive & A11y | Cloudflare Pages & CI/CD |

*(Legacy tooling such as `jQuery` is omitted from the live 4-column directory and retained below for historical reference.)*

---

## Detailed Reference Index

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              PRODUCTION SKILLS DIRECTORY                               │
├───────────────────────────────┬───────────────────────────────┬────────────────────────┤
│ Category                      │ Featured Skills               │ Additional Tooling     │
├───────────────────────────────┼───────────────────────────────┼────────────────────────┤
│ 1. Programming Languages      │ TypeScript, JavaScript        │ PHP, Python, SQL, Bash │
│ 2. Frontend & Interactive UI  │ Vue.js, Nuxt                  │ React.js, Tailwind CSS │
│ 3. Backend & Databases        │ Laravel, Node.js, MySQL       │ Express, Filament, PG  │
│ 4. DevOps & Infrastructure    │ Docker                        │ Linux, Git, Gitea CI   │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Programming Languages

| Technology | Badge | Status | Context & Production Application |
|---|:---:|:---:|---|
| **TypeScript** | `[TS]` | **Featured** | Primary language for full-stack client/server engineering, utility packages ([Camote Utils](https://github.com/HairyBlue)), and typed web applications. |
| **JavaScript (ES6+)** | `[JS]` | **Featured** | Deep knowledge of asynchronous runtimes, Event Loop mechanics, DOM manipulation, and browser APIs. |
| **PHP (8.x)** | `[PHP]` | Active | Core language behind enterprise GovTech platforms, Laravel 11 services, and Filament back-office tooling. |
| **Python (3.x)** | `[PY]` | Active | Applied in computer vision pipelines (OpenCV, MediaPipe) and real-time socket communication for Mobile AR systems. |
| **SQL** | `[SQL]` | Active | Declarative relational data query optimization, complex joins, indexing strategies, and transactional consistency. |
| **HTML5 & CSS3** | `[HTML]` | Active | Semantic markup, accessible component structures, custom property CSS design systems, and responsive layouts. |
| **Bash** | `[SH]` | Active | Shell scripting for server provisioning, cron automation, automated database dumps, and CI/CD pipelines. |

---

## 2. Frontend & Interactive UI

| Framework / Tool | Badge | Status | Context & Production Application |
|---|:---:|:---:|---|
| **Vue.js (3.x)** | `[VUE]` | **Featured** | Composition API (`<script setup>`), reactive state management, Pinia, Inertia.js integrations, and custom SVG iconography. |
| **Nuxt (v3 & v4 nightly)** | `[NUXT]` | **Featured** | Server-Side Rendering (SSR), Static Site Generation (SSG), file-based routing, auto-imports, and Nitro engine tuning. |
| **React.js** | `[REACT]` | Active | Component hierarchy design, hooks, state lifecycle patterns, and client-side rendering. |
| **Tailwind CSS** | `[CSS]` | Active | Utility-first CSS engineering, responsive break-points, and administrative panel styling (Filament). |
| **jQuery** | `[JQ]` | Legacy (omitted on `/story#classifieds`) | Triage and maintenance of legacy institutional systems and third-party DOM widgets. |

---

## 3. Backend & Databases

| Framework / Engine | Badge | Status | Context & Production Application |
|---|:---:|:---:|---|
| **Laravel (10 & 11)** | `[LAR]` | **Featured** | Monolith and API engineering: Eloquent ORM, service providers, middleware, queues, authentication, and policy authorization. |
| **Node.js** | `[NODE]` | **Featured** | High-throughput asynchronous backends, microservices, custom ETL ingestion engines, and WebSocket gateways. |
| **MySQL / MariaDB** | `[SQL]` | **Featured** | Primary relational store for government portals and tracking systems; schema design, partitioning, composite indexes, and backups. |
| **Express.js** | `[EXP]` | Active | RESTful API routing, middleware chaining, JSON serialization, and request validation. |
| **Filament PHP** | `[FIL]` | Active | Rapid back-office admin engineering, custom resource tables, form builders, and RBAC permission models. |
| **REST APIs** | `[API]` | Active | Strict REST contract design, status codes, OpenAPI documentation, and rate-limiting. |
| **PostgreSQL** | `[PG]` | Active | Relational data persistence with advanced indexing and JSONB storage for freelance client systems. |

---

## 4. DevOps, Tooling & Infrastructure

| Tool / Platform | Badge | Status | Context & Production Application |
|---|:---:|:---:|---|
| **Docker & Docker Compose**| `[DOC]` | **Featured** | Multi-container environment orchestration, local dev parity, and isolated service deployment. |
| **Git & GitHub Actions** | `[GIT]` | Active | Version control, branch strategies, worktrees, pull-request audits, automated testing, and release workflows. |
| **Linux (Ubuntu, Debian, WSL)** | `[LINUX]`| Active | Server hardening, systemd services, cron job scheduling, permission governance, and WSL development setups. |
| **Gitea CI/CD** | `[GITEA]`| Active | Deployment of self-hosted continuous integration runners to automate build and test pipelines on internal infrastructure. |
| **Figma & Excalidraw** | `[FIG]` | Active | Wireframing, low-fidelity and high-fidelity UI design, architecture diagrams, and typographic layout planning. |
| **Apache HTTP Server** | `[SRV]` | Active | Virtual host configurations, mod_rewrite optimization, SSL certificates, and asset routing. |

---

## 5. Architectural Paradigms & Core Disciplines

- **Vertical Slice Architecture:** Organizing codebases by domain features rather than horizontal technical layers, ensuring clean boundaries and maintainable expansion.
- **Agentic Engineering & Orchestration:** Authoring declarative memory files (`AGENTS.md`), multi-agent calibration (`ACON`, `herdr`), zero-token reactive waiting, and worktree isolation.
- **Data Pipeline Architecture (ETL):** Ingesting, cleaning, normalizing, and reconciling massive datasets with high throughput and data integrity guarantees.
- **Defensive Engineering & Zero-Overengineering:** Strict compliance with the 7-Rung Decision Ladder (YAGNI → Codebase Reuse → Stdlib → Native APIs → Zero New Dependencies → Inline Clarity → Minimum Working Diff).
- **Design Systems Craft:** Zero-slop bespoke aesthetic engineering using Vanilla CSS custom properties, warm coffee palettes (Latte, Mocha, Espresso, Cream), and typographic rhythm.

---

*Part of the Hairyblue Portfolio Documentation System. Corresponds to `/story#classifieds` in the broadsheet application (legacy `/skills` redirects here).*
