<script setup lang="ts">
import { site } from '~/content/site'
const hero = ref<HTMLElement | null>(null)
useHeroMotion(hero)
</script>

<template>
  <section ref="hero" class="hero" aria-labelledby="hero-heading">
    <div class="hero-layout container">
      <div class="hero-copy">
        <p class="eyebrow hero-intro intro-enter">Hi, I’m {{ site.name }}.<span>{{ site.title }}</span></p>
        <h1 id="hero-heading" class="intro-enter"><span>{{ site.hero.lineOne }}</span><span class="hero-emphasis">{{ site.hero.lineTwo }}</span></h1>
        <p class="hero-description intro-enter">{{ site.hero.introduction }}</p>
        <div class="hero-actions intro-enter"><a class="button-primary" href="#work">Projects <span aria-hidden="true">↗</span></a><a class="hero-contact" href="#contact">Contact me <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="hero-portrait intro-enter"><div class="portrait-motion" data-hero-parallax><NuxtImg :src="site.portraits.hero" alt="Ibrahim, brand strategist and visual identity designer" width="840" height="1020" sizes="100vw md:45vw xl:650px" loading="eager" fetchpriority="high" format="webp" /></div></div>
    </div>
    <div class="hero-bottom container"><a href="#work" class="scroll-link"><span class="scroll-mark" aria-hidden="true">↓</span>Scroll to discover</a><span>{{ site.hero.eyebrow }}</span></div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; background: var(--color-ink); color: #fff; padding-top: 64px; }
.hero-layout { display: grid; grid-template-columns: 1.12fr 1fr; gap: clamp(2rem, 4vw, 4rem); align-items: center; min-height: min(740px, 84svh); padding-top: 2rem; }
.hero-copy { min-width: 0; padding-block: 2rem; }
.hero-intro { color: #dedee8; font-size: .75rem; line-height: 1.8; margin-bottom: 1.5rem; }
.hero-intro span { display: block; color: var(--color-muted); font-family: var(--font-body); font-size: 1rem; }
h1 { font-size: clamp(2.5rem, 4.1vw, 4.5rem); line-height: 1.1; letter-spacing: -.05em; }
h1 > span { display: block; }
.hero-emphasis { color: var(--color-brand-bright); margin-top: .15em; }
.hero-description { max-width: 39ch; margin-top: 1.5rem; color: #c3c0be; font-size: 1.05rem; line-height: 1.7; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.75rem; margin-top: 1.75rem; }
.hero-contact { display: inline-flex; gap: 1rem; align-items: center; min-height: 44px; font-size: .95rem; }
.hero-contact:hover { text-decoration: underline; text-underline-offset: .3em; }
.hero-portrait { min-width: 0; align-self: end; }
.portrait-motion img { width: 100%; height: min(620px, 74svh); object-fit: contain; object-position: center bottom; }
.hero-bottom { display: flex; justify-content: space-between; gap: 1rem; align-items: center; border-top: 1px solid var(--color-line); padding-block: 1rem; font-family: var(--font-detail); font-size: .65rem; color: var(--color-muted); }
.scroll-link { display: inline-flex; align-items: center; gap: .75rem; color: #fff; }
.scroll-mark { display: grid; place-items: center; width: 27px; height: 36px; border: 1px solid #ffffff70; border-radius: 20px; font-size: 1rem; }
@keyframes intro-enter { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.intro-enter { animation: intro-enter .8s var(--ease-out) both; }
.hero-intro { animation-delay: .05s; }
h1 { animation-delay: .15s; }
.hero-description { animation-delay: .25s; }
.hero-actions { animation-delay: .35s; }
.hero-portrait { animation-delay: .15s; animation-duration: 1s; }
@media (max-width: 800px) {
  .hero { padding-top: 64px; }
  .hero-layout { grid-template-columns: 1fr; gap: 0; min-height: 0; padding-top: 0; }
  .hero-copy { padding-block: 2rem 1rem; }
  h1 { font-size: clamp(2.1rem, 6.8vw, 3.5rem); line-height: 1.12; }
  .hero-portrait { justify-self: center; width: min(82vw, 350px); max-width: 100%; }
  .portrait-motion img { width: 100%; height: auto; max-height: none; aspect-ratio: 840 / 1020; }
  .hero-intro { margin-bottom: 1rem; }
  .hero-intro span { font-size: .9rem; max-width: 35ch; }
  .hero-description { font-size: 1rem; margin-top: 1rem; }
  .hero-actions { margin-top: 1.25rem; gap: 1.25rem; }
  .hero-bottom { font-size: .6rem; gap: .75rem; }
  .hero-bottom > span { max-width: 45%; text-align: right; line-height: 1.6; }
}
@media (max-width: 700px) { .hero { padding-top: 60px; } }
@media (max-width: 360px) {
  h1 { font-size: 2rem; }
  .hero-intro span { font-size: .85rem; }
  .hero-actions { gap: 1rem; }
  .hero-actions .button-primary { padding-inline: 1.25rem; }
  .hero-contact { font-size: .85rem; gap: .5rem; }
  .hero-portrait { width: min(80vw, 300px); }
  .hero-bottom { align-items: flex-start; }
  .scroll-link { gap: .5rem; font-size: .55rem; }
}
@media (prefers-reduced-motion: reduce) { .intro-enter { animation: none; } }
</style>
