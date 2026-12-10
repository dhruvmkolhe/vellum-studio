import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Layers } from 'lucide-react'
import ResponsivePreview from '../components/ResponsivePreview'
import { type Device } from '../lib/previewConfig'
import StylePreviewToolbar from '../components/StylePreviewToolbar'
import Breadcrumbs from '../components/Breadcrumbs'
import { pad, styleBySlug, styles } from '../data/styles'
import { industryName } from '../data/industries'
import { pushRecent } from '../lib/recent'
import { fitMetaDescription, useSeo } from '../lib/seo'
import { SITE_NAME, SITE_URL } from '../lib/site'
import { loadFonts } from '../lib/fonts'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'
import NotFound from './NotFound'

export default function StyleDetailPage() {
  const { slug } = useParams()
  const style = styleBySlug(slug)
  if (!style) return <NotFound />
  return <Detail key={style.slug} slug={style.slug} />
}

function Detail({ slug }: { slug: string }) {
  const style = styleBySlug(slug)!
  const idx = styles.indexOf(style)
  const prev = styles[(idx - 1 + styles.length) % styles.length]
  const next = styles[(idx + 1) % styles.length]
  const navigate = useNavigate()
  const { open } = useInquiry()
  const [device, setDevice] = useState<Device>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'mobile' : 'desktop',
  )
  const [reloadKey, setReloadKey] = useState(0)
  const [explore, setExplore] = useState(false)
  const [full, setFull] = useState(false)
  const [copied, setCopied] = useState('')
  const stage = useRef<HTMLDivElement>(null)

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Styles', path: '/styles' },
    { name: style.name, path: style.route },
  ]

  useSeo({
    title: `${style.name} — Style No. ${pad(style.id)}`,
    description: fitMetaDescription(
      style.description,
      `Explore the live ${style.name} demonstration, colour palette, typography, and layout system by ${SITE_NAME}.`,
    ),
    canonicalPath: style.route,
    ogImage: `${SITE_URL}/og/${style.slug}.png`,
    ogImageAlt: `${style.name} (${style.category}) — Style No. ${pad(style.id)} live web design demonstration by ${SITE_NAME}`,
    breadcrumbs,
    jsonLd: {
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}${style.route}#work`,
      name: `${style.name} Website Design Style`,
      description: style.description,
      genre: style.category,
      image: `${SITE_URL}/og/${style.slug}.png`,
      keywords: [
        style.category,
        ...style.industries.map(industryName),
        style.typography.display,
        style.typography.body,
      ].join(', '),
      url: `${SITE_URL}${style.route}`,
      creator: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  })

  useEffect(() => {
    pushRecent(style.slug)
    loadFonts(style.fonts)
  }, [style.slug, style.fonts])

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === stage.current)
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])

  const toggleFull = useCallback(async () => {
    const el = stage.current
    if (!el) return
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {})
      return
    }
    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen()
        return
      } catch {
        /* fall back */
      }
    }
    setFull((f) => !f)
  }, [setFull])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && /input|textarea|select/i.test(t.tagName)) return
      if (document.querySelector('[role="dialog"]')) return
      if (e.key === 'ArrowRight' && e.altKey) navigate(next.route)
      if (e.key === 'ArrowLeft' && e.altKey) navigate(prev.route)
      if (e.key === 'Escape' && full && !document.fullscreenElement) setFull(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, next.route, prev.route, full])

  const copy = (hex: string) => {
    navigator.clipboard
      ?.writeText(hex)
      .then(() => {
        setCopied(hex)
        setTimeout(() => setCopied(''), 1400)
      })
      .catch(() => {})
  }

  const pseudoFull = full && !document.fullscreenElement

  return (
    <article className="pt-16 md:pt-20">
      <header className="px-5 pb-10 pt-10 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Breadcrumbs items={breadcrumbs} />
            <p className="mt-4 font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
              Style No. {pad(style.id)} of 50
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[0.92] tracking-tight sm:text-6xl md:text-8xl">
              {style.name}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-tag text-[10px] uppercase tracking-[0.2em] text-bronze">{style.category}</p>
            <p className="mt-3 text-ivory/70">{style.description}</p>
            <p className="mt-3 text-sm text-ivory/50">
              Demo concept: <span className="text-ivory/80">{style.brand}</span>
            </p>
          </div>
        </div>
      </header>

      <section aria-label={`${style.name} live demonstration`} className="px-0 md:px-10">
        <div
          ref={stage}
          className={`mx-auto flex max-w-[1500px] flex-col overflow-hidden border border-ivory/10 bg-char ${pseudoFull ? 'fixed inset-0 z-[90] max-w-none border-0' : 'md:rounded-lg'} ${full ? 'h-[100dvh]' : ''}`}
        >
          <StylePreviewToolbar
            device={device}
            onDevice={setDevice}
            onRestart={() => setReloadKey((k) => k + 1)}
            explore={explore}
            onExplore={() => setExplore((e) => !e)}
            fullscreen={full}
            onFullscreen={toggleFull}
            prev={prev}
            next={next}
            slug={style.slug}
          />
          {explore && (
            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ivory/10 bg-bronze/10 px-5 py-3 text-xs text-ivory/80"
              role="status"
            >
              <span className="font-tag text-[10px] uppercase tracking-[0.2em] text-bronze">
                Try these interactions
              </span>
              {style.interaction.map((i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3EA5]" />
                  {i}
                </span>
              ))}
              <span className="text-mute">Interactive elements are outlined in pink.</span>
            </div>
          )}
          <ResponsivePreview
            slug={style.slug}
            title={`${style.name} demonstration — ${style.brand}`}
            device={device}
            reloadKey={reloadKey}
            explore={explore}
            className={`${full ? 'flex-1' : 'h-[78vh] min-h-[520px]'} bg-[radial-gradient(circle_at_50%_0%,#2a2622,#141312)]`}
          />
        </div>
      </section>

      <section className="px-5 py-20 md:px-10" aria-label="Design specification">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Colour palette</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {style.palette.map((p, i) => (
                <li key={p.hex + i}>
                  <button
                    onClick={() => copy(p.hex)}
                    className="group w-full text-left"
                    aria-label={`Copy ${p.name} ${p.hex}`}
                  >
                    <span
                      className="flex aspect-[4/3] items-end justify-end p-2 ring-1 ring-ivory/10 transition group-hover:ring-bronze"
                      style={{ background: p.hex }}
                    >
                      <span className="rounded-full bg-ink/70 p-1.5 text-ivory opacity-0 transition group-hover:opacity-100">
                        {copied === p.hex ? <Check size={12} /> : <Copy size={12} />}
                      </span>
                    </span>
                    <span className="mt-2 block text-sm">{p.name}</span>
                    <span className="block font-tag text-[10px] text-mute">
                      {p.hex}
                      {i === 0 ? ' · base' : i === 1 ? ' · ink' : i === 2 ? ' · primary' : ''}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Typography</h2>
            <div
              className="mt-5 rounded-lg border border-ivory/10 p-6"
              style={{ background: style.palette[0].hex, color: style.palette[1].hex }}
            >
              <p className="text-5xl leading-none sm:text-6xl" style={{ fontFamily: `'${style.typography.display}', serif` }}>
                Aa Gg 50
              </p>
              <p className="mt-4 text-xs uppercase tracking-widest opacity-70">
                Display — {style.typography.display}
              </p>
              <p
                className="mt-6 text-base leading-relaxed"
                style={{ fontFamily: `'${style.typography.body}', sans-serif` }}
              >
                The quick brown fox jumps over the lazy dog. 0123456789
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest opacity-70">Body — {style.typography.body}</p>
            </div>
            <p className="mt-3 text-sm text-ivory/60">{style.typography.note}</p>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-7">
            {[
              ['Visual characteristics', style.visual],
              ['Layout characteristics', style.layout],
              ['Interaction characteristics', style.interaction],
            ].map(([title, items]) => (
              <div key={title as string}>
                <h2 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">{title as string}</h2>
                <ul className="mt-5 space-y-3">
                  {(items as string[]).map((v, i) => (
                    <li key={v} className="flex gap-4 border-b border-ivory/10 pb-3 text-ivory/80">
                      <span className="font-tag text-[10px] text-bronze">{pad(i + 1)}</span>
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Industry compatibility</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {style.industries.map((i) => (
                  <li key={i}>
                    <Link
                      to={`/industries/${i}`}
                      className="inline-block rounded-full border border-ivory/15 px-3 py-1.5 text-sm text-ivory/80 hover:border-bronze hover:text-bronze"
                    >
                      {industryName(i)}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={`/combine?s=${style.slug}`}
                className="mt-8 inline-flex items-center gap-2 text-sm text-bronze hover:underline"
              >
                <Layers size={14} /> Combine {style.name} with another style
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ivory/10 px-5 py-20 md:px-10">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-3xl font-display text-4xl leading-[0.95] md:text-6xl">
            Like this visual direction? <em className="text-bronze">Let’s build something distinctive.</em>
          </h2>
          <button
            onClick={() => {
              trackEvent('cta_click', { location: 'style_detail', style: style.slug, label: 'Request website' })
              open({ style: style.slug })
            }}
            className="shrink-0 rounded-full bg-bronze px-8 py-4 text-ink transition hover:bg-ivory"
          >
            Request a {style.name} website
          </button>
        </div>
      </section>

      <nav className="grid md:grid-cols-2" aria-label="Adjacent styles">
        <Link
          to={prev.route}
          className="group flex items-center gap-6 border-b border-ivory/10 px-5 py-12 hover:bg-ivory/[0.03] md:border-r md:px-10"
        >
          <ArrowLeft className="text-ivory/40 transition group-hover:-translate-x-1 group-hover:text-bronze" />
          <span>
            <span className="block font-tag text-[10px] uppercase tracking-[0.2em] text-mute">
              Previous · No. {pad(prev.id)}
            </span>
            <span className="mt-1 block font-display text-3xl">{prev.name}</span>
          </span>
        </Link>
        <Link
          to={next.route}
          className="group flex items-center justify-end gap-6 border-b border-ivory/10 px-5 py-12 text-right hover:bg-ivory/[0.03] md:px-10"
        >
          <span>
            <span className="block font-tag text-[10px] uppercase tracking-[0.2em] text-mute">
              Next · No. {pad(next.id)}
            </span>
            <span className="mt-1 block font-display text-3xl">{next.name}</span>
          </span>
          <ArrowRight className="text-ivory/40 transition group-hover:translate-x-1 group-hover:text-bronze" />
        </Link>
      </nav>
      <p className="px-5 py-4 text-center font-tag text-[10px] text-mute md:px-10">
        Tip: Alt + ← / → moves between styles.{' '}
        <Link to="/styles" className="inline-flex items-center gap-1 text-bronze hover:underline">
          Back to all styles <ArrowUpRight size={10} />
        </Link>
      </p>
    </article>
  )
}

