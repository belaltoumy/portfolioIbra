<script setup lang="ts">
import type { ProjectBlock } from '~/types/content'
defineProps<{ blocks: ProjectBlock[] }>()
</script>

<template>
  <div class="project-blocks">
    <section v-for="(block, index) in blocks" :key="index"
      class="project-section" :class="[`kind-${block.type}`, `layout-${block.layout || 'full'}`, `spacing-${block.spacing || 'normal'}`]"
      :style="{ backgroundColor: block.background, color: block.foreground }">
      <div v-if="block.label" class="section-label container"><span>{{ String(index + 1).padStart(2, '0') }}</span><span>{{ block.label }}</span></div>
      <div v-if="block.type === 'text'" class="text-block container" data-reveal>
        <h2>{{ block.heading }}</h2><p>{{ block.body }}</p>
      </div>
      <figure v-else-if="block.type === 'image'" class="image-block" data-reveal>
        <NuxtImg :src="block.image.src" :alt="block.image.alt" :width="block.image.width" :height="block.image.height" sizes="100vw xl:2000px" format="webp" loading="lazy" />
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
      <figure v-else-if="block.type === 'image-grid'" class="grid-block">
        <div class="image-grid">
          <div v-for="image in block.images" :key="image.src" class="grid-image" data-reveal>
            <NuxtImg :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" sizes="100vw md:50vw xl:1000px" format="webp" loading="lazy" />
          </div>
        </div>
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
    </section>
  </div>
</template>

<style scoped>
.project-section { padding-block: clamp(1.5rem, 4vw, 4rem); }
.spacing-flush { padding-block: 0; }
.spacing-generous { padding-block: clamp(3rem, 8vw, 8rem); }
.section-label { display: flex; gap: 1.5rem; padding-bottom: 2rem; font-size: .75rem; text-transform: uppercase; letter-spacing: .12em; }
.section-label span:first-child { opacity: .5; }
.text-block { display: grid; grid-template-columns: 1fr 2fr; gap: 3rem; padding-block: clamp(2rem, 5vw, 5rem); max-width: 1200px; }
h2 { font-size: clamp(1.2rem, 2vw, 1.75rem); line-height: 1.4; letter-spacing: -.05em; }
.text-block p { max-width: 760px; font-size: clamp(1rem, 1.5vw, 1.2rem); }
.image-block, .grid-block { margin: 0 auto; max-width: 2000px; }
.image-block img { width: 100%; height: auto; }
.layout-inset .image-block, .grid-block { width: min(100% - var(--page-gutter) * 2, var(--content-width)); }
.image-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1rem, 3vw, 3rem); align-items: center; }
.grid-image { min-width: 0; }
.grid-image img { width: 100%; height: auto; }
.layout-offset .image-grid { grid-template-columns: 1.2fr 1fr; align-items: start; }
.layout-offset .grid-image:nth-child(even) { margin-top: 20%; }
figcaption { font-size: .75rem; line-height: 1.7; padding: 1.25rem var(--page-gutter) 0; opacity: .75; }
.grid-block figcaption, .layout-inset figcaption { padding-inline: 0; }
@media (max-width: 700px) {
  .text-block { grid-template-columns: 1fr; gap: 1.5rem; }
  .image-grid, .layout-offset .image-grid { grid-template-columns: 1fr; gap: 1.5rem; }
  .layout-offset .grid-image:nth-child(even) { margin-top: 0; }
  .section-label { font-size: .65rem; padding-bottom: 1.5rem; }
}
</style>
