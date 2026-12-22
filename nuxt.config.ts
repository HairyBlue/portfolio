// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-08-12',
  telemetry: false,
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'HAIRYBLUE — Nicki Marty Pecision | Tech VA, AI Assistant & Web Dev',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portfolio of Nicki Marty Pecision (Hairyblue) — Hands-on Tech VA, AI Workflow Assistant, and Web Developer helping founders automate busywork and ship reliable systems.'
        },
        { name: 'keywords', content: 'Tech VA, AI Workflow Assistant, Virtual Assistant, Web Developer, Nicki Marty Pecision, Hairyblue, Nuxt, Vue, TypeScript, Laravel, Mindanao, Philippines' },
        { name: 'author', content: 'Nicki Marty Pecision' },
        { name: 'theme-color', content: '#f4efe6' },

        // Open Graph / Facebook
        { property: 'og:site_name', content: 'HAIRYBLUE — Nicki Marty Pecision' },
        { property: 'og:title', content: 'HAIRYBLUE — Tech VA, AI Assistant & Web Dev' },
        { property: 'og:description', content: 'I help founders and small teams automate repetitive ops, organize messy systems, and ship reliable web tools.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://hairyblue.pages.dev/' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'HAIRYBLUE — Tech VA, AI Assistant & Web Dev' },
        { name: 'twitter:description', content: 'I help founders and small teams automate repetitive ops, organize messy systems, and ship reliable web tools.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://hairyblue.pages.dev/' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Source+Code+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap'
        }
      ]
    }
  },

  nitro: {
    preset: 'cloudflare-pages',
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/services',
        '/projects',
        '/story',
        '/story/from-ledgers-to-pipelines',
        '/story/late-to-the-wave',
        '/story/cleaner-bot-workflow'
      ]
    }
  }
})
