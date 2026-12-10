import { useState } from 'react'
import { tokens } from '../lib/tokens'

const roasts = { Light: { notes: 'Apricot, jasmine, black tea', deg: -60 }, Medium: { notes: 'Caramel, red apple, cocoa', deg: 0 }, Dark: { notes: 'Molasses, smoke, dark chocolate', deg: 60 } }
type R = keyof typeof roasts
const sizes = { '250g': 12, '500g': 22, '1kg': 40 }
type S = keyof typeof sizes
const polas = [['/img/coffee.jpg', 'The old Probat, 1974', 'Dad bought it secondhand from a bakery in Hamburg.'], ['/img/portrait.jpg', 'Marta, head roaster', 'She can tell a roast by its crackle alone.'], ['/img/food.jpg', 'Saturday breakfast', 'Still the same eggs since the shop opened.']]

export default function VintageAnalog() {
  const [roast, setRoast] = useState<R>('Medium')
  const [size, setSize] = useState<S>('250g')
  const [flip, setFlip] = useState<number | null>(null)
  const D = { fontFamily: "'DM Serif Display', serif" }
  return (
    <div style={{ ...tokens({ bg: '#EADFC8', co: '#3A2A1E', ru: '#B5562B', mu: '#D9A441', te: '#5E8C83' }), fontFamily: "'Cutive Mono', monospace" }} className="min-h-screen bg-(--bg) text-(--co)">
      <div className="pointer-events-none fixed inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(rgba(58,42,30,.25) 1px, transparent 1px)', backgroundSize: '3px 3px' }} aria-hidden />
      <nav className="relative flex items-center justify-between border-b-2 border-dashed border-(--co) px-5 py-4 md:px-10">
        <a href="#top" className="text-2xl" style={D}>Analog Roasters</a>
        <div className="flex gap-5 text-sm uppercase">{['Roasts', 'Story'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--ru)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative grid items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10">
        <div>
          <span className="inline-block -rotate-6 border-4 border-double border-(--ru) px-4 py-2 text-sm uppercase text-(--ru)">Est. 1974 · Small batch</span>
          <h1 className="mt-6 text-6xl leading-[0.95] md:text-8xl" style={D}>Coffee roasted <em className="text-(--ru)">the slow way.</em></h1>
          <p className="mt-6 max-w-md text-lg">Same drum roaster. Same corner shop. Fifty years of mornings, one batch at a time.</p>
        </div>
        <div className="relative mx-auto w-72 rotate-3 bg-white p-4 pb-14 shadow-[0_10px_30px_rgba(58,42,30,.35)] md:w-80">
          <img src="/img/coffee.jpg" alt="Vintage camera on a wooden table" loading="lazy" className="aspect-square w-full object-cover" style={{ filter: 'sepia(.55) contrast(.95) saturate(.8)' }} />
          <p className="absolute bottom-4 left-4 text-xl" style={D}>summer ’74</p>
        </div>
      </header>

      <section id="roasts" className="relative bg-(--co) px-5 py-16 text-(--bg) md:px-10">
        <h2 className="text-5xl" style={D}>Pick your roast</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center">
            <div className="relative h-40 w-80 overflow-hidden">
              <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full border-[14px]" style={{ borderColor: '#D9A441 #B5562B #3A2A1E #5E8C83', borderBottomColor: 'transparent', borderLeftColor: '#D9A441', borderRightColor: '#5B3A26' }} />
              <div className="absolute bottom-0 left-1/2 h-32 w-1 origin-bottom bg-(--bg) transition-transform duration-700" style={{ transform: `translateX(-50%) rotate(${roasts[roast].deg}deg)` }} />
            </div>
            <div className="mt-4 flex gap-2">{(Object.keys(roasts) as R[]).map((r) => <button key={r} onClick={() => setRoast(r)} aria-pressed={roast === r} className={`border-2 border-(--bg) px-4 py-2 uppercase ${roast === r ? 'bg-(--bg) text-(--co)' : ''}`}>{r}</button>)}</div>
          </div>
          <div className="border-2 border-dashed border-(--bg)/50 p-6">
            <p className="text-sm uppercase text-(--mu)">Tasting notes</p>
            <p key={roast} className="mt-2 animate-[fade-in_.5s_ease] text-3xl" style={D}>{roasts[roast].notes}</p>
            <p className="mt-6 text-sm uppercase text-(--mu)">Bag size</p>
            <div className="mt-2 flex gap-2">{(Object.keys(sizes) as S[]).map((s) => <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`px-3 py-1 ${size === s ? 'bg-(--mu) text-(--co)' : 'border border-(--bg)/40'}`}>{s}</button>)}</div>
            <p className="mt-6 text-4xl" style={D}>€{sizes[size]}.00</p>
          </div>
        </div>
      </section>

      <section id="story" className="relative px-5 py-16 md:px-10">
        <h2 className="text-5xl" style={D}>From the shoebox</h2>
        <p className="mt-2 text-sm">click a photo to turn it over</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {polas.map(([src, cap, back], i) => (
            <button key={cap} onClick={() => setFlip(flip === i ? null : i)} aria-pressed={flip === i} aria-label={`Turn over: ${cap}`} className="mx-auto w-64 [perspective:1000px]" style={{ transform: `rotate(${[-4, 2, -2][i]}deg)` }}>
              <div className="relative h-80 transition-transform duration-700 [transform-style:preserve-3d]" style={{ transform: flip === i ? 'rotateY(180deg)' : 'none' }}>
                <div className="absolute inset-0 bg-white p-3 pb-12 shadow-lg [backface-visibility:hidden]"><img src={src} alt="" loading="lazy" className="h-full w-full object-cover" style={{ filter: 'sepia(.6) contrast(.9)' }} /><p className="absolute bottom-3 left-3 text-left text-lg" style={D}>{cap}</p></div>
                <div className="absolute inset-0 flex items-center bg-[#f7f0e1] p-6 text-left text-lg shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">{back}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="relative border-t-2 border-dashed border-(--co) px-5 py-8 text-center text-sm uppercase md:px-10">Analog Roasters · 14 Mill Lane · Open 7–3, closed Mondays</footer>
    </div>
  )
}
