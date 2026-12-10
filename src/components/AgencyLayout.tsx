import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import SharedNavigation from './SharedNavigation'
import SharedFooter from './SharedFooter'
import CookieConsent from './CookieConsent'
import StickyMobileCta from './StickyMobileCta'
import { InquiryProvider } from '../lib/inquiry'
import { loadFonts } from '../lib/fonts'
import { initAnalyticsIfConsented, trackPageView } from '../lib/analytics'

export default function AgencyLayout() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0 })
  }, [pathname, hash])

  useEffect(() => {
    loadFonts(
      'family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Hanken+Grotesk:wght@300;400;500;600&family=Martian+Mono:wght@300;400',
    )
    initAnalyticsIfConsented()
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      trackPageView(`${pathname}${search}`, document.title)
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, search])

  return (
    <LazyMotion features={domAnimation}>
      <InquiryProvider>
        <div className="agency min-h-screen overflow-x-clip bg-ink font-grotesk text-ivory antialiased selection:bg-bronze selection:text-ink">
          <SharedNavigation />
          <main id="main">
            <Outlet />
          </main>
          <SharedFooter />
          <StickyMobileCta />
          <CookieConsent />
        </div>
      </InquiryProvider>
    </LazyMotion>
  )
}

