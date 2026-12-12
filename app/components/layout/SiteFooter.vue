<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="container">
      <p class="eyebrow">Have something in mind?</p>
      <h2>Let’s find<br><span>solutions</span> together.</h2>
      <a v-if="site.email" class="text-link contact-link" :href="`mailto:${site.email}`">{{ site.email }}</a>
      <div v-if="site.socialLinks.length" class="social-links">
        <a v-for="link in site.socialLinks" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer" class="text-link">{{ link.label }}</a>
      </div>
      <div class="footer-bottom">
        <span>{{ site.name }} · Brand strategy & visual identity</span>
        <NuxtLink to="/#work">Back to the work</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer { background: var(--color-brand); padding-top: var(--space-section); }
.site-footer .eyebrow { margin-bottom: 2rem; }
h2 { font-size: clamp(2.2rem, 5.7vw, 6rem); line-height: 1.2; letter-spacing: -0.065em; max-width: 1150px; }
h2 span { background: var(--color-highlight); color: var(--color-ink); padding-inline: 0.1em; }
.contact-link { margin-top: 2.5rem; font-size: clamp(1rem, 2vw, 1.5rem); }
.social-links { display: flex; flex-wrap: wrap; gap: 2rem; margin-top: 2rem; }
.footer-bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem; margin-top: 5rem; padding-block: 1.75rem; border-top: 1px solid var(--color-line-on-brand); font-size: var(--font-size-small); }
</style>
