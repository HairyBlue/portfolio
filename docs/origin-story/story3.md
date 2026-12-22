# Dispatch III: Chasing a Cleaner Bot Workflow (Why I Built AORG)

**Byline:** Nicki Marty Pecision · Workflow Chronicle · 2 min read  
**Application Route:** `/story/cleaner-bot-workflow`

---

My setup started simple: `herdr` + Pi agent, powered by **ACON** (my collection of skills and memory files for orchestrating agents). It worked well until Google started banning accounts for ToS violations. I had to pause and find a safer path.

Coworkers were using Grok Bot, but I only had a Gemini plan. Since I live in WSL2 Ubuntu (and avoid working directly on Windows), I went hunting for a Grok Bot alternative that actually fit my environment.

I tested almost everything I could find: Codync, Bloks, Nanobot, Hermes, Capy, Rakazo, OpenMausBot, OpenBot (CopilotKit), and Nod (n8n). I also tried TUI wrappers like T3code and Orca, but they only allowed one Antigravity account through `agy`, unlike Pi agent where I could sign into multiple accounts and delegate across them.

OpenMausBot came closest at first. It is truly open source and pairs effortlessly over Tailscale, which I loved. Over time, though, it got messy. Every routine trigger spun up a new thread, and the extra clutter got in the way of a simple workflow.

So I kept testing and found **OpenBot** (from OpenBot Hub, formerly Nightly Labs on GitHub). I was skeptical at first: it is not fully open source, it requires an account, and it does not support Tailscale. Still, I gave it a real shot, and it fit cleanly without the noise.

Every switch taught me what actually matters when orchestrating AI agents: keep the rules tight, keep the workspace tidy, and make your setup reusable. That lesson is what turned into **AORG**.

---

> **Key Takeaway:** Keep the rules tight, keep the workspace tidy, and make your setup reusable.
