<template>
  <div class="home-page">
    <!-- 1. Centered Pixel Hero -->
    <section aria-labelledby="hero-heading" class="hb-container hero-section">
      <div class="hero-pills">
        <span class="hb-pill hb-pill-sand pill-tilt-1">TECH VA</span>
        <span class="hb-pill hb-pill-blush pill-tilt-2">AI ASSISTANT</span>
        <span class="hb-pill hb-pill-oat pill-tilt-3">DEV</span>
      </div>

      <div class="hero-box hb-card-thick">
        <span class="hb-eyebrow">HAIRYBLUE // OPS &amp; AI</span>
        <h1 id="hero-heading" class="hb-display hero-title">HI, I'M NICKI</h1>
      </div>

      <div class="hero-copy">
        <p class="hero-lead">
          Your hands-on Tech VA, AI Workflow Assistant &amp; Web Developer.
        </p>
        <p class="hero-sub hb-muted">
          I help founders and small teams automate repetitive ops, organize messy systems, and ship reliable web tools — without the agency overhead.
        </p>
      </div>

      <div class="hero-ctas">
        <NuxtLink to="/projects" class="hb-btn hb-btn-primary">
          VIEW WORK
        </NuxtLink>
        <a href="mailto:pecision.nickimarty@gmail.com" class="hb-btn hb-btn-sand">
          LET'S WORK TOGETHER
        </a>
      </div>

      <p class="hero-status hb-eyebrow">
        ● Available for remote work · Systems &amp; Automation · PH / Global
      </p>
    </section>

    <!-- 2. Branching Workflow Builder -->
    <WorkflowGraph />

    <!-- 3. Asymmetric Capy-Style Bento Grid ("HOW I CAN HELP") -->
    <section aria-labelledby="help-heading" class="hb-container bento-section">
      <div class="hb-section-header">
        <div class="hb-section-title-group">
          <img
            src="/images/bots/bot-assistant.png"
            alt=""
            aria-hidden="true"
            width="48"
            height="48"
            class="pixel-bot-img"
          >
          <div>
            <span class="hb-eyebrow">USE CASES · ASYMMETRIC BENTO</span>
            <h2 id="help-heading" class="hb-headline">HOW I CAN HELP</h2>
          </div>
        </div>

        <NuxtLink to="/services" class="hb-btn hb-btn-sand hb-btn-sm">
          ALL SERVICES &gt;
        </NuxtLink>
      </div>

      <div class="bento-grid">
        <!-- Row 1: 7 cols + 5 cols -->
        <article class="hb-card bento-card bento-span-7">
          <img
            src="/images/bots/bot-assistant.png"
            alt="Assistant Bot"
            width="52"
            height="52"
            class="pixel-bot-img bento-bot-corner"
          >
          <span class="hb-eyebrow">PRIMARY · ASSISTANT · NOTION + SOPS</span>
          <div class="mini-ui">
            <div class="mini-ui-bar">
              <span>NOTION_WORKSPACE.EXE</span>
              <span class="mini-badge">[SYNCED]</span>
            </div>
            <div class="mini-ui-body">
              <span>[x] Client onboarding SOPs</span>
              <span>[x] Weekly ops tracker &amp; docs</span>
              <span>[x] Clean Notion &amp; tool handoffs</span>
            </div>
          </div>
          <h3 class="hb-card-title">TECH VA &amp; SYSTEMS</h3>
          <p class="hb-muted">
            Organize messy workspaces, document repeatable SOPs, and keep your day-to-day tech tools running calmly.
          </p>
        </article>

        <article class="hb-card bento-card bento-span-5">
          <img
            src="/images/bots/bot-ai-assistant.png"
            alt="AI Assistant Bot"
            width="52"
            height="52"
            class="pixel-bot-img bento-bot-corner"
          >
          <span class="hb-eyebrow">PRIMARY · AI ASSISTANT</span>
          <div class="mini-ui">
            <div class="mini-ui-bar">
              <span>PROMPT_PIPELINE.FLOW</span>
              <span class="mini-badge">[AUTO]</span>
            </div>
            <div class="mini-pipeline">
              <span>INBOX</span> → <span>AI DRAFT</span> → <span>REVIEW</span> → <span>SENT</span>
            </div>
          </div>
          <h3 class="hb-card-title">AI WORKFLOW AUTOMATION</h3>
          <p class="hb-muted">
            Turn repetitive triage, research, and drafting into structured, human-checked AI pipelines.
          </p>
        </article>

        <!-- Row 2: 5 cols + 7 cols -->
        <article class="hb-card bento-card bento-span-5">
          <img
            src="/images/bots/bot-ops.png"
            alt="Ops Bot"
            width="52"
            height="52"
            class="pixel-bot-img bento-bot-corner"
          >
          <span class="hb-eyebrow">PRIMARY · OPS BOT</span>
          <div class="mini-ui">
            <div class="mini-ui-bar">
              <span>DAILY_OPS.TERM</span>
              <span class="mini-badge">[CALM]</span>
            </div>
            <div class="mini-status-row">
              <span>INBOX: 0</span>
              <span>CAL: SYNC</span>
              <span>TASKS: OK</span>
            </div>
          </div>
          <h3 class="hb-card-title">DAILY OPS &amp; ADMIN</h3>
          <p class="hb-muted">
            Inbox zero, calendar hygiene, follow-ups, and async status digests so nothing slips through the cracks.
          </p>
        </article>

        <article class="hb-card bento-card bento-span-7">
          <img
            src="/images/bots/bot-dev.png"
            alt="Dev Bot"
            width="52"
            height="52"
            class="pixel-bot-img bento-bot-corner"
          >
          <span class="hb-eyebrow">SECONDARY · DEV</span>
          <div class="mini-ui">
            <div class="mini-ui-bar">
              <span>PORTAL_DEPLOY.SH</span>
              <span class="mini-badge">[200 OK]</span>
            </div>
            <div class="mini-ui-body">
              <span>&gt; nuxt build &amp;&amp; cf-pages deploy</span>
              <span>&gt; shipped cleanly with zero regressions</span>
            </div>
          </div>
          <h3 class="hb-card-title">WEB &amp; DEV SUPPORT</h3>
          <p class="hb-muted">
            Hands-on Vue, Nuxt, TypeScript, and Laravel support when your team needs quick fixes, portals, or internal tools.
          </p>
        </article>

        <!-- Row 3: 4 + 4 + 4 compact strip -->
        <article class="hb-card bento-mini bento-span-4">
          <h3 class="hb-card-title">FAST TURNAROUND</h3>
          <p class="hb-muted">Clear daily progress without waiting on agency layers.</p>
        </article>
        <article class="hb-card bento-mini bento-span-4">
          <h3 class="hb-card-title">CLEAR DOCS &amp; SOPS</h3>
          <p class="hb-muted">Every system is documented so your team owns it cleanly.</p>
        </article>
        <article class="hb-card bento-mini bento-span-4">
          <h3 class="hb-card-title">ASYNC-FRIENDLY</h3>
          <p class="hb-muted">PH-based with smooth US &amp; EU remote overlap.</p>
        </article>
      </div>
    </section>

    <!-- 4. Letter to the Editor Pull-Quote Strip (Jeremy N.) -->
    <section aria-labelledby="letter-strip-heading" class="hb-container">
      <div class="hb-card-thick letter-strip">
        <div class="letter-strip-head">
          <span id="letter-strip-heading" class="hb-eyebrow">LETTER TO THE EDITOR · LINKEDIN RECOMMENDATION</span>
          <NuxtLink to="/story#letter" class="font-pixel letter-link">
            + READ FULL LETTER &gt;
          </NuxtLink>
        </div>
        <blockquote class="letter-pullquote">
          “I wholeheartedly recommend Nicky... He has been particularly good at asking meaningful clarifying questions while solving tedious problems independently, making him a joy to work with.”
        </blockquote>
        <p class="hb-eyebrow">
          — JEREMY N. · CHIEF ENGINEER AT KBR, INC. (FORMER SENIOR DEVELOPER &amp; DIRECT MANAGER)
        </p>
      </div>
    </section>

    <!-- 5. High-Contrast Dark Espresso Proof Band ("WHY WORK WITH NICKI") -->
    <section aria-labelledby="proof-heading" class="proof-band">
      <div class="hb-container proof-inner">
        <div class="proof-header">
          <div>
            <span class="proof-eyebrow">BUILT FOR CALMER TEAMS</span>
            <h2 id="proof-heading" class="proof-headline">WHY WORK WITH NICKI</h2>
          </div>
          <div class="proof-header-actions">
            <a
              href="/Nicki_Marty_Pecision_Resume.pdf"
              download="Nicki_Marty_Pecision_Resume.pdf"
              class="hb-btn hb-btn-card hb-btn-sm"
            >
              [ ↓ RESUME PDF ]
            </a>
            <NuxtLink to="/story" class="hb-btn hb-btn-sand hb-btn-sm">
              READ MY STORY &gt;
            </NuxtLink>
          </div>
        </div>

        <div class="proof-manga">
          <article class="proof-panel proof-panel-tl">
            <span class="proof-tag">01 // STEADY HANDS</span>
            <h3 class="hb-card-title">STEADY HANDS</h3>
            <p class="hb-muted">
              Quiet, predictable daily execution without constant micromanagement.
            </p>
          </article>

          <article class="proof-panel proof-panel-tr">
            <span class="proof-tag">02 // LESS BUSYWORK</span>
            <h3 class="hb-card-title">LESS BUSYWORK</h3>
            <p class="hb-muted">
              Practical automations that cut repetitive admin tasks from day one.
            </p>
          </article>

          <article class="proof-panel proof-panel-bl">
            <span class="proof-tag">03 // PLAIN ENGLISH</span>
            <h3 class="hb-card-title">PLAIN ENGLISH</h3>
            <p class="hb-muted">
              Every workflow, SOP, and handoff documented so your team stays in sync.
            </p>
          </article>

          <article class="proof-panel proof-panel-br">
            <span class="proof-tag">04 // SHIPS CODE TOO</span>
            <h3 class="hb-card-title">SHIPS CODE TOO</h3>
            <p class="hb-muted">
              Ops-first support backed by real software skills when tools need custom fixes.
            </p>
          </article>

          <div class="proof-speech-cluster" aria-hidden="true">
            <span class="speech-bubble speech-bubble-top">CALMER OPS...</span>
            <span class="speech-bubble speech-bubble-bottom">ZERO CHAOS!</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import WorkflowGraph from '~/components/WorkflowGraph.vue'

useHead({
  title: 'HAIRYBLUE — Nicki Marty Pecision | Tech VA, AI Assistant & Web Dev'
})
</script>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
}

/* Hero */
.hero-section {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
}

.hero-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

.pill-tilt-1 { transform: rotate(-3deg); }
.pill-tilt-2 { transform: rotate(2deg); }
.pill-tilt-3 { transform: rotate(-2deg); }

.hero-box {
  padding: 20px 36px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.hero-title {
  letter-spacing: 0.04em;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.hero-lead {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--hb-primary);
}

.hero-sub {
  margin: 0;
  max-width: 620px;
  font-size: 14px;
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  padding-top: 4px;
}

.hero-status {
  margin: 0;
}

/* Bento Grid */
.bento-section {
  display: flex;
  flex-direction: column;
  gap: var(--gutter-lg);
}

.bento-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .bento-grid {
    grid-template-columns: repeat(12, 1fr);
  }
  .bento-span-7 { grid-column: span 7; }
  .bento-span-5 { grid-column: span 5; }
  .bento-span-4 { grid-column: span 4; }
}

.bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bento-card p,
.bento-mini p {
  margin: 0;
}

.bento-mini {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
}

.bento-bot-corner {
  position: absolute;
  top: -22px;
  right: 16px;
  z-index: 5;
}

.mini-ui {
  background-color: var(--hb-surface);
  border: 2px solid var(--hb-outline);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
}

.mini-ui-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--hb-outline);
  padding-bottom: 4px;
  font-weight: 600;
  color: var(--hb-muted);
}

.mini-badge {
  background-color: var(--hb-pill-sand);
  color: var(--hb-primary);
  border: 1px solid var(--hb-outline);
  padding: 1px 5px;
  font-size: 11px;
}

.mini-ui-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.mini-pipeline,
.mini-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  font-weight: 600;
}

.mini-pipeline span,
.mini-status-row span {
  background-color: var(--hb-pill-oat);
  border: 1px solid var(--hb-outline);
  padding: 2px 6px;
  font-size: 11px;
}

/* Letter Pull-Quote */
.letter-strip {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.letter-strip-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 2px solid var(--hb-outline);
  padding-bottom: 8px;
}

.letter-link {
  font-size: 12px;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.letter-pullquote {
  margin: 0;
  font-size: 15px;
  font-style: italic;
  line-height: 1.65;
  color: var(--hb-primary);
}

/* Dark Espresso Proof Band */
.proof-band {
  background-color: var(--hb-primary);
  border-top: 3px solid var(--hb-outline);
  border-bottom: 3px solid var(--hb-outline);
  padding: 56px 0;
}

.proof-band :focus-visible {
  outline-color: var(--hb-on-primary);
}

.proof-inner {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.proof-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 2px solid rgba(230, 213, 184, 0.35);
  padding-bottom: 18px;
}

.proof-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.proof-eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--hb-pill-sand);
}

.proof-headline {
  font-family: var(--font-pixel);
  font-size: clamp(22px, 3vw, 30px);
  color: var(--hb-on-primary);
  margin: 4px 0 0;
}

.proof-manga {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.proof-panel {
  background-color: var(--hb-card);
  padding: 24px 26px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.proof-panel p {
  margin: 0;
  max-width: 340px;
}

.proof-tag {
  display: inline-block;
  background-color: var(--hb-pill-sand);
  border: 1.5px solid var(--hb-outline);
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--hb-primary);
}

.proof-speech-cluster {
  display: none;
}

.speech-bubble {
  display: inline-block;
  background-color: var(--hb-card);
  color: var(--hb-primary);
  border: 2px solid var(--hb-outline);
  border-radius: 999px;
  padding: 6px 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  box-shadow: 3px 3px 0 var(--hb-outline);
  white-space: nowrap;
}

.speech-bubble-top {
  transform: translateX(-14px);
  z-index: 2;
}

.speech-bubble-bottom {
  transform: translate(16px, -6px);
  z-index: 3;
}

@media (min-width: 768px) {
  .proof-manga {
    grid-template-columns: 1fr 1fr;
    gap: 0;
  }

  .proof-panel {
    min-height: 196px;
    padding: 28px 32px;
  }

  .proof-panel-tl {
    clip-path: polygon(0 0, 91% 0, 99% 93%, 0 99%);
    padding-right: 54px;
    padding-bottom: 38px;
  }

  .proof-panel-tr {
    clip-path: polygon(0 0, 100% 0, 100% 89%, 8% 93%);
    align-items: flex-end;
    text-align: right;
    padding-left: 54px;
    padding-bottom: 38px;
    margin-left: -24px;
  }

  .proof-panel-bl {
    clip-path: polygon(0 11%, 92% 7%, 100% 100%, 0 100%);
    padding-right: 54px;
    padding-top: 40px;
    margin-top: -12px;
  }

  .proof-panel-br {
    clip-path: polygon(1% 7%, 100% 1%, 100% 100%, 9% 100%);
    align-items: flex-end;
    text-align: right;
    padding-left: 54px;
    padding-top: 40px;
    margin-left: -24px;
    margin-top: -12px;
  }

  .proof-speech-cluster {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 50%;
    left: 47%;
    transform: translate(-50%, -50%);
    margin: 0;
    z-index: 10;
    pointer-events: none;
  }
}
</style>
