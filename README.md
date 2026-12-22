# hairyblue.pages.dev

> Personal portfolio of **Nicki Marty Pecision** ([Hairyblue](https://github.com/HairyBlue)) — built with Nuxt 4 in a Newspaper Coffee + 1-Bit Pixel aesthetic, deployed to Cloudflare Pages.

[![Live Site](https://img.shields.io/badge/Live%20Site-hairyblue.pages.dev-1c1612?style=flat-square)](https://hairyblue.pages.dev)
[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxt.js&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)

---

## About

Personal portfolio and client desk for **Nicki Marty Pecision** (Mindanao, Philippines) — Tech Virtual Assistant, AI Workflow Assistant, and Web Developer.

- **Design System:** Newspaper Coffee + 1-Bit Pixel (`#f4efe6` graph-paper canvas, `#faf6ee` cream cards, `#1c1612` 2px borders & hard shadows, Silkscreen + Source Code Pro, **pure Vanilla CSS / zero Tailwind**).
- **Interactive Specialist Desk (Unified Desk):** 4 peeking pixel bots (`ASSISTANT`, `AI ASSISTANT`, `DEV`, `OPS BOT`) wired to a native `<dialog>` Unified Desk (`AgentChatModal.vue`) with a shared 4-bot thread, inline `@mentions` and bot-to-bot coordination, Modal / Sidebar / Fullscreen modes, edge/corner drag-to-resize, `■ STOP` + `[ ↻ CONTINUE ]` / `[ ↻ RETRY ]` durable state, and an Offline *"Notice to Readers"* bowing-bots fallback.

---

## Routes & Pages

| Route | Purpose |
| :--- | :--- |
| `/` | Centered `HI, I'M NICKI` hero, animated `WorkflowGraph.vue` (`[ ↻ REPLAY ]`), 12-col `HOW I CAN HELP` bento, Jeremy N. (*Chief Engineer at KBR, Inc.*) pull-quote strip, and dark espresso 4-panel angled manga bento (`WHY WORK WITH NICKI`). |
| `/services` | 4-panel angled manga bento (`TECH VIRTUAL ASSISTANT`, `AI & OPS ASSISTANT`, `VIRTUAL ASSISTANT`, `WEB & DEV SUPPORT`) with bot chat triggers and contact CTA. |
| `/projects` | 3-row slanted comic-strip bento (`ACON`, `AORG`, `E-BULLETIN PORTAL`, `DAVAO DEL SUR WEBSITE`, `CAMOTE UTILS`, `ACTIVITY TRACKER`) with native `<dialog>` `INSPECT >` modal. |
| `/story` | Filterable `DISPATCH ARCHIVE` (`ALL · STORIES · BLOG`), Fig. 1 portrait, verbatim Jeremy N. (*Chief Engineer at KBR, Inc.*) letter, `CAREER CHRONICLE` (`#experience`), and 4-column `TECHNICAL CLASSIFIEDS` (`#classifieds`). |
| `/story/[slug]` | Dedicated long-form dispatch reader (including Story 01 *From Ledgers to Pipelines*, Story 02 *Late to the Wave, Built My Own Bot*, and Story 03 *Chasing a Cleaner Bot Workflow / AORG*) with zoomable figure lightbox and 404 handling. |
| `/experience`, `/skills` | Clean redirects to `/story#experience` and `/story#classifieds`. |

---

## Stage 2 Agent Backend & Configuration (Live)

The live Stage 2 chat backend pairs browser-local `@earendil-works/pi-durable` + `IndexedDbStorage` (persisted thread state, message steering/queuing, and resumable `■ STOP` → `[ ↻ CONTINUE ]` / `[ ↻ RETRY ]` turns) with the Nitro `cloudflare-pages` `/api/agent/chat` endpoint (`server/api/agent/chat.post.ts`), optional Jev (`typesafe/jev`) front-door routing/guardrails, and multi-level failover (Cloudflare AI Gateway BYOK → Direct Gemini / OpenRouter / OpenCode endpoints → Offline bowing-bots letter).

- **Architecture & Failover Spec:** [`docs/AGENT-BACKEND.md`](./docs/AGENT-BACKEND.md)
- **Environment Template:** [`.env.example`](./.env.example)

---

## Documentation (`docs/`)

- **[`docs/README.md`](./docs/README.md)** — Master documentation index
- **[`docs/AGENT-BACKEND.md`](./docs/AGENT-BACKEND.md)** — Stage 2 Agent Backend architecture, endpoints, and failover
- **[`docs/origin-story/`](./docs/origin-story/README.md)** — Dispatches I–III (`story1.md`, `story2.md`, `story3.md`)
- **[`docs/featured-case-studies/`](./docs/featured-case-studies/README.md)** — Project deep dives (`acon.md`, `e-bulletin.md`, `camote-utils.md`, `activity-tracker.md`, `case-studies.md`)
- **[`docs/chronicle/`](./docs/chronicle/README.md)** — Career timeline and Jeremy N. endorsement
- **[`docs/classifieds/`](./docs/classifieds/README.md)** — Technical skills directory

---

## Build & Deployment

Use **`npm run build`** (not `npm run generate`, which is static-only and omits `dist/_worker.js` needed by `/api/agent/chat`). `npm run build` prerenders all static pages into `dist/` and bundles the `/api/agent/chat` Cloudflare Pages Function into `dist/_worker.js`.

```bash
# Production build (Nitro cloudflare-pages preset -> dist/ + dist/_worker.js)
npm run build

# Manual deploy via Wrangler CLI
npx wrangler pages deploy dist/ --project-name=hairyblue
```

- **Environment Variables & Secrets:** Attach the keys and flags from [`.env.example`](./.env.example) in Cloudflare Dashboard under **Workers & Pages → `hairyblue` → Settings → Variables and Secrets** (`GEMINI_API_KEY`, optional failover keys, and `AGENT_SERVICE_ENABLED=true`, `DEFAULT_PROVIDER=GEMINI`, `LOADBALANCE=false`, `FAILOVER=true`).

Live deployment: [hairyblue.pages.dev](https://hairyblue.pages.dev)

---

## License

© 2026 Nicki Marty Pecision. All rights reserved.
