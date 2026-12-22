<template>
  <div class="hb-container story-page">
    <!-- 1. MY STORY + FIG. 1 PORTRAIT + DISPATCH ARCHIVE -->
    <section aria-labelledby="story-heading" class="story-grid">
      <div class="story-left">
        <span class="hb-eyebrow">PAGE 04 · /STORY &amp; DISPATCHES</span>
        <h1 id="story-heading" class="hb-display">MY STORY</h1>

        <article class="hb-card-thick dispatch-reader">
          <div class="dispatch-head">
            <span class="hb-eyebrow">{{ activeDispatch.byline }}</span>
            <h2 class="hb-card-title">{{ activeDispatch.title }}</h2>
            <p class="dispatch-sub hb-muted">{{ activeDispatch.subtitle }}</p>
          </div>

          <div class="dispatch-body">
            <p v-for="(p, idx) in activeDispatch.previewParagraphs" :key="idx">
              {{ p }}
            </p>
          </div>

          <div class="dispatch-nav">
            <button
              type="button"
              class="dispatch-nav-btn"
              :disabled="activeIndex === 0"
              @click="prevDispatch"
            >
              ← PREV DISPATCH
            </button>
            <NuxtLink
              :to="`/story/${activeDispatch.slug}`"
              class="dispatch-read-link"
            >
              READ FULL DISPATCH &gt;
            </NuxtLink>
            <button
              type="button"
              class="dispatch-nav-btn"
              :disabled="activeIndex === filteredDispatches.length - 1"
              @click="nextDispatch"
            >
              NEXT DISPATCH →
            </button>
          </div>
        </article>

        <div class="story-links">
          <a
            href="/Nicki_Marty_Pecision_Resume.pdf"
            download="Nicki_Marty_Pecision_Resume.pdf"
            class="hb-btn hb-btn-primary hb-btn-sm"
          >
            [ ↓ DOWNLOAD RESUME ]
          </a>
          <a href="mailto:pecision.nickimarty@gmail.com" class="hb-btn hb-btn-sand hb-btn-sm">
            EMAIL NICKI
          </a>
          <a href="https://github.com/HairyBlue" target="_blank" rel="noopener noreferrer" class="hb-btn hb-btn-card hb-btn-sm">
            GITHUB
          </a>
          <a href="https://www.linkedin.com/in/nickimartypecision/" target="_blank" rel="noopener noreferrer" class="hb-btn hb-btn-card hb-btn-sm">
            LINKEDIN
          </a>
        </div>
      </div>

      <aside class="story-right">
        <figure class="hb-card-thick portrait-card">
          <div class="portrait-frame">
            <img
              src="/images/profile.jpg"
              alt="Nicki Marty Pecision"
              class="portrait-img"
            >
          </div>
          <figcaption class="hb-eyebrow">
            FIG. 1: NICKI MARTY PECISION · MINDANAO, PH
          </figcaption>
        </figure>

        <div class="hb-card archive-box">
          <div class="archive-head">
            <h2 class="font-pixel archive-title">DISPATCH ARCHIVE</h2>
            <div class="archive-filters" role="tablist" aria-label="Filter dispatches">
              <button
                v-for="tab in filterTabs"
                :key="tab.value"
                type="button"
                role="tab"
                :aria-selected="activeFilter === tab.value"
                class="filter-btn"
                :class="{ 'is-active': activeFilter === tab.value }"
                @click="setFilter(tab.value)"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <ul class="archive-list">
            <li v-for="(item, idx) in filteredDispatches" :key="item.slug">
              <button
                type="button"
                class="archive-row"
                :class="{ 'is-active': idx === activeIndex }"
                @click="activeIndex = idx"
              >
                <span>{{ idx === activeIndex ? '▸' : ' ' }} {{ item.number }}</span>
                <span>{{ item.shortTitle }}</span>
              </button>
            </li>
          </ul>

          <p class="hb-eyebrow archive-foot">
            {{ storyDispatches.length }} DISPATCHES · CLICK ANY TO PREVIEW
          </p>
        </div>
      </aside>
    </section>

    <!-- 2. LETTER TO THE EDITOR (JEREMY N.) -->
    <section id="letter" aria-labelledby="letter-heading" class="hb-card-thick letter-section">
      <div class="hb-section-header">
        <div>
          <span class="hb-eyebrow">LETTER TO THE EDITOR · VERBATIM RECOMMENDATION</span>
          <h2 id="letter-heading" class="hb-headline">FROM JEREMY N.</h2>
        </div>
        <span class="hb-eyebrow">KBR, INC. · LINKEDIN</span>
      </div>

      <div v-for="t in testimonials" :key="t.id" class="letter-body">
        <p v-for="(para, idx) in t.quote.split('\n\n')" :key="idx">
          {{ para }}
        </p>
        <p class="hb-eyebrow">
          — {{ t.name }}, {{ t.title }} ({{ t.relationship }})
        </p>
      </div>
    </section>

    <!-- 3. CAREER CHRONICLE -->
    <section id="experience" aria-labelledby="experience-heading" class="experience-section">
      <div class="hb-section-header">
        <div>
          <span class="hb-eyebrow">WORK HISTORY · TIMELINE</span>
          <h2 id="experience-heading" class="hb-headline">CAREER CHRONICLE</h2>
        </div>
        <a
          href="/Nicki_Marty_Pecision_Resume.pdf"
          download="Nicki_Marty_Pecision_Resume.pdf"
          class="hb-btn hb-btn-sand hb-btn-sm"
        >
          [ ↓ DOWNLOAD RESUME ]
        </a>
      </div>

      <div class="timeline-list">
        <article v-for="exp in experiences" :key="exp.id" class="hb-card timeline-card">
          <div class="timeline-head">
            <div>
              <h3 class="hb-card-title">{{ exp.role }}</h3>
              <p class="hb-eyebrow">{{ exp.company }} · {{ exp.location }} · {{ exp.type }}</p>
            </div>
            <span class="hb-pill hb-pill-sand">{{ exp.period }}</span>
          </div>

          <ul class="timeline-highlights">
            <li v-for="h in exp.highlights" :key="h">
              &gt; {{ h }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- 4. TECHNICAL CLASSIFIEDS (4-COLUMN PLAIN-TEXT) -->
    <section id="classifieds" aria-labelledby="classifieds-heading" class="hb-card-thick classifieds-section">
      <div class="hb-section-header">
        <div>
          <span class="hb-eyebrow">SKILLS &amp; TOOLKIT · 4-COLUMN DIRECTORY</span>
          <h2 id="classifieds-heading" class="hb-headline">TECHNICAL CLASSIFIEDS</h2>
        </div>
      </div>

      <div class="classifieds-grid">
        <div v-for="col in classifieds" :key="col.title" class="classified-col">
          <h3 class="font-pixel classified-title">{{ col.title }}</h3>
          <ul class="classified-list">
            <li v-for="skill in col.items" :key="skill">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storyDispatches } from '~/data/storyData'
import { testimonials } from '~/data/testimonialsData'
import { experiences } from '~/data/experienceData'

useHead({
  title: 'STORY & EXPERIENCE — HAIRYBLUE | Nicki Marty Pecision'
})

const filterTabs = [
  { label: 'ALL', value: 'all' as const },
  { label: 'STORIES', value: 'stories' as const },
  { label: 'BLOG', value: 'blog' as const }
]

const activeFilter = ref<'all' | 'stories' | 'blog'>('all')
const activeIndex = ref(0)

const filteredDispatches = computed(() => {
  if (activeFilter.value === 'all') return storyDispatches
  return storyDispatches.filter((d) => d.category === activeFilter.value)
})

const activeDispatch = computed(() => {
  return filteredDispatches.value[activeIndex.value] ?? storyDispatches[0]!
})

function setFilter(val: 'all' | 'stories' | 'blog') {
  activeFilter.value = val
  activeIndex.value = 0
}

function prevDispatch() {
  if (activeIndex.value > 0) activeIndex.value--
}

function nextDispatch() {
  if (activeIndex.value < filteredDispatches.value.length - 1) activeIndex.value++
}

const classifieds = [
  {
    title: 'OPS & TECH VA',
    items: ['Notion Workspaces & SOPs', 'Inbox & Calendar Ops', 'Async Client Reporting', 'Documentation & Handoffs', 'Process Audits']
  },
  {
    title: 'AI & AUTOMATION',
    items: ['ACON Control Plane', 'AORG Templates', 'Prompt Pipelines', 'OpenBot & Agent Workflows', 'WSL2 Linux Tooling']
  },
  {
    title: 'WEB & FRONTEND',
    items: ['Vue 3 & Nuxt 4', 'TypeScript & JavaScript', 'Semantic HTML & Vanilla CSS', 'Inertia.js & Filament', 'Responsive & A11y']
  },
  {
    title: 'BACKEND & INFRA',
    items: ['Laravel & PHP', 'Node.js & REST APIs', 'MySQL & PostgreSQL', 'Docker & Bash Scripting', 'Cloudflare Pages & CI/CD']
  }
]
</script>

<style scoped>
.story-page {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.story-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: start;
}

@media (min-width: 1024px) {
  .story-grid {
    grid-template-columns: 7fr 5fr;
  }
}

.story-left,
.story-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dispatch-reader {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dispatch-head {
  border-bottom: 2px solid var(--hb-outline);
  padding-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dispatch-sub {
  margin: 0;
  font-style: italic;
}

.dispatch-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dispatch-body p {
  margin: 0;
}

.dispatch-nav {
  border-top: 2px solid var(--hb-outline-subtle);
  padding-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
}

.dispatch-nav-btn {
  background: transparent;
  border: none;
  padding: 0;
  color: var(--hb-primary);
  text-transform: uppercase;
}

.dispatch-nav-btn:disabled {
  color: var(--hb-muted);
  opacity: 0.45;
  cursor: not-allowed;
}

.dispatch-read-link {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.story-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.portrait-card {
  margin: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.portrait-frame {
  border: 2px solid var(--hb-outline);
  overflow: hidden;
  background-color: var(--hb-surface);
}

.portrait-img {
  width: 100%;
  height: auto;
  display: block;
  filter: sepia(18%) contrast(1.04);
  transition: filter var(--ease-state);
}

.portrait-card:hover .portrait-img {
  filter: none;
}

.archive-box {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.archive-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-bottom: 2px solid var(--hb-outline);
  padding-bottom: 8px;
}

.archive-title {
  margin: 0;
  font-size: 14px;
}

.archive-filters {
  display: flex;
  gap: 12px;
}

.filter-btn {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 12px;
  font-weight: 600;
  color: var(--hb-muted);
  text-transform: uppercase;
}

.filter-btn.is-active {
  color: var(--hb-primary);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.archive-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.archive-row {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--hb-outline-subtle);
  padding: 8px 6px;
  display: flex;
  gap: 10px;
  font-size: 13px;
  color: var(--hb-primary);
}

.archive-row.is-active {
  background-color: var(--hb-pill-sand);
  font-weight: 700;
}

.archive-foot {
  margin: 0;
}

/* Letter */
.letter-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.letter-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 15px;
}

.letter-body p {
  margin: 0;
}

/* Experience */
.experience-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.timeline-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.timeline-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.timeline-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 2px solid var(--hb-outline-subtle);
  padding-bottom: 10px;
}

.timeline-head p {
  margin: 4px 0 0;
}

.timeline-highlights {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--hb-muted);
}

/* Technical Classifieds */
.classifieds-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.classifieds-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 640px) {
  .classifieds-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .classifieds-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.classified-col {
  border-top: 2px solid var(--hb-outline);
  padding-top: 10px;
}

.classified-title {
  margin: 0 0 8px;
  font-size: 13px;
}

.classified-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: var(--hb-muted);
}
</style>
