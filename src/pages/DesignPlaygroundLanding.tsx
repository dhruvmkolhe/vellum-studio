import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Layers } from 'lucide-react'
import InteractiveBackground from '../components/InteractiveBackground'
import ResponsivePreview from '../components/ResponsivePreview'
import StyleGallery from '../components/StyleGallery'
import { pad, styleBySlug, styles, stylesForIndustry } from '../data/styles'
import { industries } from '../data/industries'
import { useSeo } from '../lib/seo'
import { SITE_URL } from '../lib/site'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

const FAQS = [
  {
    q: 'Are these 50 design styles live websites or static screenshots?',
    a: 'Every entry in The Design Playground is a working, interactive React and CSS build running inside a responsive desktop, tablet, and mobile frame — not a screenshot or static mockup.',
  },
  {
    q: 'How does Studio Vellum turn a selected style into a custom website?',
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
    q: 'What does a typical Studio Vellum engagement include?',
    a: 'Engagements cover brand and visual direction, UX/UI design, responsive frontend engineering, performance and SEO optimization, and optional CMS or e-commerce integration.',
  },
]

const line1 = ['50', 'ways']
const line2 = ['to', 'imagine']
const line3 = ['the', 'digital', 'world.']

function Counter({ to }: { to: number }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, reduce])
  return <>{pad(n)}</>
}

export default function DesignPlaygroundLanding() {
  useSeo({
    title: 'The Design Playground — 50 Visual Languages. One Creative Studio.',
    description:
      'Explore 50 live, interactive website design styles, filter by 15 industries, blend visual directions, and commission a custom website with Studio Vellum.',
    canonicalPath: '/',
    jsonLd: [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/#collection`,
        name: 'The Design Playground — 50 Visual Languages',
        url: `${SITE_URL}/`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: 'Interactive catalog of 50 website design styles and 15 industry guides.',
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  })
  const { open } = useInquiry()
  const featured = styles.filter((s) => s.featured)
  const [active, setActive] = useState(featured[0].slug)
  const current = styleBySlug(active)!
  let wordIndex = 0

  const Word = ({ w, accent }: { w: string; accent?: boolean }) => {
    const i = wordIndex++
    return (
      <>
        <span className="inline-block overflow-hidden px-[0.08em] py-[0.14em] -mx-[0.08em] -my-[0.14em] align-bottom">
          <m.span
            className={`inline-block ${accent ? 'italic text-bronze' : ''}`}
            initial={{ y: '130%', rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {w}
          </m.span>
        </span>{' '}
      </>
    )
  }

  return (
    <>
      <section
        className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-20 md:px-10 md:pb-10 md:pt-32"
        aria-labelledby="hero-title"
      >
        <InteractiveBackground />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(180,138,90,.14),transparent_60%)]" />
        <div
          className="pointer-events-none absolute -right-[6vw] top-[8vh] select-none font-display text-[42vw] font-light leading-none text-transparent [-webkit-text-stroke:1px_rgba(241,235,223,.07)] md:text-[30vw]"
          aria-hidden="true"
        >
          <Counter to={50} />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1500px] flex-1 flex-col">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-tag text-[10px] uppercase tracking-[0.3em] text-mute"
          >
            <span className="text-bronze">The Design Playground</span>
            <span>50 visual languages · one creative studio</span>
          </m.div>

          <h1
            id="hero-title"
            className="mt-5 max-w-[14ch] font-display text-[12.5vw] font-light leading-[1.04] tracking-[-0.03em] sm:text-[13.5vw] md:mt-14 md:text-[9.2vw] xl:text-[150px]"
          >
            <span className="block">
              {line1.map((w, i) => (
                <Word key={w} w={w} accent={i === 0} />
              ))}
            </span>
            <span className="block">
              {line2.map((w) => (
                <Word key={w} w={w} />
              ))}
            </span>
            <span className="block">
              {line3.map((w, i) => (
                <Word key={w} w={w} accent={i === 2} />
              ))}
            </span>
          </h1>

          <div className="mt-auto grid gap-5 pt-6 md:gap-10 md:pt-14 lg:grid-cols-12 lg:items-end">
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="max-w-xl text-base leading-relaxed text-ivory/70 md:text-lg lg:col-span-6"
            >
              From restrained minimalism to expressive digital experimentation, explore 50 visual languages that
              transform how businesses present themselves online.
            </m.p>
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.8 }}
              className="flex flex-wrap items-center gap-3 md:gap-4 lg:col-span-6 lg:justify-end"
            >
              <a
                href="#gallery"
                onClick={() => trackEvent('cta_click', { location: 'hero', label: 'Explore the styles' })}
                className="group inline-flex items-center gap-3 rounded-full bg-ivory py-1.5 pl-6 pr-1.5 text-sm text-ink transition hover:bg-bronze md:py-2 md:pl-7 md:pr-2 md:text-base"
              >
                Explore the styles
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-ivory transition group-hover:translate-y-0.5 md:h-11 md:w-11">
                  <ArrowDown size={18} />
                </span>
              </a>
              <Link
                to="/combine"
                onClick={() =>
                  trackEvent('cta_click', { location: 'hero', label: 'Create your visual direction' })
                }
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-3 text-xs hover:border-bronze hover:text-bronze md:px-6 md:py-4 md:text-sm"
              >
                <Layers size={16} /> Create your visual direction
              </Link>
            </m.div>
          </div>

          <m.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-6 grid grid-cols-2 gap-4 border-t border-ivory/10 pt-4 md:mt-14 md:grid-cols-4 md:gap-6 md:pt-6"
          >
            {[
              ['50', 'Implemented styles'],
              ['15', 'Industries mapped'],
              ['9', 'Visual categories'],
              ['3', 'Device previews'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-tag text-[10px] uppercase tracking-[0.2em] text-mute">{l}</dt>
                <dd className="mt-1 font-display text-3xl md:text-4xl">{n}</dd>
              </div>
            ))}
          </m.dl>
        </div>
      </section>

      {/* Marquee of names */}
      <section className="relative overflow-hidden border-y border-ivory/10 py-5" aria-label="All style names">
        <div className="flex w-max animate-[marquee_80s_linear_infinite] gap-10 pr-10 hover:[animation-play-state:paused]">
          {[...styles, ...styles].map((s, i) => (
            <Link
              key={i}
              to={s.route}
              tabIndex={i >= styles.length ? -1 : 0}
              className="flex shrink-0 items-baseline gap-2 font-display text-3xl italic text-ivory/40 transition hover:text-bronze"
            >
              <span className="font-tag text-[9px] not-italic text-mute">{pad(s.id)}</span>
              {s.name}
              <span className="text-bronze">✦</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured preview */}
      <section className="px-5 py-24 md:px-10" aria-labelledby="featured-title">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Featured preview — live</p>
            <h2 id="featured-title" className="mt-5 font-display text-4xl leading-[0.95] sm:text-5xl">
              Not screenshots. <em className="text-bronze">Working websites.</em>
            </h2>
            <p className="mt-5 text-ivory/60">
              Each preview is the real, interactive build running in an isolated frame. Pick a direction and scroll
              inside it.
            </p>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Featured styles">
              {featured.map((s) => (
                <button
                  key={s.slug}
                  role="tab"
                  aria-selected={active === s.slug}
                  onClick={() => setActive(s.slug)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition ${active === s.slug ? 'border-bronze bg-bronze text-ink' : 'border-ivory/15 text-ivory/60 hover:text-ivory'}`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="mt-10 border-t border-ivory/10 pt-6">
              <p className="font-tag text-[10px] text-mute">
                No. {pad(current.id)} / 50 — {current.category}
              </p>
              <p className="mt-2 font-display text-3xl">{current.name}</p>
              <p className="mt-2 text-sm text-ivory/60">{current.description}</p>
              <div className="mt-4 flex gap-1">
                {current.palette.map((p) => (
                  <span
                    key={p.hex}
                    title={`${p.name} ${p.hex}`}
                    className="h-6 flex-1 ring-1 ring-ivory/10"
                    style={{ background: p.hex }}
                  />
                ))}
              </div>
              <Link
                to={current.route}
                className="mt-6 inline-flex items-center gap-2 text-sm text-bronze hover:underline"
              >
                Open the full demonstration <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-lg border border-ivory/10 bg-char shadow-2xl">
              <div className="flex items-center gap-2 border-b border-ivory/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                <span className="ml-3 truncate font-tag text-[10px] text-mute">{current.brand}</span>
              </div>
              <ResponsivePreview
                slug={current.slug}
                title={`${current.name} live preview`}
                device="desktop"
                className="h-[60vh] min-h-[420px]"
                lazy
              />
            </div>
          </div>
        </div>
      </section>

      <StyleGallery />

      {/* Industries teaser */}
      <section className="border-t border-ivory/10 px-5 py-24 md:px-10" aria-labelledby="ind-title">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="ind-title" className="max-w-2xl font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
              The right language depends on <em className="text-bronze">who you are speaking to.</em>
            </h2>
            <Link to="/industries" className="inline-flex items-center gap-2 text-sm text-bronze hover:underline">
              Explore by industry <ArrowUpRight size={14} />
            </Link>
          </div>
          <ul className="mt-14 grid border-l border-t border-ivory/10 sm:grid-cols-3 lg:grid-cols-5">
            {industries.map((ind, i) => (
              <li key={ind.id} className="border-b border-r border-ivory/10">
                <Link
                  to={`/industries/${ind.id}`}
                  className="group flex h-full min-h-[140px] flex-col justify-between p-5 transition hover:bg-ivory/[0.04]"
                >
                  <span className="font-tag text-[9px] text-mute">{pad(i + 1)}</span>
                  <span>
                    <span className="block font-display text-2xl transition group-hover:text-bronze">
                      {ind.name}
                    </span>
                    <span className="mt-1 block text-xs text-ivory/50">
                      {stylesForIndustry(ind.id).length} compatible styles
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Combination teaser */}
      <section
        className="relative overflow-hidden border-t border-ivory/10 px-5 py-24 md:px-10"
        aria-labelledby="combo-title"
      >
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Combination builder</p>
            <h2 id="combo-title" className="mt-5 font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
              Create your own <em className="text-bronze">visual direction.</em>
            </h2>
            <p className="mt-5 max-w-lg text-ivory/60">
              Blend two or three styles. Our direction engine resolves typography, palette roles, layout and motion —
              and flags the tensions a designer would need to solve.
            </p>
            <Link
              to="/combine"
              onClick={() => trackEvent('cta_click', { location: 'combination_teaser', label: 'Open the builder' })}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm text-ink hover:bg-bronze"
            >
              Open the builder <ArrowUpRight size={14} />
            </Link>
          </div>
          <ul className="grid gap-3">
            {[
              ['swiss-international', 'minimal'],
              ['editorial', 'luxury-minimal'],
              ['neobrutalist', 'kinetic-typography'],
              ['japandi', 'organic'],
              ['cyberpunk', 'spatial-3d'],
            ].map((pair) => {
              const a = styleBySlug(pair[0])!
              const b = styleBySlug(pair[1])!
              return (
                <li key={pair.join()}>
                  <Link
                    to={`/combine?s=${pair.join(',')}`}
                    className="group flex items-center gap-4 rounded-full border border-ivory/10 p-2 pr-6 transition hover:border-bronze"
                  >
                    <span className="flex -space-x-3">
                      {[a, b].map((s) => (
                        <span
                          key={s.slug}
                          className="h-12 w-12 rounded-full ring-2 ring-ink"
                          style={{ background: `conic-gradient(${s.palette.map((p) => p.hex).join(',')})` }}
                        />
                      ))}
                    </span>
                    <span className="font-display text-xl sm:text-2xl">
                      {a.name} <span className="text-bronze">+</span> {b.name}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-ivory/40 transition group-hover:rotate-45 group-hover:text-bronze"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-ivory/10 px-5 py-24 md:px-10" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Common questions</p>
            <h2 id="faq-title" className="mt-5 font-display text-4xl leading-[0.95] sm:text-5xl">
              How the <em className="text-bronze">playground works.</em>
            </h2>
            <p className="mt-4 text-sm text-ivory/60">
              Everything you need to know about exploring styles, blending directions, and commissioning a build.
            </p>
          </div>
          <div className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-8">
            {FAQS.map((item, i) => (
              <details key={item.q} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 font-display text-2xl text-ivory transition hover:text-bronze">
                  <span>
                    <span className="mr-4 font-tag text-[10px] text-bronze">{pad(i + 1)}</span>
                    {item.q}
                  </span>
                  <span aria-hidden="true" className="shrink-0 font-tag text-xs text-mute transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-9 text-sm leading-relaxed text-ivory/70 md:text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ivory/10 px-5 py-28 text-center md:px-10">
        <h2 className="mx-auto max-w-4xl font-display text-4xl leading-[0.95] sm:text-5xl md:text-7xl">
          Like a visual direction? <em className="text-bronze">Let’s build something distinctive.</em>
        </h2>
        <button
          onClick={() => {
            trackEvent('cta_click', { location: 'landing_bottom', label: 'Start a project inquiry' })
            open()
          }}
          className="mt-10 rounded-full bg-bronze px-8 py-4 text-ink transition hover:bg-ivory"
        >
          Start a project inquiry
        </button>
      </section>
    </>
  )
}

