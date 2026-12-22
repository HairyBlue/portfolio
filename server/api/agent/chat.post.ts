import { defineEventHandler, readBody, getHeader, getRequestIP, setResponseHeaders, createError } from 'h3'
import {
  checkRateLimit,
  detectSpecialistBot,
  getAgentEnvConfig,
  getSystemPrompt,
  LIMITS,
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
      content: m.content.trim().slice(0, LIMITS.maxInputChars)
    }))

  const lastUser = [...sanitizedTurns].reverse().find((m) => m.role === 'user')
  if (!lastUser) {
    throw createError({ statusCode: 400, statusMessage: 'At least one user message is required.' })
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
    const jev = await runJevGate(config, lastUser.content, requestedBot, abortController.signal)
    const routedBot: BotId = detectSpecialistBot(lastUser.content, requestedBot)

    setResponseHeaders(event, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Routed-Bot': routedBot
    })

    if (!jev.allowed) {
      return new ReadableStream({
        start(controller) {
          controller.enqueue(sseChunk(jev.reason || 'I can only answer questions about Nicki’s portfolio and services.'))
          controller.close()
        }
      })
    }

    const systemPrompt = getSystemPrompt(routedBot)
    const upstream = await streamChatWithFailover(
      config,
      systemPrompt,
      sanitizedTurns,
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
