# The Hairyblue Portfolio Documentation System
**Central Documentation Hub · Portfolio Knowledge Base**  
*Hairyblue // Ops, AI & Web · Mindanao, Philippines*

---

## Overview

Welcome to the central documentation archive for the **Hairyblue Portfolio** of **Nicki Marty Pecision** ([@HairyBlue](https://github.com/HairyBlue)).

| Section / Topic | Documentation Path | Web Route |
| :--- | :--- | :--- |
| **Stage 2 Agent Backend** | [`docs/AGENT-BACKEND.md`](./AGENT-BACKEND.md) & [`.env.example`](../.env.example) | `AgentChatModal.vue` |
| **Featured Projects** | [`docs/featured-case-studies/`](./featured-case-studies/README.md) | `/projects` |
| **Origin Story & Dispatches** | [`docs/origin-story/`](./origin-story/README.md) | `/story`, `/story/[slug]` |
| **Career Chronicle** | [`docs/chronicle/`](./chronicle/README.md) | `/story#experience` *(legacy `/experience` redirects)* |
| **Technical Classifieds** | [`docs/classifieds/`](./classifieds/README.md) | `/story#classifieds` *(legacy `/skills` redirects)* |

---

## Directory Structure

```text
docs/
├── README.md                                 # Master documentation index (this file)
├── AGENT-BACKEND.md                          # Stage 2 Agent Backend architecture & failover
│
├── origin-story/                             # [ /story & /story/[slug] ]
│   ├── README.md                             # Editorial overview & dispatches guide
│   ├── story1.md                             # Dispatch I: From Ledgers to Pipelines
│   ├── story2.md                             # Dispatch II: Late to the Wave, Built My Own Bot
│   └── story3.md                             # Dispatch III: Chasing a Cleaner Bot Workflow (AORG)
│
├── featured-case-studies/                    # [ /projects ]
│   ├── README.md                             # Case studies index & summary
│   ├── case-studies.md                       # Complete consolidated case studies
│   ├── acon.md                               # Deep dive: ACON — Agent Control Plane
│   ├── aorg.md                               # Deep dive: AORG — Template Collection
│   ├── e-bulletin.md                         # Deep dive: E-Bulletin Portal (GovTech)
│   ├── davao-del-sur.md                      # Deep dive: Davao del Sur Website (Civic Web)
│   ├── camote-utils.md                       # Deep dive: Camote Utils (Open Source TS)
│   ├── activity-tracker.md                   # Deep dive: Activity Tracker (Institutional Analytics)
│   └── mobile-ar-anatomy.md                  # Archive: Mobile AR in Human Anatomy (omitted from grid)
│
├── chronicle/                                # [ /story#experience ]
│   ├── README.md                             # Career overview & credentials summary
│   └── chronicle.md                          # Full career timeline, roles, and Jeremy N. letter
│
└── classifieds/                              # [ /story#classifieds ]
    ├── README.md                             # Skills taxonomy overview
    └── classifieds.md                        # Exhaustive directory of skills, tools, and paradigms
```

---

## Section Summaries & Quick Navigation

### 1. [Stage 2 Agent Backend Architecture](./AGENT-BACKEND.md)
*Configuration Template: [`.env.example`](../.env.example)*

Documents the planned Stage 2 chat backend:
- Client-side `@earendil-works/pi-durable` + `IndexedDbStorage` (Steering, Queueing, $0 server DB bloat)
- Thin $0 Cloudflare Worker proxy with hardened system prompt guardrails and server-side limits
- Optional Jev (`typesafe/jev`) front-door decision/routing/guardrail gate (`JEV_ROUTER_ENABLED=true`, fails open)
- Two-level failover: Cloudflare AI Gateway (BYOK) → Direct Provider Endpoints (Gemini, OpenRouter, TypeSafe AI) → Offline *"Notice to Readers"* bowing-bots letter (`503`)

---

### 2. [Featured Case Studies](./featured-case-studies/README.md)
*Application Route: `/projects` (3-row slanted comic-strip bento + `<dialog>` INSPECT modal)*

- **[`acon.md`](./featured-case-studies/acon.md):** ACON — Multi-agent control plane and zero-execution command bridge.
- **[`aorg.md`](./featured-case-studies/aorg.md):** AORG — Reusable workflow and project templates extracted from real-world builds.
- **[`e-bulletin.md`](./featured-case-studies/e-bulletin.md):** Official provincial information gateway for the Province of Davao del Sur ([ebulletin.davaodelsur.gov.ph](https://ebulletin.davaodelsur.gov.ph)).
- **[`davao-del-sur.md`](./featured-case-studies/davao-del-sur.md):** Official provincial web presence for public information and citizen services.
- **[`camote-utils.md`](./featured-case-studies/camote-utils.md):** Zero-dependency TypeScript primitives for URL query serialization and HTML sanitization.
- **[`activity-tracker.md`](./featured-case-studies/activity-tracker.md):** Institutional student engagement tracker with automated nightly gzip database backups.
- **[`mobile-ar-anatomy.md`](./featured-case-studies/mobile-ar-anatomy.md):** Archive deep dive (omitted from main `/projects` grid).
- **[`case-studies.md`](./featured-case-studies/case-studies.md):** Complete consolidated edition.

---

### 3. [Origin Story & Editorial Dispatches](./origin-story/README.md)
*Application Routes: `/story` & `/story/[slug]`*

- **[`story1.md`](./origin-story/story1.md):** *Dispatch I: From Ledgers to Pipelines* — The 2021 pivot from Management Accounting to Computer Science.
- **[`story2.md`](./origin-story/story2.md):** *Dispatch II: Late to the Wave, Built My Own Bot* — Building ACON and AORG on a single subscription.
- **[`story3.md`](./origin-story/story3.md):** *Dispatch III: Chasing a Cleaner Bot Workflow* — Google ToS bans, WSL2 Ubuntu, 11 tool tests, adopting OpenBot, and building AORG.

---

### 4. [The Career Chronicle](./chronicle/README.md)
*Application Route: `/story#experience` (legacy `/experience` redirects here)*

- **[`chronicle.md`](./chronicle/chronicle.md):**
  - **OPG-PICTO (Davao del Sur):** Information System Developer (Feb 2026 – Present)
  - **Webugo (Germany):** Web Developer (Jan 2026)
  - **Odds Pulse (USA):** Full Stack Developer (Dec 2023 – Nov 2025)
  - **Cor Jesu College ICT Office:** Software Developer Intern (Jul 2024 – Aug 2024)
  - **Manager Endorsement:** Verbatim LinkedIn recommendation from **Jeremy N.**, Chief Engineer at KBR, Inc. (Former Senior Developer & Direct Manager).

---

### 5. [Technical Classifieds & Skill Index](./classifieds/README.md)
*Application Route: `/story#classifieds` (legacy `/skills` redirects here)*

- **[`classifieds.md`](./classifieds/classifieds.md):** Full technical directory covering Ops & Tech VA, AI & Automation, Web & Frontend, and Backend & Infrastructure.

---

## Application Architecture Reference

- **Framework:** Nuxt 4 with Vue 3 and TypeScript
- **Design System:** Newspaper Coffee + 1-Bit Pixel palette (`app/assets/css/main.css`, pure Vanilla CSS, zero Tailwind)
- **Pages:** `/`, `/services`, `/projects`, `/story`, `/story/[slug]` (plus legacy `/experience` and `/skills` redirects)
- **Hosting Target:** Cloudflare Pages with Nitro preset `cloudflare-pages`
