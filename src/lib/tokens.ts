import type { CSSProperties } from 'react'

/** Turns a token map into CSS custom properties: { bg: '#fff' } -> { '--bg': '#fff' } */
export function tokens(map: Record<string, string>): CSSProperties {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(map)) out[`--${k}`] = v
  return out as CSSProperties
}
