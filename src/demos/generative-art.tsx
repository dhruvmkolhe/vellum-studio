import { useEffect, useRef, useState } from 'react'
import { tokens } from '../lib/tokens'

const palettes = { Ember: ['#FF4F2E', '#F0EEE9', '#E9E2D0'], Ocean: ['#3A4BFF', '#7FD1FF', '#F0EEE9'], Mono: ['#F0EEE9', '#9a9a9a', '#5a5a5a'] }
type P = keyof typeof palettes
function rng(seed: number) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

export default function GenerativeArt() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -1e4, y: -1e4 })
  const [seed, setSeed] = useState(4271)
  const [density, setDensity] = useState(900)
  const [scale, setScale] = useState(30)
  const [pal, setPal] = useState<P>('Ember')
  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')!
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = c.clientWidth, h = c.clientHeight
    c.width = w * dpr; c.height = h * dpr; ctx.scale(dpr, dpr)
    ctx.fillStyle = '#0E0E10'; ctx.fillRect(0, 0, w, h)
    const r = rng(seed)
    const cols = palettes[pal]
    const ps = Array.from({ length: density }, () => ({ x: r() * w, y: r() * h, c: cols[Math.floor(r() * cols.length)], life: 80 + r() * 160 }))
    const sc = scale / 10000
    let frame = 0, raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = () => {
      for (const p of ps) {
        if (p.life <= 0) continue
        let a = (Math.sin(p.x * sc + seed) + Math.cos(p.y * sc * 1.3 + seed * 0.5)) * Math.PI
        const dx = p.x - mouse.current.x, dy = p.y - mouse.current.y, d = Math.hypot(dx, dy)
        if (d < 120) a += (1 - d / 120) * 2.5
        const nx = p.x + Math.cos(a) * 1.2, ny = p.y + Math.sin(a) * 1.2
        ctx.strokeStyle = p.c; ctx.globalAlpha = 0.35; ctx.lineWidth = 0.7
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke()
        p.x = nx; p.y = ny; p.life--
      }
      frame++
      if (frame < 260) raf = requestAnimationFrame(step)
    }
    if (reduce) { for (let i = 0; i < 260; i++) step() } else step()
    return () => cancelAnimationFrame(raf)
  }, [seed, density, scale, pal])
  const M = { fontFamily: "'Major Mono Display', monospace" }
  const editions = Array.from({ length: 6 }, (_, i) => { const r = rng(seed + i * 97); return Array.from({ length: 14 }, (_, k) => `M0 ${8 + k * 7} C 30 ${r() * 100}, 70 ${r() * 100}, 100 ${8 + k * 7}`) })
  return (
    <div style={{ ...tokens({ bg: '#0E0E10', bo: '#F0EEE9', si: '#FF4F2E', um: '#3A4BFF' }), fontFamily: "'DM Mono', monospace" }} className="min-h-screen bg-(--bg) text-(--bo)">
      <nav className="flex items-center justify-between px-5 py-4 text-xs md:px-10">
        <a href="#top" className="text-lg" style={M}>seed/</a>
        <div className="flex gap-6">{['Field', 'Editions'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--si)">{l.toLowerCase()}</a>)}</div>
      </nav>

      <header id="top" className="relative">
        <canvas id="field" ref={canvas} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top } }} onPointerLeave={() => (mouse.current = { x: -1e4, y: -1e4 })} className="block h-[72vh] min-h-[420px] w-full" aria-label={`Generative flow field, seed ${seed}`} role="img" />
        <div className="pointer-events-none absolute bottom-6 left-5 md:left-10">
          <h1 className="text-4xl leading-tight md:text-7xl" style={M}>code-driven<br />art studio</h1>
          <p className="mt-3 text-xs text-white/60">seed #{seed} · {density} particles · move your pointer through the field</p>
        </div>
      </header>

      <section className="grid gap-6 border-y border-white/10 px-5 py-6 md:grid-cols-5 md:items-end md:px-10">
        <button onClick={() => setSeed(Math.floor(Math.random() * 99999) + 1)} className="bg-(--si) px-4 py-3 text-sm text-(--bg) hover:bg-(--bo)">↻ new seed</button>
        <label className="text-xs">density {density}<input type="range" min={200} max={2000} step={100} value={density} onChange={(e) => setDensity(+e.target.value)} className="mt-2 block w-full accent-(--si)" /></label>
        <label className="text-xs">noise scale {scale}<input type="range" min={5} max={90} value={scale} onChange={(e) => setScale(+e.target.value)} className="mt-2 block w-full accent-(--si)" /></label>
        <div className="flex gap-2 md:col-span-2" role="radiogroup" aria-label="Palette">{(Object.keys(palettes) as P[]).map((p) => <button key={p} role="radio" aria-checked={pal === p} onClick={() => setPal(p)} className={`flex flex-1 items-center gap-2 border px-3 py-2 text-xs ${pal === p ? 'border-(--bo)' : 'border-white/15'}`}>{palettes[p].map((c) => <span key={c} className="h-3 w-3" style={{ background: c }} />)}{p.toLowerCase()}</button>)}</div>
      </section>

      <section id="editions" className="px-5 py-16 md:px-10">
        <h2 className="text-2xl" style={M}>editions</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {editions.map((paths, i) => (
            <figure key={i} className="group border border-white/10 p-3 transition hover:border-(--si)">
              <svg viewBox="0 0 100 100" className="aspect-square w-full bg-[#141416]">{paths.map((d, k) => <path key={k} d={d} fill="none" stroke={k % 4 === 0 ? palettes[pal][0] : '#F0EEE9'} strokeOpacity={k % 4 === 0 ? 1 : 0.35} strokeWidth="0.5" />)}</svg>
              <figcaption className="mt-2 flex justify-between text-xs text-white/60"><span>no. {String(i + 1).padStart(3, '0')}</span><span>seed {seed + i * 97}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-xs text-white/40 md:px-10">seed studio · every visit renders a different artwork</footer>
    </div>
  )
}
