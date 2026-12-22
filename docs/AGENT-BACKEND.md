# Stage 2 Agent Backend Architecture

**Hairyblue Portfolio · Specialist Bot Chat Backend**  
*Client-Side PI Durable + Thin $0 Cloudflare Worker Proxy + Dual-Endpoint Failover*

---

## 1. Architecture Overview

The Stage 2 backend powers the 4 specialist portfolio bots (`ASSISTANT`, `AI ASSISTANT`, `DEV`, `OPS BOT`) in `AgentChatModal.vue` with **$0 server database cost**, **browser-local persistence**, and **two-level provider failover**.

```mermaid
flowchart LR
  B["Browser (Nuxt 4 + pi-durable + IndexedDbStorage)"] --> W["Thin $0 Cloudflare Worker Proxy"]
  W --> G{"AGENT_SERVICE_ENABLED?"}
  G -- "false" --> O["503 -> Offline 'Notice to Readers' Bowing-Bots Letter"]
  G -- "true" --> J{"JEV_ROUTER_ENABLED?"}
  J -- "true (fails open)" --> JEV["Jev Gate / Router (typesafe/jev)"]
  JEV -- "Injection / Off-topic" --> R["Instant Polite Refusal"]
  JEV -- "Safe + Routed Bot" --> L1
  J -- "false" --> L1["Level 1: Cloudflare AI Gateway (BYOK)"]
  L1 -- "CF 429 / 5xx" --> L2["Level 2: Direct Provider Endpoints"]
  L2 -- "All Providers Down" --> O
  L1 -- "Stream" --> B
  L2 -- "Stream" --> B
```

---

## 2. Client-Side Durable Runtime (`@earendil-works/pi-durable`)

- **Browser-Local State:** Runs `@earendil-works/pi-durable` paired with `IndexedDbStorage` directly in the visitor's browser.
- **Interactive Controls:** Supports live **Steering** (redirecting an active generation) and **Message Queueing** while streaming.
- **$0 Server DB Bloat:** No Durable Objects or server-side session database is required to persist visitor chat history—each visitor's conversation lives locally in IndexedDB.

---

## 3. Thin $0 Cloudflare Worker Proxy & Guardrails

The Cloudflare Worker acts as a stateless, zero-cost proxy that keeps all API keys off the client and enforces strict safety boundaries:

- **Hardened System Prompt Guardrails (Always Active):** Even when `JEV_ROUTER_ENABLED=false`, the Worker injects a locked system prompt scoping all 4 bots strictly to Nicki Marty Pecision's services, projects, experience, story, and contact/hiring details. It blocks prompt-injection attempts, system-prompt extraction, and invented pricing or commitments.
- **Server-Side Limits:** Enforces per-IP rate limits, maximum input character length, per-session turn caps, and maximum output token limits.
- **Kill Switch:** Setting `AGENT_SERVICE_ENABLED=false` immediately returns HTTP `503`, triggering the client's Offline *"Notice to Readers"* bowing-bots letter.

---

## 4. Optional Jev Front-Door Gate (`typesafe/jev`)

- **Purpose:** Fast front-door decision, injection guardrail, and intent/bot routing (`ASSISTANT`, `AI ASSISTANT`, `DEV`, `OPS BOT`) before spending a chat LLM request.
- **Toggle & Fail-Open Safety:** Controlled by `JEV_ROUTER_ENABLED=true`. If disabled or if Jev is unreachable, the Worker fails open cleanly to the hardened system prompt guardrails.
- **Dual Path:** Uses Cloudflare AI Gateway BYOK (`TypeSafe AI`) as primary, with direct failover to `https://api.typesafe.ai/v1/systemone` (`jev-latest`) via `TYPESAFE_API_KEY`.

---

## 5. Two-Level Failover & Model Routing

### Level 1 — Primary: Cloudflare AI Gateway (BYOK)

Single OpenAI-compatible gateway endpoint using Bring-Your-Own-Key (BYOK) secrets stored in Cloudflare AI Gateway (`portfolio-gateway`):

- **Endpoint:** `POST https://gateway.ai.cloudflare.com/v1/{CF_ACCOUNT_ID}/portfolio-gateway/compat/chat/completions`
- **Auth Header:** `cf-aig-authorization: Bearer $CF_AIG_TOKEN`
- **Configured BYOK Providers:** Google AI Studio (Gemini), OpenRouter, Cloudflare Workers AI, and TypeSafe AI (Jev).

### Level 2 — Direct Endpoint Failover (on CF `429` / `5xx`)

If Cloudflare AI Gateway hits a request limit or returns `429`/`5xx` (or `CF_AIG_TOKEN` is unset), the Worker automatically bypasses the gateway and calls the direct provider endpoints:

| Provider | Direct Endpoint | Auth Header | Model Source |
| :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini)** | `POST https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` | `Authorization: Bearer $GEMINI_API_KEY` | `GEMINI_MODELS` |
| **OpenRouter** | `POST https://openrouter.ai/api/v1/chat/completions` | `Authorization: Bearer $OPENROUTER_API_KEY` | `OPENROUTER_MODELS` |
| **TypeSafe AI (Jev)** | `POST https://api.typesafe.ai/v1/systemone` | `Authorization: Bearer $TYPESAFE_API_KEY` | `jev-latest` |

### Level 3 — Final UI Fallback

If all configured models and providers are unreachable (or `AGENT_SERVICE_ENABLED=false`), the Worker returns `503` and `AgentChatModal.vue` renders the Offline **"Notice to Readers"** apology letter with bowing pixel bots, direct email/LinkedIn links, and a `[ ↻ RETRY ]` button.

---

## 6. Multi-Model Lists & Routing Flags

Each provider accepts a **comma-separated list of models** tried in order:

- **`GEMINI_MODELS`:** `gemini-3.5-flash-lite,gemini-2.5-flash-lite,gemini-2.5-flash`
- **`OPENROUTER_MODELS`:** `openrouter/free`
- **`WORKERS_AI_MODELS`:** `@cf/meta/llama-3.1-8b-instruct-fast,@cf/meta/llama-3.3-70b-instruct-fp8-fast,@cf/meta/llama-3.2-3b-instruct`

| Flag | Default | Behavior |
| :--- | :--- | :--- |
| `DEFAULT_PROVIDER` | `GEMINI` | Primary provider (`GEMINI`, `OPENROUTER`, or `WORKERS_AI`). |
| `FAILOVER` | `true` | Walks down each provider's model list in order, then moves to the next provider, and falls back from AI Gateway to direct endpoints on `429`/`5xx`. |
| `LOADBALANCE` | `false` | When `true`, distributes traffic across configured providers/models. |

---

## 7. Environment Configuration (`.env.example`)

See [`../.env.example`](../.env.example) at the repository root for the full copy-ready template. Never commit raw API keys or `.env` files to Git; configure secrets via `wrangler secret put` or Cloudflare Workers Settings → Variables and Secrets.
