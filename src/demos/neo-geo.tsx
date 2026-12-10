import { useState } from 'react'
import { tokens } from '../lib/tokens'

const COLORS = ['#FF5A5F', '#2D5BFF', '#FFD60A', '#4CE0B3', '#F4F1E8', '#101820']
const SHAPES = ['circle', 'quarter', 'tri', 'half', 'square'] as const
type Tile = { s: (typeof SHAPES)[number]; c: string; b: string; r: number }
const rand = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]
const make = (): Tile[] => Array.from({ length: 24 }, () => { const c = rand(COLORS); let b = rand(COLORS); while (b === c) b = rand(COLORS); return { s: rand(SHAPES), c, b, r: rand([0, 90, 180, 270]) } })
const initial: Tile[] = Array.from({ length: 24 }, (_, i) => ({ s: SHAPES[i % 5], c: COLORS[i % 4], b: COLORS[(i + 2) % 6] === COLORS[i % 4] ? '#101820' : COLORS[(i + 2) % 6], r: (i * 90) % 360 }))

const lineup = {
  Fri: [['Hexagon Club', 'Main Stage', '22:00'], ['Isoline', 'Dome', '20:30'], ['Vertex', 'Garden', '18:00']],
  Sat: [['Parallelogram', 'Main Stage', '23:00'], ['Tessera', 'Dome', '21:00'], ['Rhombus Trio', 'Garden', '17:30']],
  Sun: [['Golden Ratio', 'Main Stage', '21:00'], ['Octa', 'Dome', '19:00'], ['Apex Choir', 'Garden', '15:00']],
}
type Day = keyof typeof lineup

function Shape({ t }: { t: Tile }) {
  const clip = t.s === 'tri' ? 'polygon(0 0, 100% 100%, 0 100%)' : undefined
  const radius = t.s === 'circle' ? '50%' : t.s === 'quarter' ? '0 0 0 100%' : t.s === 'half' ? '100% 100% 0 0 / 100% 100% 0 0' : '0'
  const size = t.s === 'square' ? 'inset-[22%]' : t.s === 'half' ? 'inset-x-0 bottom-0 top-1/2' : 'inset-0'
  return <div className={`absolute ${size}`} style={{ background: t.c, borderRadius: radius, clipPath: clip }} />
}

export default function NeoGeo() {
  const [tiles, setTiles] = useState<Tile[]>(initial)
  const [day, setDay] = useState<Day>('Fri')
  const rotate = (i: number) => setTiles(tiles.map((t, k) => (k === i ? { ...t, r: t.r + 90 } : t)))
  return (
    <div style={{ ...tokens({ ink: '#101820', ch: '#F4F1E8', co: '#FF5A5F', cb: '#2D5BFF', le: '#FFD60A', mi: '#4CE0B3' }), fontFamily: "'Lexend', sans-serif" }} className="min-h-screen bg-(--ink) text-(--ch)">
      <nav className="flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-black"><span className="h-6 w-6 rounded-[0_0_0_100%] bg-(--co)" />POLYGON</a>
        <div className="flex gap-1">{['Line-up', 'Tickets'].map((l, i) => <a key={l} href={`#${['lineup', 'tickets'][i]}`} className={`px-4 py-2 text-sm font-bold text-(--ink) ${i ? 'bg-(--le)' : 'bg-(--mi)'}`}>{l}</a>)}</div>
      </nav>

      <header id="top" className="grid gap-6 px-5 pb-10 md:grid-cols-2 md:px-10">
        <div className="flex flex-col justify-between py-6">
          <div>
            <p className="font-light tracking-[0.3em] text-(--mi)">12–14 JUNE · ROTTERDAM</p>
            <h1 className="mt-4 text-6xl font-black leading-[0.9] md:text-8xl">A festival of sound &amp; shape.</h1>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setTiles(make())} className="bg-(--co) px-6 py-3 font-bold text-(--ink) transition hover:bg-(--le)">↻ Regenerate pattern</button>
            <span className="self-center text-sm font-light text-(--ch)/60">or click any tile to rotate it</span>
          </div>
        </div>
        <div className="grid grid-cols-6 gap-0" aria-label="Generative tile pattern">
          {tiles.map((t, i) => (
            <button key={i} onClick={() => rotate(i)} aria-label={`Rotate tile ${i + 1}`} className="relative aspect-square overflow-hidden transition-transform duration-500 hover:z-10 hover:scale-110" style={{ background: t.b, transform: `rotate(${t.r}deg)` }}><Shape t={t} /></button>
          ))}
        </div>
      </header>

      <div className="flex h-10">{COLORS.slice(0, 4).map((c) => <div key={c} className="flex-1" style={{ background: c }} />)}</div>

      <section id="lineup" className="px-5 py-16 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-5xl font-black">Line-up</h2>
          <div className="flex" role="tablist">{(Object.keys(lineup) as Day[]).map((d, i) => <button key={d} role="tab" aria-selected={day === d} onClick={() => setDay(d)} className="px-6 py-3 font-bold transition" style={{ background: day === d ? COLORS[i] : 'transparent', color: day === d ? '#101820' : '#F4F1E8', border: `2px solid ${COLORS[i]}` }}>{d}</button>)}</div>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {lineup[day].map(([a, s, t], i) => (
            <li key={a} className="group relative animate-[rise_.5s_ease] overflow-hidden p-6 text-(--ink)" style={{ background: COLORS[(i + 1) % 4] }}>
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-(--ink)/10 transition-transform duration-700 group-hover:scale-150" />
              <p className="text-sm font-bold">{t} · {s}</p>
              <p className="mt-10 text-3xl font-black">{a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="tickets" className="grid md:grid-cols-3">
        {[['Day', '€65', '#FFD60A'], ['Weekend', '€149', '#4CE0B3'], ['Weekend + Camp', '€199', '#FF5A5F']].map(([n, p, c]) => (
          <a key={n} href="#top" className="group flex aspect-[4/3] flex-col justify-between p-8 text-(--ink)" style={{ background: c }}>
            <span className="text-lg font-bold">{n}</span>
            <span className="text-6xl font-black transition group-hover:translate-x-2">{p}</span>
          </a>
        ))}
      </section>

      <footer className="flex justify-between px-5 py-6 text-sm font-light md:px-10"><span className="font-black">POLYGON</span><span>Maassilo, Rotterdam</span></footer>
    </div>
  )
}
