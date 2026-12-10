import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useInquiry } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

export default function StickyMobileCta() {
  const { isOpen, open } = useInquiry()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 220)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (isOpen || !scrolled) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 border-t border-ivory/10 bg-ink/90 px-4 py-2.5 backdrop-blur-xl md:hidden">
      <button
        type="button"
        onClick={() => {
          trackEvent('cta_click', { location: 'sticky_mobile', label: 'Start a project' })
          open()
        }}
        className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-bronze py-3 text-sm font-medium text-ink shadow-lg transition hover:bg-ivory"
      >
        Start a project <ArrowUpRight size={15} />
      </button>
    </div>
  )
}
