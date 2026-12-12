<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <header class="site-header container">
    <NuxtLink to="/" class="wordmark" aria-label="Ibrahim home">
      <img v-if="site.logo" :src="site.logo" :alt="site.name" width="140" height="36">
      <span v-else>{{ site.name.toLowerCase() }}<span class="wordmark-mark">*</span></span>
    </NuxtLink>
    <nav aria-label="Main navigation">
      <NuxtLink to="/#work">Work</NuxtLink>
      <NuxtLink to="/#about">About</NuxtLink>
      <NuxtLink to="/#contact">Contact</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.site-header { display: flex; justify-content: space-between; align-items: center; min-height: 100px; border-bottom: 1px solid var(--color-line); }
.wordmark { font-size: 1.6rem; font-weight: 500; letter-spacing: -0.08em; }
.wordmark-mark { color: var(--color-brand-bright); margin-left: 0.15em; font-size: 1.8em; vertical-align: -0.18em; line-height: 0; }
nav { display: flex; gap: clamp(1rem, 3vw, 3rem); font-size: var(--font-size-small); }
nav a { padding-block: 1rem; transition: color var(--motion-fast); }
nav a:hover { color: var(--header-link-hover, var(--color-brand-bright)); }
@media (max-width: 480px) { .site-header { min-height: 80px; } .wordmark { font-size: 1.25rem; } nav { gap: 1rem; } }
</style>
