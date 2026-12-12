<script setup lang="ts">
import type { Project } from '~/types/content'
defineProps<{ project: Project }>()
</script>

<template>
  <NuxtLink :to="`/projects/${project.slug}`" class="project-card" :aria-label="`View ${project.title} project`">
    <div class="project-art" :style="{ backgroundColor: project.background }"><NuxtImg :src="project.cover.src" :alt="project.cover.alt" :width="project.cover.width" :height="project.cover.height" sizes="100vw md:50vw xl:33vw" format="webp" loading="lazy" /><span class="project-year">{{ project.year }}</span><span class="art-arrow" aria-hidden="true">↗</span></div>
    <div class="project-info"><h3>{{ project.title }}</h3><p class="project-category">{{ project.category }}</p><span class="project-open">View project <span aria-hidden="true">↗</span></span></div>
  </NuxtLink>
</template>

<style scoped>
.project-card { display: flex; flex-direction: column; min-width: 0; color: var(--color-project-text); }
.project-art { position: relative; overflow: hidden; aspect-ratio: 4 / 3; border-radius: 16px; }
.project-art img { width: 100%; height: 100%; object-fit: cover; transition: transform 650ms var(--ease-out), filter 500ms; }
.project-year { position: absolute; top: .85rem; left: .85rem; padding: .35rem .65rem; border-radius: 20px; font-size: .65rem; font-family: var(--font-detail); background: var(--color-project-surface); color: var(--color-project-text); }
.art-arrow { position: absolute; right: 1rem; bottom: 1rem; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #fff; color: var(--color-brand); font-size: 1.5rem; transition: background var(--motion-fast), color var(--motion-fast), transform var(--motion-fast); }
.project-info { display: flex; flex-direction: column; align-items: flex-start; flex: 1; padding-block: 1.1rem .75rem; }
h3 { font-size: 1.35rem; line-height: 1.25; letter-spacing: -.025em; }
.project-category { color: var(--color-project-muted); font-size: .9rem; line-height: 1.6; margin-top: .5rem; margin-bottom: 1rem; }
.project-open { display: inline-flex; align-items: center; gap: .75rem; font-size: .85rem; font-weight: 700; color: var(--color-brand); margin-top: auto; padding-bottom: .35rem; border-bottom: 1px solid var(--color-project-line); transition: border-color var(--motion-fast); }
.project-card:hover img, .project-card:focus-visible img { transform: scale(1.045); filter: brightness(.9); }
.project-card:hover .art-arrow, .project-card:focus-visible .art-arrow { background: var(--color-brand); color: #fff; transform: translate(2px, -2px); }
.project-card:hover .project-open, .project-card:focus-visible .project-open { border-color: var(--color-brand); }
.project-card:focus-visible { outline-color: var(--color-brand); border-radius: 16px; }
@media (max-width: 700px) { .project-art { aspect-ratio: 16 / 11; } }
</style>
