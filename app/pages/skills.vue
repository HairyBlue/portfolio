<template>
  <div class="hb-container" style="padding-top: 48px; text-align: center;">
    <p class="hb-eyebrow">REDIRECTING TO TECHNICAL CLASSIFIEDS...</p>
    <NuxtLink to="/story#classifieds" class="hb-btn hb-btn-sand hb-btn-sm">
      GO TO SKILLS &gt;
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
await navigateTo('/story#classifieds', { replace: true })
</script>
