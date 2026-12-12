<script setup lang="ts">
import type { ProjectImage } from '~/types/content'
withDefaults(defineProps<{ image: ProjectImage; sizes?: string }>(), { sizes: '100vw md:50vw xl:720px' })
</script>

<template>
  <div class="project-image"><NuxtImg :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" :sizes="sizes" format="webp" loading="lazy" /></div>
</template>

<style scoped>
.project-image { width: 100%; overflow: hidden; border-radius: 8px; }
.project-image img { display: block; width: 100%; height: auto; }
</style>
