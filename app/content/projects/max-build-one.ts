import type { Project } from '../../types/content'

// NuxtImg reads the single source files directly from originals.
export default {
  "slug": "max-build-one",
  "title": "Max Build One",
  "category": "Brand strategy · Visual identity",
  "year": 2026,
  "location": "Syria",
  "summary": "Max Build 1 (MB1) is a strength-focused gym brand built around power, discipline, and performance. Designed for men aged 18 to 70, the brand embraces the spirit of a traditional iron gym, combining a bold, masculine character with a clean and minimal visual identity.",
  "services": [
    "Brand Strategy",
    "Photography Direction",
    "Emblem Refining"
  ],
  "cover": {
    "src": "/projects/max-build-one/originals/mb1-clean/gym-exterior-clean.webp",
    "alt": "MB1 gym exterior with illuminated yellow brand signage",
    "width": 4126,
    "height": 1856
  },
  "background": "#171717",
  "blocks": [
    {
      "type": "image",
      "image": {
        "src": "/projects/max-build-one/originals/mb1-clean/entrance-flags-clean.webp",
        "alt": "MB1 black and yellow branded flags outside the gym entrance",
        "width": 2752,
        "height": 1536
      },
      "layout": "inset",
      "label": "A bold first impression",
      "span": "full"
    },
    {
      "type": "image-grid",
      "images": [
        {
          "src": "/projects/max-build-one/originals/mb1-clean/weight-plates-clean.webp",
          "alt": "MB1 embossed weight plates inside the gym",
          "width": 1936,
          "height": 1081
        },
        {
          "src": "/projects/max-build-one/originals/mb1-clean/dumbbell-clean.webp",
          "alt": "MB1 branded dumbbell on the gym floor",
          "width": 1970,
          "height": 1099
        }
      ],
      "layout": "split",
      "label": "Forged in iron",
      "span": "half"
    },
    {
      "type": "image",
      "image": {
        "src": "/projects/max-build-one/originals/mb1-clean/gym-mural-clean.webp",
        "alt": "Large MB1 wordmark painted on a gym wall",
        "width": 1980,
        "height": 1105
      },
      "span": "half",
      "label": "Inside the gym"
    },
    {
      "type": "image-grid",
      "images": [
        {
          "src": "/projects/max-build-one/originals/mb1-clean/leopard-campaign-clean.webp",
          "alt": "MB1 campaign artwork combining a leopard, a yellow sky and the lightning symbol",
          "width": 1785,
          "height": 1005
        },
        {
          "src": "/projects/max-build-one/originals/mb1-clean/power-campaign-clean.webp",
          "alt": "MB1 campaign artwork combining an athlete, sparks and a yellow lightning symbol",
          "width": 3446,
          "height": 1939
        }
      ],
      "layout": "split",
      "label": "Energy in motion",
      "span": "full"
    }
  ],
  "accent": "#ffda00",
  "introduction": "Power. Discipline. Built into every detail.",
  "hero": {
    "position": "65% 50%",
    "mobilePosition": "68% 50%"
  },
  "approach": "The project focused on establishing a clear brand strategy and visual direction. A palette of dark black, metallic gray, and golden yellow was developed to express strength, balance, and energy, supported by minimal typography and geometric forms that reinforce the brand's performance-driven character."
} satisfies Project
