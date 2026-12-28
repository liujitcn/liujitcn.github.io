<script setup>
import { t } from '../composables/useSite.js'
</script>

<template>
  <section class="hero" style="padding-bottom:0">
    <div>
      <span class="kicker"><i></i> Open Source · Go / Kratos</span>
      <h1><span>{{ t('hero.h1a') }}</span><br><em>{{ t('hero.h1b') }}</em><span>{{ t('hero.h1c') }}</span></h1>
      <p class="lead">{{ t('hero.lead') }}</p>
      <a class="ledger-link" href="#kratos-nest-ledger">
        {{ t('hero.ledger') }}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M6 19h13V6" /></svg>
      </a>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">
          <span>{{ t('hero.cta1') }}</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
        </a>
        <a class="btn btn-ghost" href="https://github.com/liujitcn" target="_blank" rel="noopener">
          <span>{{ t('hero.cta2') }}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
        </a>
      </div>
    </div>

    <aside class="glance reveal" aria-label="GitHub 简介">
      <div class="glance-head">
        <b><i></i><span>{{ t('gh.tag') }}</span></b>
        <span>{{ t('gh.meta') }}</span>
      </div>
      <div class="gh-card">
        <span class="gh-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" /></svg>
        </span>
        <span class="gh-who">
          <span class="gh-name">liujit</span>
          <span class="gh-handle">@liujitcn</span>
        </span>
      </div>
      <p class="gh-bio">{{ t('gh.bio') }}</p>
      <a class="gh-cta" href="https://github.com/liujitcn" target="_blank" rel="noopener">
        <span>{{ t('gh.cta') }}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </a>
    </aside>
  </section>
</template>
