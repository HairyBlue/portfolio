import { ref, computed, watch } from 'vue'
import type { BotId } from './useAgentChat'

export interface ChatMessage {
  id: string
  sender: 'user' | 'bot'
  text: string
  steered?: boolean
  botId?: BotId
  joinedBot?: BotId
  status?: 'streaming' | 'stopped' | 'failed' | 'done'
  remainingBots?: BotId[]
}

const VALID_BOT_IDS = new Set<BotId>(['assistant', 'ai-assistant', 'dev', 'ops'])

type DurableState = {
  histories: Record<BotId, ChatMessage[]>
  queues: Record<BotId, string[]>
}

const EMPTY_STATE = (): DurableState => ({
  histories: { assistant: [], 'ai-assistant': [], dev: [], ops: [] },
  queues: { assistant: [], 'ai-assistant': [], dev: [], ops: [] }
})

// Client-only singleton for PI Durable + IndexedDbStorage
let initPromise: Promise<void> | null = null
let persistFn: ((state: DurableState) => Promise<void>) | null = null

export function useDurableChat(
  activeBot: Ref<BotId>,
  setOnline: (val: boolean) => void
) {
  const state = ref<DurableState>(EMPTY_STATE())
  const streamingBot = ref<BotId | null>(null)
  const errorNote = ref('')

  let abortController: AbortController | null = null
  let activeRunId = 0
  let activeTurnPromise: Promise<void> | null = null
  let suppressQueueDrain = false

  const messages = computed(() => state.value.histories.assistant)
  const queuedMessages = computed(() => state.value.queues.assistant)
  const isStreaming = computed(() => streamingBot.value !== null)

  async function ensureDurableStore() {
    if (!import.meta.client) return
    if (initPromise) return initPromise

    initPromise = (async () => {
      try {
        const [{ createSession, defineDoc }, { IndexedDbStorage }, { BACKGROUND_CONTEXT }] =
          await Promise.all([
            import('@earendil-works/pi-durable'),
            import('@earendil-works/pi-durable/storage/indexeddb'),
            import('@earendil-works/chord/context')
          ])

        const storage = await IndexedDbStorage.open('hairyblue-portfolio-chat')
        const session = createSession(storage)
        const chatDoc = defineDoc<DurableState>({
          kind: 'portfolio.chat_state',
          version: 1,
          scope: 'session',
          initial: EMPTY_STATE,
          checkpointWhen: () => true
        })

        const existing = await session.snapshot(chatDoc, BACKGROUND_CONTEXT)
        if (existing?.histories) {
          state.value = {
            histories: {
              assistant: [...(existing.histories.assistant || [])],
              'ai-assistant': [...(existing.histories['ai-assistant'] || [])],
              dev: [...(existing.histories.dev || [])],
              ops: [...(existing.histories.ops || [])]
            },
            queues: {
              assistant: [...(existing.queues?.assistant || [])],
              'ai-assistant': [...(existing.queues?.['ai-assistant'] || [])],
              dev: [...(existing.queues?.dev || [])],
              ops: [...(existing.queues?.ops || [])]
            }
          }
        }

        persistFn = async (nextState: DurableState) => {
          const snapshot = JSON.parse(JSON.stringify(nextState)) as DurableState
          await session.commit(async (tx) => {
            const draft = await tx.doc(chatDoc)
            draft.histories = snapshot.histories
            draft.queues = snapshot.queues
          }, BACKGROUND_CONTEXT)
        }
      } catch {
        // Fallback to in-memory reactive state if IndexedDB is blocked (e.g. private mode)
        persistFn = null
      }
    })()

    return initPromise
  }

  async function saveState() {
    if (persistFn) {
      try {
        await persistFn(state.value)
      } catch {
        // Non-fatal persistence error
      }
    }
  }

const BOT_PREFIX_RE = /^\s*(?:\*{0,2}\[(?:ASSISTANT|AI-ASSISTANT|DEV|OPS|OPS BOT)\]\s*:?\*{0,2}\s*)+/i

function stripBotPrefix(text: string): string {
  return text.replace(BOT_PREFIX_RE, '')
}

  async function streamSingleBot(
    currentTarget: BotId,
    liveBotMsg: ChatMessage,
    targetsLength: number,
    prevResponder: BotId,
    isContinue: boolean,
    controller: AbortController
  ): Promise<'ok' | 'empty' | 'offline' | 'ratelimit'> {
    const thread = state.value.histories.assistant
    const turns = thread
      .filter((m) => m.id !== liveBotMsg.id && m.text.trim().length > 0 && m.status !== 'failed')
      .slice(-24)
      .map((m) => {
        const clean = m.sender === 'bot' ? stripBotPrefix(m.text) : m.text
        return {
          role: m.sender === 'user' ? 'user' : 'assistant',
          content:
            m.sender === 'bot' && (m.botId ?? 'assistant') !== currentTarget
              ? `(From @${m.botId ?? 'assistant'}): ${clean}`
              : clean
        }
      })

    if (isContinue && liveBotMsg.text.trim().length > 0) {
      turns.push({ role: 'assistant', content: liveBotMsg.text })
      turns.push({
        role: 'user',
        content: 'Continue your previous reply right where you left off without repeating what you already wrote.'
      })
    } else if (turns.length > 0 && turns[turns.length - 1]?.role === 'assistant') {
      turns.push({
        role: 'user',
        content: `Now it is @${currentTarget}'s turn to respond to the user's request above.`
      })
    }

    streamingBot.value = currentTarget
    const res = await fetch('/api/agent/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ botId: currentTarget, messages: turns }),
      signal: controller.signal
    })

    if (res.status === 503) {
      setOnline(false)
      return 'offline'
    }

    if (res.status === 429) {
      errorNote.value = 'Too many requests — please wait a few seconds and try again.'
      return 'ratelimit'
    }

    if (!res.ok || !res.body) {
      setOnline(false)
      return 'offline'
    }

    const headerBot = res.headers.get('X-Routed-Bot') as BotId | null
    const resolvedBot =
      targetsLength > 1 || isContinue
        ? currentTarget
        : (headerBot && VALID_BOT_IDS.has(headerBot) ? headerBot : currentTarget)
    liveBotMsg.botId = resolvedBot
    activeBot.value = resolvedBot
    if (!isContinue && resolvedBot !== prevResponder) {
      liveBotMsg.joinedBot = resolvedBot
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let receivedChars = 0

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed.startsWith('data:')) continue
        const payload = trimmed.slice(5).trim()
        if (!payload || payload === '[DONE]') continue
        try {
          const parsed = JSON.parse(payload) as {
            choices?: { delta?: { content?: string } }[]
          }
          const delta = parsed.choices?.[0]?.delta?.content
          if (delta) {
            liveBotMsg.text = stripBotPrefix(liveBotMsg.text + delta)
            receivedChars += delta.length
          }
        } catch {
          // Ignore partial JSON frames
        }
      }
    }

    return receivedChars > 0 ? 'ok' : 'empty'
  }

  async function executeSequence(
    targets: BotId[],
    resumeMsg?: ChatMessage
  ) {
    const thread = state.value.histories.assistant
    const runId = ++activeRunId
    suppressQueueDrain = false

    const turnWork = (async () => {
      let currentIdx = 0
      let activeMsg: ChatMessage | undefined
      try {
        for (currentIdx = 0; currentIdx < targets.length; currentIdx++) {
          const currentTarget = targets[currentIdx]!
          const isResumingFirst = currentIdx === 0 && Boolean(resumeMsg)
          const remaining = targets.slice(currentIdx + 1)

          const prevBotMsg = [...thread]
            .reverse()
            .find((m) => m.sender === 'bot' && (!resumeMsg || m.id !== resumeMsg.id))
          const prevResponder: BotId = prevBotMsg?.botId ?? currentTarget

          let liveBotMsg: ChatMessage
          let isContinue = false
          if (isResumingFirst && resumeMsg) {
            liveBotMsg = resumeMsg
            isContinue = liveBotMsg.status === 'stopped' && liveBotMsg.text.trim().length > 0
            if (liveBotMsg.status === 'failed') {
              liveBotMsg.text = ''
            }
            liveBotMsg.status = 'streaming'
            liveBotMsg.remainingBots = remaining.length > 0 ? remaining : undefined
          } else {
            const botMsg: ChatMessage = {
              id: crypto.randomUUID(),
              sender: 'bot',
              text: '',
              botId: currentTarget,
              status: 'streaming',
              remainingBots: remaining.length > 0 ? remaining : undefined
            }
            const idx = thread.push(botMsg) - 1
            liveBotMsg = thread[idx]!
          }
          activeMsg = liveBotMsg
          await saveState()

          const controller = new AbortController()
          abortController = controller

          const outcome = await streamSingleBot(
            currentTarget,
            liveBotMsg,
            targets.length,
            prevResponder,
            isContinue,
            controller
          )

          if (outcome === 'offline' || outcome === 'ratelimit') {
            if (!liveBotMsg.text.trim()) {
              liveBotMsg.text =
                outcome === 'ratelimit'
                  ? 'Rate limit reached — click Retry in a few seconds to continue.'
                  : 'I could not generate a reply right now. Please try again or email pecision.nickimarty@gmail.com.'
            }
            liveBotMsg.status = 'failed'
            liveBotMsg.remainingBots = remaining.length > 0 ? remaining : undefined
            await saveState()
            return
          }

          if (outcome === 'empty') {
            if (!liveBotMsg.text.trim()) {
              liveBotMsg.text = 'I could not generate a reply right now. Please try again or email pecision.nickimarty@gmail.com.'
            }
            liveBotMsg.status = 'failed'
            liveBotMsg.remainingBots = remaining.length > 0 ? remaining : undefined
            await saveState()
            return
          }

          liveBotMsg.status = 'done'
          liveBotMsg.remainingBots = undefined
          await saveState()

          // Bot-to-bot coordination: if a bot explicitly invites a teammate with @handle, let them chime in once
          if (targets.length === 1) {
            const handoffMatch = liveBotMsg.text.match(/(?:^|\s)@(ai-assistant|assistant|dev|ops)\b/i)
            const invited = handoffMatch?.[1]?.toLowerCase() as BotId | undefined
            if (invited && VALID_BOT_IDS.has(invited) && invited !== currentTarget && !targets.includes(invited)) {
              targets.push(invited)
            }
          }
        }
      } catch (err) {
        const remaining = targets.slice(currentIdx + 1)
        if ((err as Error)?.name === 'AbortError') {
          if (activeMsg) {
            activeMsg.status = activeMsg.text.trim() ? 'stopped' : 'failed'
            if (!activeMsg.text.trim()) {
              activeMsg.text = 'Stopped before reply finished.'
            }
            activeMsg.remainingBots = remaining.length > 0 ? remaining : undefined
          }
          await saveState()
        } else {
          if (activeMsg) {
            activeMsg.status = 'failed'
            if (!activeMsg.text.trim()) {
              activeMsg.text = 'I could not generate a reply right now. Please try again or email pecision.nickimarty@gmail.com.'
            }
            activeMsg.remainingBots = remaining.length > 0 ? remaining : undefined
          }
          setOnline(false)
          await saveState()
        }
      } finally {
        if (runId === activeRunId) {
          streamingBot.value = null
          abortController = null
          activeTurnPromise = null
          if (!suppressQueueDrain) {
            const nextQueued = state.value.queues.assistant.shift()
            if (nextQueued) {
              await saveState()
              void runTurn(activeBot.value, nextQueued, false)
            }
          }
        }
      }
    })()

    activeTurnPromise = turnWork
    await turnWork
  }

  async function runTurn(
    targetBot: BotId,
    userText: string,
    steered = false,
    extraBots: BotId[] = []
  ) {
    errorNote.value = ''
    await ensureDurableStore()

    const thread = state.value.histories.assistant
    thread.push({
      id: crypto.randomUUID(),
      sender: 'user',
      text: userText,
      steered
    })

    const targets: BotId[] = [targetBot, ...extraBots.filter((b) => b !== targetBot)]
    await executeSequence(targets)
  }

  async function resumeMessage(messageId: string) {
    if (streamingBot.value !== null) return
    errorNote.value = ''
    await ensureDurableStore()

    const thread = state.value.histories.assistant
    const targetMsg = thread.find((m) => m.id === messageId && m.sender === 'bot')
    if (!targetMsg) return

    const bot = targetMsg.botId ?? activeBot.value
    const rest = (targetMsg.remainingBots ?? []).filter((b) => b !== bot)
    await executeSequence([bot, ...rest], targetMsg)
  }

  async function sendOrSteer(text: string, targetBots?: BotId[]) {
    const clean = text.trim()
    if (!clean) return
    const primary = targetBots?.[0] ?? activeBot.value
    const extras = targetBots && targetBots.length > 1 ? targetBots.slice(1) : []

    if (streamingBot.value !== null && abortController) {
      suppressQueueDrain = true
      abortController.abort()
      const prev = activeTurnPromise
      if (prev) {
        await prev.catch(() => {})
      }
      await runTurn(primary, clean, true, extras)
      return
    }

    await runTurn(primary, clean, false, extras)
  }

  async function queueFollowUp(text: string, targetBots?: BotId[]) {
    const clean = text.trim()
    if (!clean) return
    await ensureDurableStore()
    const primary = targetBots?.[0] ?? activeBot.value
    const extras = targetBots && targetBots.length > 1 ? targetBots.slice(1) : []
    if (streamingBot.value === null) {
      await runTurn(primary, clean, false, extras)
      return
    }
    state.value.queues.assistant.push(clean)
    await saveState()
  }

  function stopStream() {
    if (streamingBot.value !== null) {
      suppressQueueDrain = true
      abortController?.abort()
    }
  }

  async function clearHistory() {
    await ensureDurableStore()
    state.value.histories.assistant = []
    state.value.queues.assistant = []
    errorNote.value = ''
    await saveState()
  }

  watch(activeBot, () => {
    errorNote.value = ''
    if (import.meta.client) {
      void ensureDurableStore()
    }
  }, { immediate: true })

  return {
    messages,
    queuedMessages,
    isStreaming,
    errorNote,
    sendOrSteer,
    queueFollowUp,
    stopStream,
    resumeMessage,
    clearHistory
  }
}
