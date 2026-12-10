import type { ComponentType, LazyExoticComponent } from 'react'

export type IndustryId =
  | 'hospitality'
  | 'real-estate'
  | 'fashion'
  | 'healthcare'
  | 'education'
  | 'technology'
  | 'saas'
  | 'finance'
  | 'automotive'
  | 'ecommerce'
  | 'architecture'
  | 'food'
  | 'entertainment'
  | 'professional'
  | 'manufacturing'

export type Category =
  | 'Minimal & Refined'
  | 'Bold & Expressive'
  | 'Editorial & Typographic'
  | 'Retro & Nostalgic'
  | 'Futuristic & Digital'
  | 'Ornamental & Historic'
  | 'Systematic & Structured'
  | 'Tactile & Dimensional'
  | 'Organic & Natural'

export type Motif =
  | 'blocks' | 'grid' | 'serif' | 'glass' | 'sun' | 'shapes' | 'fan' | 'line' | 'flat'
  | 'cards' | 'soft' | 'mono' | 'terminal' | 'blob' | 'photo' | 'stripes' | 'pixel'
  | 'neon' | 'bars' | 'arch' | 'collage' | 'kinetic' | 'chrome' | 'flow' | 'riso' | 'cube'

export interface Swatch {
  name: string
  hex: string
}

/** 0–10 scales used by the combination engine */
export interface Traits {
  energy: number
  warmth: number
  ornament: number
  structure: number
  tech: number
}

export interface StyleSeed {
  id: number
  slug: string
  name: string
  description: string
  category: Category
  industries: IndustryId[]
  /** order: [background, ink, primary accent, secondary accents…] */
  palette: Swatch[]
  typography: { display: string; body: string; note: string }
  fonts: string
  visual: string[]
  layout: string[]
  interaction: string[]
  traits: Traits
  brand: string
  motif: Motif
  image?: string
  filter?: string
  featured?: boolean
}

export interface StyleConfig extends StyleSeed {
  route: string
  preview: LazyExoticComponent<ComponentType>
}

export interface Industry {
  id: IndustryId
  name: string
  summary: string
  challenges: string[]
  solutions: string[]
  recommended: string[]
}
