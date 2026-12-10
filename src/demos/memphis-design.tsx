import { useState, type MouseEvent } from 'react'
import { tokens } from '../lib/tokens'

const PAL = ['#FF8FB1', '#2EC4B6', '#FFD23F', '#8E7DFF', '#111111']
type Bit = { id: number; x: number; y: number; dx: number; dy: number; c: string; s: number }

export default function MemphisDesign() {
  const [bits, setBits] = useState<Bit[]>([])
  const [toy, setToy] = useState([0, 1, 2])
  const burst = (e: MouseEvent) => {
    const base = Date.now()
    const nb = Array.from({ length: 18 }, (_, i) => ({ id: base + i, x: e.clientX, y: e.clientY, dx: Math.cos((i / 18) * Math.PI * 2) * (60 + Math.random() * 80), dy: Math.sin((i / 18) * Math.PI * 2) * (60 + Math.random() * 80), c: PAL[i % 4], s: i % 3 }))
    setBits((b) => [...b, ...nb])
    setTimeout(() => setBits((b) => b.filter((x) => x.id < base)), 900)
  }
  const T = { fontFamily: "'Titan One', cursive" }
  const terrazzo = { backgroundImage: 'radial-gradient(circle at 10% 20%, #FF8FB1 0 6px, transparent 7px), radial-gradient(circle at 70% 60%, #2EC4B6 0 5px, transparent 6px), radial-gradient(circle at 40% 80%, #FFD23F 0 4px, transparent 5px), radial-gradient(circle at 85% 15%, #8E7DFF 0 6px, transparent 7px)', backgroundSize: '120px 120px' }
  return (
    <div style={{ ...tokens({ bg: '#FFF7EC', k: '#111111', pk: '#FF8FB1', te: '#2EC4B6', ye: '#FFD23F', pu: '#8E7DFF' }), fontFamily: "'DM Sans', sans-serif" }} className="relative min-h-screen overflow-hidden bg-(--bg) text-(--k)">
      <style>{'@keyframes mem-fly{to{transform:translate(var(--dx),var(--dy)) rotate(260deg);opacity:0}}'}</style>
      {bits.map((b) => <span key={b.id} className="pointer-events-none fixed z-50 border-2 border-black" style={{ left: b.x, top: b.y, width: 14, height: 14, background: b.c, borderRadius: b.s === 0 ? '50%' : 0, clipPath: b.s === 2 ? 'polygon(50% 0,100% 100%,0 100%)' : undefined, animation: 'mem-fly .9s ease-out forwards', ['--dx' as string]: `${b.dx}px`, ['--dy' as string]: `${b.dy}px` }} />)}

      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="text-3xl" style={T}>squiggle<span className="text-(--pk)">&amp;</span>co</a>
        <div className="flex gap-3">{['Toys', 'Build'].map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full border-[3px] border-black px-4 py-1 font-bold shadow-[3px_3px_0_#111]" style={{ background: [PAL[2], PAL[1]][i] }}>{l}</a>)}</div>
      </nav>

      <header id="top" className="relative mx-auto max-w-6xl px-5 pb-24 pt-10">
        <div className="absolute right-[8%] top-0 h-40 w-40 animate-[wiggle_3s_ease-in-out_infinite] rounded-full border-[3px] border-black bg-(--pk)" aria-hidden />
        <div className="absolute right-[30%] top-[55%] h-24 w-24 animate-[wiggle_2.4s_ease-in-out_infinite] border-[3px] border-black bg-(--ye)" style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} aria-hidden />
        <div className="absolute bottom-6 right-[5%] h-20 w-40 border-[3px] border-black" style={terrazzo} aria-hidden />
        <svg viewBox="0 0 200 40" className="absolute left-[45%] top-[20%] w-48 animate-[wiggle_4s_ease-in-out_infinite]" aria-hidden><path d="M5 20 Q 25 0 45 20 T 85 20 T 125 20 T 165 20 T 195 20" fill="none" stroke="#8E7DFF" strokeWidth="7" strokeLinecap="round" /></svg>
        <h1 className="relative max-w-3xl text-6xl leading-[0.95] md:text-8xl" style={T}>Toys for <span className="text-(--te)">big</span> imaginations.</h1>
        <p className="relative mt-6 max-w-md text-lg">Wooden, wonky and wonderfully loud. Designed in Milan, painted by hand, built to survive toddlers.</p>
        <button onClick={burst} className="relative mt-8 rounded-full border-[3px] border-black bg-(--te) px-8 py-4 text-xl text-white shadow-[5px_5px_0_#111] transition active:translate-x-1 active:translate-y-1 active:shadow-none" style={T}>Celebrate! 🎉</button>
      </header>

      <svg viewBox="0 0 1440 40" className="block w-full" preserveAspectRatio="none" aria-hidden><path d="M0 20 Q 30 0 60 20 T 120 20 T 180 20 T 240 20 T 300 20 T 360 20 T 420 20 T 480 20 T 540 20 T 600 20 T 660 20 T 720 20 T 780 20 T 840 20 T 900 20 T 960 20 T 1020 20 T 1080 20 T 1140 20 T 1200 20 T 1260 20 T 1320 20 T 1380 20 T 1440 20" fill="none" stroke="#111" strokeWidth="4" /></svg>

      <section id="toys" className="px-5 py-16" style={terrazzo}>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[['Zig the Robot', '€34', PAL[0]], ['Wobble Tower', '€28', PAL[2]], ['Squiggle Train', '€46', PAL[3]]].map(([n, p, c], i) => (
            <div key={n} className="rounded-3xl border-[3px] border-black bg-white p-5 shadow-[6px_6px_0_#111] transition hover:-rotate-2">
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border-[3px] border-black" style={{ background: c }}>
                <span className={`block h-16 w-16 border-[3px] border-black bg-white ${['rounded-full', '', 'rounded-xl'][i]}`} style={i === 1 ? { clipPath: 'polygon(50% 0,100% 100%,0 100%)' } : undefined} />
              </div>
              <div className="mt-4 flex items-center justify-between"><p className="text-xl" style={T}>{n}</p><p className="font-bold">{p}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="build" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div className="relative mx-auto h-72 w-56" aria-label="Your custom toy">
          <div className="absolute left-1/2 top-0 h-20 w-20 -translate-x-1/2 rounded-full border-[3px] border-black transition-colors" style={{ background: PAL[toy[0]] }} />
          <div className="absolute left-1/2 top-[76px] h-28 w-36 -translate-x-1/2 border-[3px] border-black transition-colors" style={{ background: PAL[toy[1]] }} />
          <div className="absolute bottom-0 left-1/2 h-24 w-44 -translate-x-1/2 border-[3px] border-black transition-colors" style={{ background: PAL[toy[2]], clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
        </div>
        <div>
          <h2 className="text-5xl" style={T}>Paint your own</h2>
          {['Head', 'Body', 'Base'].map((part, k) => (
            <div key={part} className="mt-5">
              <p className="font-bold">{part}</p>
              <div className="mt-2 flex gap-2">{PAL.slice(0, 4).map((c, ci) => <button key={c} onClick={() => setToy(toy.map((v, j) => (j === k ? ci : v)))} aria-label={`${part} colour ${ci + 1}`} aria-pressed={toy[k] === ci} className={`h-10 w-10 rounded-full border-[3px] border-black transition ${toy[k] === ci ? 'scale-110 shadow-[3px_3px_0_#111]' : ''}`} style={{ background: c }} />)}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t-[3px] border-black bg-(--ye) px-5 py-8 text-center"><p className="text-3xl" style={T}>squiggle&amp;co</p><p className="mt-1 font-bold">Via Tortona 31, Milano</p></footer>
    </div>
  )
}
