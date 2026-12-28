<script setup>
import { t } from '../composables/useSite.js'
</script>

<template>
  <footer>
    <div class="foot">
      <div class="left">
        <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" stroke="#4de2b0" stroke-opacity=".5" /><path d="M11 8.5v15h10" stroke="#4de2b0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        <span>© 2026 liujit · liujit.cn</span>
      </div>
      <div class="links">
        <a href="https://github.com/liujitcn" target="_blank" rel="noopener">GitHub</a>
        <a href="#projects">{{ t('nav.projects') }}</a>
        <a href="#demos">{{ t('nav.demos') }}</a>
      </div>
    </div>
  </footer>
</template>
