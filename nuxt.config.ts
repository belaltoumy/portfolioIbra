import { projectRoutes } from './app/content/projects'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxtjs/sitemap', '@nuxtjs/robots'],
  css: [
    '@fontsource/jetbrains-mono/400.css',
    '@fontsource/jetbrains-mono/500.css',
    '@fontsource/jetbrains-mono/400-italic.css',
    '~/assets/css/identity.css',
    '~/assets/css/base.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#130f0c' }],
      // Text identity placeholder. Replace with the supplied logo/favicon.
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  // Set NUXT_SITE_URL to the real HTTPS domain before production generation.
  site: { url: process.env.NUXT_SITE_URL || 'http://localhost:3000', name: 'Ibrahim Portfolio' },
  nitro: {
    prerender: { crawlLinks: true, failOnError: true, routes: ['/', ...projectRoutes] },
  },
  image: { format: ['webp'], quality: 85 },
  // Nuxt's async transform emits absolute unctx imports on Windows. Keep those
  // external just like the package imports in the server build.
  hooks: {
    'vite:extendConfig'(config, { isServer }) {
      if (!isServer || !config.build) return
      config.build.rolldownOptions ??= {}
      const external = config.build.rolldownOptions.external
      const isUnctx = (id: string) => id === 'unctx' || /[/\\]unctx[/\\]dist[/\\]index\.mjs$/.test(id)
      config.build.rolldownOptions.external = (id, importer, resolved) =>
        isUnctx(id) || (typeof external === 'function'
          ? external(id, importer, resolved)
          : (Array.isArray(external) ? external : external ? [external] : []).some(pattern =>
              typeof pattern === 'string' ? pattern === id : pattern.test(id)))
    },
  },
  sourcemap: { server: false, client: false },
})
