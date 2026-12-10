export type ConsentState = 'granted' | 'denied'

const CONSENT_KEY = 'dp:consent'
const CONSENT_EVENT = 'dp:consent-change'
const REOPEN_CONSENT_EVENT = 'dp:open-consent'

export function openCookieSettings() {
  window.dispatchEvent(new Event(REOPEN_CONSENT_EVENT))
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(REOPEN_CONSENT_EVENT, cb)
  return () => window.removeEventListener(REOPEN_CONSENT_EVENT, cb)
}

// TODO: Configure VITE_GA_MEASUREMENT_ID (e.g. G-XXXXXXXXXX) and/or VITE_PLAUSIBLE_DOMAIN in .env
const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || ''
const PLAUSIBLE_DOMAIN = (import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined)?.trim() || ''

let gaInitialized = false
let plausibleInitialized = false

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (eventName: string, options?: { props?: Record<string, string | number | boolean> }) => void
  }
}

export function getConsent(): ConsentState | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value: ConsentState) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    /* storage unavailable */
  }
  if (value === 'granted') initAnalyticsIfConsented()
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: value }))
}

export function onConsentChange(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb)
  return () => window.removeEventListener(CONSENT_EVENT, cb)
}

export function initAnalyticsIfConsented() {
  if (typeof window === 'undefined' || getConsent() !== 'granted') return

  if (GA_ID && !gaInitialized) {
    gaInitialized = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false })

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)
  }

  if (PLAUSIBLE_DOMAIN && !plausibleInitialized) {
    plausibleInitialized = true
    const script = document.createElement('script')
    script.defer = true
    script.setAttribute('data-domain', PLAUSIBLE_DOMAIN)
    script.src = 'https://plausible.io/js/script.tagged-events.js'
    document.head.appendChild(script)
  }
}

export function trackPageView(path: string, title?: string) {
  if (getConsent() !== 'granted') return
  if (GA_ID && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title ?? document.title,
    })
  }
}

export function trackEvent(
  name: string,
  props?: Record<string, string | number | boolean>,
) {
  if (getConsent() !== 'granted') return
  if (GA_ID && window.gtag) {
    window.gtag('event', name, props)
  }
  if (PLAUSIBLE_DOMAIN && window.plausible) {
    window.plausible(name, props ? { props } : undefined)
  }
}
