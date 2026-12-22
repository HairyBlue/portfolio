<template>
  <header class="hb-header">
    <div class="hb-container hb-header-inner">
      <NuxtLink to="/" class="hb-brand">
        HAIRYBLUE
      </NuxtLink>

      <nav aria-label="Primary navigation" class="hb-nav-desktop">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="hb-nav-link"
          :class="{ 'is-active': isActive(item.match) }"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <button
        type="button"
        class="hb-menu-btn"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu-panel"
        @click="menuOpen = !menuOpen"
      >
        <span aria-hidden="true">[ {{ menuOpen ? 'X' : '≡' }} ]</span>
        <span>MENU</span>
      </button>
    </div>

    <nav
      v-if="menuOpen"
      id="mobile-menu-panel"
      aria-label="Mobile navigation"
      class="hb-nav-mobile"
    >
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="hb-nav-mobile-link"
        :class="{ 'is-active': isActive(item.match) }"
        @click="menuOpen = false"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const navItems = [
  { label: 'SERVICES', to: '/services', match: '/services' },
  { label: 'PROJECTS', to: '/projects', match: '/projects' },
  { label: 'EXPERIENCE', to: '/story#experience', match: '/experience' },
  { label: 'STORY', to: '/story', match: '/story' }
]

function isActive(match: string) {
  if (match === '/experience') {
    return route.path === '/story' && route.hash === '#experience'
  }
  if (match === '/story') {
    return (route.path === '/story' && route.hash !== '#experience') || route.path.startsWith('/story/')
  }
  return route.path === match
}

watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>

<style scoped>
.hb-header {
  border-bottom: 3px solid var(--hb-outline);
  background-color: var(--hb-surface);
  position: sticky;
  top: 0;
  z-index: 30;
}

.hb-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gutter-md);
  padding-top: 14px;
  padding-bottom: 14px;
}

.hb-brand {
  font-family: var(--font-pixel);
  font-weight: 700;
  font-size: 20px;
  color: var(--hb-primary);
  background-color: var(--hb-pill-sand);
  border: 2px solid var(--hb-outline);
  padding: 4px 10px;
  box-shadow: var(--shadow-pixel-sm);
}

.hb-nav-desktop {
  display: none;
  align-items: center;
  gap: var(--gutter-md);
}

@media (min-width: 768px) {
  .hb-nav-desktop {
    display: flex;
  }
}

.hb-nav-link {
  font-family: var(--font-pixel);
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 6px 10px;
  border: 2px solid transparent;
  transition: background-color var(--ease-state), border-color var(--ease-state);
}

.hb-nav-link:hover,
.hb-nav-link.is-active {
  border-color: var(--hb-outline);
  background-color: var(--hb-pill-sand);
  box-shadow: var(--shadow-pixel-sm);
}

.hb-menu-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: var(--hb-pill-sand);
  color: var(--hb-primary);
  border: 2px solid var(--hb-outline);
  padding: 6px 12px;
  box-shadow: var(--shadow-pixel-sm);
  font-family: var(--font-pixel);
  font-size: 13px;
}

@media (min-width: 768px) {
  .hb-menu-btn {
    display: none;
  }
}

.hb-nav-mobile {
  border-top: 2px solid var(--hb-outline);
  background-color: var(--hb-card);
  padding: var(--gutter-md);
  display: flex;
  flex-direction: column;
  gap: var(--gutter-sm);
}

@media (min-width: 768px) {
  .hb-nav-mobile {
    display: none;
  }
}

.hb-nav-mobile-link {
  font-family: var(--font-pixel);
  font-size: 13px;
  padding: 10px 14px;
  border: 2px solid var(--hb-outline);
  background-color: var(--hb-surface);
  box-shadow: var(--shadow-pixel-sm);
}

.hb-nav-mobile-link.is-active {
  background-color: var(--hb-pill-sand);
}
</style>
