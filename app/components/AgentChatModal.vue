<template>
  <dialog
    ref="dialogRef"
    class="hb-dialog chat-dialog"
    :class="[`mode-${layoutMode}`, { 'is-resized': layoutMode === 'modal' && Boolean(modalHeight) }]"
    :style="dialogStyle"
    aria-labelledby="chat-modal-title"
    @close="onDialogClose"
    @click="onBackdropClick"
  >
    <div
      v-if="layoutMode === 'sidebar' || layoutMode === 'modal'"
      class="resize-handle-left"
      aria-hidden="true"
      title="Drag edge to resize width"
      @pointerdown="startResize(layoutMode === 'sidebar' ? 'sidebar' : 'modal-left', $event)"
    />
    <div
      v-if="layoutMode === 'modal'"
      class="resize-handle-right"
      aria-hidden="true"
      title="Drag edge to resize width"
      @pointerdown="startResize('modal-right', $event)"
    />
    <div
      v-if="layoutMode === 'modal'"
      class="resize-handle-bottom"
      aria-hidden="true"
      title="Drag edge to resize height"
      @pointerdown="startResize('modal-bottom', $event)"
    />
    <div class="chat-window">
      <!-- Title Bar -->
      <header class="chat-titlebar">
        <h2 id="chat-modal-title" class="font-pixel chat-heading">
          {{ layoutMode === 'sidebar' ? "NICKI'S DESK" : `NICKI'S DESK // [${isOnline ? (mentionEveryone ? 'ALL BOTS' : currentBot.label) : 'OFFLINE'}]` }}
        </h2>
        <div class="chat-title-actions">
          <button
            v-if="isOnline && messages.length > 0"
            type="button"
            class="chat-mode-btn"
            :class="{ 'is-active': confirmingClear }"
            title="Clear saved local chat history"
            @click="confirmingClear = !confirmingClear"
          >
            CLEAR
          </button>
          <button
            type="button"
            class="chat-mode-btn"
            :title="isOnline ? 'Preview Offline Notice' : 'Switch to Online Desk'"
            @click="setOnline(!isOnline)"
          >
            {{ isOnline ? '● ONLINE' : '○ OFFLINE' }}
          </button>
          <button
            type="button"
            class="chat-mode-btn chat-sidebar-btn"
            :class="{ 'is-active': layoutMode === 'sidebar' }"
            :aria-pressed="layoutMode === 'sidebar'"
            aria-label="Dock to sidebar"
            title="Dock to sidebar"
            @click="toggleLayout('sidebar')"
          >
            ◧
          </button>
          <button
            type="button"
            class="chat-mode-btn"
            :class="{ 'is-active': layoutMode === 'fullscreen' }"
            :aria-pressed="layoutMode === 'fullscreen'"
            aria-label="Toggle fullscreen"
            title="Toggle fullscreen"
            @click="toggleLayout('fullscreen')"
          >
            ⛶
          </button>
          <button
            type="button"
            class="chat-close-btn"
            aria-label="Close chat modal"
            @click="closeChat"
          >
            [ X ]
          </button>
        </div>
      </header>

      <!-- ONLINE STATE -->
      <template v-if="isOnline">
        <div v-if="confirmingClear" class="chat-confirm-bar" role="alert">
          <span>Clear all saved chat history? This cannot be undone.</span>
          <div class="chat-confirm-actions">
            <button type="button" class="hb-btn hb-btn-primary hb-btn-sm" @click="onConfirmClear">
              YES, CLEAR
            </button>
            <button type="button" class="hb-btn hb-btn-sand hb-btn-sm" @click="confirmingClear = false">
              CANCEL
            </button>
          </div>
        </div>
        <div role="group" aria-label="Mention one or more specialist bots" class="chat-tabs">
          <button
            v-for="bot in BOT_LIST"
            :key="bot.id"
            type="button"
            :aria-pressed="mentionedBots.includes(bot.id)"
            class="chat-tab"
            :class="{ 'is-active': mentionedBots.includes(bot.id) }"
            @click="onPickBot(bot.id)"
          >
            <img :src="bot.image" alt="" aria-hidden="true" width="22" height="22" class="pixel-bot-img">
            <span>{{ bot.label }}</span>
          </button>
          <button
            type="button"
            :aria-pressed="mentionEveryone"
            class="chat-tab"
            :class="{ 'is-active': mentionEveryone }"
            @click="onToggleEveryone"
          >
            <span>@EVERYONE</span>
          </button>
        </div>

        <div ref="messagesEl" class="chat-messages" aria-live="polite">
          <div class="chat-msg chat-msg-bot">
            <img :src="currentBot.image" :alt="currentBot.label" width="32" height="32" class="pixel-bot-img">
            <div class="chat-bubble">
              <span class="hb-eyebrow">{{ currentBot.label }} · {{ currentBot.role }}</span>
              <p>{{ currentBot.greeting }}</p>
            </div>
          </div>

          <template v-for="msg in messages" :key="msg.id">
            <div v-if="msg.joinedBot" class="chat-join-divider" role="status">
              <img
                :src="getBotProfile(msg.joinedBot).image"
                alt=""
                aria-hidden="true"
                width="18"
                height="18"
                class="pixel-bot-img"
              >
              <span>↳ {{ getBotProfile(msg.joinedBot).label }} JOINED THE DESK</span>
            </div>

            <div
              class="chat-msg"
              :class="msg.sender === 'user' ? 'chat-msg-user' : 'chat-msg-bot'"
            >
              <img
                v-if="msg.sender === 'bot'"
                :src="getBotProfile(msg.botId || activeBot).image"
                :alt="getBotProfile(msg.botId || activeBot).label"
                width="32"
                height="32"
                class="pixel-bot-img"
              >
              <div class="chat-bubble">
                <span v-if="msg.sender === 'bot'" class="hb-eyebrow">
                  {{ getBotProfile(msg.botId || activeBot).label }} · {{ getBotProfile(msg.botId || activeBot).role }}
                </span>
                <span v-if="msg.steered" class="hb-eyebrow">[STEERED]</span>
                <p v-if="!msg.text">{{ isStreaming ? 'Typing...' : '' }}</p>
                <p v-else>
                  <template v-for="(seg, sIdx) in parseMessageSegments(msg.text)" :key="sIdx">
                    <strong v-if="seg.type === 'bold'">{{ seg.label }}</strong>
                    <a
                      v-else-if="seg.type === 'link'"
                      :href="seg.href"
                      :download="seg.isPdf ? 'Nicki_Marty_Pecision_Resume.pdf' : undefined"
                      :target="seg.external ? '_blank' : undefined"
                      :rel="seg.external ? 'noopener noreferrer' : undefined"
                      class="chat-inline-link"
                    >
                      {{ seg.label }}
                    </a>
                    <template v-else>{{ seg.label }}</template>
                  </template>
                </p>
                <div
                  v-if="msg.sender === 'bot' && extractActionLinks(msg.text).length > 0"
                  class="chat-action-row"
                >
                  <template v-for="act in extractActionLinks(msg.text)" :key="act.href">
                    <a
                      v-if="act.isPdf"
                      :href="act.href"
                      download="Nicki_Marty_Pecision_Resume.pdf"
                      class="chat-action-btn"
                    >
                      ↓ {{ act.label }}
                    </a>
                    <a
                      v-else-if="act.external"
                      :href="act.href"
                      :target="act.href.startsWith('https://') ? '_blank' : undefined"
                      :rel="act.href.startsWith('https://') ? 'noopener noreferrer' : undefined"
                      class="chat-action-btn"
                    >
                      {{ act.label }} ↗
                    </a>
                    <button
                      v-else
                      type="button"
                      class="chat-action-btn"
                      @click="onInternalNavigate(act.href)"
                    >
                      {{ act.label }} →
                    </button>
                  </template>
                </div>
                <div
                  v-if="msg.sender === 'bot' && (msg.status === 'stopped' || msg.status === 'failed') && !isStreaming"
                  class="chat-action-row"
                >
                  <button
                    type="button"
                    class="chat-action-btn"
                    @click="resumeMessage(msg.id)"
                  >
                    {{ msg.status === 'stopped' ? '[ ↻ CONTINUE ]' : '[ ↻ RETRY ]' }}
                  </button>
                </div>
              </div>
            </div>
          </template>
        </div>

        <div v-if="errorNote" class="chat-notice" role="alert">
          {{ errorNote }}
        </div>

        <div v-if="queuedMessages.length > 0" class="chat-queue-bar">
          <span class="hb-eyebrow">QUEUED ({{ queuedMessages.length }}): {{ queuedMessages[0] }}</span>
        </div>

        <div class="chat-starters">
          <button
            v-for="q in currentBot.starters"
            :key="q"
            type="button"
            class="starter-pill"
            @click="onQuickSend(q)"
          >
            {{ q }}
          </button>
          <a
            href="/Nicki_Marty_Pecision_Resume.pdf"
            download="Nicki_Marty_Pecision_Resume.pdf"
            class="starter-pill starter-pill-resume"
          >
            ↓ RESUME PDF
          </a>
        </div>

        <form class="chat-form" @submit.prevent="onSubmit">
          <div
            v-if="mentionMenuOpen && filteredMentions.length > 0"
            class="mention-menu"
            role="listbox"
            aria-label="Mention a bot"
          >
            <button
              v-for="(item, mIdx) in filteredMentions"
              :key="item.id"
              type="button"
              role="option"
              :aria-selected="mIdx === mentionActiveIdx"
              class="mention-menu-item"
              :class="{ 'is-active': mIdx === mentionActiveIdx }"
              @mousedown.prevent="applyMentionOption(item.id)"
            >
              <img
                v-if="item.image"
                :src="item.image"
                alt=""
                aria-hidden="true"
                width="18"
                height="18"
                class="pixel-bot-img"
              >
              <span class="mention-menu-tag">@{{ item.id }}</span>
              <span class="mention-menu-role">{{ item.role }}</span>
            </button>
          </div>
          <label for="chat-input" class="sr-only">Ask a question</label>
          <div class="chat-input-box">
            <div ref="backdropRef" class="chat-input-backdrop" aria-hidden="true">
              <template v-for="(seg, sIdx) in draftSegments" :key="sIdx">
                <mark v-if="seg.mention" class="inline-mention">{{ seg.text }}</mark>
                <template v-else>{{ seg.text }}</template>
              </template>
              <br v-if="draft.endsWith('\n')">
            </div>
            <textarea
              id="chat-input"
              ref="inputRef"
              v-model="draft"
              rows="1"
              maxlength="1200"
              :placeholder="isStreaming ? 'Type to steer or queue (Shift+Enter for new line)...' : 'Type @ to mention a bot, or ask anything (Shift+Enter for new line)...'"
              class="chat-input"
              @input="autoResizeInput"
              @scroll="syncBackdropScroll"
              @keydown="onInputKeydown"
            />
          </div>
          <template v-if="isStreaming">
            <button
              type="button"
              class="hb-btn hb-btn-card hb-btn-sm"
              title="Stop generating reply"
              @click="stopStream"
            >
              ■ STOP
            </button>
            <button type="submit" class="hb-btn hb-btn-primary hb-btn-sm" title="Abort current reply and steer immediately">
              STEER
            </button>
            <button type="button" class="hb-btn hb-btn-sand hb-btn-sm" title="Queue follow-up after current reply" @click="onQueue">
              QUEUE
            </button>
          </template>
          <button v-else type="submit" class="hb-btn hb-btn-primary hb-btn-sm">
            SEND
          </button>
        </form>
      </template>

      <!-- OFFLINE STATE ("Notice to Readers") -->
      <div v-else class="offline-sheet">
        <div class="offline-bots" aria-hidden="true">
          <img src="/images/bots/bot-assistant.png" alt="" width="44" height="44" class="pixel-bot-img bot-bow">
          <img src="/images/bots/bot-ai-assistant.png" alt="" width="44" height="44" class="pixel-bot-img bot-bow">
          <img src="/images/bots/bot-dev.png" alt="" width="44" height="44" class="pixel-bot-img bot-bow">
          <img src="/images/bots/bot-ops.png" alt="" width="44" height="44" class="pixel-bot-img bot-bow">
        </div>

        <div class="offline-letter">
          <span class="hb-eyebrow">NOTICE TO READERS · DESK TEMPORARILY OFFLINE</span>
          <h3 class="hb-card-title">OUR BOTS ARE TAKING A QUICK COFFEE BREAK</h3>
          <p class="hb-muted">
            The live AI desk backend is currently resting or disconnected. You can still reach Nicki directly by email or LinkedIn, or retry connecting below.
          </p>
        </div>

        <div class="offline-actions">
          <a
            href="/Nicki_Marty_Pecision_Resume.pdf"
            download="Nicki_Marty_Pecision_Resume.pdf"
            class="hb-btn hb-btn-sand hb-btn-sm"
          >
            ↓ RESUME PDF
          </a>
          <a href="mailto:pecision.nickimarty@gmail.com" class="hb-btn hb-btn-primary hb-btn-sm">
            EMAIL NICKI
          </a>
          <a
            href="https://www.linkedin.com/in/nickimartypecision/"
            target="_blank"
            rel="noopener noreferrer"
            class="hb-btn hb-btn-sand hb-btn-sm"
          >
            LINKEDIN
          </a>
          <button type="button" class="hb-btn hb-btn-card hb-btn-sm" @click="setOnline(true)">
            [ ↻ RETRY ]
          </button>
        </div>
      </div>
    </div>
    <div
      v-if="layoutMode === 'modal'"
      class="resize-handle-corner"
      aria-hidden="true"
      title="Drag corner to resize chat"
      @pointerdown="startResize('modal-corner', $event)"
    />
  </dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { BOT_LIST, BOT_PROFILES, useAgentChat, type BotId } from '~/composables/useAgentChat'
import { useDurableChat } from '~/composables/useDurableChat'

const { isOpen, activeBot, isOnline, closeChat, selectBot, setOnline } = useAgentChat()
const {
  messages,
  queuedMessages,
  isStreaming,
  errorNote,
  sendOrSteer,
  queueFollowUp,
  stopStream,
  resumeMessage,
  clearHistory
} = useDurableChat(activeBot, setOnline)

const dialogRef = ref<HTMLDialogElement | null>(null)
const messagesEl = ref<HTMLDivElement | null>(null)
const inputRef = ref<HTMLTextAreaElement | null>(null)
const backdropRef = ref<HTMLDivElement | null>(null)
const draft = ref('@assistant ')
const confirmingClear = ref(false)

const MENTION_REGEX = /(@(?:ai-assistant|assistant|dev|ops|everyone))\b/gi

const mentionedBots = computed<BotId[]>(() => {
  const found: BotId[] = []
  const matches = draft.value.match(MENTION_REGEX) ?? []
  for (const raw of matches) {
    const token = raw.slice(1).toLowerCase()
    if (token === 'everyone') {
      return BOT_LIST.map((b) => b.id)
    }
    if ((token === 'assistant' || token === 'ai-assistant' || token === 'dev' || token === 'ops') && !found.includes(token)) {
      found.push(token)
    }
  }
  return found
})

const mentionEveryone = computed(() => mentionedBots.value.length === BOT_LIST.length)

const draftSegments = computed(() => {
  const text = draft.value
  if (!text) return []
  const out: { text: string; mention: boolean }[] = []
  let lastIdx = 0
  const re = new RegExp(MENTION_REGEX.source, 'gi')
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > lastIdx) {
      out.push({ text: text.slice(lastIdx, m.index), mention: false })
    }
    out.push({ text: m[0], mention: true })
    lastIdx = m.index + m[0].length
  }
  if (lastIdx < text.length) {
    out.push({ text: text.slice(lastIdx), mention: false })
  }
  return out
})

type LayoutMode = 'modal' | 'sidebar' | 'fullscreen'
const layoutMode = ref<LayoutMode>('modal')
const modalWidth = ref<number | null>(null)
const modalHeight = ref<number | null>(null)
const sidebarWidth = ref(420)

const dialogStyle = computed(() => {
  if (layoutMode.value === 'sidebar') {
    return { width: `${sidebarWidth.value}px`, maxWidth: '92vw' }
  }
  if (layoutMode.value === 'modal' && (modalWidth.value || modalHeight.value)) {
    return {
      width: modalWidth.value ? `${modalWidth.value}px` : undefined,
      maxWidth: modalWidth.value ? '96vw' : undefined,
      height: modalHeight.value ? `${modalHeight.value}px` : undefined
    }
  }
  return {}
})

let isSwitchingMode = false
let justResized = false

function onDialogClose() {
  if (isSwitchingMode || dialogRef.value?.open) return
  closeChat()
}

function syncDialogOpenMode() {
  const el = dialogRef.value
  if (!el || !isOpen.value) return
  const pageX = window.scrollX
  const pageY = window.scrollY
  isSwitchingMode = true
  if (el.open) el.close()
  if (layoutMode.value === 'sidebar') {
    el.show()
  } else {
    el.showModal()
  }
  window.scrollTo(pageX, pageY)
  void nextTick(() => {
    window.scrollTo(pageX, pageY)
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
    inputRef.value?.focus({ preventScroll: true })
  })
  setTimeout(() => {
    isSwitchingMode = false
  }, 0)
}

function toggleLayout(target: 'sidebar' | 'fullscreen') {
  layoutMode.value = layoutMode.value === target ? 'modal' : target
  syncDialogOpenMode()
}

function startResize(
  kind: 'sidebar' | 'modal-corner' | 'modal-left' | 'modal-right' | 'modal-bottom',
  e: PointerEvent
) {
  e.preventDefault()
  e.stopPropagation()
  const el = dialogRef.value
  if (!el) return
  justResized = true
  const startX = e.clientX
  const startY = e.clientY
  const rect = el.getBoundingClientRect()
  const startW = rect.width
  const startH = rect.height

  function onMove(ev: PointerEvent) {
    const maxW = Math.floor(window.innerWidth * 0.96)
    const maxH = Math.floor(window.innerHeight * 0.92)
    if (kind === 'sidebar') {
      const nextW = Math.round(startW + (startX - ev.clientX))
      sidebarWidth.value = Math.min(Math.max(nextW, 320), Math.floor(window.innerWidth * 0.85))
    } else if (kind === 'modal-left') {
      const nextW = Math.round(startW + (startX - ev.clientX) * 2)
      modalWidth.value = Math.min(Math.max(nextW, 360), maxW)
    } else if (kind === 'modal-right') {
      const nextW = Math.round(startW + (ev.clientX - startX) * 2)
      modalWidth.value = Math.min(Math.max(nextW, 360), maxW)
    } else if (kind === 'modal-bottom') {
      const nextH = Math.round(startH + (ev.clientY - startY) * 2)
      modalHeight.value = Math.min(Math.max(nextH, 420), maxH)
    } else {
      const nextW = Math.round(startW + (ev.clientX - startX) * 2)
      const nextH = Math.round(startH + (ev.clientY - startY) * 2)
      modalWidth.value = Math.min(Math.max(nextW, 360), maxW)
      modalHeight.value = Math.min(Math.max(nextH, 420), maxH)
    }
  }

  function onUp() {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    setTimeout(() => {
      justResized = false
    }, 150)
  }

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
}

function getBotProfile(id?: string) {
  return (id && BOT_PROFILES[id as keyof typeof BOT_PROFILES]) || BOT_PROFILES.assistant
}

const currentBot = computed(() => getBotProfile(mentionedBots.value[0] || activeBot.value))

watch(isOpen, async (open) => {
  if (!dialogRef.value) return
  if (open) {
    if (!draft.value.trim()) {
      draft.value = `@${activeBot.value} `
    }
    if (!dialogRef.value.open) {
      const pageX = window.scrollX
      const pageY = window.scrollY
      if (layoutMode.value === 'sidebar') {
        dialogRef.value.show()
      } else {
        dialogRef.value.showModal()
      }
      window.scrollTo(pageX, pageY)
    }
    await nextTick()
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
    inputRef.value?.focus({ preventScroll: true })
  } else {
    confirmingClear.value = false
    if (dialogRef.value.open) {
      dialogRef.value.close()
    }
  }
})

function onConfirmClear() {
  confirmingClear.value = false
  void clearHistory()
}

function insertInlineMention(tag: string) {
  const el = inputRef.value
  const current = draft.value
  if (!el) {
    const sep = current.length > 0 && !/\s$/.test(current) ? ' ' : ''
    draft.value = `${current}${sep}${tag} `
    return
  }
  const start = el.selectionStart ?? current.length
  const end = el.selectionEnd ?? current.length
  const before = current.slice(0, start)
  const after = current.slice(end)
  const needsLeadingSpace = before.length > 0 && !/\s$/.test(before)
  const insert = `${needsLeadingSpace ? ' ' : ''}${tag} `
  draft.value = `${before}${insert}${after}`
  const nextPos = before.length + insert.length
  void nextTick(() => {
    autoResizeInput()
    el.focus()
    el.setSelectionRange(nextPos, nextPos)
  })
}

function onPickBot(id: BotId) {
  selectBot(id)
  const trailingSame = new RegExp(`(?:^|\\s)@${id}\\s*$`, 'i')
  if (trailingSame.test(draft.value)) {
    inputRef.value?.focus()
    return
  }
  insertInlineMention(`@${id}`)
}

function onToggleEveryone() {
  if (/(?:^|\s)@everyone\b/i.test(draft.value)) {
    draft.value = draft.value.replace(/(?:^|\s)@everyone\b\s*/gi, ' ').trimStart()
  } else {
    insertInlineMention('@everyone')
  }
  void nextTick(() => {
    autoResizeInput()
    inputRef.value?.focus()
  })
}

const MENTION_OPTIONS: { id: BotId | 'everyone'; role: string; image?: string }[] = [
  ...BOT_LIST.map((b) => ({ id: b.id, role: b.role, image: b.image })),
  { id: 'everyone', role: 'Ask all 4 bots together' }
]

const mentionMatch = computed(() => draft.value.match(/(?:^|\s)@([a-z-]*)$/i))
const mentionMenuOpen = computed(() => Boolean(mentionMatch.value))
const mentionActiveIdx = ref(0)

const filteredMentions = computed(() => {
  const query = (mentionMatch.value?.[1] ?? '').toLowerCase()
  return MENTION_OPTIONS.filter((opt) => opt.id.includes(query))
})

watch(filteredMentions, () => {
  mentionActiveIdx.value = 0
})

function applyMentionOption(id: BotId | 'everyone') {
  if (id !== 'everyone') {
    selectBot(id)
  }
  draft.value = draft.value.replace(/(?:^|\s)@[a-z-]*$/i, (m) => (m.startsWith(' ') ? ` @${id} ` : `@${id} `))
  void nextTick(() => {
    autoResizeInput()
    const el = inputRef.value
    if (el) {
      el.focus()
      const end = draft.value.length
      el.setSelectionRange(end, end)
    }
  })
}

function syncBackdropScroll() {
  if (backdropRef.value && inputRef.value) {
    backdropRef.value.scrollTop = inputRef.value.scrollTop
  }
}

function autoResizeInput() {
  const el = inputRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  syncBackdropScroll()
}

watch(draft, (val) => {
  if (!val) {
    void nextTick(() => {
      if (inputRef.value) inputRef.value.style.height = 'auto'
    })
  }
})

function onInputKeydown(e: KeyboardEvent) {
  if (mentionMenuOpen.value && filteredMentions.value.length > 0) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      mentionActiveIdx.value = (mentionActiveIdx.value + 1) % filteredMentions.value.length
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      mentionActiveIdx.value =
        (mentionActiveIdx.value - 1 + filteredMentions.value.length) % filteredMentions.value.length
      return
    }
    if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault()
      const picked = filteredMentions.value[mentionActiveIdx.value]
      if (picked) applyMentionOption(picked.id)
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      draft.value = draft.value.replace(/@[a-z-]*$/i, '')
      return
    }
  }
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    onSubmit()
  }
}

watch(
  () => messages.value.map((m) => m.text).join(''),
  async () => {
    await nextTick()
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
  }
)

function onBackdropClick(e: MouseEvent) {
  if (justResized) return
  if (e.target === dialogRef.value) {
    closeChat()
  }
}

function buildOutgoingText(raw: string): { text: string; targets?: BotId[] } {
  const clean = raw.trim()
  if (!clean) return { text: '' }
  const targets = mentionedBots.value.length > 0 ? [...mentionedBots.value] : [activeBot.value]
  return { text: clean, targets }
}

function onSubmit() {
  const { text, targets } = buildOutgoingText(draft.value)
  if (!text) return
  draft.value = ''
  void sendOrSteer(text, targets)
}

function onQueue() {
  const { text, targets } = buildOutgoingText(draft.value)
  if (!text) return
  draft.value = ''
  void queueFollowUp(text, targets)
}

interface MessageSegment {
  type: 'text' | 'bold' | 'link'
  label: string
  href?: string
  external?: boolean
  isPdf?: boolean
}

function isSafeHref(raw: string): boolean {
  return (
    raw.startsWith('https://') ||
    raw.startsWith('mailto:') ||
    (raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('\\'))
  )
}

function parseMessageSegments(rawText: string): MessageSegment[] {
  const text = rawText.replace(/^\s*(?:\*{0,2}\[(?:ASSISTANT|AI-ASSISTANT|DEV|OPS|OPS BOT)\]\s*:?\*{0,2}\s*)+/i, '')
  const segments: MessageSegment[] = []
  const tokenRe = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', label: text.slice(lastIndex, match.index) })
    }
    if (match[1] && match[2] && isSafeHref(match[2])) {
      const href = match[2]
      segments.push({
        type: 'link',
        label: match[1],
        href,
        external: href.startsWith('https://'),
        isPdf: href === '/Nicki_Marty_Pecision_Resume.pdf'
      })
    } else if (match[3]) {
      segments.push({ type: 'bold', label: match[3] })
    } else {
      segments.push({ type: 'text', label: match[0] })
    }
    lastIndex = tokenRe.lastIndex
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', label: text.slice(lastIndex) })
  }
  return segments
}

interface ActionLink {
  label: string
  href: string
  external: boolean
  isPdf: boolean
}

function extractActionLinks(text: string): ActionLink[] {
  const seen = new Set<string>()
  const actions: ActionLink[] = []
  for (const seg of parseMessageSegments(text)) {
    if (seg.type !== 'link' || !seg.href || seen.has(seg.href)) continue
    seen.add(seg.href)
    actions.push({
      label: seg.label,
      href: seg.href,
      external: seg.href.startsWith('https://') || seg.href.startsWith('mailto:'),
      isPdf: Boolean(seg.isPdf)
    })
    if (actions.length >= 3) break
  }
  return actions
}

function onInternalNavigate(href: string) {
  if (layoutMode.value !== 'sidebar') {
    closeChat()
  }
  void navigateTo(href)
}

function onQuickSend(text: string) {
  if (isStreaming.value) {
    void queueFollowUp(text)
  } else {
    void sendOrSteer(text)
  }
}
</script>

<style scoped>
.chat-dialog {
  max-width: 600px;
  position: fixed;
  overflow: hidden;
}

.chat-dialog.mode-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: auto;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  z-index: 60;
  box-shadow: -4px 0 0 var(--hb-outline);
}

.chat-dialog.mode-fullscreen {
  width: 100vw;
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  margin: 0;
}

.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

.chat-dialog.mode-sidebar .chat-messages,
.chat-dialog.mode-fullscreen .chat-messages {
  flex: 1;
  max-height: none;
}

.chat-dialog.mode-modal .chat-messages {
  flex: 1;
}

.chat-dialog.mode-modal.is-resized .chat-messages {
  max-height: none;
}

.chat-mode-btn.is-active {
  background-color: var(--hb-pill-sand);
  color: var(--hb-primary);
}

.resize-handle-left {
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 100%;
  cursor: ew-resize;
  z-index: 5;
}

.resize-handle-right {
  position: absolute;
  top: 0;
  right: 0;
  width: 6px;
  height: 100%;
  cursor: ew-resize;
  z-index: 5;
}

.resize-handle-bottom {
  position: absolute;
  left: 0;
  right: 16px;
  bottom: 0;
  height: 6px;
  cursor: ns-resize;
  z-index: 5;
}

.resize-handle-corner {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 14px;
  height: 14px;
  cursor: nwse-resize;
  background: linear-gradient(
    135deg,
    transparent 45%,
    var(--hb-outline) 45%,
    var(--hb-outline) 58%,
    transparent 58%,
    transparent 72%,
    var(--hb-outline) 72%,
    var(--hb-outline) 85%,
    transparent 85%
  );
  z-index: 5;
}

@media (max-width: 640px) {
  .chat-sidebar-btn {
    display: none;
  }
}

.chat-titlebar {
  background-color: var(--hb-primary);
  color: var(--hb-on-primary);
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.chat-heading {
  margin: 0;
  font-size: 13px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chat-title-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.chat-mode-btn,
.chat-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 8px;
  white-space: nowrap;
  flex-shrink: 0;
  background-color: var(--hb-card);
  color: var(--hb-primary);
  border: 2px solid var(--hb-outline);
  font-family: var(--font-pixel);
  font-size: 11px;
}

.chat-confirm-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background-color: var(--hb-pill-sand);
  border-bottom: 2px solid var(--hb-outline);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--hb-primary);
}

.chat-confirm-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.chat-tabs {
  background-color: var(--hb-surface);
  border-bottom: 2px solid var(--hb-outline);
  padding: 8px 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chat-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: var(--hb-card);
  border: 2px solid var(--hb-outline);
  padding: 4px 8px;
  font-family: var(--font-pixel);
  font-size: 11px;
}

.chat-tab.is-active {
  background-color: var(--hb-pill-sand);
  box-shadow: var(--shadow-pixel-sm);
}

.chat-messages {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 280px;
  overflow-y: auto;
  background-color: var(--hb-surface);
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.chat-messages::-webkit-scrollbar {
  display: none;
}

.chat-msg {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.chat-msg-user {
  justify-content: flex-end;
}

.chat-join-divider {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  align-self: center;
  background-color: var(--hb-pill-oat);
  border: 1.5px solid var(--hb-outline);
  padding: 3px 10px;
  font-family: var(--font-pixel);
  font-size: 10px;
  color: var(--hb-primary);
}

.chat-bubble {
  background-color: var(--hb-card);
  border: 2px solid var(--hb-outline);
  box-shadow: var(--shadow-pixel-sm);
  padding: 10px 12px;
  max-width: 85%;
  font-size: 13px;
  white-space: pre-wrap;
}

.chat-msg-user .chat-bubble {
  background-color: var(--hb-pill-sand);
}

.chat-bubble p {
  margin: 4px 0 0;
}

.chat-notice,
.chat-queue-bar {
  padding: 6px 14px;
  border-top: 2px solid var(--hb-outline-subtle);
  background-color: var(--hb-pill-blush);
  font-size: 12px;
  color: var(--hb-primary);
}

.chat-starters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 14px;
  border-top: 2px solid var(--hb-outline-subtle);
  background-color: var(--hb-card);
}

.starter-pill {
  background-color: var(--hb-pill-oat);
  border: 1.5px solid var(--hb-outline);
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--hb-primary);
}

.starter-pill:hover {
  background-color: var(--hb-pill-sand);
}

.starter-pill-resume {
  background-color: var(--hb-pill-sand);
  text-decoration: none;
}

.chat-inline-link {
  color: var(--hb-primary);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.chat-action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.chat-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border: 2px solid var(--hb-outline);
  background-color: var(--hb-pill-sand);
  color: var(--hb-primary);
  font-family: var(--font-pixel);
  font-size: 11px;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--hb-outline);
}

.chat-action-btn:hover {
  background-color: var(--hb-surface);
}

.chat-form {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 12px 14px;
  border-top: 2px solid var(--hb-outline);
  background-color: var(--hb-card);
}

.mention-menu {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: calc(100% + 4px);
  background-color: var(--hb-card);
  border: 2px solid var(--hb-outline);
  box-shadow: var(--shadow-pixel-sm);
  display: flex;
  flex-direction: column;
  z-index: 20;
}

.mention-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(28, 22, 18, 0.14);
  color: var(--hb-primary);
  font-family: var(--font-mono);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.mention-menu-item:last-child {
  border-bottom: none;
}

.mention-menu-item.is-active,
.mention-menu-item:hover {
  background-color: var(--hb-pill-sand);
}

.mention-menu-tag {
  font-family: var(--font-pixel);
  font-size: 11px;
}

.mention-menu-role {
  opacity: 0.75;
  margin-left: auto;
  font-size: 11px;
}

.chat-input-box {
  flex: 1;
  position: relative;
  border: 2px solid var(--hb-outline);
  background-color: var(--hb-surface);
  overflow: hidden;
}

.chat-input-box:focus-within {
  outline: 2px solid var(--hb-primary);
  outline-offset: 1px;
}

.chat-input-backdrop,
.chat-input {
  width: 100%;
  margin: 0;
  padding: 8px 10px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-wrap: break-word;
  box-sizing: border-box;
}

.chat-input-backdrop {
  position: absolute;
  inset: 0;
  color: var(--hb-primary);
  pointer-events: none;
  overflow: hidden;
}

.inline-mention {
  background-color: var(--hb-pill-sand);
  color: var(--hb-primary);
  box-shadow: inset 0 -2px 0 var(--hb-outline);
  border-radius: 0;
}

.chat-input {
  position: relative;
  display: block;
  border: none;
  background: transparent;
  color: transparent;
  caret-color: var(--hb-primary);
  resize: none;
  max-height: 120px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.chat-input::placeholder {
  color: var(--hb-muted, #6f6257);
}

.chat-input::-webkit-scrollbar {
  display: none;
}

.chat-input:focus {
  outline: none;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

/* Offline State */
.offline-sheet {
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 18px;
  background-color: var(--hb-surface);
}

.offline-bots {
  display: flex;
  gap: 16px;
}

.bot-bow {
  transform: rotate(24deg) translateY(2px);
  transform-origin: bottom center;
}

.offline-letter {
  background-color: var(--hb-card);
  border: 2px solid var(--hb-outline);
  box-shadow: var(--shadow-pixel-sm);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.offline-letter p {
  margin: 0;
}

.offline-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
</style>
