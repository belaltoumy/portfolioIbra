export function usePageIdentity() {
  const config = useSiteConfig()
  const route = useRoute()
  useHead(() => ({
    link: [{ rel: 'canonical', href: new URL(route.path, config.url).href }],
  }))
}
