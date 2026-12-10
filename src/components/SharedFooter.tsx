import { Link } from 'react-router-dom'
import { categories, pad, styles } from '../data/styles'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent, openCookieSettings } from '../lib/analytics'
import { CONTACT_EMAIL } from '../lib/site'

export default function SharedFooter() {
  const { open } = useInquiry()
  return (
    <footer className="relative border-t border-ivory/10 bg-ink pb-20 text-ivory md:pb-0">
      <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Studio Vellum</p>
            <h2 className="mt-6 font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
              Fifty languages. <em className="text-bronze">One</em> studio fluent in all of them.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  trackEvent('cta_click', { location: 'footer', label: 'Start a project' })
                  open()
                }}
                className="rounded-full bg-ivory px-7 py-3.5 text-sm text-ink transition hover:bg-bronze"
              >
                Start a project
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-ivory/70 underline-offset-4 transition hover:text-bronze hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-8 lg:col-span-3" aria-label="Footer">
            <div>
              <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Playground</h3>
              <ul className="mt-4 space-y-2 text-sm text-ivory/70">
                <li>
                  <Link className="hover:text-bronze" to="/">
                    Introduction
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-bronze" to="/styles">
                    All 50 styles
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-bronze" to="/industries">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-bronze" to="/combine">
                    Combination builder
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-bronze" to="/privacy">
                    Privacy policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Categories</h3>
              <ul className="mt-4 space-y-2 text-sm text-ivory/70">
                {categories.map((c) => (
                  <li key={c}>
                    <Link className="hover:text-bronze" to={`/styles?cat=${encodeURIComponent(c)}`}>
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="lg:col-span-4">
            <h3 className="font-tag text-[10px] uppercase tracking-[0.25em] text-mute">Index of styles</h3>
            <ul className="mt-4 columns-2 gap-6 text-[13px] leading-7 text-ivory/60">
              {styles.map((s) => (
                <li key={s.slug} className="break-inside-avoid">
                  <Link className="hover:text-bronze" to={s.route}>
                    <span className="font-tag text-[9px] text-mute">{pad(s.id)}</span> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-mute md:flex-row">
          <p>© {new Date().getFullYear()} Studio Vellum — independent digital design &amp; engineering.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="hover:text-bronze" to="/privacy">
              Privacy Policy
            </Link>
            <button type="button" onClick={openCookieSettings} className="hover:text-bronze">
              Cookie settings
            </button>
            <span>Every demonstration on this site is a live, hand-built frontend — no screenshots.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
