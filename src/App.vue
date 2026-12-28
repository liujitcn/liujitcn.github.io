<script setup>
import { onMounted } from 'vue'
import { initReveal } from './composables/useSite.js'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StatsBar from './components/StatsBar.vue'
import FeaturedProjects from './components/FeaturedProjects.vue'
import FoundationLibs from './components/FoundationLibs.vue'
import LiveDemos from './components/LiveDemos.vue'
import SiteFooter from './components/SiteFooter.vue'

onMounted(() => {
  initReveal()
})
</script>

<template>
  <div class="bg-fx"></div>
  <SiteHeader />
  <main class="wrap">
    <HeroSection />
    <StatsBar />
    <FeaturedProjects />
    <FoundationLibs />
    <LiveDemos />
    <SiteFooter />
  </main>
</template>
