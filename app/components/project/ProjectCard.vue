<script setup lang="ts">
import type { Project } from "~/types/content";
defineProps<{ project: Project; featured?: boolean }>();
</script>

<template>
  <NuxtLink
    :to="`/projects/${project.slug}`"
    class="project-card"
    :class="{ featured }"
    :aria-label="`View ${project.title} project`"
  >
    <div class="project-art" :style="{ backgroundColor: project.background }">
      <NuxtImg
        :src="project.cover.src"
        :alt="project.cover.alt"
        :width="project.cover.width"
        :height="project.cover.height"
        :sizes="featured ? '100vw xl:1400px' : '100vw md:50vw xl:700px'"
        format="webp"
        loading="lazy"
      />
      <span class="project-open">View project</span>
    </div>
    <div class="project-meta">
      <h3>{{ project.title }}</h3>
      <span>{{ project.year }}</span>
    </div>
    <p class="project-category">{{ project.category }}</p>
  </NuxtLink>
</template>

<style scoped>
.project-card {
  display: block;
  min-width: 0;
}
.project-art {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-card);
}
.project-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms var(--ease-out);
}
.featured .project-art {
  aspect-ratio: 16 / 8.5;
}
.project-card:hover img,
.project-card:focus-visible img {
  transform: scale(1.035);
}
.project-open {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  padding: 0.8rem 1rem;
  background: var(--color-paper);
  color: var(--color-ink);
  font-size: var(--font-size-small);
  opacity: 0;
  transform: translateY(10px);
  transition:
    opacity var(--motion-fast),
    transform var(--motion-fast);
}
.project-card:hover .project-open,
.project-card:focus-visible .project-open {
  opacity: 1;
  transform: translateY(0);
}
.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-top: 1.25rem;
}
h3 {
  font-size: clamp(1.2rem, 2vw, 1.75rem);
  letter-spacing: -0.06em;
}
.project-meta > span,
.project-category {
  color: var(--color-muted-on-paper);
  font-size: var(--font-size-small);
}
.project-category {
  margin-top: 0.4rem;
}
@media (hover: none) {
  .project-open {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 600px) {
  .featured .project-art {
    aspect-ratio: 16 / 10;
  }
}
</style>
