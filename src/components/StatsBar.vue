<script setup>
import { t } from '../composables/useSite.js'
import { demos } from '../data/site.js'
</script>

<template>
  <div class="stats reveal">
    <div class="stat"><strong>13<span>+</span></strong><small>{{ t('stat.repos') }}</small></div>
    <div class="stat"><strong>{{ demos.length }}</strong><small>{{ t('stat.demos') }}</small></div>
    <div class="stat"><strong class="stack">Go<span> · </span>Vue<span> · </span>React</strong><small>{{ t('stat.stack') }}</small></div>
    <div class="stat"><strong>MIT<span> </span></strong><small>{{ t('stat.mit') }}</small></div>
  </div>
</template>
