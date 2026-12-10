import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSeo } from '../lib/seo'
import { trackEvent } from '../lib/analytics'

export default function NotFound() {
  const { pathname } = useLocation()

  useSeo({
    title: 'Page not found',
    description:
      'This page could not be found in The Design Playground. Browse all 50 live website design styles, explore 15 industries, or build a visual direction.',
    canonicalPath: pathname,
    robots: 'noindex, follow',
  })

  useEffect(() => {
    trackEvent('page_not_found', { path: pathname })
  }, [pathname])

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-20 text-center">
      <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Error 404</p>
      <h1 className="mt-5 font-display text-4xl sm:text-6xl md:text-8xl">
        Style <em className="text-bronze">not found.</em>
      </h1>
      <p className="mt-4 text-ivory/60">That page isn’t part of the index — but 50 others are.</p>
      <Link to="/styles" className="mt-8 rounded-full bg-ivory px-6 py-3 text-ink hover:bg-bronze">
        Browse all styles
      </Link>
    </div>
  )
}

