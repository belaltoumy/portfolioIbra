<script setup lang="ts">
import { projects } from "~/content/projects";
</script>

<template>
  <section id="work" class="selected-work">
    <div class="container">
      <div class="section-heading" data-reveal>
        <h2>Selected <span>work.</span></h2>
        <p>Different challenges.<br />One thoughtful approach.</p>
      </div>
      <div class="projects-grid">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.slug"
          :project="project"
          :featured="index === 0 || index === projects.length - 1"
          :class="{
            'full-width': index === 0 || index === projects.length - 1,
          }"
          data-reveal
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.selected-work {
  background: var(--color-paper);
  color: var(--color-ink);
  padding-block: var(--space-section);
}
.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 2rem;
  margin-bottom: 3.5rem;
}
h2 {
  font-size: clamp(2.3rem, 5vw, 5rem);
  letter-spacing: -0.075em;
  line-height: 1.15;
}
h2 span {
  color: var(--color-brand);
}
.section-heading p {
  font-size: var(--font-size-small);
  color: var(--color-muted-on-paper);
}
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3.5rem 2rem;
}
.full-width {
  grid-column: 1 / -1;
}
@media (max-width: 640px) {
  .section-heading {
    align-items: start;
    flex-direction: column;
  }
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
