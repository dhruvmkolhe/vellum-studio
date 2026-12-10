import { useState } from 'react'
import { tokens } from '../lib/tokens'

const floors: Record<number, [string, string]> = {
  14: ['The Rooftop', 'Pool, cabanas & cocktails till 3am'],
  12: ['Penthouse Suites', 'Six suites, each by a different designer'],
  8: ['The Library Bar', 'Ten thousand books, one very long bar'],
  4: ['Babel Supper Club', 'Jazz, oysters & a menu in seven languages'],
  1: ['Lobby & Flower Shop', 'Open 24 hours, like the city outside'],
}
const F = [14, 12, 8, 4, 1]

export default function MetropolitanMaximalist() {
  const [floor, setFloor] = useState(1)
  const R = { fontFamily: "'Rozha One', serif" }
  const stripes = 'repeating-linear-gradient(45deg,#FF2D87 0 14px,#F7B32B 14px 28px)'
  const check = 'repeating-conic-gradient(#0FA88B 0 25%, #FFF3E2 0 50%) 0 0/28px 28px'
  return (
    <div style={{ ...tokens({ bg: '#1A0F2E', cr: '#FFF3E2', mg: '#FF2D87', go: '#F7B32B', ja: '#0FA88B', ta: '#FF6B35' }), fontFamily: "'Oswald', sans-serif" }} className="min-h-screen overflow-hidden bg-(--bg) text-(--cr)">
      <div className="h-4" style={{ background: stripes }} />
      <nav className="flex items-center justify-between px-5 py-4 uppercase tracking-[0.2em] md:px-10">
        <a href="#rooms" className="text-sm hover:text-(--go)">Rooms</a>
        <a href="#top" className="text-4xl normal-case tracking-normal text-(--mg) drop-shadow-[0_0_14px_#FF2D87]" style={R}>Babel</a>
        <a href="#floors" className="text-sm hover:text-(--go)">Floors</a>
      </nav>

      <header id="top" className="relative grid gap-4 px-5 pb-16 md:grid-cols-12 md:px-10">
        <div className="relative z-10 md:col-span-7 md:pt-10">
          <p className="inline-block rotate-[-3deg] bg-(--go) px-3 py-1 text-sm uppercase text-(--bg)">Manhattan · Since tonight</p>
          <h1 className="mt-6 text-7xl leading-[0.85] md:text-[9rem]" style={R}>
            <span className="block">Hotel</span>
            <span className="block animate-[flicker_4s_linear_infinite] text-(--mg) drop-shadow-[0_0_24px_#FF2D87]">Babel</span>
            <span className="block text-(--ja)">&amp; Supper Club</span>
          </h1>
          <p className="mt-6 max-w-md text-lg font-light">One hundred rooms, fourteen floors and a rooftop that refuses to close. Louder than the city, warmer than home.</p>
        </div>
        <div className="relative h-[440px] md:col-span-5">
          <div className="absolute right-0 top-0 h-[70%] w-[70%] rotate-3 border-8 border-(--go) bg-cover bg-center" style={{ backgroundImage: 'url(/img/hotel.jpg)' }} />
          <div className="absolute bottom-0 left-0 h-[55%] w-[60%] -rotate-6 border-8 border-(--mg) bg-cover bg-center" style={{ backgroundImage: 'url(/img/neon.jpg)' }} />
          <div className="absolute bottom-8 right-6 h-28 w-28" style={{ background: check, borderRadius: '50%' }} />
          <div className="absolute left-[38%] top-[34%] flex h-28 w-28 animate-[spin_16s_linear_infinite] items-center justify-center rounded-full bg-(--ta) text-center text-xs uppercase leading-tight text-(--bg)">★ open late ★<br />rooftop<br />★ always ★</div>
        </div>
      </header>

      <div className="overflow-hidden border-y-4 border-(--go) bg-(--mg) py-3"><div className="flex w-max animate-[marquee_20s_linear_infinite] gap-10 whitespace-nowrap pr-10 text-2xl uppercase text-(--bg)">{Array.from({ length: 12 }).map((_, i) => <span key={i} className="shrink-0">Oysters ✦ Jazz ✦ Martinis ✦ Dancing ✦</span>)}</div></div>

      <section id="floors" className="grid gap-8 px-5 py-16 md:grid-cols-[auto_1fr] md:px-10">
        <div className="flex gap-3 md:flex-col" role="group" aria-label="Elevator">
          <p className="hidden text-sm uppercase tracking-[0.3em] text-(--go) md:block">Elevator</p>
          {F.map((f) => (
            <button key={f} onClick={() => setFloor(f)} aria-pressed={floor === f} aria-label={`Floor ${f}`} className={`flex h-14 w-14 items-center justify-center rounded-full border-4 text-xl transition ${floor === f ? 'border-(--go) bg-(--go) text-(--bg) shadow-[0_0_20px_#F7B32B]' : 'border-(--cr)/40 hover:border-(--go)'}`} style={R}>{f}</button>
          ))}
        </div>
        <div key={floor} className="relative animate-[rise_.6s_ease] overflow-hidden p-8 md:p-14" style={{ background: floor % 2 ? '#0FA88B' : '#FF6B35' }}>
          <div className="absolute -right-8 -top-8 h-40 w-40 opacity-50" style={{ background: stripes, borderRadius: '50%' }} />
          <p className="text-sm uppercase tracking-[0.3em] text-(--bg)">Floor {floor}</p>
          <p className="mt-4 text-6xl leading-none text-(--bg) md:text-8xl" style={R}>{floors[floor][0]}</p>
          <p className="mt-6 max-w-lg text-xl text-(--bg)">{floors[floor][1]}</p>
        </div>
      </section>

      <section id="rooms" className="grid md:grid-cols-3">
        {[['Petite', '$390', '#FF2D87'], ['Grand', '$640', '#F7B32B'], ['Babel Suite', '$1,800', '#0FA88B']].map(([n, p, c], i) => (
          <a key={n} href="#top" className="group relative flex aspect-square flex-col justify-end overflow-hidden p-8 text-(--bg)" style={{ background: c }}>
            <span className="absolute inset-0 opacity-20 transition group-hover:opacity-40" style={{ background: i === 1 ? check : stripes }} />
            <span className="relative text-5xl" style={R}>{n}</span>
            <span className="relative text-xl uppercase">from {p}</span>
          </a>
        ))}
      </section>

      <footer className="px-5 py-10 text-center md:px-10"><p className="text-5xl text-(--go)" style={R}>Babel</p><p className="mt-2 text-sm uppercase tracking-[0.3em]">212 Bowery · New York</p></footer>
      <div className="h-4" style={{ background: stripes }} />
    </div>
  )
}
