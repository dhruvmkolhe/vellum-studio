// TODO: Set VITE_SITE_URL in your deployment environment to your real production domain
const rawUrl = (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://studiovellum.com'

export const SITE_URL = (/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`).replace(/\/+$/, '')
export const SITE_NAME = 'Studio Vellum'
export const APP_NAME = 'The Design Playground'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`
export const DEFAULT_OG_IMAGE_ALT =
  'The Design Playground by Studio Vellum — 50 Visual Languages. One Creative Studio.'

// TODO: Replace with your real studio contact email addresses
export const CONTACT_EMAIL = 'hello@studiovellum.com'
export const PRIVACY_EMAIL = 'privacy@studiovellum.com'
