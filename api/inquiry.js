// Vercel serverless function: validates and receives project inquiries.
// If INQUIRY_WEBHOOK_URL is configured, the inquiry is forwarded there and only
// confirmed when the webhook accepts it. Otherwise it is recorded to the function log.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clean = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }
  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { return res.status(400).json({ ok: false, error: 'Invalid JSON.' }) }
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'Missing body.' })
  if (body.website) return res.status(400).json({ ok: false, error: 'Rejected.' })

  const record = {
    name: clean(body.name, 120),
    business: clean(body.business, 160),
    email: clean(body.email, 200),
    industry: clean(body.industry, 60),
    services: Array.isArray(body.services) ? body.services.map((s) => clean(s, 60)).filter(Boolean).slice(0, 12) : [],
    description: clean(body.description, 5000),
    budget: clean(body.budget, 40),
    timeline: clean(body.timeline, 40),
    style: clean(body.style ?? '', 60) || null,
    combination: Array.isArray(body.combination) ? body.combination.map((s) => clean(s, 60)).slice(0, 3) : [],
    source: clean(body.source ?? '', 200),
  }
  const errors = []
  if (record.name.length < 2) errors.push('name')
  if (record.business.length < 2) errors.push('business')
  if (!EMAIL.test(record.email)) errors.push('email')
  if (!record.industry) errors.push('industry')
  if (!record.services.length) errors.push('services')
  if (record.description.length < 30) errors.push('description')
  if (!record.budget) errors.push('budget')
  if (!record.timeline) errors.push('timeline')
  if (errors.length) return res.status(422).json({ ok: false, error: `Please check: ${errors.join(', ')}.` })

  const id = 'PEEK-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase()
  const payload = { id, receivedAt: new Date().toISOString(), ...record }

  const hook = process.env.INQUIRY_WEBHOOK_URL
  if (hook) {
    try {
      const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (!r.ok) return res.status(502).json({ ok: false, error: 'Our inquiry service did not accept the submission.' })
    } catch {
      return res.status(502).json({ ok: false, error: 'Our inquiry service is unreachable.' })
    }
  } else {
    console.log('[inquiry]', JSON.stringify(payload))
  }
  return res.status(200).json({ ok: true, id })
}
