<template>
  <div class="hb-shell">
    <HeaderNav />

    <main class="hb-main">
      <NuxtPage />
    </main>

    <FooterSection />
    <PeekingBots />
    <AgentChatModal />
  </div>
</template>

<script setup lang="ts">
import HeaderNav from '~/components/HeaderNav.vue'
import FooterSection from '~/components/FooterSection.vue'
import PeekingBots from '~/components/PeekingBots.vue'
import AgentChatModal from '~/components/AgentChatModal.vue'

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': 'https://hairyblue.pages.dev/#person',
            name: 'Nicki Marty Pecision',
            alternateName: 'Hairyblue',
            jobTitle: 'Tech VA, AI Workflow Assistant & Web Developer',
            url: 'https://hairyblue.pages.dev',
            sameAs: [
              'https://github.com/HairyBlue',
              'https://www.linkedin.com/in/nickimartypecision/'
            ],
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'Mindanao',
              addressCountry: 'Philippines'
            }
          },
          {
            '@type': 'WebSite',
            '@id': 'https://hairyblue.pages.dev/#website',
            url: 'https://hairyblue.pages.dev/',
            name: 'HAIRYBLUE — Nicki Marty Pecision Portfolio',
            publisher: {
              '@id': 'https://hairyblue.pages.dev/#person'
            }
          }
        ]
      })
    }
  ]
})
</script>
