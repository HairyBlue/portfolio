<template>
  <div class="hb-container projects-page">
    <header class="page-head">
      <div class="page-head-copy">
        <span class="hb-pill hb-pill-oat">PAGE 03 · ARCHIVE</span>
        <h1 class="hb-display">PROJECTS</h1>
        <p class="hb-muted page-lead">
          Operations hubs, organization portals, and practical utilities built to keep teams moving without spreadsheet chaos.
        </p>
      </div>
      <a
        href="https://github.com/HairyBlue"
        target="_blank"
        rel="noopener noreferrer"
        class="hb-btn hb-btn-primary hb-btn-sm"
      >
        GITHUB &gt;
      </a>
    </header>

    <!-- 3-Row Slanted Comic-Strip Bento Grid -->
    <section aria-label="Featured projects" class="projects-rows">
      <!-- Row 1: Straight Split (ACON | AORG) -->
      <div class="project-row">
        <div
          v-for="proj in row1"
          :key="proj.id"
          class="project-panel-wrap"
        >
          <div class="project-panel-border">
            <article class="project-card">
              <div class="project-top">
                <div class="mini-ui">
                  <div class="mini-ui-bar">
                    <span>{{ proj.terminalName }}</span>
                    <span class="mini-badge">{{ proj.terminalBadge }}</span>
                  </div>
                  <div class="mini-tags">
                    <span v-for="t in proj.terminalTags" :key="t">{{ t }}</span>
                  </div>
                </div>
                <h2 class="hb-card-title">{{ proj.title }}</h2>
                <p class="hb-muted">{{ proj.summary }}</p>
              </div>
              <footer class="project-foot">
                <span class="hb-eyebrow">{{ proj.category }}</span>
                <button type="button" class="inspect-link font-pixel" @click="openInspect(proj)">
                  INSPECT &gt;
                </button>
              </footer>
            </article>
          </div>
        </div>
      </div>

      <!-- Row 2: Forward-Slash (/) Slanted Split -->
      <div class="project-row project-row-slanted">
        <div
          v-for="(proj, idx) in row2"
          :key="proj.id"
          class="project-panel-wrap"
          :class="idx === 0 ? 'slant-fwd-left' : 'slant-fwd-right'"
        >
          <div class="project-panel-border">
            <article class="project-card" :class="{ 'is-right': idx === 1 }">
              <div class="project-top">
                <div class="mini-ui">
                  <div class="mini-ui-bar">
                    <span>{{ proj.terminalName }}</span>
                    <span class="mini-badge">{{ proj.terminalBadge }}</span>
                  </div>
                  <div class="mini-tags">
                    <span v-for="t in proj.terminalTags" :key="t">{{ t }}</span>
                  </div>
                </div>
                <h2 class="hb-card-title">{{ proj.title }}</h2>
                <p class="hb-muted">{{ proj.summary }}</p>
              </div>
              <footer class="project-foot">
                <template v-if="idx === 0">
                  <span class="hb-eyebrow">{{ proj.category }}</span>
                  <button type="button" class="inspect-link font-pixel" @click="openInspect(proj)">
                    INSPECT &gt;
                  </button>
                </template>
                <template v-else>
                  <button type="button" class="inspect-link font-pixel" @click="openInspect(proj)">
                    INSPECT &gt;
                  </button>
                  <span class="hb-eyebrow">{{ proj.category }}</span>
                </template>
              </footer>
            </article>
          </div>
        </div>
      </div>

      <!-- Row 3: Backslash (\) Slanted Split -->
      <div class="project-row project-row-slanted">
        <div
          v-for="(proj, idx) in row3"
          :key="proj.id"
          class="project-panel-wrap"
          :class="idx === 0 ? 'slant-back-left' : 'slant-back-right'"
        >
          <div class="project-panel-border">
            <article class="project-card" :class="{ 'is-right': idx === 1 }">
              <div class="project-top">
                <div class="mini-ui">
                  <div class="mini-ui-bar">
                    <span>{{ proj.terminalName }}</span>
                    <span class="mini-badge">{{ proj.terminalBadge }}</span>
                  </div>
                  <div class="mini-tags">
                    <span v-for="t in proj.terminalTags" :key="t">{{ t }}</span>
                  </div>
                </div>
                <h2 class="hb-card-title">{{ proj.title }}</h2>
                <p class="hb-muted">{{ proj.summary }}</p>
              </div>
              <footer class="project-foot">
                <template v-if="idx === 0">
                  <span class="hb-eyebrow">{{ proj.category }}</span>
                  <button type="button" class="inspect-link font-pixel" @click="openInspect(proj)">
                    INSPECT &gt;
                  </button>
                </template>
                <template v-else>
                  <button type="button" class="inspect-link font-pixel" @click="openInspect(proj)">
                    INSPECT &gt;
                  </button>
                  <span class="hb-eyebrow">{{ proj.category }}</span>
                </template>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- INSPECT > Modal -->
    <dialog
      ref="dialogRef"
      class="hb-dialog"
      aria-labelledby="inspect-modal-title"
      @close="selectedProject = null"
      @click="onInspectBackdropClick"
    >
      <div v-if="selectedProject" class="inspect-modal">
        <header class="inspect-head">
          <h2 id="inspect-modal-title" class="font-pixel inspect-title">
            {{ selectedProject.title }}
          </h2>
          <button type="button" class="hb-btn hb-btn-card hb-btn-sm" @click="closeInspect">
            [ X ]
          </button>
        </header>

        <div class="inspect-body">
          <p class="hb-eyebrow">{{ selectedProject.category }} · {{ selectedProject.year }}</p>
          <p>{{ selectedProject.summary }}</p>

          <div v-if="selectedProject.challenge" class="inspect-block">
            <h3 class="font-pixel">CHALLENGE</h3>
            <p class="hb-muted">{{ selectedProject.challenge }}</p>
          </div>

          <div v-if="selectedProject.solution" class="inspect-block">
            <h3 class="font-pixel">SOLUTION</h3>
            <p class="hb-muted">{{ selectedProject.solution }}</p>
          </div>

          <div v-if="selectedProject.impact" class="inspect-block">
            <h3 class="font-pixel">IMPACT</h3>
            <p class="hb-muted">{{ selectedProject.impact }}</p>
          </div>

          <div class="inspect-tech">
            <span v-for="tech in selectedProject.technologies" :key="tech" class="mini-badge">
              {{ tech }}
            </span>
          </div>
        </div>

        <footer class="inspect-foot">
          <a
            v-if="selectedProject.githubUrl"
            :href="selectedProject.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hb-btn hb-btn-primary hb-btn-sm"
          >
            GITHUB REPO &gt;
          </a>
          <a
            v-if="selectedProject.liveUrl && selectedProject.liveUrl.startsWith('http')"
            :href="selectedProject.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hb-btn hb-btn-sand hb-btn-sm"
          >
            LIVE SITE &gt;
          </a>
          <NuxtLink
            v-else-if="selectedProject.liveUrl"
            :to="selectedProject.liveUrl"
            class="hb-btn hb-btn-sand hb-btn-sm"
            @click="closeInspect"
          >
            READ STORY &gt;
          </NuxtLink>
        </footer>
      </div>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

useHead({
  title: 'PROJECTS — HAIRYBLUE | Featured Work & Systems'
})

interface PortfolioCard {
  id: string
  title: string
  year: string
  category: string
  terminalName: string
  terminalBadge: string
  terminalTags: string[]
  summary: string
  challenge: string
  solution: string
  impact: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
}

const cards: PortfolioCard[] = [
  {
    id: 'acon',
    title: 'ACON — AGENT CONTROL PLANE',
    year: '2026',
    category: 'ORCHESTRATION',
    terminalName: 'ACON_CONTROL_PLANE.EXE',
    terminalBadge: '[UPDATED]',
    terminalTags: ['BRIDGE: 0', 'WORKERS: ON', 'SUB: 1X'],
    summary: 'Multi-agent control plane built around structured orchestration and a zero-execution command bridge for running specialist AI workers on a single subscription.',
    challenge: 'Running multi-agent AI fleets often burns tokens on polling loops and causes merge collisions when workers touch overlapping files.',
    solution: 'Separated supervisory direction from specialist execution with strict file boundaries and reactive wakeups.',
    impact: 'Enabled an autonomous multi-agent workflow to run cleanly on a single subscription.',
    technologies: ['Multi-Agent Systems', 'TypeScript', 'Bash', 'Skills'],
    githubUrl: 'https://github.com/HairyBlue/acon',
    liveUrl: '/story/late-to-the-wave'
  },
  {
    id: 'aorg',
    title: 'AORG — TEMPLATE COLLECTION',
    year: '2026',
    category: 'TEMPLATES',
    terminalName: 'AORG_TEMPLATES.DIR',
    terminalBadge: '[ACTIVE]',
    terminalTags: ['WORKFLOW PATTERNS', 'PROJECT SCAFFOLDS'],
    summary: 'Reusable workflow and project templates extracted from real-world builds so new setups start clean instead of from scratch.',
    challenge: 'Every new project repeated the same setup friction: folder conventions, role prompts, and handoff checklists.',
    solution: 'Extracted proven patterns from ACON and client ops into lightweight, reusable templates.',
    impact: 'Cut project onboarding setup time and kept agent workspaces tidy from day one.',
    technologies: ['Markdown', 'Agent SOPs', 'Workflow Templates'],
    githubUrl: 'https://github.com/HairyBlue',
    liveUrl: '/story/cleaner-bot-workflow'
  },
  {
    id: 'e-bulletin',
    title: 'E-BULLETIN PORTAL',
    year: '2026',
    category: 'CIVIC PORTAL',
    terminalName: 'E_BULLETIN_FEED.HTML',
    terminalBadge: '[PUBLISHED]',
    terminalTags: ['ADVISORIES', 'PROCUREMENT'],
    summary: 'Centralized public advisories and procurement portal for the Province of Davao del Sur, cutting notice publishing latency from days to seconds.',
    challenge: 'Public notices were scattered across physical boards and social feeds with manual paper archiving.',
    solution: 'Built a Laravel + Filament + Vue 3 portal with RBAC, optimized MySQL indexes, and Dockerized deployment.',
    impact: 'Delivered a single canonical source of truth for provincial advisories and procurement notices.',
    technologies: ['Laravel', 'Vue 3', 'Filament', 'MySQL', 'Docker'],
    liveUrl: 'https://ebulletin.davaodelsur.gov.ph'
  },
  {
    id: 'davaodelsur',
    title: 'DAVAO DEL SUR WEBSITE',
    year: '2026',
    category: 'CIVIC WEB',
    terminalName: 'DAVAO_DEL_SUR.WEB',
    terminalBadge: '[200 OK]',
    terminalTags: ['PUBLIC INFO', 'SERVICES'],
    summary: 'Official provincial web presence focused on accessible public information, citizen services, and reliable performance.',
    challenge: 'Citizens needed a fast, clear web gateway to provincial announcements and office services.',
    solution: 'Engineered a responsive, structured civic web platform built for clarity on low-bandwidth connections.',
    impact: 'Improved public access to provincial updates and digital service directories.',
    technologies: ['Vue 3', 'Laravel', 'TypeScript', 'Docker'],
    githubUrl: 'https://github.com/HairyBlue'
  },
  {
    id: 'camote-utils',
    title: 'CAMOTE UTILS',
    year: '2025',
    category: 'TYPESCRIPT',
    terminalName: 'CAMOTE_UTILS.TS',
    terminalBadge: '[0 DEPS]',
    terminalTags: ['objectToQueryString()', 'toHtmlEntities()'],
    summary: 'Lightweight, zero-dependency TypeScript utility package (objectToQueryString, toHtmlEntities) built for strict type safety and tiny bundles.',
    challenge: 'Teams often pull heavy utility libraries or write brittle inline serialization for query strings and HTML escaping.',
    solution: 'Authored strict TypeScript primitives with dual ESM/CJS exports and zero transitive dependencies.',
    impact: 'Reduced bundle overhead to bytes while guaranteeing predictable edge-case handling.',
    technologies: ['TypeScript', 'Node.js', 'NPM'],
    githubUrl: 'https://github.com/HairyBlue'
  },
  {
    id: 'activity-tracker',
    title: 'ACTIVITY TRACKER',
    year: '2024',
    category: 'INSTITUTIONAL',
    terminalName: 'ACTIVITY_TRACKER.DB',
    terminalBadge: '[GZIP BACKUP]',
    terminalTags: ['LOGS: DIGITAL', 'NIGHTLY: OK'],
    summary: 'Institutional tracking dashboard replacing paper logs and spreadsheets, backed by nightly automated gzip database backups.',
    challenge: 'Student participation records relied on paper sheets and spreadsheets with zero disaster recovery.',
    solution: 'Built a Vue + Node.js + MySQL dashboard with Chart.js analytics and automated nightly cron gzip dumps.',
    impact: 'Eliminated paper logs and delivered auditable, backed-up attendance reporting.',
    technologies: ['Vue.js', 'Node.js', 'MySQL', 'Bash', 'Chart.js'],
    githubUrl: 'https://github.com/HairyBlue'
  }
]

const row1 = cards.slice(0, 2)
const row2 = cards.slice(2, 4)
const row3 = cards.slice(4, 6)

const dialogRef = ref<HTMLDialogElement | null>(null)
const selectedProject = ref<PortfolioCard | null>(null)

function openInspect(proj: PortfolioCard) {
  selectedProject.value = proj
  dialogRef.value?.showModal()
}

function closeInspect() {
  dialogRef.value?.close()
}

function onInspectBackdropClick(e: MouseEvent) {
  if (e.target === dialogRef.value) {
    closeInspect()
  }
}
</script>

<style scoped>
.projects-page {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.page-head {
  border-bottom: 3px solid var(--hb-outline);
  padding-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.page-head-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.page-lead {
  margin: 0;
  max-width: 640px;
  font-size: 15px;
}

.projects-rows {
  display: flex;
  flex-direction: column;
  gap: 28px;
  overflow-x: clip;
}

.project-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.project-panel-wrap {
  filter: drop-shadow(4px 4px 0 var(--hb-outline));
}

.project-panel-border {
  background-color: var(--hb-outline);
  padding: 2px;
  height: 100%;
}

.project-card {
  background-color: var(--hb-card);
  padding: 22px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.project-card.is-right {
  text-align: right;
}

.project-card.is-right .mini-ui {
  text-align: left;
}

@media (min-width: 768px) {
  .project-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .project-row-slanted {
    gap: 0;
  }

  .slant-fwd-left .project-panel-border,
  .slant-fwd-left .project-card {
    clip-path: polygon(0 0, 100% 0, 90% 100%, 0 100%);
  }

  .slant-fwd-left .project-card {
    padding-right: 54px;
  }

  .slant-fwd-right {
    margin-left: -28px;
  }

  .slant-fwd-right .project-panel-border,
  .slant-fwd-right .project-card {
    clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%);
  }

  .slant-fwd-right .project-card {
    padding-left: 54px;
  }

  .slant-back-left .project-panel-border,
  .slant-back-left .project-card {
    clip-path: polygon(0 0, 90% 0, 100% 100%, 0 100%);
  }

  .slant-back-left .project-card {
    padding-right: 54px;
  }

  .slant-back-right {
    margin-left: -28px;
  }

  .slant-back-right .project-panel-border,
  .slant-back-right .project-card {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 10% 100%);
  }

  .slant-back-right .project-card {
    padding-left: 54px;
  }
}

.project-top {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-top p {
  margin: 0;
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
  padding: 1px 6px;
  font-size: 11px;
}

.mini-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mini-tags span {
  background-color: var(--hb-pill-oat);
  border: 1px solid var(--hb-outline);
  padding: 2px 6px;
  font-size: 11px;
  font-weight: 600;
}

.project-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 2px solid var(--hb-outline);
  padding-top: 10px;
}

.inspect-link {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 4px;
  color: var(--hb-primary);
}

/* Inspect Modal */
.inspect-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background-color: var(--hb-pill-sand);
  border-bottom: 2px solid var(--hb-outline);
  padding: 12px 16px;
}

.inspect-title {
  margin: 0;
  font-size: 15px;
}

.inspect-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.inspect-body p {
  margin: 0;
}

.inspect-block h3 {
  margin: 0 0 4px;
  font-size: 12px;
}

.inspect-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
}

.inspect-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  border-top: 2px solid var(--hb-outline);
  padding: 12px 20px;
  background-color: var(--hb-surface);
}
</style>
