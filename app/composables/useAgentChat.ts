export type BotId = 'assistant' | 'ai-assistant' | 'dev' | 'ops'

export interface BotProfile {
  id: BotId
  label: string
  role: string
  image: string
  bubble: string
  greeting: string
  starters: string[]
}

export const BOT_PROFILES: Record<BotId, BotProfile> = {
  assistant: {
    id: 'assistant',
    label: 'ASSISTANT',
    role: 'Tech VA & Systems',
    image: '/images/bots/bot-assistant.png',
    bubble: 'Need a Tech VA?',
    greeting: 'Hi! I am Nicki’s Assistant bot. Ask me about Tech VA support, Notion SOPs, inbox calm, or hiring availability.',
    starters: [
      'What Tech VA tasks do you handle?',
      'Are you available for remote work?',
      'How do we start working together?'
    ]
  },
  'ai-assistant': {
    id: 'ai-assistant',
    label: 'AI ASSISTANT',
    role: 'AI Workflows & Automation',
    image: '/images/bots/bot-ai-assistant.png',
    bubble: 'Ask AI Assistant!',
    greeting: 'Hello! I handle practical AI workflow automation, prompt pipelines, and turning repetitive ops into clean systems.',
    starters: [
      'How do you automate repetitive ops?',
      'What AI tools & workflows do you use?',
      'Can you set up an AI workflow for my team?'
    ]
  },
  dev: {
    id: 'dev',
    label: 'DEV',
    role: 'Web & Dev Support',
    image: '/images/bots/bot-dev.png',
    bubble: 'Dev help?',
    greeting: 'Hey there! Dev bot here. Nicki builds with Vue, Nuxt, TypeScript, Laravel, and Docker when your team needs hands-on web support.',
    starters: [
      'What tech stack does Nicki use?',
      'Show me recent web projects',
      'Can you fix or maintain an existing app?'
    ]
  },
  ops: {
    id: 'ops',
    label: 'OPS BOT',
    role: 'Daily Ops & Delivery',
    image: '/images/bots/bot-ops.png',
    bubble: 'Ops ready!',
    greeting: 'Ops Bot online. Ask me about turnaround times, async PH-to-global communication, or how Nicki documents handoffs.',
    starters: [
      'How does async work across timezones?',
      'What does a typical handoff look like?',
      'How do I contact Nicki directly?'
    ]
  }
}

export const BOT_LIST: BotProfile[] = [
  BOT_PROFILES.assistant,
  BOT_PROFILES['ai-assistant'],
  BOT_PROFILES.dev,
  BOT_PROFILES.ops
]

export function useAgentChat() {
  const isOpen = useState<boolean>('agent-chat-open', () => false)
  const activeBot = useState<BotId>('agent-chat-bot', () => 'assistant')
  const isOnline = useState<boolean>('agent-chat-online', () => true)

  function openChat(bot: BotId = 'assistant') {
    activeBot.value = bot
    isOpen.value = true
  }

  function closeChat() {
    isOpen.value = false
  }

  function selectBot(bot: BotId) {
    activeBot.value = bot
  }

  function setOnline(val: boolean) {
    isOnline.value = val
  }

  return {
    isOpen,
    activeBot,
    isOnline,
    openChat,
    closeChat,
    selectBot,
    setOnline
  }
}
