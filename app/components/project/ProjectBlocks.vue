<script setup lang="ts">
import type { ProjectBlock } from '~/types/content'
import ProjectImageTile from './ProjectImageTile.vue'
defineProps<{ blocks: ProjectBlock[] }>()
</script>

<template>
  <div class="project-gallery container">
    <section v-for="(block, index) in blocks" :key="index" class="gallery-section" :class="[`kind-${block.type}`, `span-${block.span || 'half'}`]">
      <div v-if="block.type === 'text'" class="gallery-text"><h2>{{ block.heading }}</h2><p>{{ block.body }}</p></div>
      <figure v-else-if="block.type === 'image'" class="image-block">
        <h2 v-if="block.label" class="media-title">{{ block.label }}</h2>
        <ProjectImageTile :image="block.image" :sizes="block.span === 'full' ? '100vw xl:1440px' : '100vw md:50vw xl:720px'" />
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
      <figure v-else-if="block.type === 'image-grid'" class="grid-block">
        <h2 v-if="block.label" class="media-title">{{ block.label }}</h2>
        <div class="image-grid"><ProjectImageTile v-for="image in block.images" :key="image.src" :image="image" :sizes="block.span === 'full' ? '100vw md:50vw xl:720px' : '100vw sm:50vw md:25vw xl:360px'" /></div>
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
    </section>
  </div>
</template>

<style scoped>
.project-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 1rem; align-items: start; padding-bottom: clamp(1.5rem, 3vw, 3rem); }
.gallery-section { min-width: 0; }
.span-full, .kind-text { grid-column: 1 / -1; }
.image-block, .grid-block { margin: 0; }
.image-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .65rem; }
.media-title { display: flex; align-items: center; gap: .65rem; margin: 0 0 .65rem; color: var(--color-project-text); font-size: .9rem; font-weight: 600; line-height: 1.5; }
.media-title::before { content: ''; width: 20px; height: 2px; flex-shrink: 0; background: var(--color-brand); }
figcaption { padding: .6rem .15rem 0; font-size: .75rem; line-height: 1.6; color: var(--color-project-muted); }
.gallery-text { display: grid; grid-template-columns: 1fr 3fr; gap: 1.5rem; padding-block: .5rem; }
.gallery-text h2 { font-size: 1.1rem; }
.gallery-text p { font-size: .95rem; line-height: 1.75; }
@media (max-width: 900px) { .project-gallery { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .project-gallery { width: calc(100% - 1.5rem); gap: 1.1rem; padding-bottom: 1.5rem; } .image-grid { grid-template-columns: 1fr; gap: .75rem; } .media-title { font-size: .85rem; } .gallery-text { grid-template-columns: 1fr; gap: .75rem; } }
</style>
