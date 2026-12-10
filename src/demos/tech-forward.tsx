import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const regions = { 'eu-west': 18, 'us-east': 24, 'ap-south': 41, 'sa-east': 56 }
type R = keyof typeof regions

export default function TechForward() {
  const [region, setRegion] = useState<R>('eu-west')
  const [pts, setPts] = useState<number[]>(() => Array.from({ length: 40 }, () => 18 + Math.random() * 6))
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setPts((p) => [...p.slice(1), Math.max(4, regions[region] + (Math.random() - 0.5) * 10 + (Math.random() > 0.93 ? 18 : 0))]), 500)
    return () => clearInterval(t)
  }, [region])
  const cmd = 'npm i @vektor/edge && vektor deploy'
  const copy = () => navigator.clipboard?.writeText(cmd).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) }).catch(() => {})
  const max = 90
  const line = pts.map((v, i) => `${(i / (pts.length - 1)) * 400},${120 - (v / max) * 120}`).join(' ')
  const last = pts[pts.length - 1]
  const p99 = Math.round([...pts].sort((a, b) => a - b)[Math.floor(pts.length * 0.99) - 1] ?? last)
  const U = { fontFamily: "'Unbounded', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#050505', bo: '#F5F5F0', li: '#C6FF3D', cy: '#00E0FF', gr: '#1A1A1A' }), fontFamily: "'JetBrains Mono', monospace" }} className="min-h-screen bg-(--bg) text-(--bo)">
      <nav className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-xs uppercase md:px-10">
        <a href="#top" className="flex items-center gap-2 text-sm" style={U}><span className="h-3 w-3 bg-(--li)" />VEKTOR</a>
        <div className="hidden gap-8 md:flex">{['Latency', 'Specs', 'Install'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--li)">[{l}]</a>)}</div>
        <span className="flex items-center gap-2 text-(--li)"><span className="h-2 w-2 animate-pulse rounded-full bg-(--li)" />LIVE</span>
      </nav>

      <header id="top" className="relative px-5 pb-16 pt-16 md:px-10">
        {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map((p) => <span key={p} className={`absolute ${p} text-white/30`} aria-hidden>+</span>)}
        <p className="text-xs text-(--li)">// INFERENCE INFRASTRUCTURE — BUILD 4.11.0</p>
        <h1 className="mt-6 max-w-5xl text-4xl font-black uppercase leading-[0.95] md:text-7xl" style={U}>Real-time AI at <span className="text-(--li)">{Math.round(last)}ms</span> from everyone.</h1>
        <p className="mt-6 max-w-xl text-sm text-white/60">Vektor runs your models on 300+ edge GPUs and routes every request to the fastest healthy node. No cold starts. No queueing.</p>
      </header>

      <section id="latency" className="grid border-y border-white/10 md:grid-cols-[1fr_2fr]">
        <div className="border-b border-white/10 p-5 md:border-b-0 md:border-r md:p-10">
          <p className="text-xs text-white/50">REGION</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(Object.keys(regions) as R[]).map((r) => <button key={r} onClick={() => setRegion(r)} aria-pressed={region === r} className={`border px-3 py-2 text-left text-xs uppercase transition ${region === r ? 'border-(--li) bg-(--li) text-black' : 'border-white/15 hover:border-white/50'}`}>{r}</button>)}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div><p className="text-xs text-white/50">P50</p><p className="text-3xl" style={U}>{Math.round(last)}<span className="text-sm">ms</span></p></div>
            <div><p className="text-xs text-white/50">P99</p><p className="text-3xl text-(--cy)" style={U}>{p99}<span className="text-sm">ms</span></p></div>
          </div>
        </div>
        <div className="relative p-5 md:p-10">
          <p className="text-xs text-white/50">LATENCY — LAST 20s — {region.toUpperCase()}</p>
          <svg viewBox="0 0 400 120" className="mt-4 h-48 w-full" preserveAspectRatio="none" role="img" aria-label={`Live latency chart, currently ${Math.round(last)} milliseconds`}>
            {[30, 60, 90].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,.08)" />)}
            <polyline points={`0,120 ${line} 400,120`} fill="rgba(198,255,61,.08)" stroke="none" />
            <polyline points={line} fill="none" stroke="#C6FF3D" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </section>

      <section id="specs" className="grid grid-cols-2 md:grid-cols-4">
        {[['GPUs', '312'], ['REGIONS', '41'], ['UPTIME', '99.995%'], ['TOKENS/S', '2.4M']].map(([k, v]) => <div key={k} className="group border-b border-r border-white/10 p-6 transition hover:bg-(--li) hover:text-black md:p-10"><p className="text-xs opacity-60">{k}</p><p className="mt-4 text-3xl md:text-4xl" style={U}>{v}</p></div>)}
      </section>

      <section id="install" className="px-5 py-16 md:px-10">
        <p className="text-xs text-white/50">// INSTALL</p>
        <div className="mt-4 flex max-w-2xl items-center justify-between gap-4 border border-white/15 bg-(--gr) p-4">
          <code className="truncate text-sm"><span className="text-(--li)">$</span> {cmd}</code>
          <button onClick={copy} className="shrink-0 border border-(--li) px-3 py-1.5 text-xs uppercase text-(--li) hover:bg-(--li) hover:text-black">{copied ? 'Copied ✓' : 'Copy'}</button>
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 border-t border-white/10 px-5 py-6 text-xs text-white/40 md:px-10"><span>VEKTOR SYSTEMS © 2026</span><span>52.5200° N, 13.4050° E</span><span>STATUS: NOMINAL</span></footer>
    </div>
  )
}
