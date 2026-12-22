<template>
  <div aria-label="Specialist assistant bots" class="peeking-bots">
    <button
      v-for="(bot, idx) in BOT_LIST"
      :key="bot.id"
      type="button"
      class="bot-trigger"
      :class="{ 'is-idle-active': idleIndex === idx }"
      :aria-label="`Open ${bot.label} chat`"
      @click="openChat(bot.id)"
    >
      <span class="bot-bubble">{{ bot.bubble }}</span>
      <img
        :src="bot.image"
        :alt="bot.label"
        width="64"
        height="64"
        class="pixel-bot-img bot-sprite"
      >
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { BOT_LIST, useAgentChat } from '~/composables/useAgentChat'

const { openChat } = useAgentChat()
const idleIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  timer = setInterval(() => {
    idleIndex.value = (idleIndex.value + 1) % BOT_LIST.length
  }, 5000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.peeking-bots {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 14px;
  pointer-events: none;
}

@media (min-width: 768px) {
  .peeking-bots {
    gap: 28px;
  }
}

.bot-trigger {
  pointer-events: auto;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: transparent;
  border: none;
  padding: 0;
  transition: transform var(--ease-state);
}

.bot-trigger:hover,
.bot-trigger:focus-visible {
  transform: translateY(-4px);
}

.bot-sprite {
  width: 52px;
  height: 52px;
  object-fit: contain;
}

@media (min-width: 768px) {
  .bot-sprite {
    width: 64px;
    height: 64px;
  }
}

.bot-bubble {
  position: absolute;
  bottom: calc(100% + 6px);
  white-space: nowrap;
  background-color: var(--hb-bubble);
  color: var(--hb-primary);
  border: 1.5px solid var(--hb-outline);
  box-shadow: var(--shadow-pixel-sm);
  padding: 4px 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--ease-state), transform var(--ease-state);
  pointer-events: none;
}

.bot-bubble::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 9px;
  height: 9px;
  background-color: var(--hb-bubble);
  border-right: 1.5px solid var(--hb-outline);
  border-bottom: 1.5px solid var(--hb-outline);
}

.bot-trigger:hover .bot-bubble,
.bot-trigger:focus-visible .bot-bubble,
.bot-trigger.is-idle-active .bot-bubble {
  opacity: 1;
  transform: translateY(0);
}
</style>
