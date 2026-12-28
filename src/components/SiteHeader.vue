<script setup>
import { t, lang, toggleLang, toggleTheme } from '../composables/useSite.js'
</script>

<template>
  <header>
    <div class="wrap nav">
      <a class="brand" href="/">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="30" height="30" rx="8" stroke="#4de2b0" stroke-opacity=".5" />
          <path d="M11 8.5v15h10" stroke="#4de2b0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="21.5" cy="10.5" r="2.1" fill="#5aa9ff" />
        </svg>
        <span>liu<b>jit</b></span>
      </a>
      <div class="nav-right">
        <nav class="nav-links">
          <a href="#projects">{{ t('nav.projects') }}</a>
          <a href="#libs">{{ t('nav.libs') }}</a>
          <a href="#demos">{{ t('nav.demos') }}</a>
        </nav>
        <div class="nav-tools">
          <button class="tool-btn" id="langBtn" type="button" :aria-label="lang === 'zh' ? 'Switch to English' : '切换到中文'" :title="lang === 'zh' ? 'Switch to English' : '切换到中文'" @click="toggleLang">{{ t('langBtn') }}</button>
          <button class="tool-btn" id="themeBtn" type="button" aria-label="Toggle theme" :title="t('themeTitle')" @click="toggleTheme">
            <svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
            <svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <a class="nav-cta" href="https://github.com/liujitcn" target="_blank" rel="noopener">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" /></svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
