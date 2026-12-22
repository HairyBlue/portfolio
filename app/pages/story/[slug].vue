<template>
  <div class="hb-container article-page">
    <article aria-labelledby="article-headline" class="hb-card-thick article-sheet">
      <header class="article-header">
        <div class="article-meta-bar">
          <NuxtLink to="/story" class="article-back">
            ← BACK TO /STORY
          </NuxtLink>
          <span class="hb-eyebrow">{{ article.readTime }}</span>
        </div>

        <h1 id="article-headline" class="hb-display">{{ article.title }}</h1>
        <p class="article-sub hb-muted">{{ article.subtitle }}</p>
      </header>

      <div class="article-body">
        <p v-for="(para, idx) in firstHalf" :key="`p1-${idx}`">
          {{ para }}
        </p>
      </div>

      <!-- Optional Framed 16:9 Figure with Click-to-Zoom Lightbox -->
      <figure v-if="article.figure" class="article-figure">
        <button
          type="button"
          class="figure-stage hb-halftone"
          :aria-label="`Zoom ${article.figure.label}`"
          @click="openZoom"
        >
          <div class="figure-inner hb-card">
            <div class="figure-meta">
              <span>{{ article.figure.leftMeta }}</span>
              <span>{{ article.figure.rightMeta }}</span>
            </div>
            <div class="figure-steps">
              <div
                v-for="step in article.figure.steps"
                :key="step.title"
                class="figure-step"
                :class="{ 'is-highlight': step.highlight }"
              >
                <span class="font-pixel">{{ step.title }}</span>
                <span class="hb-muted">{{ step.subtitle }}</span>
              </div>
            </div>
          </div>
        </button>

        <figcaption class="figure-caption">
          <span>{{ article.figure.label }}</span>
          <button type="button" class="zoom-btn" @click="openZoom">
            [ CLICK TO ZOOM ]
          </button>
        </figcaption>
      </figure>

      <div v-if="secondHalf.length" class="article-body">
        <p v-for="(para, idx) in secondHalf" :key="`p2-${idx}`">
          {{ para }}
        </p>
      </div>

      <blockquote class="takeaway-box">
        <span class="font-pixel takeaway-label">KEY TAKEAWAY</span>
        <p>“{{ article.takeaway }}”</p>
      </blockquote>

      <footer class="article-footer">
        <NuxtLink :to="`/story/${prevArticle.slug}`" class="article-nav-link">
          ← PREV: {{ prevArticle.shortTitle.toUpperCase() }}
        </NuxtLink>
        <NuxtLink :to="`/story/${nextArticle.slug}`" class="article-nav-link">
          NEXT: {{ nextArticle.shortTitle.toUpperCase() }} →
        </NuxtLink>
      </footer>
    </article>

    <!-- Figure Lightbox Modal -->
    <dialog
      v-if="article.figure"
      ref="zoomDialogRef"
      class="hb-dialog"
      aria-labelledby="zoom-modal-title"
      @click="onZoomBackdropClick"
    >
      <header class="zoom-head">
        <h2 id="zoom-modal-title" class="font-pixel zoom-title">
          {{ article.figure.label }}
        </h2>
        <button type="button" class="hb-btn hb-btn-card hb-btn-sm" @click="closeZoom">
          [ X ]
        </button>
      </header>
      <div class="zoom-body hb-halftone">
        <div class="figure-inner hb-card">
          <div class="figure-meta">
            <span>{{ article.figure.leftMeta }}</span>
            <span>{{ article.figure.rightMeta }}</span>
          </div>
          <div class="figure-steps">
            <div
              v-for="step in article.figure.steps"
              :key="step.title"
              class="figure-step"
              :class="{ 'is-highlight': step.highlight }"
            >
              <span class="font-pixel">{{ step.title }}</span>
              <span class="hb-muted">{{ step.subtitle }}</span>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { storyDispatches } from '~/data/storyData'

const route = useRoute()
const zoomDialogRef = ref<HTMLDialogElement | null>(null)

const currentIndex = computed(() => {
  const slug = String(route.params.slug || '')
  const idx = storyDispatches.findIndex((d) => d.slug === slug)
  if (idx === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Dispatch not found' })
  }
  return idx
})

const article = computed(() => storyDispatches[currentIndex.value]!)

const prevArticle = computed(() => {
  const idx = (currentIndex.value - 1 + storyDispatches.length) % storyDispatches.length
  return storyDispatches[idx]!
})

const nextArticle = computed(() => {
  const idx = (currentIndex.value + 1) % storyDispatches.length
  return storyDispatches[idx]!
})

const firstHalf = computed(() => {
  if (!article.value.figure) return article.value.paragraphs
  return article.value.paragraphs.slice(0, 2)
})

const secondHalf = computed(() => {
  if (!article.value.figure) return []
  return article.value.paragraphs.slice(2)
})

useHead(() => ({
  title: `${article.value.title} — HAIRYBLUE`
}))

function openZoom() {
  zoomDialogRef.value?.showModal()
}

function closeZoom() {
  zoomDialogRef.value?.close()
}

function onZoomBackdropClick(e: MouseEvent) {
  if (e.target === zoomDialogRef.value) {
    closeZoom()
  }
}
</script>

<style scoped>
.article-page {
  padding-top: 40px;
}

.article-sheet {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.article-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.article-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 3px double var(--hb-outline);
  padding-bottom: 10px;
  font-size: 12px;
  font-weight: 700;
}

.article-back:hover,
.article-nav-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.article-sub {
  margin: 0;
  font-size: 16px;
  font-style: italic;
}

.article-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 15px;
  line-height: 1.75;
}

.article-body p {
  margin: 0;
}

.article-figure {
  margin: 0;
  border: 2px solid var(--hb-outline);
  background-color: var(--hb-surface);
}

.figure-stage {
  width: 100%;
  border: none;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.figure-inner {
  width: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
}

.figure-meta {
  display: flex;
  justify-content: space-between;
  border-bottom: 2px solid var(--hb-outline);
  padding-bottom: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--hb-muted);
}

.figure-steps {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

@media (min-width: 640px) {
  .figure-steps {
    grid-template-columns: repeat(3, 1fr);
  }
}

.figure-step {
  border: 2px solid var(--hb-outline);
  background-color: var(--hb-surface);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: center;
  font-size: 12px;
}

.figure-step.is-highlight {
  background-color: var(--hb-pill-sand);
}

.figure-caption {
  border-top: 2px solid var(--hb-outline);
  background-color: var(--hb-pill-sand);
  padding: 8px 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
}

.zoom-btn {
  background: transparent;
  border: none;
  padding: 0;
  font-weight: 700;
  color: var(--hb-primary);
}

.takeaway-box {
  margin: 0;
  border: 2px solid var(--hb-outline);
  border-left-width: 6px;
  background-color: var(--hb-surface);
  box-shadow: var(--shadow-pixel-sm);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.takeaway-label {
  font-size: 11px;
  color: var(--hb-muted);
}

.takeaway-box p {
  margin: 0;
  font-weight: 700;
  font-style: italic;
}

.article-footer {
  border-top: 3px double var(--hb-outline);
  padding-top: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
}

.zoom-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--hb-pill-sand);
  border-bottom: 2px solid var(--hb-outline);
  padding: 10px 14px;
}

.zoom-title {
  margin: 0;
  font-size: 13px;
}

.zoom-body {
  padding: 24px;
}
</style>
