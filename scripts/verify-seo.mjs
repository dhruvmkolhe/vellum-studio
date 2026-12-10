import fs from 'node:fs'
import path from 'node:path'
import { root } from './seo-data.mjs'

const distDir = path.join(root, 'dist')

function walk(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

const files = walk(distDir)
const htmlFiles = files.filter((f) => f.endsWith('.html'))
const mapFiles = files.filter((f) => f.endsWith('.map'))
const jsFiles = files.filter((f) => f.endsWith('.js'))

let sourceTagHits = 0
for (const jf of jsFiles) {
  if (fs.readFileSync(jf, 'utf8').includes('data-source-loc')) sourceTagHits++
}

const titles = new Map()
const canonicals = new Map()
const descriptions = new Map()
const errors = []

let indexableCount = 0
let noindexCount = 0

for (const hf of htmlFiles) {
  const rel = path.relative(distDir, hf).replace(/\\/g, '/')
  const html = fs.readFileSync(hf, 'utf8')
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? ''
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? ''
  const ogImg = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? ''
  const ldRaw = html.match(/<script type="application\/ld\+json" data-seo-ld="true">([\s\S]*?)<\/script>/)?.[1]
  const h1Count = (html.match(/<h1[\s>]/g) || []).length

  if (robots.includes('noindex')) {
    noindexCount++
    continue
  }

  indexableCount++
  if (!title) errors.push(`${rel}: missing <title>`)
  if (titles.has(title)) errors.push(`${rel}: duplicate <title> with ${titles.get(title)}`)
  titles.set(title, rel)

  if (!canon) errors.push(`${rel}: missing canonical`)
  if (canonicals.has(canon)) errors.push(`${rel}: duplicate canonical with ${canonicals.get(canon)}`)
  canonicals.set(canon, rel)

  if (desc.length < 140 || desc.length > 160) errors.push(`${rel}: description length ${desc.length} outside 140-160`)
  if (descriptions.has(desc)) errors.push(`${rel}: duplicate description with ${descriptions.get(desc)}`)
  descriptions.set(desc, rel)

  if (h1Count !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`)

  if (!ldRaw) {
    errors.push(`${rel}: missing JSON-LD`)
  } else {
    try {
      JSON.parse(ldRaw)
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`)
    }
  }

  if (!ogImg) {
    errors.push(`${rel}: missing og:image`)
  } else {
    const imgPath = ogImg.replace(/^https?:\/\/[^/]+/, '')
    if (!fs.existsSync(path.join(distDir, imgPath))) {
      errors.push(`${rel}: og:image asset missing in dist: ${imgPath}`)
    }
  }
}

if (mapFiles.length > 0) errors.push(`Found ${mapFiles.length} .map files in dist`)
if (sourceTagHits > 0) errors.push(`Found data-source-loc in ${sourceTagHits} JS files`)

for (const required of ['sitemap.xml', 'robots.txt', 'llms.txt', 'og-image.png', '404.html']) {
  if (!fs.existsSync(path.join(distDir, required))) errors.push(`Missing dist/${required}`)
}

console.log(
  `Verified ${htmlFiles.length} HTML files (${indexableCount} indexable, ${noindexCount} noindex), 0 .map files: ${mapFiles.length === 0}, 0 source-tags: ${sourceTagHits === 0}`,
)
if (errors.length) {
  console.error('SEO verification failures:\n' + errors.join('\n'))
  process.exit(1)
}
console.log('ALL SEO VERIFICATION CHECKS PASSED.')
