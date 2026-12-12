<script setup lang="ts">
import { projects } from '~/content/projects'
</script>

<template>
  <section id="work" class="selected-work" aria-labelledby="projects-heading">
    <div class="container">
      <div class="section-heading" data-reveal><div><p class="eyebrow">A selection of my work</p><h2 id="projects-heading">Projects<span>.</span></h2></div><span class="project-count">{{ String(projects.length).padStart(2, '0') }} projects / Strategy to expression</span></div>
      <div class="projects-grid"><ProjectCard v-for="project in projects" :key="project.slug" :project="project" data-reveal /></div>
    </div>
  </section>
</template>

<style scoped>
.selected-work { background: var(--color-project-surface); color: var(--color-project-text); padding-block: var(--space-section); }
.section-heading { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem; }
h2 { font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -.04em; line-height: 1.15; }
.eyebrow { font-size: .65rem; color: var(--color-project-muted); margin-bottom: .75rem; }
h2 span { color: var(--color-brand); }
.project-count { font-family: var(--font-detail); font-size: .65rem; color: var(--color-project-muted); }
.projects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem 1.5rem; }
@media (max-width: 1100px) { .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) { .projects-grid { grid-template-columns: 1fr; gap: 1.25rem; } }
</style>
