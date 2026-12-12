import type { Project } from '../../types/content'

// Text adapted from the supplied portfolio. Replace PDF previews with original artwork.
export default {
  "slug": "amc",
  "title": "AMC",
  "category": "Brand strategy · Healthcare identity",
  "year": 2025,
  "location": "Syria",
  "summary": "Andalus Medical Center is a multidisciplinary healthcare center dedicated to delivering advanced medical services through modern technology and experienced professionals. The project focused on building a trusted healthcare brand that combines clinical expertise with a reassuring patient experience.",
  "services": [
    "Brand Strategy",
    "Naming Exploration",
    "Healthcare Identity System"
  ],
  "cover": {
    "src": "/projects/amc/cover.webp",
    "alt": "AMC — brand presentation",
    "width": 1600,
    "height": 900
  },
  "background": "#205771",
  "blocks": [
    {
      "type": "text",
      "heading": "The approach",
      "body": "The project began with a strategic exploration of multiple naming and positioning directions before the client selected the final brand name. The identity system was then developed around three core principles—trust, clarity, and comfort—creating a flexible visual language designed for long-term scalability."
    },
    {
      "type": "image",
      "image": {
        "src": "/projects/amc/detail-01.webp",
        "alt": "AMC — brand applications and design details",
        "width": 1600,
        "height": 900
      }
    }
  ]
} satisfies Project
