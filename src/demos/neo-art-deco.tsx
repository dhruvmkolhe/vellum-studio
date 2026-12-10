import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const drinks = [
  ['Halcyon Sour', 'Signature', 'Gin, yuzu, egg white, brass bitters'],
  ['Lagoon Spritz', 'Signature', 'Aperitivo, coral grapefruit, prosecco'],
  ['Martinez', 'Classic', 'Old Tom gin, sweet vermouth, maraschino'],
  ['Sidecar', 'Classic', 'Cognac, orange liqueur, lemon'],
  ['Sunset Tonic', 'Zero-proof', 'Hibiscus, verjus, tonic'],
  ['Garden Fizz', 'Zero-proof', 'Cucumber, basil, soda'],
]
const cats = ['All', 'Signature', 'Classic', 'Zero-proof']

export default function NeoArtDeco() {
  const [cat, setCat] = useState('All')
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t) }, [])
  const h = now.getHours() + now.getMinutes() / 60
  const sunP = Math.min(1, Math.max(0, (h - 6) / 14))
  const I = { fontFamily: "'Italiana', serif" }
  const pattern = { backgroundImage: 'radial-gradient(circle at 50% 100%, transparent 0 18px, #D4A657 18px 19px, transparent 19px 26px, #D4A657 26px 27px, transparent 27px)', backgroundSize: '56px 28px' }
  return (
    <div style={{ ...tokens({ bg: '#0F2A33', pe: '#F4E9D8', br: '#D4A657', co: '#E8735A', la: '#1F6F78' }), fontFamily: "'Syne', sans-serif" }} className="min-h-screen bg-(--bg) text-(--pe)">
      <nav className="flex items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="text-3xl tracking-[0.15em]" style={I}>HALCYON</a>
        <div className="flex gap-6 text-xs font-semibold uppercase tracking-[0.25em]">{['Menu', 'Hours'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--br)">{l}</a>)}</div>
      </nav>

      <header id="top" className="grid items-end gap-10 px-5 pb-16 md:grid-cols-2 md:px-10">
        <div className="relative mx-auto w-full max-w-md">
          <svg viewBox="0 0 200 260" className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]" aria-hidden>{[0, 8, 16].map((o) => <path key={o} d={`M${o} 260 V${100} A${100 - o} ${100 - o} 0 0 1 ${200 - o} 100 V260`} fill="none" stroke="#D4A657" strokeWidth="1" />)}</svg>
          <div className="overflow-hidden rounded-t-full"><img src="/img/villa.jpg" alt="Rooftop terrace at dusk" loading="lazy" className="aspect-[3/4] w-full object-cover" style={{ filter: 'hue-rotate(-10deg) saturate(1.1)' }} /></div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-(--co)">Rooftop bar &amp; lounge · Floor 31</p>
          <h1 className="mt-6 text-6xl leading-[0.95] md:text-8xl" style={I}>Cocktails above the city.</h1>
          <p className="mt-6 max-w-md">Brass, velvet and a view that turns gold at sunset. Classic technique, contemporary flavour.</p>
          <a href="#menu" className="mt-8 inline-block border border-(--br) px-8 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-(--br) transition hover:bg-(--br) hover:text-(--bg)">View the menu</a>
        </div>
      </header>

      <div className="h-7 bg-(--la)" style={pattern} aria-hidden />

      <section id="menu" className="px-5 py-20 md:px-10">
        <h2 className="text-center text-5xl" style={I}>The Menu</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2">{cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${cat === c ? 'bg-(--co) text-(--bg)' : 'border border-(--pe)/30 hover:border-(--br)'}`}>{c}</button>)}</div>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-x-12 md:grid-cols-2">
          {drinks.filter((d) => cat === 'All' || d[1] === cat).map(([n, c, d]) => (
            <li key={n} className="group animate-[fade-in_.5s_ease] border-b border-(--br)/30 py-5">
              <div className="flex items-baseline justify-between gap-4"><span className="text-3xl transition group-hover:text-(--br)" style={I}>{n}</span><span className="text-xs uppercase tracking-[0.2em] text-(--co)">{c}</span></div>
              <p className="mt-1 text-sm text-(--pe)/70">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="hours" className="bg-(--la) px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-2">
          <div className="relative mx-auto h-36 w-72" aria-label="Sun position today">
            <svg viewBox="0 0 200 100" className="absolute inset-0"><path d="M5 100 A95 95 0 0 1 195 100" fill="none" stroke="#D4A657" strokeDasharray="4 4" /></svg>
            <div className="absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--co) shadow-[0_0_30px_#E8735A]" style={{ left: `${2.5 + sunP * 95}%`, top: `${100 - Math.sin(sunP * Math.PI) * 95}%` }} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-(--br)">Local time {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            <p className="mt-3 text-4xl" style={I}>{h >= 17 && h < 20 ? 'Golden hour — now.' : h >= 20 || h < 2 ? 'Open until 2am.' : 'Doors open at 5pm.'}</p>
            <p className="mt-3 text-sm">Tuesday–Sunday · Walk-ins welcome · Smart dress</p>
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 text-center md:px-10"><div className="mx-auto mb-6 h-7 max-w-xs" style={pattern} aria-hidden /><p className="text-2xl tracking-[0.2em]" style={I}>HALCYON</p><p className="mt-2 text-xs uppercase tracking-[0.3em] text-(--pe)/60">31st floor · The Meridian Tower</p></footer>
    </div>
  )
}
