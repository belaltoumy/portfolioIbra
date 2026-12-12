<script setup lang="ts">
import { site } from "~/content/site";

const root = ref<HTMLElement | null>(null);
useReveal(root);
usePageIdentity();
const config = useSiteConfig();
useSeoMeta({
  title: `${site.name} — Brand Strategy & Visual Identity`,
  description: site.description,
  ogTitle: `${site.name} — Brand Strategy & Visual Identity`,
  ogDescription: site.description,
  ogImage: new URL('/images/ibrahim-hero.webp', config.url).href,
  twitterCard: "summary_large_image",
});
</script>

<template>
  <div ref="root">
    <HomeHero />
    <HomeSelectedWork />
    <HomeAbout />
  </div>
</template>
