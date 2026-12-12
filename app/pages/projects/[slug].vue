<script setup lang="ts">
import { projects } from "~/content/projects";
import ProjectImageTile from '~/components/project/ProjectImageTile.vue';

const route = useRoute();
const project = computed(() =>
  projects.find((item) => item.slug === route.params.slug),
);
if (!project.value)
  throw createError({ statusCode: 404, statusMessage: "Project not found" });
const leadImage = computed(() => {
  const first = project.value?.blocks[0];
  return first?.type === 'image' ? first.image : undefined;
});
const galleryBlocks = computed(() => leadImage.value ? project.value!.blocks.slice(1) : project.value!.blocks);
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
  <article v-if="project" class="project-page" :style="{ '--project-color': project.background, '--project-accent': project.accent || '#f7f7f2', '--cover-position': project.hero?.position || 'center', '--cover-mobile-position': project.hero?.mobilePosition || 'center' }">
    <header class="project-hero" aria-labelledby="project-title">
      <NuxtImg class="project-cover" :src="project.cover.src" :alt="project.cover.alt" :width="project.cover.width" :height="project.cover.height" sizes="100vw xl:1920px" loading="eager" fetchpriority="high" format="webp" />
      <div class="cover-shade" aria-hidden="true"></div>
      <div class="hero-back-row container"><NuxtLink to="/#work" class="project-back"><span aria-hidden="true">←</span> All projects</NuxtLink></div>
      <div class="hero-content container">
        <p class="hero-category eyebrow">{{ project.category }}</p>
        <h1 id="project-title">{{ project.title }}</h1>
        <p v-if="project.introduction" class="hero-introduction">{{ project.introduction }}</p>
        <div class="hero-meta"><span>{{ project.location }}</span><span>{{ project.year }}</span></div>
        <a href="#project-overview" class="cover-explore">Explore project <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <div id="project-overview" class="project-body">
      <section class="project-overview container" :class="{ 'has-lead': leadImage }" aria-labelledby="overview-title">
        <div class="overview-copy"><h2 id="overview-title">Overview</h2><p>{{ project.summary }}</p><details v-if="project.approach" class="project-approach"><summary>Design approach & scope</summary><p>{{ project.approach }}</p><ul class="scope-list"><li v-for="service in project.services" :key="service">{{ service }}</li></ul></details></div>
        <ProjectImageTile v-if="leadImage" :image="leadImage" sizes="100vw md:66vw xl:1000px" />
      </section>
      <ProjectBlocks :blocks="galleryBlocks" />
    </div>
  </article>
</template>

<style scoped>
.project-page { background: var(--color-project-surface); }
.project-hero { position: relative; isolation: isolate; display: flex; align-items: flex-end; min-height: clamp(540px, 85svh, 820px); padding-block: 160px 48px; color: #fff; background: var(--project-color); }
.project-cover, .cover-shade { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; }
.project-cover { object-fit: cover; object-position: var(--cover-position); }
.cover-shade { background: linear-gradient(180deg, #10111dcc 0px, #10111d99 80px, transparent 200px), linear-gradient(90deg, #10111de8 0%, #11132291 47%, #14132214 100%), linear-gradient(0deg, #10111d99, transparent 70%); }
.hero-content { min-width: 0; }
.hero-back-row { position: absolute; left: 0; right: 0; top: 84px; }
.project-back { display: inline-flex; gap: .75rem; min-height: 44px; align-items: center; padding: .65rem 1.1rem; border: 1px solid #ffffff70; border-radius: 28px; background: #ffffffed; color: var(--color-project-text); font-size: .85rem; font-weight: 600; transition: background var(--motion-fast), color var(--motion-fast); }
.project-back:hover { background: var(--color-brand); color: #fff; }
.hero-category { font-size: .65rem; letter-spacing: .08em; color: #e2e2ed; margin-bottom: .85rem; }
h1 { max-width: 18ch; font-size: clamp(3rem, 6.5vw, 6.5rem); line-height: 1.02; letter-spacing: -.05em; text-wrap: balance; overflow-wrap: anywhere; }
.hero-introduction { max-width: 46ch; font-size: clamp(1rem, 1.5vw, 1.2rem); line-height: 1.6; margin-top: 1.25rem; color: #efeff5; }
.hero-meta { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; font-family: var(--font-detail); font-size: .7rem; margin-top: 1.25rem; color: #e2e2ed; }
.hero-meta span + span { border-left: 1px solid #ffffff60; padding-left: .75rem; }
.cover-explore { display: inline-flex; align-items: center; gap: 1.5rem; border: 1px solid #ffffff80; border-radius: 30px; min-height: 44px; padding: .65rem 1.1rem; margin-top: 1.5rem; font-size: .8rem; font-weight: 600; }
.cover-explore:hover { background: #fff; color: var(--color-brand); }
.project-body { color: var(--color-project-text); }
.project-overview { display: grid; grid-template-columns: 1fr; gap: clamp(1rem, 3vw, 2.5rem); align-items: center; padding-block: clamp(1.5rem, 2.5vw, 2.5rem); }
.project-overview.has-lead { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }
.overview-copy { min-width: 0; }
.project-overview h2 { display: flex; align-items: center; gap: .65rem; font-family: var(--font-detail); font-size: .65rem; text-transform: uppercase; letter-spacing: .08em; color: var(--color-project-text); margin-bottom: .85rem; font-weight: 500; }
.project-overview h2::before { content: ''; width: 20px; height: 2px; background: var(--color-brand); }
.overview-copy > p { max-width: 65ch; font-size: .95rem; line-height: 1.65; }
.project-approach { margin-top: 1rem; }
.project-approach summary { cursor: pointer; width: fit-content; min-height: 40px; padding-block: .5rem; font-size: .85rem; color: var(--color-brand); font-weight: 600; }
.project-approach p { font-size: .95rem; line-height: 1.75; color: var(--color-project-muted); max-width: 75ch; margin-top: .5rem; }
.scope-list { margin: .75rem 0 0; padding-left: 1.1rem; font-size: .8rem; line-height: 1.7; color: var(--color-project-muted); }
@media (max-width: 700px) {
  .project-hero { min-height: clamp(540px, 82svh, 720px); padding-block: 150px 28px; }
  .project-cover { object-position: var(--cover-mobile-position); }
  .cover-shade { background: linear-gradient(180deg, #10111dcc 0px, transparent 160px), linear-gradient(90deg, #10111dd9, #11132273), linear-gradient(0deg, #10111dc2, #10111d22 100%); }
  .hero-back-row { top: 76px; }
  .project-back { font-size: .8rem; }
  h1 { font-size: clamp(2.6rem, 10.5vw, 4.5rem); max-width: 17ch; }
  .hero-category { max-width: 36ch; font-size: .6rem; line-height: 1.7; }
  .hero-introduction { font-size: .95rem; max-width: 36ch; margin-top: 1rem; }
  .hero-meta { font-size: .65rem; margin-top: 1rem; }
  .cover-explore { margin-top: 1.25rem; }
  .project-overview, .project-overview.has-lead { grid-template-columns: 1fr; gap: 1.25rem; padding-block: 1.5rem; }
  .overview-copy > p { font-size: .95rem; }
}
@media (max-width: 360px) { h1 { font-size: 2.5rem; } .hero-introduction { font-size: .9rem; } .project-hero { padding-bottom: 24px; } }
</style>
