import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { tokens } from '../lib/tokens'

function Knob({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const start = useRef<{ y: number; v: number } | null>(null)
  const down = (e: PointerEvent) => { start.current = { y: e.clientY, v: value }; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId) }
  const move = (e: PointerEvent) => { if (!start.current) return; onChange(Math.max(0, Math.min(100, start.current.v + (start.current.y - e.clientY) * 0.8))) }
  return (
    <div className="flex flex-col items-center gap-2">
      <div role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}
        onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') onChange(Math.min(100, value + 5)); if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') onChange(Math.max(0, value - 5)) }}
        onPointerDown={down} onPointerMove={move} onPointerUp={() => (start.current = null)}
        className="relative h-20 w-20 cursor-ns-resize touch-none rounded-full" style={{ background: 'conic-gradient(from 0deg, #8a8a8a, #f2f2f2, #8a8a8a, #f2f2f2, #8a8a8a)', boxShadow: '0 6px 10px rgba(0,0,0,.6), inset 0 2px 2px rgba(255,255,255,.7)' }}>
        <div className="absolute inset-2 rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #4a4a4a, #111)', transform: `rotate(${-135 + value * 2.7}deg)`, boxShadow: 'inset 0 -2px 4px rgba(255,255,255,.15)' }}>
          <span className="absolute left-1/2 top-1.5 h-4 w-1 -translate-x-1/2 rounded bg-(--led) shadow-[0_0_6px_#FFB000]" />
        </div>
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2b2622]" style={{ textShadow: '0 1px 0 rgba(255,255,255,.6)' }}>{label}</span>
    </div>
  )
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-pressed={on} aria-label={label} className="flex flex-col items-center gap-2">
      <span className="relative h-12 w-7 rounded-full bg-gradient-to-b from-[#1a1a1a] to-[#444] shadow-[inset_0_2px_4px_rgba(0,0,0,.8)]">
        <span className={`absolute left-1/2 h-6 w-3 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#f5f5f5] to-[#9a9a9a] shadow-md transition-all ${on ? 'top-0.5' : 'top-5'}`} />
      </span>
      <span className={`h-2 w-2 rounded-full ${on ? 'bg-(--led) shadow-[0_0_8px_#FFB000]' : 'bg-[#5a3a1a]'}`} />
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2b2622]">{label}</span>
    </button>
  )
}

export default function Skeuomorphic() {
  const [k, setK] = useState({ Cutoff: 60, Resonance: 35, Drive: 50, Volume: 70 })
  const [sw, setSw] = useState({ Power: true, Tube: true, Delay: false })
  const [vu, setVu] = useState(0)
  useEffect(() => {
    if (!sw.Power) return
    const t = setInterval(() => setVu(Math.min(100, k.Volume * 0.7 + k.Drive * 0.3 + (Math.random() - 0.5) * 30)), 120)
    return () => clearInterval(t)
  }, [sw.Power, k.Volume, k.Drive])
  const displayVu = sw.Power ? vu : 0
  const B = { fontFamily: "'Barlow Condensed', sans-serif" }
  const walnut = { background: 'repeating-linear-gradient(95deg, #5a3a22 0 6px, #6b4430 6px 9px, #4e321e 9px 14px)' }
  return (
    <div style={{ ...tokens({ bg: '#2B2622', cr: '#F2E6D0', br: '#C9A35C', le: '#6B3E26', led: '#FFB000' }), ...B }} className="min-h-screen bg-(--bg) text-(--cr)">
      <nav className="flex items-center justify-between px-5 py-5 md:px-10" style={{ background: 'linear-gradient(#3a332d, #2b2622)', boxShadow: '0 2px 0 rgba(0,0,0,.4)' }}>
        <a href="#top" className="text-2xl font-bold uppercase tracking-[0.3em] text-(--br)" style={{ textShadow: '0 1px 0 #000, 0 -1px 0 rgba(255,255,255,.2)' }}>Tonewood</a>
        <div className="flex gap-6 text-sm uppercase tracking-[0.2em]">{['Instrument', 'Models'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--br)">{l}</a>)}</div>
      </nav>

      <header className="px-5 pb-6 pt-14 text-center md:px-10" id="top">
        <p className="text-sm uppercase tracking-[0.4em] text-(--br)">Handbuilt in Bristol</p>
        <h1 className="mt-3 text-5xl font-bold uppercase leading-none md:text-7xl">Tube synthesizers<br />you can feel.</h1>
      </header>

      <section id="instrument" className="px-3 py-10 md:px-10">
        <div className="mx-auto flex max-w-4xl overflow-hidden rounded-xl shadow-[0_30px_60px_rgba(0,0,0,.7)]">
          <div className="w-6 shrink-0 md:w-10" style={walnut} />
          <div className="flex-1 p-6 md:p-10" style={{ background: 'linear-gradient(180deg, #e9e9e9, #bdbdbd 50%, #d6d6d6)', backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,.15) 0 1px, transparent 1px 3px), linear-gradient(180deg, #e9e9e9, #bdbdbd 50%, #d6d6d6)' }}>
            <div className="flex flex-wrap items-center justify-between gap-6 border-b border-black/20 pb-6">
              <p className="text-2xl font-bold uppercase tracking-[0.3em] text-[#2b2622]" style={{ textShadow: '0 1px 0 rgba(255,255,255,.7)' }}>Model T-1</p>
              <div className="relative h-20 w-40 overflow-hidden rounded-md border-4 border-[#2b2622] bg-gradient-to-b from-[#fff3cf] to-[#f2d98d]" aria-label={`VU meter ${Math.round(displayVu)}`} role="meter" aria-valuenow={Math.round(displayVu)} aria-valuemin={0} aria-valuemax={100}>
                <svg viewBox="0 0 160 80" className="absolute inset-0">{Array.from({ length: 11 }).map((_, i) => { const a = (-60 + i * 12) * Math.PI / 180; return <line key={i} x1={80 + Math.sin(a) * 58} y1={78 - Math.cos(a) * 58} x2={80 + Math.sin(a) * 66} y2={78 - Math.cos(a) * 66} stroke={i > 7 ? '#B5562B' : '#2b2622'} strokeWidth="2" /> })}</svg>
                <div className="absolute bottom-0 left-1/2 h-16 w-0.5 origin-bottom bg-[#2b2622] transition-transform duration-100" style={{ transform: `translateX(-50%) rotate(${-60 + displayVu * 1.2}deg)` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 py-8 md:grid-cols-4">{(Object.keys(k) as (keyof typeof k)[]).map((n) => <Knob key={n} label={n} value={k[n]} onChange={(v) => setK({ ...k, [n]: v })} />)}</div>
            <div className="flex justify-center gap-10 border-t border-black/20 pt-6">{(Object.keys(sw) as (keyof typeof sw)[]).map((n) => <Toggle key={n} label={n} on={sw[n]} onClick={() => setSw({ ...sw, [n]: !sw[n] })} />)}</div>
            <p className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-[#2b2622]/70">Drag knobs up or down · arrow keys also work</p>
          </div>
          <div className="w-6 shrink-0 md:w-10" style={walnut} />
        </div>
      </section>

      <section id="models" className="mx-auto grid max-w-5xl gap-6 px-5 py-16 md:grid-cols-3">
        {[['T-1', 'Mono · 2 tubes', '£2,400'], ['T-4', 'Poly · 4 voices', '£4,900'], ['T-8', 'Studio · 8 voices', '£8,200']].map(([n, d, p]) => (
          <div key={n} className="rounded-lg p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_10px_20px_rgba(0,0,0,.5)]" style={{ background: 'linear-gradient(#6B3E26, #4a2a18)', backgroundImage: 'radial-gradient(rgba(0,0,0,.15) 1px, transparent 1px), linear-gradient(#6B3E26, #4a2a18)', backgroundSize: '4px 4px, auto' }}>
            <div className="mx-auto rounded border-2 border-dashed border-(--br)/50 p-4">
              <p className="text-4xl font-bold text-(--br)">{n}</p><p className="mt-1 text-sm uppercase tracking-[0.2em]">{d}</p><p className="mt-3 text-2xl">{p}</p>
            </div>
          </div>
        ))}
      </section>

      <footer className="px-5 py-8 text-center text-sm uppercase tracking-[0.3em] text-(--cr)/60">Tonewood Audio · Bristol, UK · Each unit signed by its maker</footer>
    </div>
  )
}
