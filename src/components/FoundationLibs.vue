<script setup>
import { t } from '../composables/useSite.js'
import { libs } from '../data/site.js'
</script>

<template>
  <section id="libs">
    <div class="sec-head reveal">
      <div>
        <div class="sec-tag">02 / Foundations</div>
        <h2>{{ t('sec2.title') }}</h2>
      </div>
      <p>{{ t('sec2.desc') }}</p>
    </div>
    <div class="grid">
      <article v-for="lib in libs" :key="lib.name" class="rcard reveal">
        <div class="rcard-top">
          <h4>{{ lib.name }}</h4>
          <span class="lang"><i></i>{{ lib.langKey ? t(lib.langKey) : lib.lang }}</span>
        </div>
        <p>{{ t(lib.descKey) }}</p>
        <a class="more" :href="lib.url" target="_blank" rel="noopener">{{ lib.url.replace('https://', '') }} <span>↗</span></a>
      </article>
    </div>
  </section>
</template>
