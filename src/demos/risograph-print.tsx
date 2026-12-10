import { useState } from 'react'
import { tokens } from '../lib/tokens'

const inks = { 'Pink + Blue': ['#FF48B0', '#0078BF'], 'Yellow + Teal': ['#FFE800', '#00838A'], 'Orange + Purple': ['#FF6C2F', '#765BA7'] }
type I = keyof typeof inks
const exhibitors = [['Hole Punch Press', 'Zines', 'A1'], ['Moth Editions', 'Artist books', 'A4'], ['Two Colour Club', 'Posters', 'B2'], ['Grain & Gutter', 'Comics', 'B6'], ['Spot UV Collective', 'Prints', 'C3']]
const workshops = [['Intro to Riso', 'Sat 11:00'], ['Bookbinding Basics', 'Sat 14:00'], ['Zine in an Hour', 'Sun 12:00']]

export default function RisographPrint() {
  const [shift, setShift] = useState(6)
  const [ink, setInk] = useState<I>('Pink + Blue')
  const [booked, setBooked] = useState<string[]>([])
  const [a, b] = inks[ink]
  const R = { fontFamily: "'Rubik', sans-serif" }
  const halftone = (c: string) => ({ backgroundImage: `radial-gradient(${c} 30%, transparent 32%)`, backgroundSize: '8px 8px' })
  return (
    <div style={{ ...tokens({ bg: '#F6F2E8', k: '#1A1A1A', a, b }), fontFamily: "'Overpass Mono', monospace" }} className="min-h-screen bg-(--bg) text-(--k)">
      <div className="pointer-events-none fixed inset-0 opacity-25 mix-blend-multiply" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='1.2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")" }} aria-hidden />
      <nav className="relative flex items-center justify-between px-5 py-4 text-sm md:px-10">
        <a href="#top" className="text-2xl font-black" style={R}>INKWELL</a>
        <div className="flex gap-4">{['Exhibitors', 'Workshops'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="underline decoration-(--a) decoration-2 underline-offset-4 hover:bg-(--a)/30">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative grid gap-8 px-5 pb-16 pt-6 md:grid-cols-[1.3fr_1fr] md:px-10">
        <div className="relative">
          <h1 className="relative text-[22vw] font-black uppercase leading-[0.8] md:text-[13vw]" style={R}>
            <span className="absolute inset-0 mix-blend-multiply" style={{ color: b, transform: `translate(${shift}px, ${shift * 0.6}px)` }} aria-hidden>Print<br />Fair</span>
            <span className="relative mix-blend-multiply" style={{ color: a }}>Print<br />Fair</span>
          </h1>
          <label className="mt-6 block max-w-xs text-xs uppercase">Registration shift: {shift}px<input type="range" min={0} max={24} value={shift} onChange={(e) => setShift(+e.target.value)} className="mt-2 block w-full accent-(--a)" /></label>
        </div>
        <div className="relative flex flex-col justify-between gap-6">
          <div className="relative h-56">
            <div className="absolute left-[5%] top-[5%] h-44 w-44 rounded-full mix-blend-multiply" style={halftone(a)} />
            <div className="absolute left-[30%] top-[20%] h-44 w-44 rounded-full mix-blend-multiply transition-transform" style={{ ...halftone(b), transform: `translate(${shift / 2}px, 0)` }} />
          </div>
          <div>
            <p className="text-lg">An independent print fair. 60 tables of zines, posters and artist books, all printed by hand.</p>
            <p className="mt-3 inline-block bg-(--a) px-2 py-1 text-sm font-semibold mix-blend-multiply">14–15 March · The Old Bus Depot</p>
          </div>
        </div>
      </header>

      <section className="relative border-y-2 border-(--k) px-5 py-6 md:px-10">
        <p className="text-xs uppercase">Swap the ink drums</p>
        <div className="mt-3 flex flex-wrap gap-3">{(Object.keys(inks) as I[]).map((k) => <button key={k} onClick={() => setInk(k)} aria-pressed={ink === k} className={`flex items-center gap-2 border-2 border-(--k) px-3 py-2 text-sm ${ink === k ? 'bg-(--k) text-(--bg)' : 'hover:bg-white'}`}><span className="flex"><span className="h-4 w-4 rounded-full mix-blend-multiply" style={{ background: inks[k][0] }} /><span className="-ml-1.5 h-4 w-4 rounded-full mix-blend-multiply" style={{ background: inks[k][1] }} /></span>{k}</button>)}</div>
      </section>

      <section id="exhibitors" className="relative px-5 py-16 md:px-10">
        <h2 className="text-5xl font-black uppercase mix-blend-multiply" style={{ ...R, color: b }}>Exhibitors</h2>
        <table className="mt-8 w-full text-left text-sm">
          <thead className="border-b-2 border-(--k) text-xs uppercase"><tr><th className="py-2">Name</th><th>Makes</th><th className="text-right">Table</th></tr></thead>
          <tbody>{exhibitors.map(([n, m, t]) => <tr key={n} className="border-b border-dashed border-(--k)/40 transition hover:bg-(--a)/25"><td className="py-3 font-semibold">{n}</td><td>{m}</td><td className="text-right">{t}</td></tr>)}</tbody>
        </table>
      </section>

      <section id="workshops" className="relative grid gap-4 px-5 pb-16 md:grid-cols-3 md:px-10">
        {workshops.map(([t, d], i) => {
          const on = booked.includes(t)
          return (
            <div key={t} className="relative overflow-hidden border-2 border-(--k) p-6">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full mix-blend-multiply" style={{ background: i % 2 ? b : a, opacity: 0.8 }} />
              <p className="relative text-xs uppercase">{d}</p>
              <p className="relative mt-6 text-2xl font-black" style={R}>{t}</p>
              <button onClick={() => setBooked(on ? booked.filter((x) => x !== t) : [...booked, t])} aria-pressed={on} className={`relative mt-6 border-2 border-(--k) px-4 py-2 text-sm ${on ? 'bg-(--k) text-(--bg)' : 'hover:bg-white'}`}>{on ? 'Place held ✓' : 'Hold a place'}</button>
            </div>
          )
        })}
        {booked.length > 0 && <p className="text-sm md:col-span-3" role="status">{booked.length} workshop{booked.length > 1 ? 's' : ''} held in this demo — nothing was booked.</p>}
      </section>

      <footer className="relative bg-(--k) px-5 py-8 text-(--bg) md:px-10"><p className="text-3xl font-black" style={{ ...R, color: a }}>INKWELL</p><p className="mt-1 text-xs">Printed in two colours on recycled stock. Misregistration is a feature.</p></footer>
    </div>
  )
}
