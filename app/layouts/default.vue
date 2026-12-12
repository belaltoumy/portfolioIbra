<script setup lang="ts">
const route = useRoute()
const isProjectPage = computed(() => route.path.startsWith('/projects/'))
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>
    <div :class="{ 'project-header-shell': isProjectPage }"><LayoutSiteHeader /></div>
    <main id="main"><slot /></main>
    <LayoutSiteFooter />
  </div>
</template>

<style scoped>
.project-header-shell {
  background: var(--color-project-surface);
  color: var(--color-project-text);
  --color-line: var(--color-project-line);
  --header-link-hover: var(--color-brand);
}
.project-header-shell :deep(:focus-visible) { outline-color: var(--color-brand); }
</style>
