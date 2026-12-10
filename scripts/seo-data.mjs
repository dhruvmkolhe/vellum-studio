import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const root = path.resolve(__dirname, '..')

export function loadSiteUrl() {
  const envPath = path.join(root, '.env')
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq > 0) {
        const k = trimmed.slice(0, eq).trim()
        const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
        if (!(k in process.env)) process.env[k] = v
      }
    }
  }
  const raw = (process.env.VITE_SITE_URL || 'https://studiovellum.com').replace(/\/+$/, '')
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
}

export function fitMetaDescription(lead, extension) {
  const clean = (s) => s.replace(/\s+/g, ' ').trim()
  const a = clean(lead)
  const b = clean(extension)
  const text = a.length >= 150 ? a : `${a}${/[.!?]$/.test(a) ? '' : '.'} ${b}`
  if (text.length <= 160) return text
  const cut = text.slice(0, 159)
  const space = cut.lastIndexOf(' ')
  const trimmed = (space > 120 ? cut.slice(0, space) : cut).replace(/[,:;.\-\s]+$/, '')
  return `${trimmed}.`
}

export function loadCatalog() {
  const stylesSource = fs.readFileSync(path.join(root, 'src', 'data', 'styles.ts'), 'utf8')
  const industriesSource = fs.readFileSync(path.join(root, 'src', 'data', 'industries.ts'), 'utf8')

  const styleBlocks = stylesSource.split(/\n  \{\r?\n    id:/).slice(1)
  const styles = styleBlocks.map((b) => {
    const id = Number(b.match(/^\s*(\d+),/)[1])
    const slug = b.match(/slug:\s*'([^']+)'/)[1]
    const name = b.match(/name:\s*'([^']+)'/)[1]
    const category = b.match(/category:\s*'([^']+)'/)[1]
    const description = b
      .match(/description:\s*'([^']+)'/)[1]
      .replace(/\\u2014/g, '—')
      .replace(/\\u2013/g, '–')
    const brand = b
      .match(/brand:\s*'([^']+)'/)[1]
      .replace(/\\u2014/g, '—')
      .replace(/\\u2013/g, '–')
    const indMatch = b.match(/industries:\s*\[([^\]]+)\]/)
    const styleIndustries = indMatch ? [...indMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    const display = b.match(/typography:\s*\{\s*display:\s*'([^']+)'/)?.[1] ?? ''
    const body = b.match(/body:\s*'([^']+)'/)?.[1] ?? ''
    return {
      id,
      slug,
      name,
      category,
      description,
      brand,
      industries: styleIndustries,
      typography: { display, body },
      route: `/styles/${slug}`,
    }
  })

  const industryBlocks = industriesSource.split(/\n  \{\r?\n    id:/).slice(1)
  const industries = industryBlocks.map((b) => {
    const id = b.match(/^\s*'([^']+)'/)[1]
    const name = b.match(/name:\s*'([^']+)'/)[1]
    const summary = b.match(/summary:\s*'([^']+)'/)[1]
    const recMatch = b.match(/recommended:\s*\[([^\]]+)\]/)
    const recommended = recMatch ? [...recMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    return { id, name, summary, recommended }
  })

  if (styles.length < 50 || industries.length < 15) {
    throw new Error(`Expected 50 styles and 15 industries, got ${styles.length} and ${industries.length}.`)
  }

  return { styles, industries }
}
