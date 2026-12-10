import fs from 'node:fs'
import path from 'node:path'
import { loadCatalog, loadSiteUrl, root } from './seo-data.mjs'

export function generateSeoFiles() {
  const publicDir = path.join(root, 'public')
  const siteUrl = loadSiteUrl()
  const { styles, industries } = loadCatalog()
  const today = new Date().toISOString().slice(0, 10)

  const urls = [
    {
      loc: `${siteUrl}/`,
      changefreq: 'weekly',
      priority: '1.0',
      image: `${siteUrl}/og-image.png`,
      imageTitle: 'The Design Playground — Studio Peek',
    },
    {
      loc: `${siteUrl}/styles`,
      changefreq: 'weekly',
      priority: '0.9',
      image: `${siteUrl}/og-image.png`,
      imageTitle: 'All 50 Website Design Styles',
    },
    {
      loc: `${siteUrl}/industries`,
      changefreq: 'weekly',
      priority: '0.9',
      image: `${siteUrl}/og-image.png`,
      imageTitle: 'Website Design Styles by Industry',
    },
    {
      loc: `${siteUrl}/combine`,
      changefreq: 'monthly',
      priority: '0.8',
      image: `${siteUrl}/og-image.png`,
      imageTitle: 'Style Combination Builder',
    },
    { loc: `${siteUrl}/privacy`, changefreq: 'yearly', priority: '0.3' },
    ...industries.map((ind) => ({
      loc: `${siteUrl}/industries/${ind.id}`,
      changefreq: 'monthly',
      priority: '0.8',
      image: `${siteUrl}/og-image.png`,
      imageTitle: `Design styles for ${ind.name}`,
    })),
    ...styles.map((s) => ({
      loc: `${siteUrl}/styles/${s.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
      image: `${siteUrl}/og/${s.slug}.png`,
      imageTitle: `${s.name} — ${s.category} website design style`,
    })),
  ]

  const escXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${escXml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${
      u.image
        ? `
    <image:image>
      <image:loc>${escXml(u.image)}</image:loc>
      <image:title>${escXml(u.imageTitle)}</image:title>
    </image:image>`
        : ''
    }
  </url>`,
  )
  .join('\n')}
</urlset>
`

  const robots = `# Robots.txt for The Design Playground — Studio Peek
User-agent: *
Allow: /
Disallow: /frame/
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`

  const llms = `# The Design Playground — Studio Peek

> An interactive web design showcase and creative studio platform featuring 50 live, hand-built website design styles, 15 industry guides, and a Style Combination Builder.

Studio Peek is an independent digital design and engineering studio. Every style demonstrated on this site is an interactive React build rather than a static screenshot.

## Core Pages

- [Home](${siteUrl}/): Overview, live featured style switcher, index of 50 styles, industry preview, FAQ, and combination teaser.
- [All 50 Styles](${siteUrl}/styles): Searchable, filterable directory of all 50 visual languages by category and industry.
- [Industry Explorer](${siteUrl}/industries): Design challenges, digital solutions, and recommended styles across 15 industries.
- [Style Combination Builder](${siteUrl}/combine): Blend 2 or 3 visual languages to resolve typography, color palette roles, WCAG contrast, layout, motion, and design tensions.
- [Privacy Policy](${siteUrl}/privacy): Details on inquiry form data handling, browser storage, and analytics consent.

## Industries (${industries.length})

${industries.map((i) => `- [${i.name}](${siteUrl}/industries/${i.id}): ${i.summary}`).join('\n')}

## Implemented Design Styles (${styles.length})

${styles.map((s) => `- [${s.name}](${siteUrl}/styles/${s.slug}) (${s.category}): ${s.description}`).join('\n')}
`

  fs.mkdirSync(publicDir, { recursive: true })
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8')
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8')
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llms, 'utf8')

  console.log(`Generated sitemap.xml (${urls.length} URLs with image tags), robots.txt, and llms.txt for ${siteUrl}`)
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('generate-seo-files.mjs')) {
  generateSeoFiles()
}
