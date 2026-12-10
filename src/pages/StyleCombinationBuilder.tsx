import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { m, AnimatePresence } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, Bookmark, Plus, Search, Send, Trash2, X } from 'lucide-react'
import { pad, styleBySlug, styles } from '../data/styles'
import Breadcrumbs from '../components/Breadcrumbs'
import { combine } from '../lib/combine'
import { loadFonts } from '../lib/fonts'
import { useSeo } from '../lib/seo'
import { SITE_URL } from '../lib/site'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

const PRESETS = [
  ['swiss-international', 'minimal'],
  ['editorial', 'luxury-minimal'],
  ['neobrutalist', 'kinetic-typography'],
  ['bauhaus', 'neo-geo'],
  ['japandi', 'organic'],
  ['cyberpunk', 'spatial-3d'],
  ['corporate', 'glassmorphism'],
]
const SAVE_KEY = 'dp:combos'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Combination builder', path: '/combine' },
]

function readSaved(): string[][] {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export default function StyleCombinationBuilder() {
  useSeo({
    title: 'Create your own visual direction',
    description:
      'Blend two or three website design styles to generate a unified visual direction with typography pairings, WCAG contrast checks, and Studio Vellum guidance.',
    canonicalPath: '/combine',
    breadcrumbs,
    jsonLd: {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/combine#app`,
      name: 'Visual Direction & Style Combination Builder',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}/combine`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      creator: { '@id': `${SITE_URL}/#organization` },
    },
  })

  const [params, setParams] = useSearchParams()
  const rawS = params.get('s') ?? ''
  const selected = useMemo(
    () =>
      rawS
        .split(',')
        .map((s) => styleBySlug(s))
        .filter((s): s is NonNullable<typeof s> => !!s)
        .slice(0, 3),
    [rawS],
  )
  const [q, setQ] = useState('')
  const [saved, setSaved] = useState<string[][]>(readSaved)
  const [flash, setFlash] = useState('')
  const { open } = useInquiry()
  const dir = useMemo(() => combine(selected), [selected])

  useEffect(() => {
    selected.forEach((s) => loadFonts(s.fonts))
  }, [selected])

  const setSel = (slugs: string[]) => {
    const next = new URLSearchParams(params)
    if (slugs.length) next.set('s', slugs.join(','))
    else next.delete('s')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const slugs = selected.map((s) => s.slug)
  const add = (slug: string) => slugs.length < 3 && !slugs.includes(slug) && setSel([...slugs, slug])
  const remove = (slug: string) => setSel(slugs.filter((s) => s !== slug))

  const save = () => {
    const key = [...slugs].sort().join()
    const next = [slugs, ...saved.filter((c) => [...c].sort().join() !== key)].slice(0, 10)
    setSaved(next)
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
    setFlash('Combination saved to this browser.')
    setTimeout(() => setFlash(''), 2000)
  }
  const del = (c: string[]) => {
    const next = saved.filter((x) => x.join() !== c.join())
    setSaved(next)
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }

  const list = styles.filter((s) => s.name.toLowerCase().includes(q.trim().toLowerCase()))
  const P = dir ? Object.fromEntries(dir.palette.map((p) => [p.role, p.hex])) : {}

  return (
    <div className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1500px]">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-6 font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Style combination builder</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[0.92] sm:text-5xl md:text-7xl">
          Create your own <em className="text-bronze">visual direction.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-ivory/60">
          Choose two or three styles. The engine identifies a structural foundation and an expressive layer, resolves
          type and colour roles, checks contrast, and surfaces the design tensions to solve.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="Presets">
          <span className="mr-2 self-center font-tag text-[10px] uppercase tracking-[0.2em] text-mute">Try</span>
          {PRESETS.map((p) => (
            <button
              key={p.join()}
              onClick={() => setSel(p)}
              className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-xs text-ivory/70 hover:border-bronze hover:text-ivory"
            >
              {p.map((s) => styleBySlug(s)!.name).join(' + ')}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Picker */}
          <aside className="lg:col-span-4">
            <h2 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
              Selected ({selected.length}/3)
            </h2>
            <ul className="mt-4 space-y-2">
              {[0, 1, 2].map((i) => {
                const s = selected[i]
                return (
                  <li
                    key={i}
                    className={`flex h-16 items-center gap-3 rounded-lg border px-3 ${s ? 'border-bronze/50 bg-bronze/[0.06]' : 'border-dashed border-ivory/15'}`}
                  >
                    {s ? (
                      <>
                        <span
                          className="h-9 w-9 shrink-0 rounded-full"
                          style={{ background: `conic-gradient(${s.palette.map((p) => p.hex).join(',')})` }}
                        />
                        <span className="flex-1">
                          <span className="block font-display text-xl leading-tight">{s.name}</span>
                          <span className="font-tag text-[9px] text-mute">
                            {dir
                              ? dir.foundation === s
                                ? 'Foundation'
                                : dir.expression === s
                                  ? 'Expression'
                                  : 'Accent'
                              : s.category}
                          </span>
                        </span>
                        <button
                          onClick={() => remove(s.slug)}
                          aria-label={`Remove ${s.name}`}
                          className="rounded-full p-2 text-ivory/60 hover:bg-ivory/10 hover:text-ivory"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <span className="text-sm text-mute">{i < 2 ? 'Choose a style' : 'Optional third style'}</span>
                    )}
                  </li>
                )
              })}
            </ul>

            <label className="relative mt-6 block">
              <span className="sr-only">Search styles to add</span>
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search styles…"
                className="w-full rounded-full border border-ivory/15 bg-transparent py-2.5 pl-9 pr-3 text-sm focus:border-bronze focus:outline-none"
              />
            </label>
            <ul className="mt-3 max-h-[420px] overflow-y-auto rounded-lg border border-ivory/10">
              {list.map((s) => {
                const chosen = slugs.includes(s.slug)
                const disabled = chosen || slugs.length >= 3
                return (
                  <li key={s.slug} className="border-b border-ivory/5 last:border-0">
                    <button
                      disabled={disabled}
                      onClick={() => add(s.slug)}
                      className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-ivory/[0.04] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span className="font-tag text-[9px] text-mute">{pad(s.id)}</span>
                      <span className="flex-1">{s.name}</span>
                      {chosen ? (
                        <span className="text-[10px] text-bronze">Added</span>
                      ) : (
                        <Plus size={14} className="text-ivory/50" />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>

            {saved.length > 0 && (
              <div className="mt-8">
                <h2 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Saved combinations</h2>
                <ul className="mt-3 space-y-2">
                  {saved.map((c) => (
                    <li key={c.join()} className="flex items-center gap-2">
                      <button
                        onClick={() => setSel(c)}
                        className="flex-1 truncate rounded-full border border-ivory/10 px-4 py-2 text-left text-xs text-ivory/70 hover:border-bronze hover:text-ivory"
                      >
                        {c.map((s) => styleBySlug(s)?.name).join(' + ')}
                      </button>
                      <button
                        onClick={() => del(c)}
                        aria-label="Delete saved combination"
                        className="rounded-full p-2 text-ivory/40 hover:text-[#E38B6D]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Result */}
          <section className="lg:col-span-8" aria-live="polite" aria-label="Combined direction">
            <AnimatePresence mode="wait">
              {!dir ? (
                <m.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[520px] flex-col items-center justify-center rounded-xl border border-dashed border-ivory/15 p-10 text-center"
                >
                  <p className="font-display text-4xl">
                    {selected.length === 1 ? `${selected[0].name} + …` : 'Pick two styles to begin.'}
                  </p>
                  <p className="mt-3 max-w-sm text-sm text-ivory/50">
                    Your combined direction — typography, palette, layout and industries — will appear here.
                  </p>
                </m.div>
              ) : (
                <m.div
                  key={slugs.join()}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="font-tag text-[10px] uppercase tracking-[0.25em] text-bronze">
                    {selected.map((s) => s.name).join(' + ')}
                  </p>
                  <h2 className="mt-3 font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">{dir.name}</h2>
                  <p className="mt-4 max-w-2xl text-ivory/70">{dir.summary}</p>

                  {/* Live mock */}
                  <div
                    className="mt-8 overflow-hidden rounded-xl ring-1 ring-ivory/10"
                    style={{ background: P['Base'], color: P['Ink'] }}
                  >
                    <div
                      className="flex items-center justify-between px-6 py-4 text-xs"
                      style={{
                        fontFamily: `'${dir.typography.body}', sans-serif`,
                        borderBottom: `1px solid ${P['Neutral (derived)']}`,
                      }}
                    >
                      <span style={{ fontFamily: `'${dir.typography.display}', serif` }} className="text-lg">
                        Your Brand
                      </span>
                      <span className="hidden gap-6 sm:flex">
                        <span>Work</span>
                        <span>Services</span>
                        <span>Studio</span>
                      </span>
                      <span
                        className="rounded-full px-3 py-1"
                        style={{ background: P['Primary accent'], color: P['Ink'] }}
                      >
                        Contact
                      </span>
                    </div>
                    <div className="grid gap-6 p-6 md:grid-cols-5 md:p-10">
                      <div className="md:col-span-3">
                        <p
                          className="text-[10px] uppercase tracking-[0.3em] opacity-60"
                          style={{ fontFamily: `'${dir.typography.body}', sans-serif` }}
                        >
                          A new direction
                        </p>
                        <p
                          className="mt-3 text-4xl leading-[1] md:text-5xl"
                          style={{ fontFamily: `'${dir.typography.display}', serif` }}
                        >
                          Designed to be remembered.
                        </p>
                        <p
                          className="mt-4 max-w-sm text-sm leading-relaxed opacity-80"
                          style={{ fontFamily: `'${dir.typography.body}', sans-serif` }}
                        >
                          A preview of how the combined typography and palette roles behave together on a real hero.
                        </p>
                        <div
                          className="mt-6 flex flex-wrap gap-3 text-sm"
                          style={{ fontFamily: `'${dir.typography.body}', sans-serif` }}
                        >
                          <span
                            className="rounded-full px-5 py-2.5"
                            style={{ background: P['Ink'], color: P['Base'] }}
                          >
                            Primary action
                          </span>
                          <span className="rounded-full px-5 py-2.5" style={{ border: `1.5px solid ${P['Ink']}` }}>
                            Secondary
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 md:col-span-2">
                        <div className="col-span-2 aspect-[2/1] rounded-lg" style={{ background: P['Primary accent'] }} />
                        <div className="aspect-square rounded-lg" style={{ background: P['Secondary accent'] }} />
                        <div className="aspect-square rounded-lg" style={{ background: P['Support'] }} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 grid gap-10 md:grid-cols-2">
                    <div>
                      <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                        Suggested typography
                      </h3>
                      <p className="mt-4 text-4xl" style={{ fontFamily: `'${dir.typography.display}', serif` }}>
                        {dir.typography.display}
                      </p>
                      <p className="text-xs text-mute">Display — from {dir.typography.displayFrom}</p>
                      <p className="mt-3 text-xl" style={{ fontFamily: `'${dir.typography.body}', sans-serif` }}>
                        {dir.typography.body}
                      </p>
                      <p className="text-xs text-mute">Body &amp; UI — from {dir.typography.bodyFrom}</p>
                      <p className="mt-4 text-sm text-ivory/60">{dir.typography.rationale}</p>
                    </div>
                    <div>
                      <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                        Suggested colour palette
                      </h3>
                      <ul className="mt-4 space-y-2">
                        {dir.palette.map((p) => (
                          <li key={p.role} className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 shrink-0 rounded ring-1 ring-ivory/15"
                              style={{ background: p.hex }}
                            />
                            <span className="flex-1 text-sm">
                              {p.role}
                              <span className="block text-[11px] text-mute">
                                {p.name} · {p.from}
                              </span>
                            </span>
                            <span className="font-tag text-[10px] text-ivory/60">{p.hex}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-xs text-ivory/60">
                        Ink on base contrast{' '}
                        <strong className={dir.contrast.inkOnBase >= 4.5 ? 'text-[#9FD3A0]' : 'text-[#E38B6D]'}>
                          {dir.contrast.inkOnBase}:1
                        </strong>{' '}
                        {dir.contrast.inkOnBase >= 7
                          ? '(AAA)'
                          : dir.contrast.inkOnBase >= 4.5
                            ? '(AA)'
                            : '(fails AA)'}{' '}
                        · primary on base {dir.contrast.primaryOnBase}:1. {dir.contrast.note}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                        Layout characteristics
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {dir.layout.map((l) => (
                          <li key={l} className="border-b border-ivory/10 pb-2.5 text-sm text-ivory/80">
                            {l}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-sm text-ivory/60">
                        <span className="text-ivory/80">Imagery:</span> {dir.imagery}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                        Interaction &amp; motion
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {dir.interaction.map((l) => (
                          <li key={l} className="border-b border-ivory/10 pb-2.5 text-sm text-ivory/80">
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10">
                    <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                      Recommended industries
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {dir.industries.map((i) => (
                        <li key={i.id}>
                          <Link
                            to={`/industries/${i.id}`}
                            className={`inline-block rounded-full border px-3.5 py-1.5 text-sm ${i.shared ? 'border-bronze text-bronze' : 'border-ivory/15 text-ivory/70'} hover:bg-ivory/5`}
                          >
                            {i.name}
                            {i.shared && ' ✦'}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[11px] text-mute">✦ compatible with every selected style</p>
                  </div>

                  <div className="mt-10 rounded-xl border border-ivory/10 p-6">
                    <h3 className="flex items-center gap-2 font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                      <AlertTriangle size={12} className="text-bronze" /> Design tensions to resolve
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {dir.tensions.map((t) => (
                        <li key={t} className="text-sm text-ivory/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <button
                      onClick={save}
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-3 text-sm hover:border-bronze hover:text-bronze"
                    >
                      <Bookmark size={14} /> Save combination
                    </button>
                    <button
                      onClick={() => {
                        trackEvent('cta_click', {
                          location: 'combination_builder',
                          combination: slugs.join('+'),
                          label: 'Send this direction',
                        })
                        open({ combination: slugs })
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm text-ink hover:bg-ivory"
                    >
                      <Send size={14} /> Send this direction with an inquiry
                    </button>
                    {selected.map((s) => (
                      <Link
                        key={s.slug}
                        to={s.route}
                        className="inline-flex items-center gap-1 text-xs text-ivory/60 hover:text-bronze"
                      >
                        View {s.name} <ArrowUpRight size={12} />
                      </Link>
                    ))}
                    {flash && (
                      <span role="status" className="text-xs text-bronze">
                        {flash}
                      </span>
                    )}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  )
}

