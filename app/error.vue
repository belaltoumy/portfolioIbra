<script setup lang="ts">
defineProps<{ error: { statusCode?: number; message?: string } }>()
</script>

<template>
  <main class="container error-page">
    <p>{{ error.statusCode || 500 }}</p>
    <h1>{{ error.statusCode === 404 ? 'This page isn’t here.' : 'Something went wrong.' }}</h1>
    <a href="/" class="text-link">Back to the portfolio</a>
  </main>
</template>

<style scoped>
.error-page { min-height: 80vh; display: flex; flex-direction: column; justify-content: center; align-items: start; gap: 2rem; }
h1 { font-size: clamp(2rem, 5vw, 4rem); }
</style>
