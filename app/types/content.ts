export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface ProjectBlockLayout {
  span?: 'half' | 'full'
  layout?: 'full' | 'inset' | 'split' | 'offset'
  background?: string
  foreground?: string
  spacing?: 'flush' | 'normal' | 'generous'
  label?: string
}

export type ProjectBlock = ProjectBlockLayout & (
  | { type: 'text'; heading: string; body: string }
  | { type: 'image'; image: ProjectImage; caption?: string }
  | { type: 'image-grid'; images: ProjectImage[]; caption?: string }
)

export interface Project {
  slug: string
  title: string
  category: string
  year: number
  location: string
  summary: string
  services: string[]
  cover: ProjectImage
  /** Background belongs to the project artwork, not the site's global identity. */
  background: string
  accent?: string
  introduction?: string
  approach?: string
  hero?: {
    position?: string
    mobilePosition?: string
  }
  blocks: ProjectBlock[]
}
