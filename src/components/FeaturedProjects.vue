<script setup>
import { t } from '../composables/useSite.js'
import { featured } from '../data/site.js'
</script>

<template>
  <section id="projects">
    <div class="sec-head reveal">
      <div>
        <div class="sec-tag">01 / Featured</div>
        <h2>{{ t('sec1.title') }}</h2>
      </div>
      <p>{{ t('sec1.desc') }}</p>
    </div>

    <div class="featured">
      <article v-for="p in featured" :id="p.code" :key="p.code" class="fcard reveal">
        <div class="fnum"><b>{{ p.num }}</b>{{ p.kind }}</div>
        <div class="fmain">
          <h3>{{ p.name }} <code>{{ p.code }}</code></h3>
          <p>{{ t(p.descKey) }}</p>
          <div class="tags">
            <span v-for="tag in p.tags" :key="tag.text" class="tag" :class="{ g: tag.g }">{{ tag.text }}</span>
          </div>
        </div>
        <div class="flinks">
          <a v-if="p.demo" class="flink" :href="p.demo.url" target="_blank" rel="noopener"><span><span>{{ t('link.demo') }}</span><small>{{ p.demo.host }}</small></span><span class="arr">↗</span></a>
          <a class="flink" :href="p.source" target="_blank" rel="noopener"><span><span>{{ t('link.source') }}</span><small>github.com</small></span><span class="arr">↗</span></a>
        </div>
      </article>
    </div>
  </section>
</template>
