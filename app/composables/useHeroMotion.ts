import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/** Subtle desktop-only scroll motion; the intro remains visible without JS. */
export function useHeroMotion(root: Ref<HTMLElement | null>) {
  let active = true
  let dispose: (() => void) | undefined

  onMounted(async () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'), import('gsap/ScrollTrigger'),
    ])
    if (!active || !root.value) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.to('[data-hero-parallax]', {
          y: -36,
          ease: 'none',
          scrollTrigger: { trigger: root.value!, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
      }, root.value!)
      return () => context.revert()
    })
    dispose = () => media.revert()
  })

  onBeforeUnmount(() => { active = false; dispose?.() })
}
