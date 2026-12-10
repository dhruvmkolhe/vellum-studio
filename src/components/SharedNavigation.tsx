import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

const links = [
  { to: '/styles', label: 'Styles' },
  { to: '/industries', label: 'Industries' },
  { to: '/combine', label: 'Combine' },
]

export default function SharedNavigation() {
  const [scrolled, setScrolled] = useState(false)
  const [openPath, setOpenPath] = useState<string | null>(null)
  const { open: openInquiry } = useInquiry()
  const loc = useLocation()
  const open = openPath === loc.pathname

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-ivory/10 bg-ink/85 backdrop-blur-xl' : 'bg-transparent'}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-bronze focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <nav
        className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:h-20 md:px-10"
        aria-label="Primary"
      >
        <Link to="/" className="group flex items-center gap-3" aria-label="Studio Vellum — The Design Playground home">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-bronze/70">
            <span className="font-display text-lg italic leading-none text-bronze transition-transform duration-500 group-hover:rotate-[360deg]">
              V
            </span>
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg tracking-tight text-ivory">Studio Vellum</span>
            <span className="block font-tag text-[8px] uppercase tracking-[0.3em] text-mute">
              The Design Playground
            </span>
          </span>
        </Link>
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `group relative text-sm tracking-wide transition-colors ${isActive ? 'text-ivory' : 'text-ivory/60 hover:text-ivory'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-bronze transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                trackEvent('cta_click', { location: 'header_desktop', label: 'Start a project' })
                openInquiry()
              }}
              className="rounded-full border border-bronze/60 px-5 py-2.5 text-sm text-ivory transition hover:bg-bronze hover:text-ink"
            >
              Start a project
            </button>
          </li>
        </ul>
        <button
          className="rounded-full p-2 text-ivory md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenPath((p) => (p === loc.pathname ? null : loc.pathname))}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-ivory/10 px-5 pb-8 pt-4 md:hidden">
          <ul className="space-y-1">
            {links.map((l, i) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpenPath(null)}
                  className="flex items-baseline gap-4 py-3 font-display text-4xl text-ivory"
                >
                  <span className="font-tag text-[10px] text-bronze">0{i + 1}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setOpenPath(null)
              trackEvent('cta_click', { location: 'header_mobile', label: 'Start a project' })
              openInquiry()
            }}
            className="mt-6 w-full rounded-full bg-bronze py-3.5 text-ink"
          >
            Start a project
          </button>
        </div>
      )}
    </header>
  )
}

