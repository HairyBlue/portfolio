<template>
  <footer class="hb-footer">
    <div class="hb-container hb-footer-inner">
      <div class="hb-footer-meta">
        <span class="font-pixel">HAIRYBLUE</span>
        <span class="hb-muted">· Nicki Marty Pecision · Mindanao, PH</span>
      </div>
      <div class="hb-footer-links">
        <a href="mailto:pecision.nickimarty@gmail.com">EMAIL</a>
        <a href="https://github.com/HairyBlue" target="_blank" rel="noopener noreferrer">GITHUB</a>
        <a href="https://www.linkedin.com/in/nickimartypecision/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.hb-footer {
  border-top: 3px solid var(--hb-outline);
  background-color: var(--hb-surface);
  padding: 20px 0 96px;
}

.hb-footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--gutter-md);
  font-size: 12px;
  text-transform: uppercase;
}

.hb-footer-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.hb-footer-links {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-pixel);
  font-size: 12px;
}

.hb-footer-links a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
