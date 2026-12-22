<template>
  <div class="hb-container services-page">
    <header class="page-head">
      <span class="hb-pill hb-pill-sand">PAGE 02 · CAPABILITIES</span>
      <h1 class="hb-display">SERVICES</h1>
      <p class="hb-muted page-lead">
        Dedicated Tech VA, AI Assistant, and Virtual Assistant support for founders and small teams—with hands-on web development listed last as a practical bonus.
      </p>
    </header>

    <section aria-label="Service offerings" class="services-manga">
      <div
        v-for="service in services"
        :key="service.id"
        class="manga-panel-wrap"
        :class="service.panelClass"
      >
        <div class="manga-panel-border">
          <article class="manga-panel-inner" :class="{ 'is-right': service.align === 'right' }">
            <div class="manga-head">
              <template v-if="service.align === 'left'">
                <div class="manga-head-copy">
                  <span class="service-eyebrow-box">{{ service.eyebrow }}</span>
                  <h2 class="hb-card-title">{{ service.title }}</h2>
                </div>
                <img
                  :src="service.botImage"
                  :alt="service.botAlt"
                  width="54"
                  height="54"
                  class="pixel-bot-img"
                >
              </template>
              <template v-else>
                <img
                  :src="service.botImage"
                  :alt="service.botAlt"
                  width="54"
                  height="54"
                  class="pixel-bot-img"
                >
                <div class="manga-head-copy">
                  <span class="service-eyebrow-box">{{ service.eyebrow }}</span>
                  <h2 class="hb-card-title">{{ service.title }}</h2>
                </div>
              </template>
            </div>

            <p class="hb-muted service-desc">{{ service.description }}</p>

            <ul class="service-list">
              <li v-for="item in service.bullets" :key="item">
                <template v-if="service.align === 'left'">
                  + {{ item }}
                </template>
                <template v-else>
                  {{ item }} +
                </template>
              </li>
            </ul>

            <footer class="manga-foot">
              <div class="service-tags">
                <button
                  v-for="tag in service.tags"
                  :key="tag"
                  type="button"
                  class="service-tag"
                  :title="`Ask ${service.botLabel} about ${tag}`"
                  @click="openChat(service.botId)"
                >
                  {{ tag }}
                </button>
              </div>
              <button
                type="button"
                class="service-chat-link font-pixel"
                @click="openChat(service.botId)"
              >
                ASK {{ service.botLabel }} &gt;
              </button>
            </footer>
          </article>
        </div>
      </div>

      <div class="services-speech-cluster" aria-hidden="true">
        <span class="speech-bubble speech-bubble-top">OPS, AI &amp; DEV...</span>
        <span class="speech-bubble speech-bubble-bottom">ONE RELIABLE DESK!</span>
      </div>
    </section>

    <section aria-label="Contact call to action" class="services-cta-band">
      <div class="services-cta-copy">
        <h2 class="hb-card-title">READY TO HAND OFF BUSYWORK?</h2>
        <p class="hb-muted">Send a quick note with what is piling up this week.</p>
      </div>
      <a href="mailto:pecision.nickimarty@gmail.com" class="hb-btn hb-btn-primary hb-btn-sm">
        CONTACT ME
      </a>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useAgentChat, type BotId } from '~/composables/useAgentChat'

const { openChat } = useAgentChat()

useHead({
  title: 'SERVICES — HAIRYBLUE | Tech VA, AI Assistant & Web Support'
})

const services: {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  tags: string[]
  botImage: string
  botAlt: string
  botId: BotId
  botLabel: string
  align: 'left' | 'right'
  panelClass: string
}[] = [
  {
    id: 'tech-va',
    eyebrow: 'PRIMARY · TECH VA',
    title: 'TECH VIRTUAL ASSISTANT',
    description: 'Keep your tools, docs, and daily systems running cleanly without technical headaches.',
    bullets: [
      'Notion & workspace architecture',
      'SOP writing & onboarding docs',
      'SaaS tool setup & admin cleanup'
    ],
    tags: ['NOTION', 'SOPS', 'SYSTEMS'],
    botImage: '/images/bots/bot-assistant.png',
    botAlt: 'Assistant Bot',
    botId: 'assistant',
    botLabel: 'ASSISTANT',
    align: 'left',
    panelClass: 'panel-tl'
  },
  {
    id: 'ai-ops',
    eyebrow: 'PRIMARY · AI ASSISTANT',
    title: 'AI & OPS ASSISTANT',
    description: 'Practical AI workflows that save hours every week—built for real people, not hype.',
    bullets: [
      'Reusable prompt playbooks',
      'Meeting notes & research briefs',
      'Zapier / Make task automations'
    ],
    tags: ['PROMPTS', 'ZAPIER', 'RESEARCH'],
    botImage: '/images/bots/bot-ai-assistant.png',
    botAlt: 'AI Assistant Bot',
    botId: 'ai-assistant',
    botLabel: 'AI ASSISTANT',
    align: 'right',
    panelClass: 'panel-tr'
  },
  {
    id: 'va-admin',
    eyebrow: 'PRIMARY · VA SUPPORT',
    title: 'VIRTUAL ASSISTANT',
    description: 'Dependable day-to-day coordination so your inbox, calendar, and follow-ups stay calm.',
    bullets: [
      'Inbox triage & calendar scheduling',
      'Client & vendor follow-ups',
      'Spreadsheet upkeep & reporting'
    ],
    tags: ['INBOX', 'CALENDAR', 'OPS'],
    botImage: '/images/bots/bot-ops.png',
    botAlt: 'Ops Bot',
    botId: 'ops',
    botLabel: 'OPS BOT',
    align: 'left',
    panelClass: 'panel-bl'
  },
  {
    id: 'web-dev',
    eyebrow: 'SECONDARY · DEV',
    title: 'WEB & DEV SUPPORT',
    description: 'When an assistant task needs custom code, I can ship clean pages, scripts, and portals directly.',
    bullets: [
      'Lightweight internal web portals',
      'Landing page edits & deployment',
      'Utility scripts for manual tasks'
    ],
    tags: ['HTML/JS', 'SCRIPTS', 'PORTALS'],
    botImage: '/images/bots/bot-dev.png',
    botAlt: 'Dev Bot',
    botId: 'dev',
    botLabel: 'DEV BOT',
    align: 'right',
    panelClass: 'panel-br'
  }
]
</script>

<style scoped>
.services-page {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.page-head {
  border-bottom: 3px solid var(--hb-outline);
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.page-lead {
  margin: 0;
  max-width: 680px;
  font-size: 15px;
}

.services-manga {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.manga-panel-wrap {
  filter: drop-shadow(4px 4px 0 var(--hb-outline));
}

.manga-panel-border {
  background-color: var(--hb-outline);
  padding: 2px;
  height: 100%;
}

.manga-panel-inner {
  background-color: var(--hb-card);
  padding: 22px 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.manga-panel-inner.is-right {
  text-align: right;
}

.manga-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 2px solid var(--hb-outline);
  padding-bottom: 12px;
}

.manga-head-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.manga-panel-inner.is-right .manga-head-copy {
  align-items: flex-end;
}

.service-eyebrow-box {
  display: inline-block;
  width: fit-content;
  background-color: var(--hb-pill-sand);
  border: 1.5px solid var(--hb-outline);
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--hb-primary);
}

.service-desc {
  margin: 0;
  font-size: 14px;
}

.service-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--hb-primary);
}

.manga-foot {
  border-top: 2px solid var(--hb-outline);
  padding-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.manga-panel-inner.is-right .manga-foot {
  flex-direction: row-reverse;
}

.service-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.service-tag {
  background-color: var(--hb-pill-blush);
  border: 1.5px solid var(--hb-outline);
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--hb-primary);
}

.service-tag:hover {
  background-color: var(--hb-pill-sand);
}

.service-chat-link {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 11px;
  color: var(--hb-primary);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.services-speech-cluster {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 2px auto;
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
  transform: translateX(-16px);
  z-index: 2;
}

.speech-bubble-bottom {
  transform: translate(18px, -6px);
  z-index: 3;
}

.services-cta-band {
  background-color: var(--hb-pill-sand);
  border: 2px solid var(--hb-outline);
  box-shadow: 4px 4px 0 var(--hb-outline);
  padding: 20px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.services-cta-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.services-cta-copy p {
  margin: 0;
}

@media (min-width: 768px) {
  .services-manga {
    grid-template-columns: 1fr 1fr;
    gap: 0;
  }

  .panel-tl .manga-panel-border,
  .panel-tl .manga-panel-inner {
    clip-path: polygon(0 0, 91% 0, 99% 93%, 0 99%);
  }

  .panel-tl .manga-panel-inner {
    padding: 24px 52px 38px 24px;
  }

  .panel-tr {
    margin-left: -24px;
  }

  .panel-tr .manga-panel-border,
  .panel-tr .manga-panel-inner {
    clip-path: polygon(0 0, 100% 0, 100% 89%, 8% 93%);
  }

  .panel-tr .manga-panel-inner {
    padding: 24px 24px 38px 52px;
  }

  .panel-bl {
    margin-top: -10px;
  }

  .panel-bl .manga-panel-border,
  .panel-bl .manga-panel-inner {
    clip-path: polygon(0 11%, 92% 7%, 100% 100%, 0 100%);
  }

  .panel-bl .manga-panel-inner {
    padding: 40px 52px 24px 24px;
  }

  .panel-br {
    margin-left: -24px;
    margin-top: -10px;
  }

  .panel-br .manga-panel-border,
  .panel-br .manga-panel-inner {
    clip-path: polygon(1% 7%, 100% 1%, 100% 100%, 9% 100%);
  }

  .panel-br .manga-panel-inner {
    padding: 40px 24px 24px 52px;
  }

  .services-speech-cluster {
    position: absolute;
    top: 50%;
    left: 47%;
    transform: translate(-50%, -50%);
    margin: 0;
    z-index: 10;
  }
}
</style>
