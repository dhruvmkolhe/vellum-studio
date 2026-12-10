import { useState } from 'react'
import { tokens } from '../lib/tokens'

const sectors = {
  'Financial services': ['Regulatory change programmes', 'Operating model redesign', 'Risk & controls transformation'],
  Healthcare: ['Clinical pathway optimisation', 'Digital front door strategy', 'Procurement reform'],
  Energy: ['Net-zero transition roadmaps', 'Grid modernisation', 'Capital project assurance'],
}
type S = keyof typeof sectors
const faqs = [['How do engagements start?', 'With a fixed-scope, two-week diagnostic that ends in a written recommendation.'], ['Do you work internationally?', 'Yes — across the UK, EU and North America, with local regulatory specialists.'], ['How are fees structured?', 'Fixed fees per phase. We do not bill by the hour.']]

export default function Corporate() {
  const [mega, setMega] = useState(false)
  const [sector, setSector] = useState<S>('Financial services')
  const [faq, setFaq] = useState<number | null>(null)
  const [day, setDay] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  return (
    <div style={{ ...tokens({ nv: '#0B2545', bl: '#1D4ED8', te: '#13A89E', mi: '#EEF2F7' }), fontFamily: "'IBM Plex Sans', sans-serif" }} className="min-h-screen bg-white text-(--nv)">
      <div className="bg-(--nv) px-5 py-2 text-center text-xs text-white/80">New report: The State of Regulated Transformation 2026</div>
      <nav className="relative border-b border-black/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2 text-lg font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded bg-(--bl) text-xs text-white">M</span>Meridian Advisory</a>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <button onClick={() => setMega(!mega)} aria-expanded={mega} className="flex items-center gap-1 hover:text-(--bl)">Services <span className={`transition ${mega ? 'rotate-180' : ''}`}>▾</span></button>
            <a href="#sectors" className="hover:text-(--bl)">Sectors</a>
            <a href="#faq" className="hover:text-(--bl)">FAQ</a>
          </div>
          <a href="#book" className="rounded-md bg-(--bl) px-4 py-2 text-sm font-medium text-white hover:bg-(--nv)">Book a consultation</a>
        </div>
        {mega && (
          <div className="absolute inset-x-0 top-16 z-20 border-b border-black/10 bg-white shadow-xl">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-3">
              {[['Strategy', ['Corporate strategy', 'M&A advisory', 'Market entry']], ['Operations', ['Operating model', 'Cost transformation', 'Supply chain']], ['Risk & Regulation', ['Regulatory change', 'Controls', 'ESG reporting']]].map(([h, l]) => (
                <div key={h as string}><p className="text-xs font-semibold uppercase tracking-wider text-(--te)">{h as string}</p><ul className="mt-3 space-y-2 text-sm">{(l as string[]).map((x) => <li key={x}><a href="#sectors" onClick={() => setMega(false)} className="hover:text-(--bl)">{x} →</a></li>)}</ul></div>
              ))}
            </div>
          </div>
        )}
      </nav>

      <header id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-(--te)">Strategy for regulated industries</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">Clarity for decisions that can’t afford to be wrong.</h1>
          <p className="mt-5 text-lg text-(--nv)/70">We help financial services, healthcare and energy organisations deliver complex change on time and within regulation.</p>
          <div className="mt-8 flex gap-3"><a href="#book" className="rounded-md bg-(--bl) px-5 py-3 font-medium text-white hover:bg-(--nv)">Talk to a partner</a><a href="#sectors" className="rounded-md border border-(--nv)/20 px-5 py-3 font-medium hover:border-(--bl)">Our sectors</a></div>
        </div>
        <div className="relative">
          <img src="/img/office.jpg" alt="Consultants in a meeting" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          <div className="absolute -bottom-6 -left-4 rounded-lg bg-white p-5 shadow-xl"><p className="text-3xl font-semibold text-(--bl)">92%</p><p className="text-sm text-(--nv)/70">programmes delivered on schedule</p></div>
        </div>
      </header>

      <section className="bg-(--mi)"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">{[['28', 'years of practice'], ['340', 'consultants'], ['14', 'offices'], ['1,100+', 'engagements']].map(([n, l]) => <div key={l}><p className="text-3xl font-semibold">{n}</p><p className="text-sm text-(--nv)/70">{l}</p></div>)}</div></section>

      <section id="sectors" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-semibold">Sector expertise</h2>
        <div className="mt-6 flex flex-wrap gap-2 border-b border-black/10" role="tablist">
          {(Object.keys(sectors) as S[]).map((s) => <button key={s} role="tab" aria-selected={sector === s} onClick={() => setSector(s)} className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium ${sector === s ? 'border-(--bl) text-(--bl)' : 'border-transparent text-(--nv)/60 hover:text-(--nv)'}`}>{s}</button>)}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {sectors[sector].map((x, i) => <div key={x} className="rounded-lg border border-black/10 p-6 transition hover:border-(--bl) hover:shadow-lg"><span className="flex h-10 w-10 items-center justify-center rounded-md bg-(--te)/10 font-semibold text-(--te)">0{i + 1}</span><p className="mt-4 font-medium">{x}</p><a href="#book" className="mt-4 inline-block text-sm text-(--bl)">Discuss this →</a></div>)}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="text-3xl font-semibold">Frequently asked</h2>
        <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
          {faqs.map(([q, a], i) => <div key={q}><button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} className="flex w-full justify-between py-5 text-left font-medium">{q}<span>{faq === i ? '−' : '+'}</span></button>{faq === i && <p className="pb-5 text-(--nv)/70">{a}</p>}</div>)}
        </div>
      </section>

      <section id="book" className="bg-(--nv) px-5 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold">Schedule a 30-minute consultation</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div><p className="text-sm text-white/60">Day</p><div className="mt-2 flex flex-wrap gap-2">{['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15'].map((d) => <button key={d} onClick={() => setDay(d)} aria-pressed={day === d} className={`rounded-md border px-4 py-2 text-sm ${day === d ? 'border-(--te) bg-(--te)' : 'border-white/20 hover:border-white'}`}>{d}</button>)}</div></div>
            <div><p className="text-sm text-white/60">Time (GMT)</p><div className="mt-2 flex flex-wrap gap-2">{['09:00', '11:30', '14:00', '16:30'].map((t) => <button key={t} disabled={!day} onClick={() => setTime(t)} aria-pressed={time === t} className={`rounded-md border px-4 py-2 text-sm disabled:opacity-30 ${time === t ? 'border-(--te) bg-(--te)' : 'border-white/20 hover:border-white'}`}>{t}</button>)}</div></div>
          </div>
          {day && time && <p className="mt-6 rounded-md bg-white/10 p-4 text-sm" role="status">Selected {day} at {time}. This is a design demonstration — no appointment was booked.</p>}
        </div>
      </section>

      <footer className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-(--nv)/60 md:grid-cols-3"><span className="font-semibold text-(--nv)">Meridian Advisory LLP</span><span>London · Frankfurt · New York</span><span className="md:text-right">Authorised and regulated where required.</span></footer>
    </div>
  )
}
