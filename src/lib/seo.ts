import { useEffect } from 'react'
import {
  APP_NAME,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
} from './site'

export interface BreadcrumbItem {
  name: string
  path: string
}

/** Keeps meta descriptions inside the 150-160 character SEO window on clean word boundaries. */
export function fitMetaDescription(lead: string, extension: string): string {
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim()
  const a = clean(lead)
  const b = clean(extension)
  const text = a.length >= 150 ? a : `${a}${/[.!?]$/.test(a) ? '' : '.'} ${b}`
  if (text.length <= 160) return text
  const cut = text.slice(0, 159)
  const space = cut.lastIndexOf(' ')
  const trimmed = (space > 120 ? cut.slice(0, space) : cut).replace(/[,:;.\-\s]+$/, '')
  return `${trimmed}.`
}

export interface SeoOptions {
  title: string
  description: string
  canonicalPath?: string
  ogType?: 'website' | 'article'
  ogImage?: string
  ogImageAlt?: string
  robots?: string
  breadcrumbs?: BreadcrumbItem[]
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = url
}

function setJsonLd(graph: Record<string, unknown>[]) {
  const existing = document.head.querySelector<HTMLScriptElement>('script[data-seo-ld="true"]')
  if (!graph.length) {
    existing?.remove()
    return
  }
  const el = existing ?? document.createElement('script')
  el.type = 'application/ld+json'
  el.setAttribute('data-seo-ld', 'true')
  el.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  })
  if (!existing) document.head.appendChild(el)
}

export const organizationSchema = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: DEFAULT_OG_IMAGE,
  email: CONTACT_EMAIL,
  areaServed: 'Worldwide',
  knowsAbout: ['Web Design', 'Frontend Engineering', 'Design Systems', 'React', 'UI/UX Design'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: CONTACT_EMAIL,
  },
  description:
    'Independent digital design and frontend engineering studio behind The Design Playground.',
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: `${APP_NAME} — ${SITE_NAME}`,
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/styles?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

export function useSeo(options: SeoOptions) {
  const {
    title,
    description,
    canonicalPath,
    ogType = 'website',
    ogImage = DEFAULT_OG_IMAGE,
    ogImageAlt = DEFAULT_OG_IMAGE_ALT,
    robots = 'index, follow',
    breadcrumbs,
    jsonLd,
  } = options

  const serializedBreadcrumbs = JSON.stringify(breadcrumbs ?? null)
  const serializedJsonLd = JSON.stringify(jsonLd ?? null)

  useEffect(() => {
    const full = title.includes('Design Playground') ? title : `${title} — ${APP_NAME}`
    const path = canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
    const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
    const url = `${SITE_URL}${normalizedPath}`

    document.title = full
    setCanonical(url)
    setMeta('name', 'description', description)
    setMeta('name', 'robots', robots)

    setMeta('property', 'og:locale', 'en_US')
    setMeta('property', 'og:site_name', `${SITE_NAME} — ${APP_NAME}`)
    setMeta('property', 'og:type', ogType)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', ogImage)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:image:alt', ogImageAlt)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', full)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', ogImage)
    setMeta('name', 'twitter:image:alt', ogImageAlt)

    if (robots.startsWith('noindex')) {
      setJsonLd([])
      return
    }

    const parsedBreadcrumbs = JSON.parse(serializedBreadcrumbs) as BreadcrumbItem[] | null
    const parsedExtra = JSON.parse(serializedJsonLd) as
      | Record<string, unknown>
      | Record<string, unknown>[]
      | null

    const graph: Record<string, unknown>[] = [organizationSchema, websiteSchema]

    if (parsedBreadcrumbs && parsedBreadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: parsedBreadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${SITE_URL}${b.path === '/' ? '/' : `/${b.path.replace(/^\/+|\/+$/g, '')}`}`,
        })),
      })
    }

    if (parsedExtra) {
      if (Array.isArray(parsedExtra)) graph.push(...parsedExtra)
      else graph.push(parsedExtra)
    }

    setJsonLd(graph)
  }, [title, description, canonicalPath, ogType, ogImage, ogImageAlt, robots, serializedBreadcrumbs, serializedJsonLd])
}
