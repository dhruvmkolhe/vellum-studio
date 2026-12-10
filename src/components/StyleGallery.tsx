import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, Search, X } from 'lucide-react'
import { m } from 'framer-motion'
import { categories, pad, styleBySlug, styles } from '../data/styles'
import { industries } from '../data/industries'
import { useRecent } from '../lib/recent'
import type { BreadcrumbItem } from '../lib/seo'
import Breadcrumbs from './Breadcrumbs'
import { StyleCard, StyleRow } from './StyleCard'
import StyleThumb from './StyleThumb'

type Sort = 'number' | 'az' | 'za' | 'category'

const pattern = [
  { span: 'lg:col-span-7', aspect: 'aspect-[16/10]' },
  { span: 'lg:col-span-5 lg:mt-28', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-4', aspect: 'aspect-square' },
  { span: 'lg:col-span-4 lg:mt-20', aspect: 'aspect-[3/4]' },
  { span: 'lg:col-span-4', aspect: 'aspect-[4/3]' },
  { span: 'lg:col-span-5 lg:mt-10', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-7 lg:mt-36', aspect: 'aspect-[16/9]' },
  { span: 'lg:col-span-6', aspect: 'aspect-[5/4]' },
  { span: 'lg:col-span-6 lg:mt-16', aspect: 'aspect-[16/11]' },
]

export default function StyleGallery({
  heading = true,
  headingAs = 'h2',
  breadcrumbs,
}: {
  heading?: boolean
  headingAs?: 'h1' | 'h2'
  breadcrumbs?: BreadcrumbItem[]
}) {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const ind = params.get('ind') ?? ''
  const sort = (params.get('sort') as Sort) ?? 'number'
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const { recent, clear } = useRecent()

  const update = (k: string, v: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (v) next.set(k, v)
        else next.delete(k)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    const out = styles.filter(
      (s) =>
        (!term ||
          s.name.toLowerCase().includes(term) ||
          s.description.toLowerCase().includes(term) ||
          s.category.toLowerCase().includes(term)) &&
        (!cat || s.category === cat) &&
        (!ind || s.industries.includes(ind as never)),
    )
    if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'za') out.sort((a, b) => b.name.localeCompare(a.name))
    if (sort === 'category') out.sort((a, b) => a.category.localeCompare(b.category) || a.id - b.id)
    return out
  }, [q, cat, ind, sort])

  const featured = styles.filter((s) => s.featured)
  const recentStyles = recent.map((r) => styleBySlug(r)).filter((s): s is NonNullable<typeof s> => !!s)
  const filtered = !!(q || cat || ind)
  const HeadingTag = headingAs

  return (
    <section id="gallery" className="relative scroll-mt-20 px-5 py-24 md:px-10" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1500px]">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
        {heading && (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">The Index — Vol. I</p>
              <HeadingTag
                id="gallery-title"
                className="mt-5 font-display text-4xl leading-[0.92] tracking-tight sm:text-5xl md:text-7xl"
              >
                Fifty visual languages, <em className="text-bronze">each one built.</em>
              </HeadingTag>
            </div>
            <p className="max-w-md text-ivory/60 lg:col-span-4 lg:col-start-9">
              Every entry opens a fully implemented website concept with its own typography, layout system, interactions
              and responsive behaviour. Search, filter by category or industry, and step inside.
            </p>
          </div>
        )}

        {/* Featured strip */}
        <div className="mt-16">
          <div className="flex items-baseline justify-between">
            <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Featured styles</h3>
            <span className="font-tag text-[10px] text-mute">{featured.length} picks</span>
          </div>
          <ul className="mt-4 flex snap-x gap-3 overflow-x-auto pb-3 [scrollbar-width:thin]">
            {featured.map((s) => (
              <li key={s.slug} className="group w-56 shrink-0 snap-start">
                <Link to={s.route} className="block">
                  <StyleThumb
                    style={s}
                    className="aspect-[4/3] w-full ring-1 ring-ivory/10 transition group-hover:ring-bronze"
                  />
                  <p className="mt-2 flex items-baseline gap-2 text-sm">
                    <span className="font-tag text-[9px] text-bronze">{pad(s.id)}</span>
                    {s.name}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {recentStyles.length > 0 && (
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Recently explored</h3>
              <button
                onClick={clear}
                className="font-tag text-[10px] text-mute underline-offset-4 hover:text-bronze hover:underline"
              >
                Clear history
              </button>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {recentStyles.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.route}
                    className="inline-flex items-center gap-2 rounded-full border border-ivory/15 py-1 pl-1 pr-4 text-sm text-ivory/80 hover:border-bronze hover:text-ivory"
                  >
                    <span
                      className="h-6 w-6 rounded-full"
                      style={{ background: `conic-gradient(${s.palette.map((p) => p.hex).join(',')})` }}
                    />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Controls */}
        <div className="sticky top-16 z-30 -mx-5 mt-14 border-y border-ivory/10 bg-ink/90 px-5 py-4 backdrop-blur-xl md:top-20 md:-mx-10 md:px-10">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            <label className="relative block w-full shrink-0 xl:w-64">
              <span className="sr-only">Search styles by name</span>
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
              <input
                type="search"
                value={q}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Search 50 styles…"
                className="w-full rounded-full border border-ivory/15 bg-transparent py-2.5 pl-9 pr-4 text-sm placeholder:text-mute focus:border-bronze focus:outline-none"
              />
            </label>
            <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1 xl:pb-0" role="group" aria-label="Filter by category">
              <button
                onClick={() => update('cat', '')}
                aria-pressed={!cat}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs transition ${!cat ? 'bg-ivory text-ink' : 'text-ivory/60 hover:text-ivory'}`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => update('cat', cat === c ? '' : c)}
                  aria-pressed={cat === c}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs transition ${cat === c ? 'bg-ivory text-ink' : 'text-ivory/60 hover:text-ivory'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2 xl:ml-auto">
              <label className="sr-only" htmlFor="ind-filter">
                Filter by industry
              </label>
              <select
                id="ind-filter"
                value={ind}
                onChange={(e) => update('ind', e.target.value)}
                className="rounded-full border border-ivory/15 bg-ink px-3.5 py-2 text-xs focus:border-bronze focus:outline-none"
              >
                <option value="">All industries</option>
                {industries.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
              <label className="sr-only" htmlFor="sort">
                Sort styles
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => update('sort', e.target.value === 'number' ? '' : e.target.value)}
                className="rounded-full border border-ivory/15 bg-ink px-3.5 py-2 text-xs focus:border-bronze focus:outline-none"
              >
                <option value="number">Sort: Number</option>
                <option value="az">Sort: A → Z</option>
                <option value="za">Sort: Z → A</option>
                <option value="category">Sort: Category</option>
              </select>
              <div className="flex rounded-full border border-ivory/15 p-0.5" role="group" aria-label="View mode">
                <button
                  onClick={() => update('view', '')}
                  aria-pressed={view === 'grid'}
                  aria-label="Grid view"
                  className={`rounded-full p-2 ${view === 'grid' ? 'bg-ivory text-ink' : 'text-ivory/60'}`}
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  onClick={() => update('view', 'list')}
                  aria-pressed={view === 'list'}
                  aria-label="List view"
                  className={`rounded-full p-2 ${view === 'list' ? 'bg-ivory text-ink' : 'text-ivory/60'}`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 font-tag text-[10px] uppercase tracking-[0.2em] text-mute" aria-live="polite">
            <span>
              Showing <span className="text-ivory">{pad(list.length)}</span> / 50 styles
            </span>
            {filtered && (
              <button
                onClick={() =>
                  setParams(new URLSearchParams(view === 'list' ? { view: 'list' } : {}), {
                    replace: true,
                    preventScrollReset: true,
                  })
                }
                className="inline-flex items-center gap-1 text-bronze hover:underline"
              >
                <X size={11} /> Clear filters
              </button>
            )}
          </div>
        </div>

        {list.length === 0 ? (
          <div className="py-32 text-center">
            <p className="font-display text-4xl">No styles match that search.</p>
            <p className="mt-3 text-ivory/60">Try a broader term or clear the filters.</p>
          </div>
        ) : view === 'grid' ? (
          <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
            {list.map((s, i) => {
              const p = pattern[i % pattern.length]
              return (
                <m.div
                  key={s.slug}
                  className={p.span}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <StyleCard style={s} aspect={p.aspect} variant={i} />
                </m.div>
              )
            })}
          </div>
        ) : (
          <ul className="mt-10 border-t border-ivory/10">
            {list.map((s) => (
              <StyleRow key={s.slug} style={s} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

