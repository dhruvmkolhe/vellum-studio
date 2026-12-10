import { Suspense, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { styleBySlug } from '../data/styles'
import { loadFonts } from '../lib/fonts'
import { fitMetaDescription, useSeo } from '../lib/seo'
import { SITE_NAME } from '../lib/site'
import ErrorBoundary from '../components/ErrorBoundary'

/** Bare route rendered inside the preview iframe: just the demonstration, no agency chrome. */
export default function DemoFrame() {
  const { slug } = useParams()
  const style = styleBySlug(slug)
  const embedded = typeof window !== 'undefined' && window.self !== window.top

  useSeo({
    title: style ? `${style.brand} — ${style.name} demo` : 'Unknown demo — The Design Playground',
    description: style
      ? fitMetaDescription(
          style.description,
          `Standalone live demonstration frame for ${style.name} by ${SITE_NAME}.`,
        )
      : 'This demonstration style could not be found in The Design Playground catalog.',
    canonicalPath: style ? style.route : '/styles',
    robots: 'noindex, nofollow',
  })

  useEffect(() => {
    if (!style) return
    loadFonts(style.fonts)
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return
      if (e.data?.type === 'dp:explore') document.documentElement.classList.toggle('explore-mode', !!e.data.on)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [style])

  if (!style) {
    return (
      <div className="flex min-h-screen items-center justify-center p-10 text-center">
        <p>
          Unknown style.{' '}
          <Link to="/styles" className="underline">
            Back to all styles
          </Link>
        </p>
      </div>
    )
  }
  const Demo = style.preview
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm opacity-60">Loading…</div>}>
        <Demo />
      </Suspense>
      {!embedded && (
        <Link
          to={style.route}
          className="fixed bottom-4 left-4 z-[999] rounded-full bg-[#121110] px-4 py-2 text-xs text-[#F1EBDF] shadow-xl ring-1 ring-white/20"
          style={{ fontFamily: 'system-ui, sans-serif' }}
        >
          ← Design Playground · {style.name}
        </Link>
      )}
    </ErrorBoundary>
  )
}

