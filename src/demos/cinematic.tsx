import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const chapters = [
  { n: 'I', t: 'The Departure', img: '/img/landscape.jpg', d: 'A cartographer leaves the city with an unfinished map and a car that shouldn’t make it past the border.' },
  { n: 'II', t: 'The Road', img: '/img/car.jpg', d: 'Eight hundred kilometres of night driving, petrol stations and strangers who know where she’s going.' },
  { n: 'III', t: 'The Town', img: '/img/neon.jpg', d: 'A town that appears on no map, lit only by signs for businesses that closed decades ago.' },
  { n: 'IV', t: 'The North', img: '/img/arch.jpg', d: 'At the edge of the map, the only thing left to chart is herself.' },
]
const cities = { London: ['12 Mar · Curzon Soho', '14 Mar · BFI Southbank'], Berlin: ['20 Mar · Delphi Lux', '22 Mar · Babylon'], 'New York': ['2 Apr · Film Forum', '5 Apr · Metrograph'] }
type City = keyof typeof cities

export default function Cinematic() {
  const [ch, setCh] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [prog, setProg] = useState(0)
  const [city, setCity] = useState<City>('London')
  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setProg((p) => { const n = p + 1; if (n >= 100) { setPlaying(false); return 0 } setCh(Math.floor(n / 25)); return n }), 100)
    return () => clearInterval(t)
  }, [playing])
  const B = { fontFamily: "'Bebas Neue', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#050505', sc: '#EAE6DF', am: '#E0A84F', tg: '#2F5D62' }), fontFamily: "'Libre Franklin', sans-serif" }} className="min-h-screen bg-(--bg) text-(--sc)">
      <svg className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-[.08] mix-blend-overlay" aria-hidden><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#grain)" /></svg>
      <nav className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 text-xs uppercase tracking-[0.3em] mix-blend-difference md:px-10">
        <a href="#top" style={B} className="text-xl tracking-[0.2em]">Northbound</a>
        <div className="flex gap-6"><a href="#chapters">Story</a><a href="#screenings">Screenings</a></div>
      </nav>

      <header id="top" className="relative flex h-screen flex-col">
        <div className="h-[12vh] bg-black" />
        <div className="relative flex-1 overflow-hidden">
          {chapters.map((c, i) => <img key={c.n} src={c.img} alt="" loading={i ? 'lazy' : 'eager'} className={`absolute inset-0 h-full w-full scale-105 object-cover transition-all duration-[1500ms] ${ch === i ? 'scale-100 opacity-100' : 'opacity-0'}`} style={{ filter: 'contrast(1.15) saturate(.7) sepia(.2) hue-rotate(-8deg)' }} />)}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-(--tg)/30" />
          <div className="absolute bottom-8 left-5 right-5 md:left-10">
            <p className="text-xs uppercase tracking-[0.5em] text-(--am)">A film by Ines Halvorsen</p>
            <h1 className="mt-2 text-[22vw] leading-[0.8] md:text-[14vw]" style={B}>Northbound</h1>
            <div className="mt-4 flex items-center gap-4">
              <button onClick={() => setPlaying(!playing)} className="flex items-center gap-3 border border-(--sc)/50 px-5 py-3 text-xs uppercase tracking-[0.3em] transition hover:bg-(--sc) hover:text-black">{playing ? '❚❚ Pause' : '▶ Play teaser sequence'}</button>
              <div className="hidden h-px flex-1 bg-white/20 md:block"><div className="h-px bg-(--am)" style={{ width: `${prog}%` }} /></div>
            </div>
          </div>
        </div>
        <div className="h-[12vh] bg-black" />
      </header>

      <section id="chapters" className="px-5 py-24 md:px-10">
        <div className="flex gap-2" role="tablist">{chapters.map((c, i) => <button key={c.n} role="tab" aria-selected={ch === i} onClick={() => { setPlaying(false); setCh(i) }} className={`flex-1 border-t-2 pt-3 text-left text-xs uppercase tracking-[0.3em] transition ${ch === i ? 'border-(--am) text-(--am)' : 'border-white/20 text-white/50 hover:text-white'}`}>Chapter {c.n}</button>)}</div>
        <div key={ch} className="mt-12 grid animate-[fade-in_1s_ease] gap-10 md:grid-cols-2">
          <h2 className="text-7xl leading-[0.85] md:text-9xl" style={B}>{chapters[ch].t}</h2>
          <p className="self-end text-xl font-light leading-relaxed text-white/80">{chapters[ch].d}</p>
        </div>
      </section>

      <section className="grid gap-px bg-white/10 md:grid-cols-3">
        {[['Directed by', 'Ines Halvorsen'], ['Starring', 'Maja Lind · Tomas Berg'], ['Running time', '118 minutes']].map(([k, v]) => <div key={k} className="bg-(--bg) p-8 text-center"><p className="text-[10px] uppercase tracking-[0.4em] text-white/50">{k}</p><p className="mt-2 text-3xl" style={B}>{v}</p></div>)}
      </section>

      <section id="screenings" className="px-5 py-24 md:px-10">
        <h2 className="text-6xl" style={B}>In cinemas this spring</h2>
        <div className="mt-8 flex flex-wrap gap-6 border-b border-white/15">{(Object.keys(cities) as City[]).map((c) => <button key={c} onClick={() => setCity(c)} aria-pressed={city === c} className={`-mb-px border-b-2 pb-3 text-2xl tracking-wider ${city === c ? 'border-(--am) text-(--am)' : 'border-transparent text-white/50'}`} style={B}>{c}</button>)}</div>
        <ul className="mt-6">{cities[city].map((s) => <li key={s} className="flex items-center justify-between border-b border-white/10 py-5 text-lg font-light"><span>{s}</span><span className="text-xs uppercase tracking-[0.3em] text-(--am)">Q&amp;A with director</span></li>)}</ul>
      </section>

      <footer className="px-5 pb-16 pt-10 text-center text-[10px] uppercase leading-loose tracking-[0.35em] text-white/50 md:px-10">
        <p>Halvorsen Films presents a Northbound production</p>
        <p>Music by Erik Sol · Cinematography by Ana Ruiz · Edited by J. Okoro</p>
      </footer>
    </div>
  )
}
