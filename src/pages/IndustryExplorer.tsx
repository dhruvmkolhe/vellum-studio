import { Link, useParams } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { industries, industryById } from '../data/industries'
import { pad, styleBySlug, stylesForIndustry } from '../data/styles'
import Breadcrumbs from '../components/Breadcrumbs'
import StyleThumb from '../components/StyleThumb'
import { fitMetaDescription, useSeo } from '../lib/seo'
import { SITE_NAME, SITE_URL } from '../lib/site'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

export default function IndustryExplorer() {
  const { id } = useParams()
  const matched = id ? industryById(id) : undefined
  const ind = matched ?? industries[0]
  const isRoot = !id
  const { open } = useInquiry()

  const breadcrumbs = isRoot
    ? [
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
        { name: ind.name, path: `/industries/${ind.id}` },
      ]

  const canonicalPath = isRoot ? '/industries' : `/industries/${ind.id}`

  const recommended = ind.recommended.map((s) => styleBySlug(s)!).filter(Boolean)
  const compatible = stylesForIndustry(ind.id).filter((s) => !ind.recommended.includes(s.slug))

  useSeo({
    title: isRoot ? 'Industries — Design Styles by Sector' : `Design styles for ${ind.name}`,
    description: isRoot
      ? 'Discover which of our 50 interactive website design styles suit 15 industries, with sector challenges, digital solutions, and tailored visual directions.'
      : fitMetaDescription(
          ind.summary,
          `Explore recommended website design styles, challenges, and digital solutions for ${ind.name.toLowerCase()} by ${SITE_NAME}.`,
        ),
    canonicalPath,
    breadcrumbs,
    jsonLd: {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}${canonicalPath}#collection`,
      name: isRoot ? 'Industry Explorer — The Design Playground' : `Web Design Styles for ${ind.name}`,
      url: `${SITE_URL}${canonicalPath}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: recommended.length,
        itemListElement: recommended.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.name,
          url: `${SITE_URL}${s.route}`,
        })),
      },
    },
  })

  return (
    <div className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1500px]">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-6 font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Industry explorer</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[0.92] sm:text-5xl md:text-7xl">
          Every sector has its own <em className="text-bronze">visual grammar.</em>
        </h1>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <nav className="lg:col-span-3" aria-label="Industries">
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-0 lg:overflow-visible lg:px-0">
              {industries.map((i, n) => (
                <li key={i.id} className="shrink-0">
                  <Link
                    to={`/industries/${i.id}`}
                    aria-current={i.id === ind.id ? 'page' : undefined}
                    className={`flex items-baseline gap-3 rounded-full border px-4 py-2 text-sm transition lg:rounded-none lg:border-0 lg:border-b lg:border-ivory/10 lg:px-0 lg:py-3 ${i.id === ind.id ? 'border-bronze bg-bronze text-ink lg:bg-transparent lg:text-bronze' : 'border-ivory/15 text-ivory/60 hover:text-ivory'}`}
                  >
                    <span className="hidden font-tag text-[9px] lg:inline">{pad(n + 1)}</span>
                    <span className="lg:font-display lg:text-xl">{i.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <m.section
            key={ind.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-9"
            aria-labelledby="ind-name"
          >
            <h2 id="ind-name" className="font-display text-4xl leading-none sm:text-6xl md:text-7xl">
              {ind.name}
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-ivory/70">{ind.summary}</p>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Design challenges</h3>
                <ol className="mt-4 space-y-3">
                  {ind.challenges.map((c, i) => (
                    <li key={c} className="flex gap-4 border-b border-ivory/10 pb-3 text-ivory/80">
                      <span className="font-tag text-[10px] text-bronze">{pad(i + 1)}</span>
                      {c}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                  Suitable digital solutions
                </h3>
                <ul className="mt-4 space-y-3">
                  {ind.solutions.map((c) => (
                    <li key={c} className="flex gap-4 border-b border-ivory/10 pb-3 text-ivory/80">
                      <span className="text-bronze">✦</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-16 font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
              Recommended design styles
            </h3>
            <ul className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {recommended.map((s, i) => (
                <li key={s.slug} className={i === 0 ? 'sm:col-span-2 xl:col-span-2 xl:row-span-2' : ''}>
                  <Link to={s.route} className="group block">
                    <StyleThumb
                      style={s}
                      className={`${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full ring-1 ring-ivory/10 transition group-hover:ring-bronze`}
                    />
                    <div className="mt-3 flex items-baseline justify-between">
                      <span className={`font-display ${i === 0 ? 'text-3xl' : 'text-xl'} group-hover:text-bronze`}>
                        {s.name}
                      </span>
                      <span className="font-tag text-[9px] text-mute">No.{pad(s.id)}</span>
                    </div>
                    {i === 0 && <p className="mt-1 text-sm text-ivory/60">{s.description}</p>}
                  </Link>
                </li>
              ))}
            </ul>

            {compatible.length > 0 && (
              <>
                <h3 className="mt-16 font-tag text-[10px] uppercase tracking-[0.25em] text-mute">
                  Other relevant demonstrations
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {compatible.map((s) => (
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
              </>
            )}

            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl border border-bronze/30 bg-bronze/[0.06] p-8 md:flex-row md:items-center">
              <div>
                <p className="font-display text-3xl">Building for {ind.name.toLowerCase()}?</p>
                <p className="mt-2 text-sm text-ivory/60">
                  We’ll bring sector knowledge and a direction to the first conversation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/combine?s=${ind.recommended.slice(0, 2).join(',')}`}
                  onClick={() =>
                    trackEvent('cta_click', {
                      location: 'industry_explorer',
                      industry: ind.id,
                      label: 'Combine top picks',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-3 text-sm hover:border-bronze"
                >
                  Combine top picks <ArrowUpRight size={14} />
                </Link>
                <button
                  onClick={() => {
                    trackEvent('cta_click', {
                      location: 'industry_explorer',
                      industry: ind.id,
                      label: 'Start industry project',
                    })
                    open({ industry: ind.id })
                  }}
                  className="rounded-full bg-bronze px-6 py-3 text-sm text-ink hover:bg-ivory"
                >
                  Start a {ind.name.toLowerCase()} project
                </button>
              </div>
            </div>
          </m.section>
        </div>
      </div>
    </div>
  )
}

