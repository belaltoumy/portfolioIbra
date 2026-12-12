<script setup lang="ts">
import { projects } from "~/content/projects";

const route = useRoute();
const project = computed(() =>
  projects.find((item) => item.slug === route.params.slug),
);
if (!project.value)
  throw createError({ statusCode: 404, statusMessage: "Project not found" });
const root = ref<HTMLElement | null>(null);
useReveal(root);
usePageIdentity();
const config = useSiteConfig();
useSeoMeta({
  title: () => `${project.value?.title} — Ibrahim`,
  description: () => project.value?.summary,
  ogTitle: () => `${project.value?.title} — Ibrahim`,
  ogDescription: () => project.value?.summary,
  ogImage: () => project.value ? new URL(project.value.cover.src, config.url).href : undefined,
  twitterCard: "summary_large_image",
});
</script>

<template>
  <article v-if="project" ref="root" class="project-page" :style="{ '--project-color': project.background, '--project-accent': project.accent || '#f7f7f2' }">
    <header class="project-header container">
      <NuxtLink to="/#work" class="project-back text-link eyebrow">← All projects</NuxtLink>
      <h1>{{ project.title }}</h1>
      <div class="project-meta"><span>{{ project.category }}</span><span>{{ project.location }}</span><span>{{ project.year }}</span></div>
    </header>
    <div class="cover-stage">
      <NuxtImg class="project-cover" :src="project.cover.src" :alt="project.cover.alt" :width="project.cover.width" :height="project.cover.height" sizes="100vw xl:2000px" loading="eager" fetchpriority="high" format="webp" />
      <a href="#project-overview" class="cover-explore">Explore the project <span aria-hidden="true">↓</span></a>
    </div>
    <div id="project-overview" class="project-body">
      <section class="project-overview container" data-reveal>
        <div class="overview-label"><span class="eyebrow">THE PROJECT / {{ project.year }}</span><h2>A considered<br>point of view.</h2></div>
        <div class="overview-copy"><p v-if="project.introduction" class="project-introduction">{{ project.introduction }}</p><p>{{ project.summary }}</p><div class="project-facts"><div><h3>Expertise</h3><ul><li v-for="service in project.services" :key="service">{{ service }}</li></ul></div><div><h3>Location</h3><p>{{ project.location }}</p></div></div></div>
      </section>
      <ProjectBlocks :blocks="project.blocks" />
    </div>
  </article>
</template>

<style scoped>
.project-page { background: var(--color-project-surface); }
.project-header { padding-block: 1.25rem 1.75rem; color: var(--color-project-text); --color-muted: var(--color-project-muted); --color-line: var(--color-project-line); }
.project-back { font-size: .75rem; }
.project-back:hover { color: var(--color-brand); }
.project-header :focus-visible { outline-color: var(--color-brand); }
h1 { margin-block: 1.5rem 1rem; max-width: 1100px; font-size: clamp(2.25rem, 5vw, 5rem); line-height: 1.1; letter-spacing: -.065em; overflow-wrap: anywhere; }
.project-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: .5rem 1.25rem; color: var(--color-muted); font-size: .75rem; line-height: 1.7; }
.project-meta span + span { padding-left: 1.25rem; border-left: 1px solid var(--color-line); }
.cover-stage { position: relative; background: var(--project-color); }
.project-cover { width: 100%; max-height: 88svh; min-height: 280px; object-fit: cover; object-position: center; }
.cover-explore { position: absolute; bottom: 1.5rem; right: var(--page-gutter); display: flex; align-items: center; gap: 2rem; padding: 1rem 1.25rem; background: var(--color-paper); color: var(--color-ink); font-size: .75rem; }
.cover-explore:hover { background: var(--project-accent); }
.project-body { background: var(--color-paper); color: var(--color-ink); }
.project-overview { display: grid; grid-template-columns: 1fr 1.7fr; gap: clamp(2rem, 6vw, 6rem); padding-block: var(--space-section); }
.overview-label .eyebrow { color: var(--color-muted-on-paper); font-size: .7rem; letter-spacing: .1em; }
.overview-label h2 { margin-top: 2rem; font-size: clamp(1.7rem, 3vw, 3rem); line-height: 1.25; letter-spacing: -.06em; }
.overview-copy > p { font-size: clamp(1rem, 1.55vw, 1.35rem); }
.overview-copy > .project-introduction { margin-bottom: 1.5rem; font-size: clamp(1.25rem, 2vw, 1.75rem); line-height: 1.5; letter-spacing: -.04em; }
.project-facts { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--color-line-light); display: grid; grid-template-columns: 1.5fr 1fr; gap: 2rem; }
.project-facts h3 { font-size: .7rem; text-transform: uppercase; letter-spacing: .1em; color: var(--color-muted-on-paper); margin-bottom: 1rem; }
.project-facts ul { padding: 0; margin: 0; list-style: none; }
.project-facts li, .project-facts p { font-size: .8rem; line-height: 1.9; }
@media (max-width: 700px) {
  .project-header { padding-block: 1rem 1.5rem; }
  h1 { margin-block: 1.25rem .75rem; }
  .project-meta { gap: .35rem 1rem; font-size: .7rem; }
  .project-meta span:first-child { flex-basis: 100%; }
  .project-meta span:nth-child(2) { border-left: 0; padding-left: 0; }
  .project-meta span + span { padding-left: 1rem; }
  .project-overview { grid-template-columns: 1fr; }
  .overview-label h2 { margin-top: 1rem; }
  .project-facts { grid-template-columns: 1fr; gap: 1.5rem; }
  .cover-explore { bottom: 1rem; padding: .8rem; }
}
</style>
