<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <section id="about" class="about-section" aria-labelledby="about-heading"><div class="about container">
    <div class="about-visual" data-reveal><NuxtImg :src="site.portraits.about" alt="Portrait of Ibrahim" width="1138" height="1382" sizes="100vw md:42vw xl:560px" format="webp" loading="lazy" /></div>
      <div class="about-copy" data-reveal><p class="eyebrow">About me</p><h2 id="about-heading">{{ site.about.heading }}</h2><p v-for="paragraph in site.about.paragraphs" :key="paragraph" class="about-paragraph">{{ paragraph }}</p><ul class="services"><li v-for="service in site.about.services" :key="service">{{ service }}</li></ul><a href="#contact" class="button-primary about-contact">Let’s work together <span aria-hidden="true">↗</span></a></div>
  </div></section>
</template>

<style scoped>
.about-section { background: #e9e9ef; color: var(--color-project-text); }
.about { display: grid; grid-template-columns: .85fr 1.15fr; gap: clamp(2rem, 5vw, 5rem); align-items: center; padding-block: var(--space-section) 0; }
.about-visual { align-self: end; min-width: 0; }
.about-visual img { width: 100%; max-height: 570px; height: auto; object-fit: contain; object-position: center bottom; }
.about-copy { padding-bottom: var(--space-section); }
.eyebrow { color: var(--color-brand); font-size: .75rem; margin-bottom: 1rem; }
h2 { max-width: 23ch; font-size: clamp(2rem, 3.2vw, 3.25rem); line-height: 1.15; letter-spacing: -.04em; margin-bottom: 1.5rem; }
.about-paragraph { color: #5d5e66; margin-top: .8rem; font-size: 1rem; max-width: 65ch; }
.services { list-style: none; padding: 1.25rem 0 0; margin: 1.5rem 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: .75rem 1rem; border-top: 1px solid #c9ccc4; }
.services li { font-size: .9rem; line-height: 1.7; }
.about-contact { margin-top: 1.75rem; }
.services li::before { content: '↗'; color: var(--color-brand); margin-right: .65rem; }
@media (max-width: 800px) {
  .about { grid-template-columns: 1fr; gap: 1.25rem; }
  .about-copy { grid-row: 1; padding-bottom: 0; min-width: 0; }
  .about-visual { width: min(78vw, 340px); max-width: 100%; justify-self: center; }
  .about-visual img { width: 100%; height: auto; max-height: none; aspect-ratio: 1138 / 1382; }
  h2 { font-size: clamp(1.9rem, 6vw, 2.6rem); max-width: 24ch; margin-bottom: 1rem; }
  .about-paragraph { font-size: .95rem; line-height: 1.75; }
  .services { margin-top: 1.25rem; padding-top: 1rem; gap: .65rem; }
  .services li { font-size: .8rem; }
  .about-contact { margin-top: 1.25rem; }
}
@media (max-width: 360px) { .services { grid-template-columns: 1fr; } .about-visual { width: min(78vw, 290px); } }
</style>
