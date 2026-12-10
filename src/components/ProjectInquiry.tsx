import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Check, Loader2, X } from 'lucide-react'
import { industries } from '../data/industries'
import { styleBySlug } from '../data/styles'
import type { InquiryPrefill } from '../lib/inquiryContext'
import { trackEvent } from '../lib/analytics'

const SERVICES = ['Brand identity', 'Website design', 'Frontend development', 'E-commerce', 'UX / UI design', 'Motion & interaction', 'CMS integration', 'SEO & performance']
const BUDGETS = ['Under €10k', '€10k – €25k', '€25k – €50k', '€50k – €100k', '€100k+']
const TIMELINES = ['As soon as possible', '1 – 2 months', '3 – 4 months', '5 – 6 months', 'Flexible']

type Status = 'idle' | 'loading' | 'success' | 'error'
type Errors = Partial<Record<'name' | 'business' | 'email' | 'industry' | 'services' | 'description' | 'budget' | 'timeline', string>>

export default function ProjectInquiry({ prefill, onClose }: { prefill: InquiryPrefill; onClose: () => void }) {
  const uid = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState({
    name: '', business: '', email: '', industry: prefill.industry ?? '', services: [] as string[],
    description: '', budget: '', timeline: '', website: '',
  })
  const [style, setStyle] = useState(prefill.style)
  const [combo, setCombo] = useState(prefill.combination ?? [])
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const [ref, setRef] = useState('')

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    firstRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')
        const list = Array.from(f).filter((el) => !el.hasAttribute('disabled'))
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  function validate(): Errors {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = 'Please enter your name.'
    if (form.business.trim().length < 2) e.business = 'Please enter your business name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Please enter a valid email address.'
    if (!form.industry) e.industry = 'Please choose an industry.'
    if (!form.services.length) e.services = 'Select at least one service.'
    if (form.description.trim().length < 30) e.description = 'Tell us a little more — at least 30 characters.'
    if (!form.budget) e.budget = 'Please choose a budget range.'
    if (!form.timeline) e.timeline = 'Please choose a timeline.'
    return e
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setStatus('loading')
    setServerMsg('')
    trackEvent('inquiry_submit', { industry: form.industry, style: style ?? 'none' })
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 15000)
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, style: style ?? null, combination: combo, source: window.location.pathname }),
        signal: ctrl.signal,
      })
      const type = res.headers.get('content-type') ?? ''
      const data = type.includes('application/json') ? await res.json() : null
      if (res.ok && data && data.ok === true) {
        setRef(String(data.id ?? ''))
        setStatus('success')
        trackEvent('inquiry_success', { industry: form.industry, style: style ?? 'none' })
      } else {
        setServerMsg(data?.error ?? `The server could not accept the inquiry (status ${res.status}).`)
        setStatus('error')
        trackEvent('inquiry_error', { status: res.status })
      }
    } catch (err) {
      setServerMsg(err instanceof DOMException && err.name === 'AbortError' ? 'The request timed out.' : 'We could not reach the server. Check your connection.')
      setStatus('error')
      trackEvent('inquiry_error', { status: 'network_error' })
    } finally {
      clearTimeout(timer)
    }
  }

  const field = 'w-full bg-transparent border-b border-ivory/25 py-2.5 text-ivory placeholder:text-mute focus:border-bronze focus:outline-none transition-colors'
  const label = 'block font-mono text-[10px] uppercase tracking-[0.2em] text-mute mb-1'
  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`${uid}-${k}-err`} role="alert" className="mt-1 text-xs text-[#E38B6D]">{errors[k]}</p> : null
  const aria = (k: keyof Errors) => ({ id: `${uid}-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined })
  const styleName = style ? styleBySlug(style)?.name ?? style : null

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" role="presentation">
      <button aria-label="Close inquiry" className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fade-in_.3s_ease]" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-char text-ivory shadow-2xl animate-[slide-in_.45s_cubic-bezier(.2,.8,.2,1)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory/10 bg-char/95 px-6 py-4 backdrop-blur md:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-bronze">Project inquiry</span>
          <button onClick={onClose} className="rounded-full p-2 text-ivory/70 hover:bg-ivory/10 hover:text-ivory" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="px-6 py-16 md:px-10" role="status">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-ink"><Check /></div>
            <h2 id={`${uid}-title`} className="font-display text-5xl leading-[0.95]">Thank you, {form.name.split(' ')[0]}.</h2>
            <p className="mt-6 max-w-md text-ivory/70">Our server confirmed your inquiry was received. A member of the studio will reply to <strong className="text-ivory">{form.email}</strong> within two working days.</p>
            {ref && <p className="mt-6 font-mono text-xs text-mute">Reference: <span className="text-bronze">{ref}</span></p>}
            <button onClick={onClose} className="mt-10 rounded-full border border-ivory/30 px-6 py-3 text-sm hover:border-bronze hover:text-bronze">Back to the playground</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="px-6 pb-16 pt-10 md:px-10">
            <h2 id={`${uid}-title`} className="font-display text-4xl leading-[0.95] md:text-5xl">Let’s build something <em className="text-bronze">distinctive.</em></h2>
            <p className="mt-4 max-w-lg text-sm text-ivory/60">Tell us about your business and the direction that caught your eye. Fields marked * are required.</p>

            {(styleName || combo.length > 0) && (
              <div className="mt-8 rounded-xl border border-bronze/30 bg-bronze/5 p-4">
                <p className={label}>Selected visual direction</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {styleName && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-bronze px-3 py-1 text-xs text-ink">
                      Style: {styleName}
                      <button type="button" aria-label={`Remove ${styleName}`} onClick={() => setStyle(undefined)}><X size={12} /></button>
                    </span>
                  )}
                  {combo.length > 0 && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-bronze px-3 py-1 text-xs text-bronze">
                      Combination: {combo.map((c) => styleBySlug(c)?.name ?? c).join(' + ')}
                      <button type="button" aria-label="Remove combination" onClick={() => setCombo([])}><X size={12} /></button>
                    </span>
                  )}
                </div>
              </div>
            )}

            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} className="hidden" aria-hidden="true" />

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className={label}>Name *</label>
                <input ref={firstRef} {...aria('name')} autoComplete="name" className={field} value={form.name} onChange={(e) => set('name', e.target.value)} />
                {err('name')}
              </div>
              <div>
                <label htmlFor={`${uid}-business`} className={label}>Business name *</label>
                <input {...aria('business')} autoComplete="organization" className={field} value={form.business} onChange={(e) => set('business', e.target.value)} />
                {err('business')}
              </div>
              <div>
                <label htmlFor={`${uid}-email`} className={label}>Email *</label>
                <input {...aria('email')} type="email" autoComplete="email" className={field} value={form.email} onChange={(e) => set('email', e.target.value)} />
                {err('email')}
              </div>
              <div>
                <label htmlFor={`${uid}-industry`} className={label}>Industry *</label>
                <select {...aria('industry')} className={`${field} [&>option]:bg-char`} value={form.industry} onChange={(e) => set('industry', e.target.value)}>
                  <option value="">Choose…</option>
                  {industries.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
                  <option value="other">Other</option>
                </select>
                {err('industry')}
              </div>
            </div>

            <fieldset className="mt-10" aria-describedby={errors.services ? `${uid}-services-err` : undefined}>
              <legend className={label} id={`${uid}-services`} tabIndex={-1}>Required services *</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const on = form.services.includes(s)
                  return (
                    <button
                      type="button"
                      key={s}
                      aria-pressed={on}
                      onClick={() => set('services', on ? form.services.filter((x) => x !== s) : [...form.services, s])}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${on ? 'border-bronze bg-bronze text-ink' : 'border-ivory/20 text-ivory/80 hover:border-ivory/50'}`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
              {err('services')}
            </fieldset>

            <div className="mt-10">
              <label htmlFor={`${uid}-description`} className={label}>Project description *</label>
              <textarea {...aria('description')} rows={5} className={`${field} resize-y`} placeholder="Goals, audience, what exists today, what success looks like…" value={form.description} onChange={(e) => set('description', e.target.value)} />
              <div className="flex justify-between">{err('description') ?? <span />}<span className="mt-1 font-mono text-[10px] text-mute">{form.description.trim().length} chars</span></div>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-budget`} className={label}>Budget *</label>
                <select {...aria('budget')} className={`${field} [&>option]:bg-char`} value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                  <option value="">Choose…</option>
                  {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                </select>
                {err('budget')}
              </div>
              <div>
                <label htmlFor={`${uid}-timeline`} className={label}>Expected timeline *</label>
                <select {...aria('timeline')} className={`${field} [&>option]:bg-char`} value={form.timeline} onChange={(e) => set('timeline', e.target.value)}>
                  <option value="">Choose…</option>
                  {TIMELINES.map((b) => <option key={b}>{b}</option>)}
                </select>
                {err('timeline')}
              </div>
            </div>

            {status === 'error' && (
              <div role="alert" className="mt-10 flex gap-3 rounded-xl border border-[#E38B6D]/40 bg-[#E38B6D]/10 p-4 text-sm">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#E38B6D]" />
                <div>
                  <p className="font-medium">Your inquiry was not submitted.</p>
                  <p className="mt-1 text-ivory/70">{serverMsg} Your answers are still here — please try again.</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ivory px-8 py-4 font-medium text-ink transition hover:bg-bronze disabled:cursor-wait disabled:opacity-70 md:w-auto"
            >
              {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : 'Send inquiry'}
            </button>
            <p className="mt-4 text-xs text-mute">
              We only use these details to respond to your inquiry. See our{' '}
              <Link to="/privacy" onClick={onClose} className="text-bronze underline underline-offset-4 hover:text-ivory">
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
