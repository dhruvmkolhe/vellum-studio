import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, onConsentChange, onOpenCookieSettings, setConsent } from '../lib/analytics'

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => getConsent() === null)

  useEffect(() => {
    const offReopen = onOpenCookieSettings(() => setVisible(true))
    const offChange = onConsentChange(() => setVisible(false))
    return () => {
      offReopen()
      offChange()
    }
  }, [])

  if (!visible) return null

  return (
    <aside
      aria-label="Cookie and analytics consent"
      className="fixed bottom-16 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl border border-ivory/15 bg-char/95 p-5 text-ivory shadow-2xl backdrop-blur-xl md:bottom-6 md:left-auto md:right-6"
    >
      <p className="font-tag text-[10px] uppercase tracking-[0.25em] text-bronze">Privacy &amp; analytics</p>
      <p className="mt-2 text-xs leading-relaxed text-ivory/80">
        We use essential browser storage to remember your recent styles and saved combinations. With your
        permission, we also measure page visits and button interactions to improve the studio experience.{' '}
        <Link to="/privacy" className="text-bronze underline underline-offset-4 hover:text-ivory">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setConsent('denied')}
          className="rounded-full border border-ivory/20 px-4 py-2 text-xs text-ivory/80 transition hover:border-ivory/40 hover:text-ivory"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => setConsent('granted')}
          className="rounded-full bg-bronze px-5 py-2 text-xs font-medium text-ink transition hover:bg-ivory"
        >
          Accept analytics
        </button>
      </div>
    </aside>
  )
}

