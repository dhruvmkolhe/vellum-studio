import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const rooms = {
  1: { t: 'Room 1 — Stillness', works: [['/img/museum.jpg', 'Blue Field I', 'Anonymous, 2019', 'Oil on linen, 180 × 140 cm']] },
  2: { t: 'Room 2 — Vessels', works: [['/img/ceramics.jpg', 'Three Bowls', 'Kiyoshi Mori, 2021', 'Wood-fired stoneware']] },
  3: { t: 'Room 3 — Faces', works: [['/img/sculpture.jpg', 'Two Heads', 'Roman, 2nd century', 'Marble']] },
  4: { t: 'Room 4 — Interiors', works: [['/img/interior.jpg', 'Afternoon Room', 'L. Sand, 2020', 'Archival pigment print']] },
} as const
type R = keyof typeof rooms
const slots = [['10:00', 4], ['11:30', 12], ['13:00', 0], ['14:30', 20], ['16:00', 7]] as const

export default function MuseumGallery() {
  const [room, setRoom] = useState<R>(1)
  const [detail, setDetail] = useState(false)
  const [slot, setSlot] = useState<string | null>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setDetail(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  const G = { fontFamily: "'EB Garamond', serif" }
  const w = rooms[room].works[0]
  return (
    <div style={{ ...tokens({ bg: '#FBFBF8', ink: '#151515', br: '#A33B20', cg: '#7A7A75', ra: '#D6D3CC' }), fontFamily: "'Public Sans', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <nav className="flex items-baseline justify-between px-6 py-6 text-sm md:px-16">
        <a href="#top" className="text-xl" style={G}>The Museum of Quiet Things</a>
        <div className="flex gap-6 font-light">{['Exhibition', 'Visit'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--br)">{l}</a>)}</div>
      </nav>

      <header id="top" className="grid gap-10 px-6 py-20 md:grid-cols-12 md:px-16 md:py-32">
        <p className="text-xs font-light uppercase tracking-[0.2em] text-(--br) md:col-span-2">Now showing<br />until 14 June</p>
        <h1 className="text-5xl leading-[1.05] md:col-span-8 md:text-7xl" style={G}>An exhibition of <em>almost nothing</em>, given the room it deserves.</h1>
      </header>

      <section id="exhibition" className="grid gap-12 border-t border-(--ra) px-6 py-16 md:grid-cols-12 md:px-16">
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-(--cg)">Plan — Level 1</p>
          <svg viewBox="0 0 120 100" className="mt-4 w-full max-w-[240px]" role="group" aria-label="Gallery plan">
            {([[1, 5, 5, 55, 45], [2, 60, 5, 55, 45], [3, 5, 50, 55, 45], [4, 60, 50, 55, 45]] as const).map(([n, x, y, ww, hh]) => (
              <g key={n} role="button" tabIndex={0} aria-label={`Room ${n}`} aria-pressed={room === n} onClick={() => setRoom(n)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setRoom(n)} className="cursor-pointer">
                <rect x={x} y={y} width={ww} height={hh} fill={room === n ? '#A33B20' : '#FBFBF8'} stroke="#151515" strokeWidth="1" className="transition-colors" />
                <text x={x + ww / 2} y={y + hh / 2 + 4} textAnchor="middle" fontSize="11" fill={room === n ? '#fff' : '#151515'} fontFamily="EB Garamond">{n}</text>
              </g>
            ))}
          </svg>
          <p className="mt-4 text-sm font-light text-(--cg)">Select a room on the plan.</p>
        </div>
        <div key={room} className="animate-[fade-in_.8s_ease] md:col-span-6">
          <button onClick={() => setDetail(true)} className="group block w-full bg-[#F1F0EC] p-10 md:p-16" aria-label={`View ${w[1]} in detail`}>
            <img src={w[0]} alt={w[1]} loading="lazy" className="mx-auto max-h-[420px] object-contain shadow-[0_20px_40px_rgba(0,0,0,.12)] transition duration-700 group-hover:scale-[1.02]" />
          </button>
        </div>
        <aside className="self-end text-sm md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-(--br)">{rooms[room].t}</p>
          <p className="mt-4 text-2xl italic" style={G}>{w[1]}</p>
          <p className="mt-1 font-light">{w[2]}</p>
          <p className="font-light text-(--cg)">{w[3]}</p>
          <p className="mt-4 font-light text-(--cg)">Cat. no. {String(room).padStart(3, '0')}</p>
        </aside>
      </section>

      <section id="visit" className="grid gap-10 border-t border-(--ra) px-6 py-16 md:grid-cols-12 md:px-16">
        <div className="md:col-span-4"><h2 className="text-4xl" style={G}>Visit</h2><p className="mt-4 font-light leading-relaxed">Tuesday–Sunday, 10:00–18:00. Timed entry keeps the rooms quiet. Free for under-18s.</p></div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="text-xs uppercase tracking-[0.2em] text-(--cg)">Choose an entry time — today</p>
          <ul className="mt-4 divide-y divide-(--ra) border-y border-(--ra)">
            {slots.map(([t, left]) => (
              <li key={t}><button disabled={left === 0} onClick={() => setSlot(t)} aria-pressed={slot === t} className={`flex w-full items-center justify-between py-4 text-left transition disabled:cursor-not-allowed disabled:text-(--cg) ${slot === t ? 'pl-3 text-(--br)' : 'hover:pl-2'}`}><span className="text-2xl" style={G}>{t}</span><span className="text-sm font-light">{left === 0 ? 'Sold out' : `${left} places`}</span></button></li>
            ))}
          </ul>
          {slot && <p className="mt-4 text-sm font-light" role="status">Entry at {slot} selected. Design demonstration — no ticket issued.</p>}
        </div>
      </section>

      <footer className="flex justify-between border-t border-(--ra) px-6 py-8 text-xs font-light text-(--cg) md:px-16"><span>The Museum of Quiet Things</span><span>Free entry to the garden</span></footer>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--bg)/97 p-6" role="dialog" aria-modal="true" aria-label={w[1]} onClick={() => setDetail(false)}>
          <img src={w[0]} alt={w[1]} className="max-h-[80vh] max-w-full object-contain" />
          <button onClick={() => setDetail(false)} className="absolute right-6 top-6 text-sm underline" autoFocus>Close (Esc)</button>
          <p className="absolute bottom-6 left-6 text-lg italic" style={G}>{w[1]} — {w[2]}</p>
        </div>
      )}
    </div>
  )
}
