<script setup>
import { t } from '../composables/useSite.js'
import { demos } from '../data/site.js'
</script>

<template>
  <section id="demos" style="padding-bottom:0">
    <div class="sec-head reveal">
      <div>
        <div class="sec-tag">03 / Live</div>
        <h2>{{ t('sec3.title') }}</h2>
      </div>
      <p>{{ t('sec3.desc') }}</p>
    </div>
    <div class="demos">
      <a v-for="d in demos" :key="d.host" class="demo reveal" :href="d.url" target="_blank" rel="noopener">
        <div>
          <span class="dot"><i></i>RUNNING</span>
          <h4>{{ d.host }}</h4>
          <small>{{ t(d.descKey) }}</small>
        </div>
        <span class="go">↗</span>
      </a>
    </div>
  </section>
</template>
