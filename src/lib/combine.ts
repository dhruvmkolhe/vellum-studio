import type { Category, IndustryId, StyleConfig, Traits } from '../data/types'
import { industries } from '../data/industries'

export interface PaletteRole {
  role: string
  name: string
  hex: string
  from: string
}

export interface Direction {
  name: string
  summary: string
  foundation: StyleConfig
  expression: StyleConfig
  accent?: StyleConfig
  typography: { display: string; body: string; displayFrom: string; bodyFrom: string; fonts: string[]; rationale: string }
  palette: PaletteRole[]
  contrast: { inkOnBase: number; primaryOnBase: number; note: string }
  layout: string[]
  interaction: string[]
  imagery: string
  industries: { id: IndustryId; name: string; score: number; shared: boolean }[]
  tensions: string[]
  traits: Traits
}

const traitKeys: (keyof Traits)[] = ['energy', 'warmth', 'ornament', 'structure', 'tech']

const adjectives: Record<keyof Traits, [string, string]> = {
  energy: ['Serene', 'Expressive'],
  warmth: ['Cool', 'Warm'],
  ornament: ['Pared-back', 'Ornate'],
  structure: ['Free-form', 'Systematic'],
  tech: ['Crafted', 'Digital'],
}

const nouns: Record<Category, string> = {
  'Minimal & Refined': 'Minimalism',
  'Bold & Expressive': 'Maximalism',
  'Editorial & Typographic': 'Editorial',
  'Retro & Nostalgic': 'Revival',
  'Futuristic & Digital': 'Futurism',
  'Ornamental & Historic': 'Classicism',
  'Systematic & Structured': 'Modernism',
  'Tactile & Dimensional': 'Materialism',
  'Organic & Natural': 'Naturalism',
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a: string, b: string) {
  const la = luminance(a)
  const lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100
}

function mix(a: string, b: string, t: number) {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t))
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
}

const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length

export function combine(selected: StyleConfig[]): Direction | null {
  if (selected.length < 2) return null
  const traits = Object.fromEntries(traitKeys.map((k) => [k, Math.round(avg(selected.map((s) => s.traits[k])) * 10) / 10])) as unknown as Traits

  // Foundation: the most structured (ties broken by the calmer style).
  const foundation = [...selected].sort((a, b) => b.traits.structure - a.traits.structure || a.traits.energy - b.traits.energy)[0]
  const rest = selected.filter((s) => s !== foundation)
  const expression = [...rest].sort((a, b) => b.traits.energy + b.traits.ornament - (a.traits.energy + a.traits.ornament))[0]
  const accent = rest.find((s) => s !== expression)

  // Name from the two most pronounced traits.
  const ranked = traitKeys
    .map((k) => ({ k, d: traits[k] - 5 }))
    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
    .slice(0, 2)
  const adj = ranked.map(({ k, d }) => adjectives[k][d >= 0 ? 1 : 0])
  const name = `${adj[0]}, ${adj[1]} ${nouns[foundation.category]}`

  let summary = `${foundation.name} provides the structural foundation — ${foundation.layout[0].toLowerCase()} — while ${expression.name} supplies the expressive layer through ${expression.visual[0].toLowerCase()}.`
  if (accent) summary += ` ${accent.name} contributes ${accent.interaction[0].toLowerCase()} as a signature detail.`

  // Typography
  let display = expression.typography.display
  let displayFrom = expression.name
  const body = foundation.typography.body
  const bodyFrom = foundation.name
  if (display === body) {
    display = foundation.typography.display !== body ? foundation.typography.display : (accent?.typography.display ?? display)
    displayFrom = display === foundation.typography.display ? foundation.name : (accent?.name ?? displayFrom)
  }
  const fonts = Array.from(new Set(selected.map((s) => s.fonts)))
  const rationale = `${display} carries the personality of ${displayFrom} in headlines, while ${body} from ${bodyFrom} keeps long-form reading and interface text disciplined. Use the display face at 3×–5× body size and limit it to headings, numbers and short statements.`

  // Palette
  const base = foundation.palette[0]
  const ink = foundation.palette[1]
  const primary = expression.palette[2]
  const secondary = accent ? accent.palette[2] : (expression.palette[3] ?? foundation.palette[2])
  const support = foundation.palette[2].hex === primary.hex ? (foundation.palette[3] ?? foundation.palette[2]) : foundation.palette[2]
  const neutral = mix(base.hex, ink.hex, 0.16)
  const palette: PaletteRole[] = [
    { role: 'Base', name: base.name, hex: base.hex, from: foundation.name },
    { role: 'Ink', name: ink.name, hex: ink.hex, from: foundation.name },
    { role: 'Primary accent', name: primary.name, hex: primary.hex, from: expression.name },
    { role: 'Secondary accent', name: secondary.name, hex: secondary.hex, from: accent ? accent.name : expression.name },
    { role: 'Support', name: support.name, hex: support.hex, from: foundation.name },
    { role: 'Neutral (derived)', name: 'Mid-tone', hex: neutral, from: 'Base × Ink blend' },
  ]
  const inkOnBase = contrastRatio(base.hex, ink.hex)
  const primaryOnBase = contrastRatio(base.hex, primary.hex)
  const note =
    primaryOnBase >= 4.5
      ? 'Primary accent passes AA for body text on the base colour.'
      : primaryOnBase >= 3
        ? 'Primary accent passes AA for large text and UI components only — avoid it for small text.'
        : 'Primary accent is low-contrast on the base — use it as a fill behind ink-coloured text, never as text.'

  // Layout
  const layout: string[] = []
  layout.push(
    traits.structure >= 7
      ? 'Strict 12-column modular grid with a consistent baseline rhythm'
      : traits.structure >= 4
        ? 'Flexible grid with deliberate, art-directed breaks for key moments'
        : 'Free composition with layered, overlapping elements and rotated pieces',
  )
  layout.push(
    traits.energy <= 4
      ? 'Generous whitespace — 120–160px section rhythm, one idea per view'
      : traits.energy <= 7
        ? 'Measured whitespace alternating dense and open sections'
        : 'Compressed spacing, bold scale contrast and overlapping layers',
  )
  for (const s of selected) layout.push(`${s.layout[0]} (from ${s.name})`)

  const interaction: string[] = []
  interaction.push(
    traits.energy >= 7
      ? 'Expressive motion: fast, springy transitions and scroll-linked moments'
      : traits.energy >= 4
        ? 'Purposeful motion: 250–400ms eased transitions on state changes'
        : 'Restrained motion: slow fades and gentle reveals, nothing that competes with content',
  )
  for (const s of selected) interaction.push(`${s.interaction[0]} (from ${s.name})`)

  const imagery =
    traits.tech >= 7
      ? 'UI-led and rendered imagery; prefer live product interfaces, diagrams and data over stock photography.'
      : traits.ornament >= 7
        ? 'Framed, illustrative imagery with ornamental borders and pattern accents.'
        : traits.warmth >= 7
          ? 'Warm, natural-light photography with tactile textures and human presence.'
          : 'Restrained, art-directed photography with a consistent grade and generous cropping.'

  // Industries
  const scored = industries
    .map((ind) => {
      const count = selected.filter((s) => s.industries.includes(ind.id)).length
      const rec = selected.filter((s) => ind.recommended.includes(s.slug)).length
      return { id: ind.id, name: ind.name, score: count * 2 + rec, shared: count === selected.length }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)

  // Tensions
  const tensions: string[] = []
  for (const k of traitKeys) {
    const sorted = [...selected].sort((a, b) => b.traits[k] - a.traits[k])
    const hi = sorted[0]
    const lo = sorted[sorted.length - 1]
    if (hi.traits[k] - lo.traits[k] < 5) continue
    const msg: Record<keyof Traits, string> = {
      structure: `${hi.name} is highly structured while ${lo.name} is free-form — use ${hi.name}'s grid for content pages and reserve ${lo.name}'s looseness for hero and campaign moments.`,
      energy: `${hi.name} is loud and ${lo.name} is calm — let ${lo.name} set the default rhythm and deploy ${hi.name} in a few high-impact moments.`,
      warmth: `${hi.name} runs warm and ${lo.name} runs cool — balance them with a warm neutral base and cool accents.`,
      ornament: `${hi.name} is ornamental and ${lo.name} is spare — confine ornament to frames, dividers and headings.`,
      tech: `${hi.name} feels digital while ${lo.name} feels crafted — pair interface precision with tactile imagery and texture.`,
    }
    tensions.push(msg[k])
  }
  if (!tensions.length) tensions.push('These styles share a compatible temperament — the direction can be applied consistently across every template without special rules.')

  return {
    name, summary, foundation, expression, accent,
    typography: { display, body, displayFrom, bodyFrom, fonts, rationale },
    palette,
    contrast: { inkOnBase, primaryOnBase, note },
    layout, interaction, imagery, industries: scored, tensions, traits,
  }
}
