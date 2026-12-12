<script setup lang="ts">
import { site } from '~/content/site'
</script>

<template>
  <section id="contact" class="contact-section" aria-labelledby="contact-heading">
    <div class="contact-inner container">
      <div class="contact-copy"><p class="eyebrow">Have a project in mind?</p><h2 id="contact-heading">Let’s make<br>it meaningful<span>.</span></h2><p>A new brand, a fresh direction, or an idea worth exploring. Let’s start a conversation.</p></div>
      <div class="contact-details">
        <p class="contact-label">{{ site.contactIsPlaceholder ? 'Contact details coming soon' : 'Get in touch' }}</p>
        <p v-if="site.contactIsPlaceholder" class="demo-address">{{ site.email }} <span>Sample address</span></p>
        <a v-else-if="site.email" class="contact-email" :href="`mailto:${site.email}`">{{ site.email }} <span aria-hidden="true">↗</span></a>
        <a v-if="site.email && !site.contactIsPlaceholder" class="button-primary contact-button" :href="`mailto:${site.email}`">Start a conversation <span aria-hidden="true">↗</span></a>
        <div v-if="site.socialLinks.length" class="contact-socials"><a v-for="link in site.socialLinks" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }} ↗</a></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section { background: var(--color-project-surface); color: var(--color-project-text); padding-block: var(--space-section); border-top: 1px solid var(--color-project-line); }
.contact-inner { display: grid; grid-template-columns: 1.2fr 1fr; gap: 3rem; align-items: center; }
.eyebrow, .contact-label { font-size: .7rem; color: var(--color-project-muted); }
h2 { font-size: clamp(2.5rem, 5vw, 4.5rem); letter-spacing: -.045em; line-height: 1.05; margin-block: .75rem 1rem; }
h2 span { color: var(--color-brand); }
.contact-copy > p:last-child { max-width: 44ch; color: var(--color-project-muted); font-size: 1rem; }
.contact-button { margin-top: 1.5rem; }
.contact-details { padding-left: 2rem; border-left: 1px solid var(--color-project-line); min-width: 0; }
.contact-email { display: flex; justify-content: space-between; gap: 1rem; margin-top: 1rem; padding-bottom: .75rem; border-bottom: 1px solid; font-size: clamp(1rem, 2vw, 1.5rem); overflow-wrap: anywhere; }
.contact-email:hover { color: var(--color-brand); }
.demo-address { margin-top: 1rem; font-size: clamp(1.25rem, 2.5vw, 2rem); overflow-wrap: anywhere; }
.demo-address span { display: block; font-size: .65rem; color: var(--color-project-muted); margin-top: .5rem; }
.contact-socials { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1.5rem; font-size: .75rem; }
.contact-socials a:hover { color: var(--color-brand); }
@media (max-width: 700px) { .contact-inner { grid-template-columns: 1fr; gap: 2rem; } .contact-details { padding: 1.5rem 0 0; border-left: 0; border-top: 1px solid var(--color-project-line); } }
</style>
