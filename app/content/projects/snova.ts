import type { Project } from '../../types/content'

// Artwork selected from the supplied SNOVA folders.
export default {
  "slug": "snova",
  "title": "SNOVA",
  "category": "Visual identity · Packaging",
  "year": 2025,
  "location": "Saudi Arabia",
  "summary": "SNOVA is a premium Saudi sleep brand offering mattresses, bedding, and sleep accessories. Entering a competitive market, the brand required a distinctive identity that communicates comfort, quality, and trust while positioning itself within the premium segment.",
  "services": [
    "AI Visual Library",
    "Brand Applications",
    "Packaging Design"
  ],
  "cover": {
    "src": "/projects/snova/business-cards.webp",
    "alt": "SNOVA business cards with the wordmark and brand symbol",
    "width": 1344,
    "height": 896
  },
  "background": "#615f50",
  "blocks": [
    {
      "type": "text",
      "heading": "The approach",
      "body": "The identity was developed around simplicity, elegance, and comfort, creating a refined visual system that reflects the brand's premium positioning. Every element was designed to deliver a calm, modern, and trustworthy experience while ensuring consistency across future brand applications.",
      "label": "The direction",
      "background": "#615f50",
      "foreground": "#f7f7f2",
      "spacing": "normal"
    },
    {
      "type": "image",
      "image": {
        "src": "/projects/snova/fabric-label.webp",
        "alt": "SNOVA woven brand label on a textured grey fabric",
        "width": 1368,
        "height": 899
      },
      "layout": "inset",
      "label": "Comfort in the details",
      "background": "#e7e6df",
      "spacing": "generous",
      "caption": "The brand symbol woven into the product experience."
    }
  ],
  "accent": "#c9c7b9",
  "introduction": "A quiet expression of comfort."
} satisfies Project
