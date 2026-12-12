import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/** Progressive enhancement: content is visible even if JavaScript never runs. */
export function useReveal(root: Ref<HTMLElement | null>) {
  let dispose: (() => void) | undefined
  let active = true

  onMounted(async () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'), import('gsap/ScrollTrigger'),
    ])
    if (!active || !root.value) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        root.value!.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
          gsap.from(element, {
            y: 32, opacity: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 95%', once: true },
          })
        })
      }, root.value!)
      return () => context.revert()
    })
    dispose = () => media.revert()
  })

  onBeforeUnmount(() => { active = false; dispose?.() })
}
