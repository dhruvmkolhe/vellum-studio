import { useState } from 'react'
import { tokens } from '../lib/tokens'

const rooms = {
  Living: { d: 'Double-height living room with a floating walnut ceiling and floor-to-ceiling glass facing the canyon.', path: 'M10 10 H120 V90 H10 Z' },
  Kitchen: { d: 'Original 1958 galley kitchen restored with teal enamel and brass pulls.', path: 'M120 10 H190 V55 H120 Z' },
  Bedroom: { d: 'Main bedroom opening onto a private courtyard with a single olive tree.', path: 'M120 55 H190 V90 H120 Z' },
  Studio: { d: 'Detached studio with clerestory windows and built-in drafting desk.', path: 'M10 90 H80 V130 H10 Z' },
}
type R = keyof typeof rooms

export default function Modernist() {
  const [room, setRoom] = useState<R>('Living')
  const [slot, setSlot] = useState<string | null>(null)
  return (
    <div style={{ ...tokens({ bg: '#F1E9DA', es: '#2E2A24', mu: '#D9A23B', te: '#2D6E6A', wa: '#6B4430' }), fontFamily: "'Jost', sans-serif" }} className="min-h-screen bg-(--bg) text-(--es)">
      <nav className="flex items-center justify-between border-b-4 border-(--es) px-5 py-4 md:px-10">
        <a href="#top" className="text-xl font-medium tracking-wide">CASE No. 22</a>
        <div className="flex gap-6 text-sm uppercase tracking-[0.2em]">{['Plan', 'Tour', 'Visit'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--te)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative overflow-hidden">
        <div className="grid md:grid-cols-[1.1fr_1fr]">
          <div className="relative px-5 py-16 md:px-10 md:py-24">
            <svg viewBox="0 0 100 100" className="absolute right-10 top-10 h-20 w-20 animate-[spin_30s_linear_infinite] text-(--mu)" aria-hidden>{Array.from({ length: 12 }).map((_, i) => <line key={i} x1="50" y1="50" x2={50 + Math.cos((i * Math.PI) / 6) * 48} y2={50 + Math.sin((i * Math.PI) / 6) * 48} stroke="currentColor" strokeWidth="3" />)}<circle cx="50" cy="50" r="8" fill="#2D6E6A" /></svg>
            <p className="text-sm uppercase tracking-[0.3em] text-(--wa)">Palm Springs · 1958 · Restored 2026</p>
            <h1 className="mt-6 text-6xl font-light leading-[0.95] md:text-8xl">A house<br />built for<br /><span className="font-bold text-(--te)">the sun.</span></h1>
          </div>
          <img src="/img/villa.jpg" alt="Mid-century house with pool at dusk" loading="lazy" className="h-full min-h-[320px] w-full object-cover" />
        </div>
        <div className="grid grid-cols-3">
          <div className="h-5 bg-(--mu)" /><div className="h-5 bg-(--te)" /><div className="h-5 bg-(--wa)" />
        </div>
      </header>

      <section id="plan" className="grid gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div>
          <h2 className="text-4xl font-light">The plan</h2>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-(--wa)">2,400 sq ft · select a room</p>
          <svg viewBox="0 0 200 140" className="mt-8 w-full max-w-lg" role="group" aria-label="Floor plan">
            {(Object.keys(rooms) as R[]).map((r) => (
              <g key={r} onClick={() => setRoom(r)} className="cursor-pointer" role="button" tabIndex={0} aria-label={r} aria-pressed={room === r} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setRoom(r)}>
                <path d={rooms[r].path} fill={room === r ? '#D9A23B' : '#F1E9DA'} stroke="#2E2A24" strokeWidth="2" className="transition-colors" />
              </g>
            ))}
            {(Object.keys(rooms) as R[]).map((r) => { const m = rooms[r].path.match(/M(\d+) (\d+) H(\d+) V(\d+)/)!; return <text key={r} x={(+m[1] + +m[3]) / 2} y={(+m[2] + +m[4]) / 2 + 3} textAnchor="middle" fontSize="8" fill="#2E2A24" pointerEvents="none">{r.toUpperCase()}</text> })}
          </svg>
        </div>
        <div key={room} className="self-center animate-[rise_.5s_ease] rounded-[28px] bg-(--te) p-10 text-(--bg)">
          <p className="text-sm uppercase tracking-[0.3em] text-(--mu)">{room}</p>
          <p className="mt-4 text-2xl font-light leading-snug">{rooms[room].d}</p>
        </div>
      </section>

      <section id="tour" className="bg-(--es) py-20 text-(--bg)">
        <h2 className="px-5 text-4xl font-light md:px-10">The tour</h2>
        <div className="mt-10 flex snap-x gap-6 overflow-x-auto px-5 pb-4 md:px-10">
          {[['/img/interior.jpg', 'Lounge'], ['/img/arch.jpg', 'Breezeblock façade'], ['/img/villa.jpg', 'Pool terrace'], ['/img/hotel.jpg', 'Entry hall']].map(([src, t], i) => (
            <figure key={t} className="w-[75vw] shrink-0 snap-start md:w-[420px]">
              <img src={src} alt={t} loading="lazy" className="aspect-[4/3] w-full rounded-[24px] object-cover sepia-[.2]" />
              <figcaption className="mt-3 flex justify-between text-sm uppercase tracking-[0.2em]"><span>{t}</span><span className="text-(--mu)">0{i + 1}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="visit" className="px-5 py-20 md:px-10">
        <h2 className="text-4xl font-light">Book a viewing</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {['Sat 10:00', 'Sat 14:00', 'Sun 11:00', 'Sun 16:00'].map((s) => <button key={s} onClick={() => setSlot(s)} aria-pressed={slot === s} className={`rounded-full border-2 border-(--es) px-6 py-3 text-sm uppercase tracking-[0.15em] transition ${slot === s ? 'bg-(--mu)' : 'hover:bg-(--es) hover:text-(--bg)'}`}>{s}</button>)}
        </div>
        {slot && <p className="mt-6 text-lg" role="status">{slot} selected. <span className="text-(--wa)">This is a design demonstration — no booking was made.</span></p>}
      </section>

      <footer className="flex justify-between border-t-4 border-(--es) px-5 py-6 text-sm uppercase tracking-[0.2em] md:px-10"><span>Case No. 22</span><span className="text-(--wa)">Offered by private treaty</span></footer>
    </div>
  )
}
