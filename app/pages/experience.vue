<template>
  <div class="hb-container" style="padding-top: 48px; text-align: center;">
    <p class="hb-eyebrow">REDIRECTING TO CAREER CHRONICLE...</p>
    <NuxtLink to="/story#experience" class="hb-btn hb-btn-sand hb-btn-sm">
      GO TO EXPERIENCE &gt;
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
await navigateTo('/story#experience', { replace: true })
</script>
