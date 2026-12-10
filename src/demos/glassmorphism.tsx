import { useState } from 'react'
import { tokens } from '../lib/tokens'

const tabs = {
  Save: ['Round-ups on every card payment', 'Goals with automatic top-ups', '4.1% AER on instant access'],
  Invest: ['Diversified portfolios from €1', 'Risk levels you can understand', 'Rebalanced every quarter'],
  Spend: ['Real-time categorised spending', 'Fee-free travel cards', 'Shared spaces for households'],
}
type Tab = keyof typeof tabs

export default function Glassmorphism() {
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 })
  const [monthly, setMonthly] = useState(300)
  const [tab, setTab] = useState<Tab>('Save')
  const r = 0.05 / 12
  const n = 120
  const future = Math.round(monthly * ((Math.pow(1 + r, n) - 1) / r))
  const glass = 'border border-white/25 bg-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,.25)]'
  return (
    <div
      onPointerMove={(e) => setPos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })}
      style={{ ...tokens({ bg: '#0E1033', iris: '#7C6CFF', aqua: '#3DE0D6', rose: '#FF7AB8' }), fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="relative min-h-screen overflow-hidden bg-(--bg) text-white"
    >
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div className="absolute h-[45vw] w-[45vw] rounded-full bg-(--iris) opacity-70 blur-[90px] transition-transform duration-700" style={{ left: '5%', top: '5%', transform: `translate(${pos.x * 60}px, ${pos.y * 40}px)` }} />
        <div className="absolute h-[35vw] w-[35vw] rounded-full bg-(--aqua) opacity-60 blur-[90px] transition-transform duration-1000" style={{ right: '0%', top: '30%', transform: `translate(${-pos.x * 80}px, ${pos.y * 60}px)` }} />
        <div className="absolute h-[30vw] w-[30vw] rounded-full bg-(--rose) opacity-60 blur-[90px] transition-transform duration-700" style={{ left: '30%', bottom: '-10%', transform: `translate(${pos.x * 40}px, ${-pos.y * 50}px)` }} />
      </div>

      <div className="relative">
        <nav className={`mx-4 mt-4 flex items-center justify-between rounded-2xl px-5 py-3 md:mx-auto md:max-w-5xl ${glass}`}>
          <a href="#top" className="flex items-center gap-2 font-extrabold"><span className="h-6 w-6 rounded-full bg-gradient-to-br from-(--aqua) to-(--iris)" />Aurora</a>
          <div className="hidden gap-6 text-sm text-white/80 md:flex">{['Products', 'Calculator', 'Security'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>)}</div>
          <a href="#calculator" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-(--bg) hover:bg-white/90">Open account</a>
        </nav>

        <header id="top" className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <span className={`inline-block rounded-full px-3 py-1 text-xs ${glass}`}>✦ Regulated · Protected up to €100k</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] md:text-6xl">Your money,<br /><span className="bg-gradient-to-r from-(--aqua) via-white to-(--rose) bg-clip-text text-transparent">crystal clear.</span></h1>
            <p className="mt-5 max-w-md text-white/75">Aurora brings saving, investing and spending into one transparent view — no hidden fees, no fog.</p>
          </div>
          <div className="relative h-[340px]">
            <div className={`absolute left-0 top-0 w-[85%] rounded-3xl p-6 ${glass}`}>
              <p className="text-xs text-white/60">Total balance</p>
              <p className="mt-1 text-4xl font-extrabold">€24,860.12</p>
              <svg viewBox="0 0 200 60" className="mt-4 w-full"><path d="M0 50 C30 45 40 20 70 28 S120 10 140 18 S180 4 200 8" fill="none" stroke="url(#g)" strokeWidth="3" /><defs><linearGradient id="g"><stop stopColor="#3DE0D6" /><stop offset="1" stopColor="#FF7AB8" /></linearGradient></defs></svg>
            </div>
            <div className={`absolute bottom-0 right-0 w-[60%] animate-[float_7s_ease-in-out_infinite] rounded-3xl p-5 ${glass}`}>
              <p className="text-xs text-white/60">Holiday goal</p>
              <div className="mt-3 h-2 rounded-full bg-white/15"><div className="h-2 w-[68%] rounded-full bg-gradient-to-r from-(--aqua) to-(--iris)" /></div>
              <p className="mt-2 text-sm">€2,040 of €3,000</p>
            </div>
          </div>
        </header>

        <section id="calculator" className="mx-auto max-w-5xl px-5 pb-16">
          <div className={`grid gap-8 rounded-3xl p-8 md:grid-cols-2 ${glass}`}>
            <div>
              <h2 className="text-3xl font-extrabold">See it grow</h2>
              <label htmlFor="gm-slider" className="mt-6 block text-sm text-white/70">Monthly deposit: <strong className="text-white">€{monthly}</strong></label>
              <input id="gm-slider" type="range" min={50} max={2000} step={50} value={monthly} onChange={(e) => setMonthly(+e.target.value)} className="mt-3 w-full accent-(--aqua)" />
              <p className="mt-3 text-xs text-white/50">Illustrative: 5% annual return compounded monthly over 10 years. Capital at risk.</p>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-white/20 bg-white/5 p-6">
              <p className="text-sm text-white/60">In 10 years</p>
              <p className="text-5xl font-extrabold">€{future.toLocaleString('en-US')}</p>
              <p className="mt-2 text-sm text-(--aqua)">+€{(future - monthly * n).toLocaleString('en-US')} growth</p>
            </div>
          </div>
        </section>

        <section id="products" className="mx-auto max-w-5xl px-5 pb-16">
          <div className={`inline-flex rounded-2xl p-1 ${glass}`} role="tablist">
            {(Object.keys(tabs) as Tab[]).map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-xl px-5 py-2 text-sm transition ${tab === t ? 'bg-white text-(--bg)' : 'text-white/75'}`}>{t}</button>)}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {tabs[tab].map((f, i) => (
              <div key={f} className={`rounded-2xl p-6 transition hover:-translate-y-1 hover:bg-white/15 ${glass}`}>
                <span className="text-xs text-white/50">0{i + 1}</span>
                <p className="mt-6 text-lg font-semibold">{f}</p>
              </div>
            ))}
          </div>
        </section>

        <footer id="security" className={`mx-4 mb-4 rounded-2xl px-6 py-8 md:mx-auto md:max-w-5xl ${glass}`}>
          <div className="flex flex-col justify-between gap-4 text-sm text-white/70 md:flex-row">
            <span className="font-extrabold text-white">Aurora</span>
            <span>Biometric login · Card freeze · 24/7 fraud monitoring</span>
            <a href="#top" className="hover:text-white">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
