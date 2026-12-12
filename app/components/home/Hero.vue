<script setup lang="ts">
import { site } from "~/content/site";
</script>

<template>
  <section class="hero container" aria-labelledby="hero-heading">
    <div class="hero-copy">
      <p class="eyebrow hero-intro">
        Hi, I’m {{ site.name }}.<br />{{ site.title }}
      </p>
      <h1 id="hero-heading">
        {{ site.hero.lineOne }}<br /><span>{{ site.hero.lineTwo }}</span>
      </h1>
      <p class="hero-description">{{ site.hero.introduction }}</p>
      <a class="text-link" href="#work">Explore selected work</a>
    </div>
    <div class="hero-portrait">
      <NuxtImg
        :src="site.portraits.hero"
        alt="Ibrahim, brand strategist and visual identity designer"
        width="840"
        height="1020"
        sizes="100vw sm:55vw lg:42vw"
        loading="eager"
        fetchpriority="high"
        format="webp"
      />
      <span class="portrait-note"
        >Strategy first.<br />Identity with purpose.</span
      >
    </div>
    <div class="hero-bottom eyebrow">
      <span>{{ site.hero.eyebrow }}</span
      ><span>Selected portfolio / 2025—2026</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  align-items: center;
  padding-top: 4rem;
}
.hero-copy {
  padding-block: 3rem 6rem;
  position: relative;
  z-index: 1;
}
.hero-intro {
  color: var(--color-muted);
  margin-bottom: 2.5rem;
}
h1 {
  font-size: var(--font-size-display);
  line-height: 1.12;
  letter-spacing: -0.075em;
  width: 115%;
}
h1 span {
  color: var(--color-brand-bright);
}
.hero-description {
  max-width: 410px;
  margin-top: 2rem;
  color: var(--color-muted);
}
.hero-copy .text-link {
  margin-top: 2rem;
  font-size: var(--font-size-small);
}
.hero-portrait {
  align-self: stretch;
  position: relative;
  min-height: 550px;
  overflow: hidden;
}
.hero-portrait img {
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center top;
}
.portrait-note {
  position: absolute;
  right: 1rem;
  bottom: 2rem;
  font-size: var(--font-size-small);
  line-height: 1.6;
  background: var(--color-ink);
  padding: 0.75rem;
}
.hero-bottom {
  grid-column: 1 / -1;
  border-top: 1px solid var(--color-line);
  padding-block: 1.5rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: var(--color-muted);
}
@media (max-width: 800px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 0;
  }
  .hero-copy {
    padding-block: 3rem;
  }
  h1 {
    width: 100%;
  }
  .hero-portrait {
    min-height: 0;
    height: 480px;
  }
  .hero-portrait img {
    object-position: center 28%;
  }
  .hero-bottom {
    flex-direction: column;
  }
}
</style>
