import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const dests = {
  Moon: { days: '3 days', price: '€ 48,000', g: '0.16 g', note: 'Tranquility Base Lodge, crater-view suites' },
  Mars: { days: '7 months', price: '€ 2.1 M', g: '0.38 g', note: 'Olympus Dome Resort, red-sand spa' },
  Europa: { days: '2 years', price: 'On request', g: '0.13 g', note: 'Under-ice observatory, ocean windows' },
}
type Dest = keyof typeof dests

function nextLaunch() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth() + 1, 1, 9, 0, 0).getTime()
}

export default function RetroFuturistic() {
  const [dest, setDest] = useState<Dest>('Moon')
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const diff = Math.max(0, nextLaunch() - now)
  const parts = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
  const D = { fontFamily: "'Audiowide', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#F3E6CF', sp: '#1C2B39', or: '#F26B21', te: '#1F8A8A', mu: '#F2B035' }), fontFamily: "'Exo 2', sans-serif" }} className="min-h-screen bg-(--bg) text-(--sp)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 text-lg" style={D}>
          <svg width="30" height="30" viewBox="0 0 30 30" className="animate-[spin_8s_linear_infinite]"><ellipse cx="15" cy="15" rx="14" ry="5" fill="none" stroke="currentColor" /><ellipse cx="15" cy="15" rx="14" ry="5" fill="none" stroke="currentColor" transform="rotate(60 15 15)" /><ellipse cx="15" cy="15" rx="14" ry="5" fill="none" stroke="currentColor" transform="rotate(120 15 15)" /><circle cx="15" cy="15" r="3" fill="#F26B21" /></svg>
          Atomic Voyages
        </a>
        <div className="flex gap-2 text-sm">{['Destinations', 'Departures'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hidden rounded-full border-2 border-(--sp) px-4 py-1.5 hover:bg-(--sp) hover:text-(--bg) sm:block">{l}</a>)}<a href="#destinations" className="rounded-full bg-(--or) px-4 py-1.5 text-white">Book</a></div>
      </nav>

      <header id="top" className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-(--sp) px-6 pb-12 pt-16 text-(--bg) md:mx-5 md:px-14 xl:mx-auto">
        <div className="absolute left-1/2 top-[85%] aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 animate-[spin_120s_linear_infinite] opacity-30" style={{ background: 'repeating-conic-gradient(#F2B035 0 4deg, transparent 4deg 14deg)' }} aria-hidden />
        {Array.from({ length: 30 }).map((_, i) => <span key={i} className="absolute h-1 w-1 animate-[twinkle_3s_ease-in-out_infinite] rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 60}%`, animationDelay: `${i * 0.2}s` }} aria-hidden />)}
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-(--mu)">Est. 2061 · Interplanetary leisure</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-7xl" style={D}>Holidays on the Moon.</h1>
            <p className="mt-5 max-w-md text-lg text-(--bg)/80">Low gravity, high living. Atomic-age comfort for the modern space family.</p>
            <div className="mt-8 flex gap-3" aria-label="Countdown to next launch">
              {parts.map((v, i) => (
                <div key={i} className="w-16 rounded-2xl bg-(--bg) py-2 text-center text-(--sp) md:w-20">
                  <p className="text-2xl tabular-nums md:text-3xl" style={D}>{String(v).padStart(2, '0')}</p>
                  <p className="text-[10px] uppercase">{['days', 'hrs', 'min', 'sec'][i]}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-64 md:w-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#fff7e8] to-[#d9c6a3] shadow-[0_0_80px_rgba(242,176,53,.5)]" />
            {[[25, 30, 18], [60, 55, 12], [40, 70, 8], [70, 25, 10]].map(([l, t, s], i) => <span key={i} className="absolute rounded-full bg-[#c9b48c]" style={{ left: `${l}%`, top: `${t}%`, width: `${s}%`, height: `${s}%` }} />)}
            <div className="absolute -inset-6 animate-[spin_10s_linear_infinite] rounded-full border-2 border-dashed border-(--mu)/60"><span className="absolute -top-3 left-1/2 h-6 w-6 rounded-full bg-(--or)" /></div>
          </div>
        </div>
      </header>

      <section id="destinations" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl" style={D}>Choose your orbit</h2>
        <div className="mt-6 flex flex-wrap gap-3" role="tablist">
          {(Object.keys(dests) as Dest[]).map((d) => <button key={d} role="tab" aria-selected={dest === d} onClick={() => setDest(d)} className={`rounded-full px-6 py-3 text-lg transition ${dest === d ? 'bg-(--or) text-white' : 'border-2 border-(--sp) hover:bg-(--sp)/10'}`} style={D}>{d}</button>)}
        </div>
        <div key={dest} className="mt-8 grid animate-[rise_.5s_ease] overflow-hidden rounded-3xl border-2 border-(--sp) md:grid-cols-[2fr_1fr]">
          <div className="bg-(--te) p-8 text-(--bg)">
            <p className="text-xs uppercase tracking-[0.3em]">Boarding pass</p>
            <p className="mt-3 text-5xl" style={D}>Earth → {dest}</p>
            <p className="mt-4">{dests[dest].note}</p>
          </div>
          <div className="grid grid-cols-3 border-t-2 border-dashed border-(--sp) bg-(--bg) md:grid-cols-1 md:border-l-2 md:border-t-0">
            {[['Travel', dests[dest].days], ['Gravity', dests[dest].g], ['Fare', dests[dest].price]].map(([k, v]) => <div key={k} className="p-4"><p className="text-xs uppercase">{k}</p><p className="text-xl" style={D}>{v}</p></div>)}
          </div>
        </div>
      </section>

      <section id="departures" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl bg-(--sp) p-6 font-mono text-(--mu)">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-(--bg)">Departures — Cape Atomic Spaceport</p>
          {[['AV 101', 'MOON', '09:00', 'BOARDING'], ['AV 220', 'MARS', '13:30', 'ON TIME'], ['AV 310', 'EUROPA', '22:15', 'DELAYED']].map((r) => (
            <div key={r[0]} className="grid grid-cols-4 border-t border-(--mu)/20 py-3 text-sm md:text-lg">{r.map((c, i) => <span key={i} className={i === 3 && c === 'BOARDING' ? 'animate-[blink_1.2s_steps(1)_infinite] text-(--or)' : ''}>{c}</span>)}</div>
          ))}
        </div>
      </section>

      <footer className="bg-(--or) px-5 py-10 text-center text-white"><p className="text-2xl" style={D}>See you in orbit.</p><p className="mt-2 text-sm">Atomic Voyages · Cape Atomic · Mission Control open 24/7</p></footer>
    </div>
  )
}
