import { defineEventHandler, readBody, getHeader, getRequestIP, setResponseHeaders, createError } from 'h3'
import {
  checkRateLimit,
  checkServerGuardrail,
  detectSpecialistBot,
  getAgentEnvConfig,
  getSystemPrompt,
  LIMITS,
  sanitizeHistoryTurn,
  type BotId
} from '../../utils/agentConfig'
import {
  runJevGate,
  streamChatWithFailover,
  type ChatTurn
} from '../../utils/agentProviders'

const VALID_BOTS = new Set<BotId>(['assistant', 'ai-assistant', 'dev', 'ops'])

function sseChunk(text: string): Uint8Array {
  const payload = JSON.stringify({ choices: [{ delta: { content: text } }] })
  return new TextEncoder().encode(`data: ${payload}\n\ndata: [DONE]\n\n`)
}

export default defineEventHandler(async (event) => {
  const config = getAgentEnvConfig(event)

  // Kill switch -> instant 503 for Offline "Notice to Readers" bowing-bots letter
  if (!config.serviceEnabled) {
    throw createError({ statusCode: 503, statusMessage: 'Agent desk temporarily offline' })
  }

  const ip = getHeader(event, 'cf-connecting-ip') || getRequestIP(event) || 'unknown'
  if (!checkRateLimit(ip)) {
    throw createError({ statusCode: 429, statusMessage: 'Rate limit exceeded. Please wait a moment.' })
  }

  const body = await readBody<{ botId?: string; messages?: unknown }>(event)
  const rawBot = typeof body?.botId === 'string' ? body.botId : 'assistant'
  const requestedBot: BotId = VALID_BOTS.has(rawBot as BotId) ? (rawBot as BotId) : 'assistant'

  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'Messages array is required.' })
  }

  const sanitizedTurns: ChatTurn[] = body.messages
    .slice(-LIMITS.maxTurns)
    .filter((m): m is ChatTurn => {
      return (
        typeof m === 'object' &&
        m !== null &&
        ((m as ChatTurn).role === 'user' || (m as ChatTurn).role === 'assistant') &&
        typeof (m as ChatTurn).content === 'string' &&
        (m as ChatTurn).content.trim().length > 0
      )
    })
    .map((m) => ({
      role: m.role,
      content: sanitizeHistoryTurn(m.content).slice(0, LIMITS.maxInputChars)
    }))
    .filter((m) => m.content.length > 0)

  const lastUserIndex = sanitizedTurns.findLastIndex((m) => m.role === 'user')
  if (lastUserIndex === -1) {
    throw createError({ statusCode: 400, statusMessage: 'At least one user message is required.' })
  }
  const lastUser = sanitizedTurns[lastUserIndex]!

  // Strip offending prior user turns (and any immediately paired assistant turn) plus offending assistant turns
  const filteredTurns: ChatTurn[] = []
  let skipNextAssistant = false
  for (let i = 0; i < sanitizedTurns.length; i++) {
    const turn = sanitizedTurns[i]!
    if (i === lastUserIndex) {
      filteredTurns.push(turn)
      break
    }
    if (turn.role === 'user') {
      if (!checkServerGuardrail(turn.content).allowed) {
        skipNextAssistant = true
        continue
      }
      skipNextAssistant = false
      filteredTurns.push(turn)
    } else {
      if (skipNextAssistant) {
        skipNextAssistant = false
        continue
      }
      if (!checkServerGuardrail(turn.content).allowed) {
        continue
      }
      filteredTurns.push(turn)
    }
  }

  const abortController = new AbortController()
  const webSignal = (event as { web?: { request?: { signal?: AbortSignal } } }).web?.request?.signal
  if (webSignal) {
    if (webSignal.aborted) abortController.abort()
    else webSignal.addEventListener('abort', () => abortController.abort(), { once: true })
  }
  event.node.res.on('close', () => {
    if (!event.node.res.writableEnded) {
      abortController.abort()
    }
  })

  try {
    // Layer 1: Jev front-door guardrail (default enabled; falls back to Layer 2 + 3 if disabled/unreachable)
    const jev = await runJevGate(
      config,
      lastUser.content,
      requestedBot,
      abortController.signal,
      filteredTurns.slice(0, -1)
    )
    // Layer 2: Deterministic server-side pre-LLM guardrail (ALWAYS active)
    const serverGuard = jev.allowed ? checkServerGuardrail(lastUser.content) : { allowed: true }
    const routedBot: BotId =
      jev.routedBot !== requestedBot
        ? jev.routedBot
        : detectSpecialistBot(lastUser.content, requestedBot)

    setResponseHeaders(event, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Routed-Bot': routedBot
    })

    if (!jev.allowed || !serverGuard.allowed) {
      const refusal =
        (!jev.allowed ? jev.reason : serverGuard.reason) ||
        'I can only answer questions about Nicki’s portfolio and services.'
      return new ReadableStream({
        start(controller) {
          controller.enqueue(sseChunk(refusal))
          controller.close()
        }
      })
    }

    const systemPrompt = getSystemPrompt(routedBot)
    const upstream = await streamChatWithFailover(
      config,
      systemPrompt,
      filteredTurns,
      abortController.signal
    )

    if (!upstream || !upstream.body) {
      throw createError({ statusCode: 503, statusMessage: 'All AI providers are currently unavailable.' })
    }

    return upstream.body
  } catch (err) {
    if ((err as Error)?.name === 'AbortError' || abortController.signal.aborted) {
      return new ReadableStream({
        start(controller) {
          controller.close()
        }
      })
    }
    throw err
  }
})
