import { useState } from 'react'
import { tokens } from '../lib/tokens'

const looks = [
  { img: '/img/fashion.jpg', title: 'Look 01', piece: 'Cobalt silk column dress', pos: '50% 20%' },
  { img: '/img/portrait.jpg', title: 'Look 02', piece: 'Ivory wool cape, raw hem', pos: '50% 30%' },
  { img: '/img/perfume.jpg', title: 'Look 03', piece: 'Eau de Vespera, 50 ml', pos: '50% 50%' },
  { img: '/img/sculpture.jpg', title: 'Look 04', piece: 'Marble-print organza blouse', pos: '50% 40%' },
]
const sizes = ['XS', 'S', 'M', 'L', 'XL']

export default function HighFashionEditorial() {
  const [i, setI] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [bag, setBag] = useState(false)
  const B = { fontFamily: "'Bodoni Moda', serif" }
  const look = looks[i]
  return (
    <div style={{ ...tokens({ bl: '#E8C7C1', red: '#C1121F' }), fontFamily: "'Montserrat', sans-serif" }} className="min-h-screen overflow-x-hidden bg-white text-black">
      <nav className="flex items-center justify-between px-5 py-4 text-[10px] uppercase tracking-[0.4em] md:px-10">
        <a href="#lookbook" className="hover:text-(--red)">Lookbook</a>
        <span className="hidden md:inline">Autumn / Winter 2026</span>
        <a href="#shop" className="hover:text-(--red)">Shop {bag && '(1)'}</a>
      </nav>

      <header id="top" className="relative px-5 md:px-10">
        <h1 className="relative z-10 text-center text-[18vw] font-bold leading-[0.8] tracking-[-0.04em] mix-blend-difference md:text-[19vw]" style={{ ...B, color: '#fff' }}>VESPERA</h1>
        <div className="relative -mt-[10vw] grid gap-4 md:grid-cols-12">
          <div className="group overflow-hidden md:col-span-5 md:col-start-2"><img src="/img/fashion.jpg" alt="Model in cobalt dress" className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-transform duration-[1.5s] group-hover:scale-110" /></div>
          <div className="flex flex-col justify-end gap-6 pb-6 md:col-span-4 md:col-start-8">
            <p className="text-4xl italic leading-tight md:text-6xl" style={B}>The art of <span className="text-(--red)">disappearing</span> beautifully.</p>
            <p className="max-w-xs text-xs uppercase leading-loose tracking-[0.25em]">A collection on silhouette, shadow and the space between bodies. Photographed in Paris.</p>
          </div>
        </div>
      </header>

      <section id="lookbook" className="mt-20 bg-black px-5 py-16 text-white md:px-10">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.4em] text-(--bl)">Lookbook</p>
            <p key={i} className="mt-4 animate-[fade-in_.6s_ease] text-7xl" style={B}>{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em]">{look.piece}</p>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setI((i - 1 + looks.length) % looks.length)} aria-label="Previous look" className="h-12 w-12 border border-white/40 hover:bg-white hover:text-black">←</button>
              <button onClick={() => setI((i + 1) % looks.length)} aria-label="Next look" className="h-12 w-12 border border-white/40 hover:bg-white hover:text-black">→</button>
            </div>
          </div>
          <div className="relative md:col-span-6">
            <img key={look.img} src={look.img} alt={look.piece} loading="lazy" className="aspect-[4/5] w-full animate-[reveal_1s_cubic-bezier(.7,0,.2,1)] object-cover grayscale" style={{ objectPosition: look.pos }} />
            <span className="absolute -left-3 top-8 bg-(--red) px-3 py-1 text-[10px] uppercase tracking-[0.3em]">{look.title}</span>
          </div>
          <div className="flex gap-2 md:col-span-3 md:flex-col">{looks.map((l, k) => <button key={l.title} onClick={() => setI(k)} aria-label={l.title} aria-current={i === k} className={`overflow-hidden transition ${i === k ? 'opacity-100 ring-1 ring-white' : 'opacity-40 hover:opacity-80'}`}><img src={l.img} alt="" loading="lazy" className="h-16 w-16 object-cover grayscale md:h-20 md:w-full" style={{ objectPosition: l.pos }} /></button>)}</div>
        </div>
      </section>

      <section id="shop" className="grid gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="group overflow-hidden bg-(--bl)"><img src="/img/perfume.jpg" alt="Perfume bottle" loading="lazy" className="aspect-square w-full object-cover mix-blend-multiply transition-transform duration-[1.5s] group-hover:scale-105" /></div>
        <div className="flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-(--red)">New</p>
          <h2 className="mt-3 text-5xl" style={B}>Column Dress</h2>
          <p className="mt-2 text-sm">€2,450 · Silk crepe, made in Como</p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em]">Size</p>
          <div className="mt-3 flex gap-2">{sizes.map((s) => <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`h-11 w-11 border text-xs ${size === s ? 'border-black bg-black text-white' : 'border-black/20 hover:border-black'}`}>{s}</button>)}</div>
          <button disabled={!size} onClick={() => setBag(true)} className="mt-8 bg-black py-4 text-[11px] uppercase tracking-[0.4em] text-white transition hover:bg-(--red) disabled:opacity-30">{bag ? 'Added to bag' : size ? `Add size ${size} to bag` : 'Select a size'}</button>
        </div>
      </section>

      <footer className="border-t border-black px-5 py-8 text-center md:px-10"><p className="text-4xl tracking-[0.2em]" style={B}>VESPERA</p><p className="mt-2 text-[10px] uppercase tracking-[0.4em]">Paris · Milano · Tokyo</p></footer>
    </div>
  )
}
