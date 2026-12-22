<template>
  <section ref="sectionRef" aria-labelledby="workflow-heading" class="hb-container wf-section">
    <div class="hb-section-header">
      <div class="hb-section-title-group">
        <img
          src="/images/bots/bot-ai-assistant.png"
          alt=""
          aria-hidden="true"
          width="48"
          height="48"
          class="pixel-bot-img"
        >
        <div>
          <span class="hb-eyebrow">WORKFLOW BUILDER · CLIENT LOOP</span>
          <h2 id="workflow-heading" class="hb-headline">HOW I WORK</h2>
        </div>
      </div>

      <button
        type="button"
        class="hb-btn hb-btn-card hb-btn-sm"
        @click="replaySequence"
      >
        [ ↻ REPLAY ]
      </button>
    </div>

    <div class="wf-canvas hb-card-thick">
      <div class="wf-halftone-tl hb-halftone" aria-hidden="true" />
      <div class="wf-halftone-tr hb-halftone" aria-hidden="true" />

      <div class="wf-grid">
        <!-- NODE 01: INTAKE & PLAN -->
        <article
          class="wf-node"
          :class="{ 'is-visible': activeStep >= 1, 'is-active': activeStep === 1 }"
        >
          <div class="wf-node-head">
            <span class="wf-num">01</span>
            <img
              src="/images/bots/bot-ai-assistant.png"
              alt="AI Assistant Bot"
              width="34"
              height="34"
              class="pixel-bot-img"
            >
          </div>
          <h3 class="wf-node-title">01. INTAKE &amp; PLAN</h3>
          <span class="wf-role">(AI ASSISTANT)</span>
          <div class="wf-brief-box">
            "Organize ops &amp; ship Q2 updates"
          </div>
          <ul class="wf-checklist">
            <li>&gt; Audit Notion SOPs</li>
            <li>&gt; Wire AI triage</li>
            <li>&gt; Patch site &amp; deploy</li>
          </ul>
        </article>

        <!-- CONNECTOR 1 -> BRANCHES -->
        <div class="wf-connector" :class="{ 'is-drawn': activeStep >= 2 }" aria-hidden="true">
          <span class="wf-line" />
          <span class="wf-arrow">→</span>
        </div>

        <!-- PARALLEL BRANCHES: 2A, 2B, 2C -->
        <div class="wf-branches">
          <article
            class="wf-node wf-branch-card"
            :class="{
              'is-visible': activeStep >= 2,
              'is-active': activeStep === 2 || showReviseLoop
            }"
          >
            <div class="wf-branch-top">
              <div>
                <h3 class="wf-node-title">2A. OPS &amp; SYSTEMS</h3>
                <span class="wf-role">(Assistant)</span>
              </div>
              <img
                src="/images/bots/bot-assistant.png"
                alt="Assistant Bot"
                width="30"
                height="30"
                class="pixel-bot-img"
              >
            </div>
            <div class="wf-branch-foot">
              <span class="hb-muted">Notion SOPs &amp; Inbox</span>
              <span class="wf-status-pill" :class="{ 'is-done': activeStep >= 2 }">[SYNCED]</span>
            </div>
          </article>

          <article
            class="wf-node wf-branch-card"
            :class="{ 'is-visible': activeStep >= 3, 'is-active': activeStep === 3 }"
          >
            <div class="wf-branch-top">
              <div>
                <h3 class="wf-node-title">2B. AI AUTOMATION</h3>
                <span class="wf-role">(AI Assistant)</span>
              </div>
              <img
                src="/images/bots/bot-ai-assistant.png"
                alt="AI Assistant Bot"
                width="30"
                height="30"
                class="pixel-bot-img"
              >
            </div>
            <div class="wf-branch-foot">
              <span class="hb-muted">Prompt &amp; Auto Pipelines</span>
              <span class="wf-status-pill" :class="{ 'is-done': activeStep >= 3 }">[AUTO]</span>
            </div>
          </article>

          <article
            class="wf-node wf-branch-card"
            :class="{ 'is-visible': activeStep >= 4, 'is-active': activeStep === 4 }"
          >
            <div class="wf-branch-top">
              <div>
                <h3 class="wf-node-title">2C. WEB / DEV</h3>
                <span class="wf-role">(Dev Bot)</span>
              </div>
              <img
                src="/images/bots/bot-dev.png"
                alt="Dev Bot"
                width="30"
                height="30"
                class="pixel-bot-img"
              >
            </div>
            <div class="wf-branch-foot">
              <span class="hb-muted">Fixes &amp; Site Deploys</span>
              <span class="wf-status-pill" :class="{ 'is-done': activeStep >= 4 }">[200 OK]</span>
            </div>
          </article>
        </div>

        <!-- CONNECTOR BRANCHES -> GATE -->
        <div class="wf-connector" :class="{ 'is-drawn': activeStep >= 5 }" aria-hidden="true">
          <span class="wf-line" />
          <span class="wf-arrow">→</span>
        </div>

        <!-- NODE 03: APPROVAL GATE -->
        <article
          class="wf-node wf-gate"
          :class="{ 'is-visible': activeStep >= 5, 'is-active': activeStep === 5 }"
        >
          <span class="wf-gate-tag">GATE</span>
          <h3 class="wf-node-title">03. APPROVED?</h3>
          <div class="wf-gate-actions">
            <span class="wf-gate-yes" :class="{ 'is-lit': activeStep >= 5 && !showReviseLoop }">YES</span>
            <button
              type="button"
              class="wf-gate-no"
              :aria-pressed="showReviseLoop"
              @mouseenter="showReviseLoop = true"
              @mouseleave="!isRevising && (showReviseLoop = false)"
              @click="runReviseLoop"
            >
              NO (REVISE)
            </button>
          </div>
        </article>

        <!-- CONNECTOR GATE -> DELIVER -->
        <div class="wf-connector" :class="{ 'is-drawn': activeStep >= 6 }" aria-hidden="true">
          <span class="wf-yes-badge">YES</span>
          <span class="wf-arrow">→</span>
        </div>

        <!-- NODE 04: DELIVER & DOCS -->
        <article
          class="wf-node wf-deliver"
          :class="{ 'is-visible': activeStep >= 6, 'is-active': activeStep === 6 }"
        >
          <div class="wf-node-head">
            <span class="wf-num">04</span>
            <img
              src="/images/bots/bot-ops.png"
              alt="Ops Bot"
              width="34"
              height="34"
              class="pixel-bot-img"
            >
          </div>
          <h3 class="wf-node-title">04. DELIVER &amp; DOCS</h3>
          <span class="wf-role">Ready to ship · Ops Bot</span>
          <div class="wf-ship-wrap">
            <button type="button" class="wf-ship-btn" @click="openChat('ops')">
              [ SHIP &amp; HAND OFF ]
            </button>
            <span class="wf-sfx" :class="{ 'is-clicked': activeStep >= 6 }">SFX: CLICK</span>
          </div>
        </article>
      </div>

      <!-- Revision Loop Strip -->
      <div class="wf-revise-strip" :class="{ 'is-highlighted': showReviseLoop }">
        <span class="wf-revise-pill">NO (REVISE) ↺ 2A. OPS &amp; SYSTEMS</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useAgentChat } from '~/composables/useAgentChat'

const { openChat } = useAgentChat()
const sectionRef = ref<HTMLElement | null>(null)
const activeStep = ref(0)
const showReviseLoop = ref(false)
const isRevising = ref(false)

let observer: IntersectionObserver | null = null
let timers: ReturnType<typeof setTimeout>[] = []
let hasPlayedOnce = false

function clearTimers() {
  timers.forEach((t) => clearTimeout(t))
  timers = []
}

function runSequence() {
  clearTimers()
  isRevising.value = false
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    activeStep.value = 6
    return
  }

  activeStep.value = 0
  const delays = [80, 460, 720, 980, 1380, 1820]
  delays.forEach((ms, idx) => {
    timers.push(
      setTimeout(() => {
        activeStep.value = idx + 1
      }, ms)
    )
  })
}

function runReviseLoop() {
  clearTimers()
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    showReviseLoop.value = true
    activeStep.value = 6
    timers.push(
      setTimeout(() => {
        showReviseLoop.value = false
      }, 900)
    )
    return
  }

  isRevising.value = true
  showReviseLoop.value = true
  activeStep.value = 1

  const steps: Array<{ ms: number; step: number; keepLoop?: boolean }> = [
    { ms: 260, step: 2, keepLoop: true },
    { ms: 680, step: 3, keepLoop: false },
    { ms: 1020, step: 4, keepLoop: false },
    { ms: 1420, step: 5, keepLoop: false },
    { ms: 1860, step: 6, keepLoop: false }
  ]

  steps.forEach(({ ms, step, keepLoop }, idx) => {
    timers.push(
      setTimeout(() => {
        activeStep.value = step
        if (!keepLoop) showReviseLoop.value = false
        if (idx === steps.length - 1) isRevising.value = false
      }, ms)
    )
  })
}

function replaySequence() {
  showReviseLoop.value = false
  isRevising.value = false
  runSequence()
}

onMounted(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    activeStep.value = 6
    hasPlayedOnce = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (entry && entry.isIntersecting && !hasPlayedOnce) {
        hasPlayedOnce = true
        runSequence()
        observer?.disconnect()
      }
    },
    { threshold: 0.1 }
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})

onBeforeUnmount(() => {
  clearTimers()
  observer?.disconnect()
})
</script>

<style scoped>
.wf-section {
  display: flex;
  flex-direction: column;
  gap: var(--gutter-lg);
}

.wf-canvas {
  position: relative;
  overflow: hidden;
  padding: 24px 16px;
}

@media (min-width: 768px) {
  .wf-canvas {
    padding: 32px 24px;
  }
}

.wf-halftone-tl,
.wf-halftone-tr {
  position: absolute;
  width: 110px;
  height: 110px;
  pointer-events: none;
  opacity: 0.65;
}

.wf-halftone-tl {
  bottom: 0;
  left: 0;
}

.wf-halftone-tr {
  top: 0;
  right: 0;
}

.wf-grid {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
}

@media (min-width: 1024px) {
  .wf-grid {
    display: grid;
    grid-template-columns: 1.15fr auto 1.35fr auto 0.85fr auto 1.05fr;
    align-items: center;
    gap: 8px;
  }
}

.wf-node {
  background-color: var(--hb-card);
  border: 2px solid var(--hb-outline);
  box-shadow: var(--shadow-pixel-sm);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: 0.28;
  transform: translateY(8px);
  transition: opacity 260ms ease-out, transform 260ms ease-out, box-shadow 180ms ease-out, background-color 180ms ease-out;
}

.wf-node.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.wf-node.is-active {
  background-color: var(--hb-pill-sand);
  box-shadow: var(--shadow-pixel);
}

.wf-node-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.wf-num {
  font-family: var(--font-pixel);
  font-size: 11px;
  background-color: var(--hb-pill-oat);
  border: 1.5px solid var(--hb-outline);
  padding: 2px 6px;
}

.wf-node-title {
  font-family: var(--font-pixel);
  font-size: 13px;
  line-height: 1.3;
  margin: 0;
}

.wf-role {
  font-size: 11px;
  color: var(--hb-muted);
  text-transform: uppercase;
}

.wf-brief-box {
  background-color: var(--hb-surface);
  border: 1.5px solid var(--hb-outline);
  padding: 6px 8px;
  font-size: 12px;
  font-style: italic;
}

.wf-checklist {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 12px;
  color: var(--hb-muted);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wf-branches {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wf-branch-card {
  padding: 10px 12px;
}

.wf-branch-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.wf-branch-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-top: 1px solid var(--hb-outline-subtle);
  padding-top: 6px;
  font-size: 11px;
}

.wf-status-pill {
  font-family: var(--font-pixel);
  font-size: 10px;
  padding: 2px 5px;
  border: 1.5px solid var(--hb-outline);
  background-color: var(--hb-surface);
}

.wf-status-pill.is-done {
  background-color: var(--hb-pill-sand);
}

.wf-gate {
  background-color: var(--hb-pill-oat);
  text-align: center;
  align-items: center;
  padding: 16px 12px;
}

.wf-gate-tag {
  font-family: var(--font-pixel);
  font-size: 10px;
  border: 1.5px solid var(--hb-outline);
  background-color: var(--hb-card);
  padding: 2px 6px;
}

.wf-gate-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
}

.wf-gate-yes {
  font-family: var(--font-pixel);
  font-size: 11px;
  padding: 4px 8px;
  border: 1.5px solid var(--hb-outline);
  background-color: var(--hb-card);
}

.wf-gate-yes.is-lit {
  background-color: var(--hb-primary);
  color: var(--hb-on-primary);
}

.wf-gate-no {
  font-family: var(--font-pixel);
  font-size: 10px;
  padding: 4px 8px;
  border: 1.5px solid var(--hb-outline);
  background-color: var(--hb-card);
  color: var(--hb-primary);
}

.wf-ship-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
}

.wf-ship-btn {
  width: 100%;
  background-color: var(--hb-primary);
  color: var(--hb-on-primary);
  border: 2px solid var(--hb-outline);
  padding: 8px 10px;
  font-family: var(--font-pixel);
  font-size: 11px;
  box-shadow: var(--shadow-pixel-sm);
}

.wf-sfx {
  font-family: var(--font-pixel);
  font-size: 10px;
  color: var(--hb-muted);
  opacity: 0;
  transform: scale(0.9);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}

.wf-sfx.is-clicked {
  opacity: 1;
  transform: scale(1);
}

.wf-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-family: var(--font-pixel);
  font-size: 14px;
  opacity: 0.25;
  transition: opacity 220ms ease-out;
}

.wf-connector.is-drawn {
  opacity: 1;
}

.wf-line {
  display: none;
  width: 14px;
  height: 2px;
  background-color: var(--hb-outline);
}

.wf-arrow {
  transform: rotate(90deg);
}

@media (min-width: 1024px) {
  .wf-line {
    display: inline-block;
  }
  .wf-arrow {
    transform: none;
  }
}

.wf-yes-badge {
  font-family: var(--font-pixel);
  font-size: 10px;
  background-color: var(--hb-primary);
  color: var(--hb-on-primary);
  padding: 2px 5px;
}

.wf-revise-strip {
  position: relative;
  z-index: 2;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 2px dashed var(--hb-outline);
  display: flex;
  justify-content: center;
  transition: background-color var(--ease-state);
}

.wf-revise-strip.is-highlighted {
  background-color: var(--hb-pill-blush);
  padding-bottom: 12px;
}

.wf-revise-pill {
  font-family: var(--font-pixel);
  font-size: 11px;
  background-color: var(--hb-pill-sand);
  border: 1.5px solid var(--hb-outline);
  padding: 4px 10px;
  box-shadow: var(--shadow-pixel-sm);
}
</style>
