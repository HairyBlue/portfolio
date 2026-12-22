export interface StoryDispatch {
  slug: string
  number: string
  category: 'stories' | 'blog'
  shortTitle: string
  byline: string
  title: string
  subtitle: string
  readTime: string
  previewParagraphs: string[]
  paragraphs: string[]
  figure?: {
    label: string
    leftMeta: string
    rightMeta: string
    steps: { title: string; subtitle: string; highlight?: boolean }[]
  }
  takeaway: string
}

export const storyDispatches: StoryDispatch[] = [
  {
    slug: 'from-ledgers-to-pipelines',
    number: '01',
    category: 'stories',
    shortTitle: 'From Ledgers to Pipelines',
    byline: 'NICKI MARTY PECISION | ORIGIN CHRONICLE | 1 MIN READ',
    title: 'FROM LEDGERS TO PIPELINES',
    subtitle: 'The unexpected journey into software architecture',
    readTime: '1 MIN READ',
    previewParagraphs: [
      'I did not start with code. I started with ledgers.',
      'In 2021, I switched from Management Accounting to Computer Science. The irony? I was barely computer literate. I literally did not know how to copy and paste a file onto a USB drive.'
    ],
    paragraphs: [
      'I did not start with code. I started with ledgers.',
      'In 2021, I switched from Management Accounting to Computer Science. The irony? I was barely computer literate. I literally did not know how to copy and paste a file onto a USB drive.',
      'Terminal commands and algorithms replaced balance sheets, and the learning curve felt like a cliff. Somewhere between syntax errors and late-night debugging, frustration turned into obsession. I realized building systems from scratch is pure leverage.',
      'Today, I am no longer fighting with USB drives. I build government platforms, deployment pipelines, and web systems for remote teams in the US and Germany. I still think like an accountant underneath: clean structure, clear trade-offs, zero wasted work.'
    ],
    takeaway: 'Clean structure, clear trade-offs, and zero wasted work matter just as much in software and ops as they do on a balance sheet.'
  },
  {
    slug: 'late-to-the-wave',
    number: '02',
    category: 'stories',
    shortTitle: 'Late to the Wave, Built My Own Bot',
    byline: 'NICKI MARTY PECISION | BUILDER CHRONICLE | 2 MIN READ',
    title: 'LATE TO THE WAVE, BUILT MY OWN BOT',
    subtitle: 'A Grok Bot alternative, ACON orchestration, and how AORG started',
    readTime: '2 MIN READ',
    previewParagraphs: [
      'I was late to the AI agent wave, and I am glad I was.',
      'By the time I looked seriously at autonomous bots, everyone was chasing flashy demos that burned through tokens and broke on real tasks. So I built ACON, my own multi-agent control plane designed around strict orchestration.'
    ],
    paragraphs: [
      'I was late to the AI agent wave, and I am glad I was.',
      'By the time I looked seriously at autonomous bots, everyone was chasing flashy demos that burned through tokens and broke on real tasks.',
      'So I built ACON, my own multi-agent control plane designed around strict orchestration instead of runaway polling loops. It separates supervisory direction from specialist execution, keeping work organized on a single subscription.',
      'Once I kept repeating the same setups across projects, I turned those patterns into AORG, a reusable template collection for organizing agents, SOPs, and recurring tasks without heavy boilerplate.',
      'That is the mindset I bring to client work too: do not chase every shiny tool. Build repeatable, predictable systems that save time and stay easy to maintain.'
    ],
    takeaway: 'Do not chase every shiny tool. Build repeatable, predictable systems that save time and stay easy to maintain.'
  },
  {
    slug: 'cleaner-bot-workflow',
    number: '03',
    category: 'blog',
    shortTitle: 'Why I Built AORG',
    byline: 'NICKI MARTY PECISION | WORKFLOW CHRONICLE | 2 MIN READ',
    title: 'CHASING A CLEANER BOT WORKFLOW',
    subtitle: 'How TOS bans, 11 tool tests, and WSL2 led to AORG',
    readTime: '2 MIN READ',
    previewParagraphs: [
      'My setup started simple: herdr + Pi agent, powered by ACON (my collection of skills and memory files for orchestrating agents). It worked well until Google started banning accounts for TOS violations.',
      'Coworkers were using Grok Bot, but I only had a Gemini plan. Since I live in WSL2 Ubuntu, I tested 11 tools before landing on a clean, repeatable workflow.'
    ],
    paragraphs: [
      'My setup started simple: herdr + Pi agent, powered by ACON (my collection of skills and memory files for orchestrating agents). It worked well until Google started banning accounts for TOS violations. I had to pause and find a safer path.',
      'Coworkers were using Grok Bot, but I only had a Gemini plan. Since I live in WSL2 Ubuntu (and avoid working directly on Windows), I went hunting for a Grok Bot alternative that actually fit my environment.',
      'I tested almost everything I could find: Codync, Bloks, Nanobot, Hermes, Capy, Rakazo, OpenMausBot, OpenBot (CopilotKit), and Nod (n8n). I also tried TUI wrappers like T3code and Orca, but they only allowed one Antigravity account through agy, unlike Pi agent where I could sign into multiple accounts and delegate across them.',
      'OpenMausBot came closest at first. It is truly open source and pairs effortlessly over Tailscale, which I loved. Over time, though, it got messy. Every routine trigger spun up a new thread, and the extra clutter got in the way of a simple workflow.',
      'So I kept testing and found OpenBot (from OpenBot Hub, formerly Nightly Labs on GitHub). I was skeptical at first: it is not fully open source, it requires an account, and it does not support Tailscale. Still, I gave it a real shot, and it fit cleanly without the noise.',
      'Every switch taught me what actually matters when orchestrating AI agents: keep the rules tight, keep the workspace tidy, and make your setup reusable. That lesson is what turned into AORG.'
    ],
    figure: {
      label: 'FIG. 2: ACON & AORG WORKFLOW SETUP',
      leftMeta: 'WSL2 // CLEAN WORKSPACE',
      rightMeta: '11 TESTS → 1 SYSTEM',
      steps: [
        { title: '01. ACON', subtitle: 'Strict supervisory orchestration' },
        { title: '02. AORG', subtitle: 'Reusable role & SOP templates', highlight: true },
        { title: '03. SHIP', subtitle: 'Clean diffs & zero chaos' }
      ]
    },
    takeaway: 'Keep the rules tight, keep the workspace tidy, and make your setup reusable.'
  }
]
