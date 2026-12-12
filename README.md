# Ibrahim — portfolio

Static Nuxt 4 portfolio. English content lives in local TypeScript files. No CMS, database, or runtime API.

## Development

```sh
npm install
npm run dev
```

## Static hosting

Copy `.env.example` to `.env` and replace `NUXT_SITE_URL` with your real HTTPS domain.

```sh
npm run generate
npm run preview
```

Deploy **`.output/public`**. All eight project routes are explicitly prerendered. Keep SSR enabled so generation renders the initial HTML and Nuxt Image assets at build time.

## Where to edit

- Brand identity: `app/assets/css/identity.css`. Colors, fonts, sizes, spacing, widths, radius, and motion timing. Colors are sampled from the PDF; replace with original HEX values when supplied.
- Global CSS: `app/assets/css/base.css`.
- English biography, hero copy, portraits, logo, email, social links: `app/content/site.ts`.
- Project content: one file per project in `app/content/projects/`.
- Project order: `projects` array in `app/content/projects/index.ts`.
- Homepage composition: `app/pages/index.vue`.
- Homepage sections: `app/components/home/`.
- Project card: `app/components/project/ProjectCard.vue`.
- Project page: `app/pages/projects/[slug].vue`.
- Project block rendering: `app/components/project/ProjectBlocks.vue`.
- Content types: `app/types/content.ts`.
- Header and footer: `app/components/layout/`.
- GSAP scroll reveals: `app/composables/useReveal.ts`. Client-only setup, navigation cleanup, reduced-motion support.
- Images, SEO modules, and static routes: `nuxt.config.ts`.

## Replace temporary assets

Current artwork and portraits are **temporary PDF previews**. Project descriptions are adapted from the supplied portfolio. The header wordmark and favicon are placeholders, not the original logo. Contact links stay hidden until real contact details are added.

1. Add the original logo as `public/brand/logo.svg`, then set `site.logo` to `/brand/logo.svg` in `app/content/site.ts`.
2. Replace `public/favicon.svg` with the real favicon.
3. Replace portraits in `public/images/`, or change `site.portraits` paths.
4. Put original project images in `public/projects/<slug>/`.
5. Update the corresponding project file with the image path, real dimensions, and descriptive alt text. Public paths start with `/projects/`, never `/public/projects/`.
6. Fill `site.email` and `site.socialLinks`.
7. JetBrains Mono (regular, medium, italic) is installed and self-hosted. For custom WOFF2 files, add them under `public/fonts/`, define `@font-face` in `identity.css`, update the font tokens, and remove the Fontsource CSS entries from `nuxt.config.ts`.

## Projects extracted from the reference

- Domainkom: `domainkom.ts`, `public/projects/domainkom/`
- Max Build One: `max-build-one.ts`, `public/projects/max-build-one/`
- SAJIL: `sajil.ts`, `public/projects/sajil/`
- SNOVA: `snova.ts`, `public/projects/snova/`
- Influencers for Humanity: `influencers-for-humanity.ts`, `public/projects/influencers-for-humanity/`
- YŌLĪZ: `yoliz.ts`, `public/projects/yoliz/`
- AMC: `amc.ts`, `public/projects/amc/`
- Idlib Paralympic Games: `idlib-paralympic-games.ts`, `public/projects/idlib-paralympic-games/`

Max Build One also appears as “Max Build 1 / MB1” in the reference. Display names are editable without changing URLs.

## Project blocks

Each project exports an object ending in `satisfies Project`. Its `blocks` array controls its narrative, in order:

```ts
{ type: 'text', heading: 'The challenge', body: 'English description.' }

{ type: 'image', image: {
  src: '/projects/sajil/detail-02.webp',
  alt: 'Describe the actual image',
  width: 1920,
  height: 1080,
}, caption: 'Optional caption' }

{ type: 'image-grid', images: [/* image objects */] }
```

To add a project, create its content file and image directory, import it in `app/content/projects/index.ts`, and add it to the `projects` array. This also adds its static route. Regenerate after content changes.

## SEO and deployment checks

Uses `useSeoMeta`, canonical URLs, `@nuxtjs/sitemap`, and `@nuxtjs/robots` instead of the complete SEO bundle. Every project has a distinct title, description, and share image. Set the production domain before generating so sitemap, canonical, and sharing URLs are correct. Export artwork in sRGB. Keep private source artwork outside `public/`.

Before deployment, verify desktop/mobile layouts, real contact links, original images, and direct access to project URLs. `tmp/` is ignored PDF-review material, unnecessary for running or deploying the site.

Node requirement (Nuxt 4.7): ^22.22.3 or ^24.15.0 or >=26.0.0.
Run `npm run typecheck` to check Vue and TypeScript. The static preview uses sirv to serve the generated files directly.
