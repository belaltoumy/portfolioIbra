<script setup lang="ts">
import { site } from '~/content/site'
const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
const isImmersive = computed(() => route.path === '/' || route.path.startsWith('/projects/'))
const overlay = computed(() => isImmersive.value && !scrolled.value && !menuOpen.value)
const header = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const links = [{ label: 'Projects', to: '/#work' }, { label: 'About', to: '/#about' }, { label: 'Contact', to: '/#contact' }]
function closeMenu(returnFocus = false) { menuOpen.value = false; if (returnFocus) menuButton.value?.focus() }
function onPointerDown(event: PointerEvent) { if (event.target instanceof Node && !header.value?.contains(event.target)) closeMenu() }
function onScroll() { scrolled.value = window.scrollY > 32 }
watch(() => route.fullPath, () => { closeMenu(); nextTick(onScroll) })
onMounted(() => { onScroll(); document.addEventListener('pointerdown', onPointerDown); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => { document.removeEventListener('pointerdown', onPointerDown); window.removeEventListener('scroll', onScroll) })
</script>

<template>
  <div class="header-shell" :class="{ 'floating-header': isImmersive, 'is-overlay': overlay }">
    <header ref="header" class="site-header container" @keydown.esc="closeMenu(true)">
      <NuxtLink to="/" class="wordmark" aria-label="Ibrahim home" @click="closeMenu()"><img v-if="site.logo" :src="overlay ? site.logoLight : site.logo" :alt="site.name" width="1164" height="223" decoding="async"><span v-else>{{ site.name }}</span></NuxtLink>
      <div class="mobile-actions">
        <NuxtLink to="/#contact" class="mobile-contact" @click="closeMenu()">Contact <span aria-hidden="true">↗</span></NuxtLink>
        <button ref="menuButton" type="button" class="menu-toggle" :class="{ active: menuOpen }" :aria-expanded="menuOpen" aria-controls="main-navigation" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen"><span></span><span></span><span></span></button>
      </div>
      <nav id="main-navigation" aria-label="Main navigation" :class="{ 'is-open': menuOpen }"><NuxtLink v-for="link in links" :key="link.to" :to="link.to" :class="{ 'nav-contact': link.label === 'Contact' }" @click="closeMenu()">{{ link.label }} <span class="mobile-arrow" aria-hidden="true">↗</span></NuxtLink></nav>
    </header>
  </div>
</template>

<style scoped>
.header-shell { position: sticky; top: 0; z-index: 50; background: var(--color-project-surface); color: var(--color-project-text); border-bottom: 1px solid var(--color-project-line); transition: background var(--motion-fast), color var(--motion-fast), border-color var(--motion-fast); }
.floating-header { position: fixed; left: 0; right: 0; }
.is-overlay { background: transparent; color: #fff; border-bottom-color: #ffffff20; }
.site-header { position: relative; display: flex; justify-content: space-between; align-items: center; gap: 1rem; min-height: 64px; }
.wordmark { flex-shrink: 0; }
.wordmark img { width: 145px; height: auto; }
nav { display: flex; align-items: center; gap: clamp(1.25rem, 3vw, 2.5rem); font-size: .9rem; font-weight: 600; }
nav a { padding-block: .75rem; transition: color var(--motion-fast), background var(--motion-fast); }
nav a:hover { color: var(--color-brand); }
.is-overlay nav a:not(.nav-contact):hover { color: #d7d9ff; }
nav .nav-contact { background: var(--color-brand); color: #fff; padding: .65rem 1.5rem; border-radius: 30px; }
nav .nav-contact:hover { background: #252a78; color: #fff; }
.header-shell :focus-visible { outline-color: var(--color-brand); }
.is-overlay :focus-visible { outline-color: #fff; }
.mobile-arrow, .mobile-actions { display: none; }
@media (max-width: 700px) {
  .site-header { min-height: 60px; gap: .75rem; }
  .wordmark img { width: 125px; }
  .mobile-actions { display: flex; align-items: center; gap: .5rem; flex-shrink: 0; }
  .mobile-contact { display: inline-flex; align-items: center; justify-content: center; gap: .4rem; min-height: 44px; padding: .6rem .9rem; border-radius: 24px; background: var(--color-brand); color: #fff; font-size: .8rem; font-weight: 700; }
  .mobile-contact:hover { background: #252a78; }
  .menu-toggle { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 5px; width: 44px; height: 44px; padding: 10px; border: 0; border-radius: 3px; color: inherit; background: transparent; }
  .menu-toggle span { display: block; width: 22px; height: 2px; background: currentColor; transition: transform var(--motion-fast), opacity var(--motion-fast); }
  .menu-toggle.active span:first-child { transform: translateY(7px) rotate(45deg); }
  .menu-toggle.active span:nth-child(2) { opacity: 0; }
  .menu-toggle.active span:last-child { transform: translateY(-7px) rotate(-45deg); }
  nav { display: none; position: absolute; top: calc(100% + .5rem); left: auto; right: 0; width: min(260px, calc(100vw - var(--page-gutter) * 2)); max-height: calc(100dvh - 84px); overflow-y: auto; padding: .5rem .75rem; background: var(--color-project-surface); color: var(--color-project-text); border: 1px solid var(--color-project-line); border-radius: 12px; box-shadow: 0 12px 32px #25282424; }
  nav.is-open { display: flex; flex-direction: column; align-items: stretch; gap: 0; }
  nav a { display: flex; justify-content: space-between; align-items: center; min-height: 48px; padding-inline: .5rem; border-radius: 6px; }
  nav a:hover { background: #343a9c0a; }
  nav .nav-contact { display: none; }
  .mobile-arrow { display: inline; }
}
@media (max-width: 360px) { .wordmark img { width: 112px; } .mobile-contact { padding-inline: .75rem; } .mobile-actions { gap: .25rem; } }
</style>
