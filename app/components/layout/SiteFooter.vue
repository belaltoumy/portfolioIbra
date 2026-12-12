<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <footer class="site-footer"><div class="footer-inner container"><NuxtLink to="/" class="footer-name">{{ site.name }}<span> / Brand strategy & visual identity</span></NuxtLink><div class="footer-links"><NuxtLink to="/#contact">Contact ↗</NuxtLink><NuxtLink to="/#work">Back to projects ↑</NuxtLink></div></div></footer>
</template>

<style scoped>
.site-footer { background: var(--color-project-surface); color: var(--color-project-text); border-top: 1px solid var(--color-project-line); }
.footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1.5rem; padding-block: 1.5rem; font-size: .8rem; }
.footer-name span { color: var(--color-project-muted); }
.footer-links { display: flex; gap: 1.5rem; }
a:hover { color: var(--color-brand); }
@media (max-width: 600px) { .footer-name span { display: block; margin-top: .5rem; } .footer-inner { padding-block: 1.25rem; } }
</style>
