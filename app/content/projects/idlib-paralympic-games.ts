import type { Project } from '../../types/content'

// NuxtImg reads the single source files directly from originals.
export default {
  "slug": "idlib-paralympic-games",
  "title": "Idlib Paralympic Games",
  "category": "Campaign visuals · Art direction",
  "year": 2025,
  "location": "Syria",
  "summary": "The Idlib Paralympic Games is a regional sporting event celebrating the achievements of athletes with disabilities while promoting inclusion, resilience, and equal opportunities through sport. The project required a visual communication system capable of supporting both the event and its awareness campaigns.",
  "services": [
    "AI Visual Library",
    "Inclusive Visual Communication",
    "Campaign Visuals"
  ],
  "cover": {
    "src": "/projects/idlib-paralympic-games/originals/paralympic-clean/athletes-procession-clean.webp",
    "alt": "Athletes and participants carrying flags and a torch at the Idlib Paralympic Games",
    "width": 1500,
    "height": 900
  },
  "background": "#202927",
  "blocks": [
    {
      "type": "image",
      "image": {
        "src": "/projects/idlib-paralympic-games/originals/paralympic-clean/track-athletes-clean.webp",
        "alt": "Two athletes using crutches on the running track",
        "width": 1500,
        "height": 900
      },
      "layout": "inset",
      "label": "In motion",
      "span": "full"
    },
    {
      "type": "image",
      "image": {
        "src": "/projects/idlib-paralympic-games/originals/paralympic-clean/torch-ceremony-clean.webp",
        "alt": "Participants holding flags and a torch during the event ceremony",
        "width": 1500,
        "height": 900
      },
      "layout": "inset",
      "label": "A shared stage",
      "span": "half"
    },
    {
      "type": "image",
      "image": {
        "src": "/projects/idlib-paralympic-games/originals/paralympic-clean/night-performance-clean.webp",
        "alt": "Silhouettes and illuminated circular elements during the nighttime performance",
        "width": 1500,
        "height": 900
      },
      "span": "half",
      "label": "The evening performance"
    }
  ],
  "accent": "#c2d74c",
  "introduction": "Sport, shared ambition and the power of participation.",
  "hero": {
    "position": "60% 50%",
    "mobilePosition": "60% 45%"
  },
  "approach": "An AI-assisted production workflow was introduced to build a custom visual library tailored to the event's communication needs. This approach enabled the creation of high-quality visuals that supported storytelling, promotional campaigns, and digital content while ensuring consistency across all media."
} satisfies Project
