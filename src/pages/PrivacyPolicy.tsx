import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import { useSeo } from '../lib/seo'
import { PRIVACY_EMAIL, SITE_NAME, SITE_URL } from '../lib/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Privacy Policy', path: '/privacy' },
]

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy',
    description:
      'Read how Studio Peek collects and protects project inquiry submissions, essential browser storage, and optional analytics consent across the site.',
    canonicalPath: '/privacy',
    breadcrumbs,
    jsonLd: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/privacy#webpage`,
      name: `Privacy Policy — ${SITE_NAME}`,
      url: `${SITE_URL}/privacy`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  })

  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-6 font-tag text-[10px] uppercase tracking-[0.3em] text-bronze">Legal &amp; privacy</p>
        <h1 className="mt-4 font-display text-4xl leading-[0.95] sm:text-6xl">
          Privacy <em className="text-bronze">Policy.</em>
        </h1>
        <p className="mt-4 font-tag text-[10px] uppercase tracking-[0.2em] text-mute">
          Last updated: December 2026 · {SITE_NAME}
        </p>

        <div className="mt-12 space-y-10 border-t border-ivory/10 pt-10 text-sm leading-relaxed text-ivory/80 md:text-base">
          <section aria-labelledby="pp-collect">
            <h2 id="pp-collect" className="font-display text-2xl text-ivory">
              1. Information you provide
            </h2>
            <p className="mt-3">
              When you submit the Project Inquiry form, we collect your name, business name, email address,
              selected industry, requested services, project description, budget range, timeline, and any
              visual direction or style combination you attached. We use this information solely to evaluate
              and respond to your project inquiry.
            </p>
          </section>

          <section aria-labelledby="pp-storage">
            <h2 id="pp-storage" className="font-display text-2xl text-ivory">
              2. Browser storage &amp; cookies
            </h2>
            <p className="mt-3">
              The Design Playground uses essential browser <code className="font-tag text-xs text-bronze">localStorage</code>{' '}
              entries strictly for interface preferences that never leave your device: recently viewed styles
              (<code className="font-tag text-xs text-bronze">dp:recent</code>), saved style combinations
              (<code className="font-tag text-xs text-bronze">dp:combos</code>), and your analytics consent
              preference (<code className="font-tag text-xs text-bronze">dp:consent</code>).
            </p>
          </section>

          <section aria-labelledby="pp-analytics">
            <h2 id="pp-analytics" className="font-display text-2xl text-ivory">
              3. Optional analytics
            </h2>
            <p className="mt-3">
              We only activate traffic and interaction analytics (such as page views, 404 monitoring, and CTA
              engagement) if you explicitly click <strong>Accept</strong> on our consent banner. You can
              withdraw or change your consent at any time using the <strong>Cookie settings</strong> control
              in the site footer.
            </p>
          </section>

          <section aria-labelledby="pp-retention">
            <h2 id="pp-retention" className="font-display text-2xl text-ivory">
              4. Data sharing, retention &amp; your rights
            </h2>
            <p className="mt-3">
              We do not sell or rent your personal data. Inquiry submissions are transmitted over HTTPS to our
              serverless intake endpoint and retained only as long as needed to communicate about your project
              or meet legal obligations. You may request access, correction, or deletion of your inquiry data at
              any time.
            </p>
          </section>

          <section aria-labelledby="pp-contact">
            <h2 id="pp-contact" className="font-display text-2xl text-ivory">
              5. Contact
            </h2>
            <p className="mt-3">
              For privacy questions or data deletion requests, contact{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-bronze underline-offset-4 hover:underline">
                {PRIVACY_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-8">
          <Link to="/styles" className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 text-sm transition hover:border-bronze hover:text-bronze">
            ← Back to all 50 styles
          </Link>
        </div>
      </div>
    </article>
  )
}

