<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <section id="about" class="about container">
    <div class="about-visual" data-reveal>
      <NuxtImg :src="site.portraits.about" alt="Portrait of Ibrahim" width="840" height="1020" sizes="100vw md:42vw" format="webp" loading="lazy" />
    </div>
    <div class="about-copy" data-reveal>
      <p class="eyebrow">A little about me</p>
      <h2>{{ site.about.heading }}</h2>
      <p v-for="paragraph in site.about.paragraphs" :key="paragraph" class="about-paragraph">{{ paragraph }}</p>
      <ul class="services"><li v-for="service in site.about.services" :key="service">{{ service }}</li></ul>
    </div>
  </section>
</template>

<style scoped>
.about { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(2rem, 7vw, 8rem); align-items: center; padding-block: var(--space-section); }
.about-visual { aspect-ratio: 0.85; overflow: hidden; background: var(--color-brand); }
.about-visual img { width: 100%; height: 100%; object-fit: cover; }
.eyebrow { color: var(--color-brand-bright); margin-bottom: 1.5rem; }
h2 { font-size: clamp(2rem, 3.3vw, 3.5rem); line-height: 1.2; letter-spacing: -0.065em; margin-bottom: 2rem; }
.about-paragraph { color: var(--color-muted); margin-top: 1rem; }
.services { list-style: none; padding: 0; margin: 2rem 0 0; display: flex; flex-wrap: wrap; gap: 0.65rem; }
.services li { padding: 0.6rem 0.8rem; border: 1px solid var(--color-line); font-size: var(--font-size-small); }
@media (max-width: 800px) { .about { grid-template-columns: 1fr; } .about-visual { max-height: 550px; } }
</style>
