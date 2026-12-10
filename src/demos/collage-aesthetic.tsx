import { useRef, useState, type PointerEvent } from 'react'
import { tokens } from '../lib/tokens'

type Piece = { id: number; x: number; y: number; r: number; kind: 'img' | 'paper' | 'note'; src?: string; c?: string; text?: string }
const start: Piece[] = [
  { id: 1, x: 6, y: 10, r: -6, kind: 'img', src: '/img/portrait.jpg' },
  { id: 2, x: 52, y: 6, r: 5, kind: 'img', src: '/img/neon.jpg' },
  { id: 3, x: 30, y: 46, r: -3, kind: 'paper', c: '#E63B2E', text: 'LIVE MUSIC' },
  { id: 4, x: 66, y: 52, r: 8, kind: 'note', text: 'bring a zine,\ntake a zine' },
  { id: 5, x: 10, y: 62, r: 4, kind: 'paper', c: '#2A4D9B', text: 'FRI 9PM' },
]
const word = 'PAPER MOON'
const cuts = ['#E63B2E', '#1E1E1E', '#fff', '#2A4D9B', '#C49A6C']

export default function CollageAesthetic() {
  const [pieces, setPieces] = useState(start)
  const [top, setTop] = useState(0)
  const [draggingId, setDraggingId] = useState<number | null>(null)
  const [rsvp, setRsvp] = useState(false)
  const area = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; ox: number; oy: number } | null>(null)
  const down = (e: PointerEvent, p: Piece) => {
    const r = area.current!.getBoundingClientRect()
    drag.current = { id: p.id, ox: e.clientX - r.left - (p.x / 100) * r.width, oy: e.clientY - r.top - (p.y / 100) * r.height }
    setDraggingId(p.id)
    setTop(p.id); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!drag.current) return
    const r = area.current!.getBoundingClientRect()
    const { id, ox, oy } = drag.current
    setPieces((ps) => ps.map((p) => (p.id === id ? { ...p, x: Math.max(-5, Math.min(80, ((e.clientX - r.left - ox) / r.width) * 100)), y: Math.max(-5, Math.min(80, ((e.clientY - r.top - oy) / r.height) * 100)) } : p)))
  }
  const shuffle = () => setPieces(pieces.map((p) => ({ ...p, x: Math.random() * 65, y: Math.random() * 65, r: Math.random() * 20 - 10 })))
  const M = { fontFamily: "'Permanent Marker', cursive" }
  return (
    <div style={{ ...tokens({ bg: '#EFE6D2', ink: '#1E1E1E', red: '#E63B2E', blue: '#2A4D9B', kr: '#C49A6C' }), fontFamily: "'Special Elite', monospace" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <div className="pointer-events-none fixed inset-0 opacity-30 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(#1E1E1E 0.5px, transparent 0.6px)', backgroundSize: '4px 4px' }} aria-hidden />
      <nav className="relative flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="-rotate-2 bg-(--ink) px-3 py-1 text-xl text-(--bg)" style={M}>PM.</a>
        <div className="flex gap-4">{['Flyer', 'Issues'].map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className={`px-2 py-1 ${i ? 'rotate-2 bg-(--kr)' : '-rotate-1 bg-white'} hover:bg-(--red) hover:text-white`}>{l}</a>)}</div>
      </nav>

      <header id="top" className="relative px-5 md:px-10">
        <h1 className="flex flex-wrap gap-1 py-6" aria-label={word}>
          {word.split('').map((c, i) => c === ' ' ? <span key={i} className="w-6" /> : (
            <span key={i} aria-hidden className="inline-block px-2 text-5xl md:text-8xl" style={{ background: cuts[i % 5], color: cuts[i % 5] === '#fff' || cuts[i % 5] === '#C49A6C' ? '#1E1E1E' : '#fff', transform: `rotate(${((i * 37) % 14) - 7}deg)`, fontFamily: i % 2 ? "'Permanent Marker'" : "'Special Elite'" }}>{c}</span>
          ))}
        </h1>
        <div className="flex flex-wrap items-center gap-4">
          <p className="max-w-md">a zine &amp; music night. cut, paste, play loud. drag the pieces below to make your own flyer.</p>
          <button onClick={shuffle} className="rotate-1 border-2 border-(--ink) bg-white px-4 py-2 shadow-[4px_4px_0_#1E1E1E] active:translate-y-1 active:shadow-none" style={M}>shuffle!</button>
        </div>
      </header>

      <section id="flyer" ref={area} onPointerMove={move} onPointerUp={() => { drag.current = null; setDraggingId(null) }} className="relative mx-5 mt-8 h-[560px] touch-none overflow-hidden border-2 border-dashed border-(--ink)/40 md:mx-10" aria-label="Draggable collage">
        {pieces.map((p) => (
          <div key={p.id} onPointerDown={(e) => down(e, p)} data-interactive className="absolute cursor-grab select-none active:cursor-grabbing" style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.r}deg)`, zIndex: top === p.id ? 10 : 1, transition: draggingId === p.id ? 'none' : 'left .5s, top .5s, transform .5s' }}>
            <span className="absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-4deg] bg-[#f5e9a8]/80" />
            {p.kind === 'img' && <img src={p.src} alt="" draggable={false} className="pointer-events-none h-44 w-36 border-8 border-white object-cover grayscale contrast-150 md:h-64 md:w-52" />}
            {p.kind === 'paper' && <span className="block px-5 py-3 text-3xl text-white md:text-5xl" style={{ background: p.c, ...M, clipPath: 'polygon(2% 0, 100% 4%, 97% 100%, 0 95%)' }}>{p.text}</span>}
            {p.kind === 'note' && <span className="block w-40 whitespace-pre-line bg-white p-4 text-lg shadow-md" style={{ backgroundImage: 'repeating-linear-gradient(#fff 0 22px, #cfe0ff 22px 23px)' }}>{p.text}</span>}
          </div>
        ))}
      </section>

      <section id="issues" className="grid gap-6 px-5 py-16 md:grid-cols-3 md:px-10">
        {['Issue 07 — Noise', 'Issue 08 — Night Bus', 'Issue 09 — Basements'].map((t, i) => (
          <div key={t} className="bg-white p-5 shadow-[6px_6px_0_#1E1E1E] transition hover:rotate-0" style={{ transform: `rotate(${[-2, 1.5, -1][i]}deg)` }}>
            <div className="aspect-[3/4] bg-cover bg-center grayscale contrast-125" style={{ backgroundImage: `url(${['/img/coffee.jpg', '/img/car.jpg', '/img/factory.jpg'][i]})` }} />
            <p className="mt-3 text-xl" style={M}>{t}</p>
          </div>
        ))}
      </section>

      <footer className="bg-(--ink) px-5 py-10 text-(--bg) md:px-10">
        <button onClick={() => setRsvp(!rsvp)} aria-pressed={rsvp} className="-rotate-2 bg-(--red) px-6 py-3 text-2xl text-white" style={M}>{rsvp ? 'see u there ✓' : 'I’m coming!'}</button>
        <p className="mt-6 text-sm">Paper Moon · the basement under the record shop · every first friday</p>
      </footer>
    </div>
  )
}
