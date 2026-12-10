import { useState } from 'react'
import { tokens } from '../lib/tokens'

const layouts = [
  ['left-[5%] top-[8%] w-[45%]', 'right-[6%] top-[10%] w-[34%]', 'left-[30%] bottom-[6%] w-[40%]'],
  ['right-[8%] top-[6%] w-[40%]', 'left-[6%] bottom-[8%] w-[38%]', 'left-[12%] top-[10%] w-[34%]'],
  ['left-[28%] top-[20%] w-[44%]', 'left-[4%] top-[4%] w-[26%]', 'right-[4%] bottom-[4%] w-[36%]'],
]
const workshops = {
  weaving: { c: 'bg-(--r)', t: 'Weaving', d: 'Structure, colour and rhythm on the loom. From warp diagrams to woven textiles.', w: '12 weeks' },
  metal: { c: 'bg-(--b)', t: 'Metal', d: 'Lamps, vessels and joints. Turning, soldering and the beauty of fabrication.', w: '10 weeks' },
  typography: { c: 'bg-(--y)', t: 'Typography', d: 'Lowercase, grids and geometric letterforms. Posters printed on the press.', w: '8 weeks' },
  building: { c: 'bg-black text-white', t: 'Building', d: 'Light, mass and standardised parts. Models at 1:50 to a full-scale pavilion.', w: '16 weeks' },
}
type W = keyof typeof workshops

export default function Bauhaus() {
  const [l, setL] = useState(0)
  const [w, setW] = useState<W>('weaving')
  const L = layouts[l]
  return (
    <div style={{ ...tokens({ bg: '#F2EDE4', r: '#D7263D', y: '#F4C20D', b: '#1B4F9C' }), fontFamily: "'League Spartan', sans-serif" }} className="min-h-screen bg-(--bg) text-[#161616]">
      <nav className="flex items-center justify-between bg-[#161616] px-5 py-3 text-(--bg)">
        <a href="#top" className="flex items-center gap-2 text-xl font-black lowercase"><span className="h-5 w-5 rounded-full bg-(--r)" /><span className="h-5 w-5 bg-(--y)" /><span className="h-0 w-0 border-x-[10px] border-b-[18px] border-x-transparent border-b-(--b)" />form &amp; funktion</a>
        <div className="hidden gap-8 text-sm font-semibold lowercase md:flex">{['workshops', 'manifesto', 'apply'].map((x) => <a key={x} href={`#${x}`} className="hover:text-(--y)">{x}</a>)}</div>
      </nav>

      <header id="top" className="grid min-h-[80vh] md:grid-cols-2">
        <div className="flex flex-col justify-between border-b-[6px] border-black p-6 md:border-b-0 md:border-r-[6px] md:p-12">
          <p className="text-sm font-semibold lowercase">a school for applied design — since 1919, reborn 2026</p>
          <h1 className="my-10 text-[17vw] font-black lowercase leading-[0.8] tracking-tight md:text-[8.5vw]">form<br /><span className="text-(--r)">follows</span><br />function</h1>
          <button onClick={() => setL((l + 1) % layouts.length)} className="self-start bg-black px-6 py-3 text-sm font-bold lowercase text-(--bg) transition hover:bg-(--b)">rearrange the composition ↻</button>
        </div>
        <div className="relative min-h-[420px] overflow-hidden bg-(--bg)" aria-label="Geometric composition">
          <div className={`absolute aspect-square rounded-full bg-(--r) transition-all duration-700 ${L[0]}`} />
          <div className={`absolute aspect-square bg-(--b) transition-all duration-700 ${L[1]}`} />
          <div className={`absolute aspect-square bg-(--y) transition-all duration-700 ${L[2]}`} style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
          <div className="absolute left-0 top-1/2 h-[6px] w-full bg-black" />
          <p className="absolute bottom-4 right-4 origin-bottom-right -rotate-90 text-sm font-black lowercase">composition no. {l + 1}</p>
        </div>
      </header>

      <section id="workshops" className="border-t-[6px] border-black">
        <div className="grid md:grid-cols-4">
          {(Object.keys(workshops) as W[]).map((k) => (
            <button key={k} onClick={() => setW(k)} aria-pressed={w === k} className={`border-b-[6px] border-black p-6 text-left text-3xl font-black lowercase transition md:border-b-0 md:border-r-[6px] md:last:border-r-0 ${w === k ? workshops[k].c : 'hover:bg-black/5'}`}>{workshops[k].t}</button>
          ))}
        </div>
        <div key={w} className="grid animate-[rise_.5s_ease] gap-6 border-t-[6px] border-black p-6 md:grid-cols-[1fr_2fr_1fr] md:p-12">
          <span className="text-8xl font-black">0{Object.keys(workshops).indexOf(w) + 1}</span>
          <p className="text-2xl leading-snug">{workshops[w].d}</p>
          <div className="self-end text-sm font-semibold lowercase"><p>duration — {workshops[w].w}</p><p>intake — spring &amp; autumn</p></div>
        </div>
      </section>

      <section id="manifesto" className="grid border-t-[6px] border-black md:grid-cols-3">
        <div className="flex items-center justify-center bg-(--y) p-12">
          <div className="relative h-40 w-40 animate-[spin_20s_linear_infinite]"><div className="absolute inset-0 rounded-full border-[10px] border-black" /><div className="absolute left-1/2 top-0 h-full w-[10px] -translate-x-1/2 bg-black" /><div className="absolute left-[20%] top-[20%] h-[30%] w-[30%] bg-(--r)" /></div>
        </div>
        <blockquote className="p-8 text-3xl font-bold lowercase leading-tight md:col-span-2 md:p-12 md:text-5xl">the ultimate aim of all creative activity is the building — and the website is a building too.</blockquote>
      </section>

      <footer id="apply" className="grid border-t-[6px] border-black md:grid-cols-4">
        <div className="bg-(--r) p-8 text-2xl font-black lowercase text-white md:col-span-2">applications open 1 march</div>
        <a href="#workshops" className="bg-(--b) p-8 text-lg font-bold lowercase text-white hover:underline">see workshops →</a>
        <p className="p-8 text-sm lowercase">form &amp; funktion<br />dessau-roßlau</p>
      </footer>
    </div>
  )
}
