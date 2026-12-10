import fs from 'node:fs'
import path from 'node:path'
import { fitMetaDescription, loadCatalog, loadSiteUrl, root } from './seo-data.mjs'

export function prerenderSeo() {
  const distDir = path.join(root, 'dist')
  const templatePath = path.join(distDir, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build before prerenderSeo().')
  }

  const template = fs.readFileSync(templatePath, 'utf8')
  const siteUrl = loadSiteUrl()
  const { styles, industries } = loadCatalog()
  const styleMap = new Map(styles.map((s) => [s.slug, s]))
  const industryMap = new Map(industries.map((i) => [i.id, i]))

  const DEFAULT_OG_IMAGE = `${siteUrl}/og-image.png`
  const DEFAULT_OG_ALT = 'The Design Playground by Studio Peek — 50 Visual Languages. One Creative Studio.'

  const escHtml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

  const orgSchema = {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: 'Studio Peek',
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    image: DEFAULT_OG_IMAGE,
    email: 'hello@studiopeek.com',
    areaServed: 'Worldwide',
    knowsAbout: ['Web Design', 'Frontend Engineering', 'Design Systems', 'React', 'UI/UX Design'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'hello@studiopeek.com' },
    description: 'Independent digital design and frontend engineering studio behind The Design Playground.',
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'The Design Playground — Studio Peek',
    url: siteUrl,
    publisher: { '@id': `${siteUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/styles?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  }

  const FAQS = [
    {
      q: 'Are these 50 design styles live websites or static screenshots?',
      a: 'Every entry in The Design Playground is a working, interactive React and CSS build running inside a responsive desktop, tablet, and mobile frame — not a screenshot or static mockup.',
    },
    {
      q: 'How does Studio Peek turn a selected style into a custom website?',
      a: 'Once you choose a style or blend directions in the Combination Builder, we adapt the typography, colour contrast tokens, layout grid, and motion language to your brand, content, and conversion goals.',
    },
    {
      q: 'Can I combine two or three visual languages for my brand?',
      a: 'Yes. The Style Combination Builder pairs a structural foundation style with an expressive layer and optional accent, resolving colour roles, WCAG contrast ratios, and design tensions automatically.',
    },
    {
      q: 'How do I pick the right design style for my industry?',
      a: 'Use the Industry Explorer across 15 sectors — including SaaS, hospitality, luxury real estate, healthcare, finance, and e-commerce — to review sector challenges, recommended styles, and proven UX patterns.',
    },
    {
      q: 'What does a typical Studio Peek engagement include?',
      a: 'Engagements cover brand and visual direction, UX/UI design, responsive frontend engineering, performance and SEO optimization, and optional CMS or e-commerce integration.',
    },
  ]

  function buildShell({
    routePath,
    outFile,
    title,
    description,
    canonicalPath,
    robots = 'index, follow',
    ogImage = DEFAULT_OG_IMAGE,
    ogImageAlt = DEFAULT_OG_ALT,
    breadcrumbs = [],
    extraJsonLd = [],
    bodyHtml = '',
  }) {
    const fullTitle = title.includes('Design Playground') ? title : `${title} — The Design Playground`
    const normCanon = canonicalPath === '/' ? '/' : `/${canonicalPath.replace(/^\/+|\/+$/g, '')}`
    const canonicalUrl = `${siteUrl}${normCanon}`

    let graph = []
    if (!robots.startsWith('noindex')) {
      graph = [orgSchema, websiteSchema]
      if (breadcrumbs.length > 0) {
        graph.push({
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: `${siteUrl}${b.path === '/' ? '/' : `/${b.path.replace(/^\/+|\/+$/g, '')}`}`,
          })),
        })
      }
      graph.push(...extraJsonLd)
    }

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(fullTitle)}</title>`)
      .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${escHtml(robots)}" />`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escHtml(description)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escHtml(canonicalUrl)}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escHtml(fullTitle)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escHtml(description)}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escHtml(canonicalUrl)}" />`)
      .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escHtml(ogImage)}" />`)
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escHtml(ogImageAlt)}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escHtml(fullTitle)}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escHtml(description)}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escHtml(ogImage)}" />`)
      .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${escHtml(ogImageAlt)}" />`)

    const ldReplacement = graph.length
      ? `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        })}</script>`
      : ''

    html = html.replace(/<script type="application\/ld\+json" data-seo-ld="true">[\s\S]*?<\/script>/, ldReplacement)

    if (bodyHtml) {
      html = html.replace(
        '<div id="root"></div>',
        `<div id="root"><main class="min-h-screen bg-[#121110] px-6 py-24 text-[#F1EBDF]">${bodyHtml}</main></div>`,
      )
    }

    const target = path.join(distDir, outFile)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, html, 'utf8')
    return routePath
  }

  let count = 0

  // 1. Home
  count += 1
  buildShell({
    routePath: '/',
    outFile: 'index.html',
    title: 'The Design Playground — 50 Visual Languages. One Creative Studio.',
    description:
      'Explore 50 live, interactive website design styles, filter by 15 industries, blend visual directions, and commission a custom website with Studio Peek.',
    canonicalPath: '/',
    extraJsonLd: [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/#collection`,
        name: 'The Design Playground — 50 Visual Languages',
        url: `${siteUrl}/`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: 'Interactive catalog of 50 website design styles and 15 industry guides.',
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    bodyHtml: `<h1>50 ways to imagine the digital world.</h1>
<p>Explore 50 live, interactive website design styles, filter by 15 industries, and build your visual direction with Studio Peek.</p>
<nav aria-label="Primary"><a href="/styles">All 50 styles</a> · <a href="/industries">Industries</a> · <a href="/combine">Combination builder</a> · <a href="/privacy">Privacy Policy</a></nav>
<h2>Frequently asked questions</h2>
${FAQS.map((f) => `<section><h3>${escHtml(f.q)}</h3><p>${escHtml(f.a)}</p></section>`).join('\n')}
<h2>Index of styles</h2>
<ul>${styles.map((s) => `<li><a href="${s.route}">${escHtml(s.name)}</a> — ${escHtml(s.description)}</li>`).join('')}</ul>`,
  })

  // 2. /styles (flat styles.html for cleanUrls + trailingSlash:false)
  count += 1
  buildShell({
    routePath: '/styles',
    outFile: 'styles.html',
    title: 'All 50 styles',
    description:
      'Browse, search, and filter 50 fully implemented website design styles across 9 visual categories and 15 industries, each with a live interactive preview.',
    canonicalPath: '/styles',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Styles', path: '/styles' },
    ],
    extraJsonLd: [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/styles#collection`,
        name: 'All 50 Website Design Styles — The Design Playground',
        url: `${siteUrl}/styles`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: styles.length,
          itemListElement: styles.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.name,
            url: `${siteUrl}${s.route}`,
          })),
        },
      },
    ],
    bodyHtml: `<h1>Fifty visual languages, each one built.</h1>
<p>Browse and filter 50 interactive website design styles across 9 visual categories and 15 industries.</p>
<ul>${styles.map((s) => `<li><a href="${s.route}">${escHtml(s.name)}</a> (${escHtml(s.category)}) — ${escHtml(s.description)}</li>`).join('')}</ul>`,
  })

  // 3. /styles/:slug & /frame/:slug (50 each, flat .html)
  for (const s of styles) {
    count += 1
    const indNames = s.industries.map((id) => industryMap.get(id)?.name ?? id)
    buildShell({
      routePath: s.route,
      outFile: `styles/${s.slug}.html`,
      title: `${s.name} — Style No. ${String(s.id).padStart(2, '0')}`,
      description: fitMetaDescription(
        s.description,
        `Explore the live ${s.name} demonstration, colour palette, typography, and layout system by Studio Peek.`,
      ),
      canonicalPath: s.route,
      ogImage: `${siteUrl}/og/${s.slug}.png`,
      ogImageAlt: `${s.name} (${s.category}) — Style No. ${String(s.id).padStart(2, '0')} live web design demonstration by Studio Peek`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Styles', path: '/styles' },
        { name: s.name, path: s.route },
      ],
      extraJsonLd: [
        {
          '@type': 'CreativeWork',
          '@id': `${siteUrl}${s.route}#work`,
          name: `${s.name} Website Design Style`,
          description: s.description,
          genre: s.category,
          image: `${siteUrl}/og/${s.slug}.png`,
          keywords: [s.category, ...indNames, s.typography.display, s.typography.body].filter(Boolean).join(', '),
          url: `${siteUrl}${s.route}`,
          creator: { '@id': `${siteUrl}/#organization` },
          isPartOf: { '@id': `${siteUrl}/#website` },
        },
      ],
      bodyHtml: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/styles">Styles</a> / <span>${escHtml(s.name)}</span></nav>
<h1>${escHtml(s.name)}</h1>
<p>${escHtml(s.category)} · Demo concept: ${escHtml(s.brand)}</p>
<p>${escHtml(s.description)}</p>
<p>Display font: ${escHtml(s.typography.display)} · Body font: ${escHtml(s.typography.body)}</p>
<h2>Compatible industries</h2>
<ul>${s.industries.map((id) => `<li><a href="/industries/${id}">${escHtml(industryMap.get(id)?.name ?? id)}</a></li>`).join('')}</ul>
<p><a href="/combine?s=${s.slug}">Combine ${escHtml(s.name)} with another style</a></p>`,
    })

    count += 1
    buildShell({
      routePath: `/frame/${s.slug}`,
      outFile: `frame/${s.slug}.html`,
      title: `${s.brand} — ${s.name} demo`,
      description: fitMetaDescription(
        s.description,
        `Standalone live demonstration frame for ${s.name} by Studio Peek.`,
      ),
      canonicalPath: s.route,
      robots: 'noindex, nofollow',
    })
  }

  // 4. /industries
  count += 1
  buildShell({
    routePath: '/industries',
    outFile: 'industries.html',
    title: 'Industries — Design Styles by Sector',
    description:
      'Discover which of our 50 interactive website design styles suit 15 industries, with sector challenges, digital solutions, and tailored visual directions.',
    canonicalPath: '/industries',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
    extraJsonLd: [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/industries#collection`,
        name: 'Industry Explorer — The Design Playground',
        url: `${siteUrl}/industries`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: industries.length,
          itemListElement: industries.map((i, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: i.name,
            url: `${siteUrl}/industries/${i.id}`,
          })),
        },
      },
    ],
    bodyHtml: `<h1>Every sector has its own visual grammar.</h1>
<ul>${industries.map((i) => `<li><a href="/industries/${i.id}">${escHtml(i.name)}</a> — ${escHtml(i.summary)}</li>`).join('')}</ul>`,
  })

  // 5. /industries/:id (15 pages)
  for (const ind of industries) {
    count += 1
    const recStyles = ind.recommended.map((slug) => styleMap.get(slug)).filter(Boolean)
    buildShell({
      routePath: `/industries/${ind.id}`,
      outFile: `industries/${ind.id}.html`,
      title: `Design styles for ${ind.name}`,
      description: fitMetaDescription(
        ind.summary,
        `Explore recommended website design styles, challenges, and digital solutions for ${ind.name.toLowerCase()} by Studio Peek.`,
      ),
      canonicalPath: `/industries/${ind.id}`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
        { name: ind.name, path: `/industries/${ind.id}` },
      ],
      extraJsonLd: [
        {
          '@type': 'CollectionPage',
          '@id': `${siteUrl}/industries/${ind.id}#collection`,
          name: `Web Design Styles for ${ind.name}`,
          url: `${siteUrl}/industries/${ind.id}`,
          isPartOf: { '@id': `${siteUrl}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: recStyles.length,
            itemListElement: recStyles.map((s, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: s.name,
              url: `${siteUrl}${s.route}`,
            })),
          },
        },
      ],
      bodyHtml: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/industries">Industries</a> / <span>${escHtml(ind.name)}</span></nav>
<h1>Web design styles for ${escHtml(ind.name)}</h1>
<p>${escHtml(ind.summary)}</p>
<h2>Recommended styles</h2>
<ul>${recStyles.map((s) => `<li><a href="${s.route}">${escHtml(s.name)}</a> — ${escHtml(s.description)}</li>`).join('')}</ul>`,
    })
  }

  // 6. /combine
  count += 1
  buildShell({
    routePath: '/combine',
    outFile: 'combine.html',
    title: 'Create your own visual direction',
    description:
      'Blend two or three website design styles to generate a unified visual direction with typography pairings, WCAG contrast checks, and Studio Peek guidance.',
    canonicalPath: '/combine',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Combination builder', path: '/combine' },
    ],
    extraJsonLd: [
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/combine#app`,
        name: 'Visual Direction & Style Combination Builder',
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web',
        url: `${siteUrl}/combine`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        creator: { '@id': `${siteUrl}/#organization` },
      },
    ],
    bodyHtml: `<h1>Create your own visual direction.</h1>
<p>Blend two or three of our 50 website design styles to resolve typography pairings, colour palette roles, WCAG contrast, layout, and motion guidance.</p>
<p><a href="/styles">Explore all 50 styles</a></p>`,
  })

  // 7. /privacy
  count += 1
  buildShell({
    routePath: '/privacy',
    outFile: 'privacy.html',
    title: 'Privacy Policy',
    description:
      'Read how Studio Peek collects and protects project inquiry submissions, essential browser storage, and optional analytics consent across the site.',
    canonicalPath: '/privacy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    extraJsonLd: [
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/privacy#webpage`,
        name: 'Privacy Policy — Studio Peek',
        url: `${siteUrl}/privacy`,
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
    ],
    bodyHtml: `<h1>Privacy Policy</h1>
<p>Studio Peek collects project inquiry details strictly to respond to your request, uses essential browser storage for recent styles and saved combinations, and enables analytics only with explicit consent.</p>`,
  })

  // 8. 404.html
  count += 1
  buildShell({
    routePath: '/404.html',
    outFile: '404.html',
    title: 'Page not found',
    description:
      'This page could not be found in The Design Playground. Browse all 50 live website design styles, explore 15 industries, or build a visual direction.',
    canonicalPath: '/404',
    robots: 'noindex, follow',
    bodyHtml: `<h1>Style not found.</h1>
<p>That page isn’t part of the index — <a href="/styles">browse all 50 styles</a>.</p>`,
  })

  console.log(`Pre-rendered ${count} static HTML routes into dist/`)
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('prerender-seo.mjs')) {
  prerenderSeo()
}
