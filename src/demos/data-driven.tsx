import { useEffect, useMemo, useState } from 'react'
import { tokens } from '../lib/tokens'

const frames = { '1D': 48, '1W': 7 * 12, '1M': 30 * 4, '1Y': 52 * 3 }
type F = keyof typeof frames
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
function labelAt(f: F, i: number, total: number, detailed = false) {
  const ratio = total > 1 ? i / (total - 1) : 0
  if (f === '1D') {
    const mins = Math.round(ratio * 47) * 30
    return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`
  }
  if (f === '1W') {
    const hr = Math.round(ratio * (7 * 24 - 1))
    const d = days[Math.min(6, Math.floor(hr / 24))]
    return detailed ? `${d} ${String(hr % 24).padStart(2, '0')}:00` : d
  }
  if (f === '1M') return `Day ${Math.round(ratio * 29) + 1}`
  const m = Math.min(11, Math.floor(ratio * 12))
  return detailed ? `${months[m]} Wk ${(i % 4) + 1}` : months[m]
}
function series(n: number, seed: number) {
  let s = seed, v = 100
  return Array.from({ length: n }, () => { s = (s * 9301 + 49297) % 233280; v += (s / 233280 - 0.47) * 3; return Math.max(60, v) })
}
const assets = [['NRG', 'Northwind Energy', 4.2], ['MDX', 'Medix Health', -1.3], ['FLT', 'Fleetline Logistics', 0.8], ['QBT', 'Qubit Systems', 6.9], ['AGR', 'Agrova Foods', -0.4]] as const
const spark = (seed: number) => series(20, seed).map((v, i, a) => `${(i / 19) * 80},${30 - ((v - Math.min(...a)) / (Math.max(...a) - Math.min(...a) || 1)) * 28}`).join(' ')

export default function DataDriven() {
  const [f, setF] = useState<F>('1M')
  const [hover, setHover] = useState<number | null>(null)
  const [tick, setTick] = useState(0)
  useEffect(() => { const t = setInterval(() => setTick((x) => x + 1), 1500); return () => clearInterval(t) }, [])
  const data = useMemo(() => series(frames[f], f.charCodeAt(1) * 7 + 3), [f])
  const min = Math.min(...data), max = Math.max(...data), span = max - min || 1
  const W = 600, H = 220
  const yNorm = (v: number) => 0.08 + (1 - (v - min) / span) * 0.84
  const pt = (v: number, i: number) => [(i / (data.length - 1)) * W, yNorm(v) * H]
  const path = data.map((v, i) => pt(v, i).join(',')).join(' ')
  const change = ((data[data.length - 1] - data[0]) / data[0]) * 100
  const hv = hover !== null ? data[hover] : null
  const hChange = hv !== null ? ((hv - data[0]) / data[0]) * 100 : change
  const yTicks = [1, 0.75, 0.5, 0.25, 0]
  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(r * (data.length - 1)))
  const D = { fontFamily: "'Red Hat Display', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#0F1720', fg: '#E6EDF3', up: '#22C55E', am: '#F59E0B', sk: '#38BDF8', dn: '#EF4444' }), fontFamily: "'Red Hat Mono', monospace" }} className="min-h-screen bg-(--bg) text-(--fg)">
      <div className="overflow-hidden border-b border-white/10 bg-black/30 py-2 text-xs">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-8">
          {Array.from({ length: 3 }).flatMap((_, k) => assets.map(([t, , c], i) => { const v = c + Math.sin(tick + i) * 0.3; return <span key={`${k}${t}`}>{t} <span className={v >= 0 ? 'text-(--up)' : 'text-(--dn)'}>{v >= 0 ? '▲' : '▼'} {Math.abs(v).toFixed(2)}%</span></span> }))}
        </div>
      </div>
      <nav className="flex items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-lg font-black" style={D}><span className="flex h-6 items-end gap-0.5">{[3, 5, 4, 6].map((h, i) => <span key={i} className="w-1 bg-(--up)" style={{ height: h * 4 }} />)}</span>Pulse</a>
        <div className="flex gap-6 text-xs uppercase">{['Overview', 'Markets'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--sk)">{l}</a>)}</div>
      </nav>

      <header id="top" className="px-5 pb-8 pt-6 md:px-8">
        <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl" style={D}>Market intelligence, <span className="text-(--up)">live.</span></h1>
        <p className="mt-3 max-w-xl text-sm text-white/60">Pulse turns 40 million data points a day into signals your analysts can act on.</p>
      </header>

      <section id="overview" className="grid grid-cols-2 gap-px border-y border-white/10 bg-white/10 md:grid-cols-4">
        {[['Index', '4,812.30', 0.62, 11], ['Volume', '2.4B', 3.1, 22], ['Volatility', '14.2', -2.4, 33], ['Signals', '128', 8.0, 44]].map(([k, v, c, s]) => (
          <div key={k as string} className="bg-(--bg) p-5">
            <p className="text-xs uppercase text-white/50">{k}</p>
            <div className="mt-2 flex items-end justify-between"><p className="text-2xl font-bold tabular-nums md:text-3xl" style={D}>{v}</p><svg viewBox="0 0 80 32" className="h-8 w-20"><polyline points={spark(s as number)} fill="none" stroke={(c as number) >= 0 ? '#22C55E' : '#EF4444'} strokeWidth="1.5" /></svg></div>
            <p className={`mt-1 text-xs ${(c as number) >= 0 ? 'text-(--up)' : 'text-(--dn)'}`}>{(c as number) >= 0 ? '+' : ''}{c}%</p>
          </div>
        ))}
      </section>

      <section className="px-5 py-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs uppercase text-white/50">Pulse Composite</p><p className="text-4xl font-black tabular-nums" style={D}>{(hv ?? data[data.length - 1]).toFixed(2)}</p><p className={`text-sm ${change >= 0 ? 'text-(--up)' : 'text-(--dn)'}`}>{change >= 0 ? '+' : ''}{change.toFixed(2)}% · {f}</p></div>
          <div className="flex rounded-md border border-white/15 p-0.5" role="group" aria-label="Timeframe">{(Object.keys(frames) as F[]).map((k) => <button key={k} onClick={() => setF(k)} aria-pressed={f === k} className={`rounded px-3 py-1.5 text-xs ${f === k ? 'bg-(--sk) text-(--bg)' : 'text-white/60'}`}>{k}</button>)}</div>
        </div>
        <div className="mt-6 flex gap-3">
          <div className="relative w-12 shrink-0 select-none text-right text-[11px] tabular-nums text-white/40" aria-hidden>
            {yTicks.map((t) => (
              <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${(0.08 + (1 - t) * 0.84) * 100}%` }}>
                {(min + t * span).toFixed(1)}
              </span>
            ))}
          </div>
          <div
            className="relative h-56 flex-1 touch-none md:h-72"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              const idx = Math.round(((e.clientX - r.left) / r.width) * (data.length - 1))
              setHover(Math.max(0, Math.min(data.length - 1, idx)))
            }}
            onPointerLeave={() => setHover(null)}
          >
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full" role="img" aria-label={`Composite index chart, ${f}`}>
              <defs><linearGradient id="dd" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#38BDF8" stopOpacity=".35" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" /></linearGradient></defs>
              {yTicks.map((t) => { const y = (0.08 + (1 - t) * 0.84) * H; return <line key={t} x1="0" x2={W} y1={y} y2={y} stroke="rgba(255,255,255,.07)" vectorEffect="non-scaling-stroke" /> })}
              <polygon points={`0,${H} ${path} ${W},${H}`} fill="url(#dd)" />
              <polyline points={path} fill="none" stroke="#38BDF8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {hover !== null && (() => {
              const xPct = (hover / (data.length - 1)) * 100
              const yPct = yNorm(data[hover]) * 100
              const flipLeft = xPct > 68
              return (
                <>
                  <div className="pointer-events-none absolute inset-y-0 border-l border-dashed border-white/30" style={{ left: `${xPct}%` }} />
                  <div className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-(--sk) bg-(--bg)" style={{ left: `${xPct}%`, top: `${yPct}%` }} />
                  <div
                    className={`pointer-events-none absolute z-10 min-w-[120px] -translate-y-1/2 rounded-md border border-white/15 bg-[#0B1118]/95 px-2.5 py-1.5 text-xs shadow-lg backdrop-blur-sm ${flipLeft ? '-translate-x-[calc(100%+12px)]' : 'translate-x-[12px]'}`}
                    style={{ left: `${xPct}%`, top: `${Math.min(82, Math.max(14, yPct))}%` }}
                  >
                    <p className="text-[10px] text-white/50">{labelAt(f, hover, data.length, true)}</p>
                    <p className="font-bold tabular-nums text-(--fg)">{data[hover].toFixed(2)}</p>
                    <p className={`text-[11px] tabular-nums ${hChange >= 0 ? 'text-(--up)' : 'text-(--dn)'}`}>{hChange >= 0 ? '+' : ''}{hChange.toFixed(2)}%</p>
                  </div>
                </>
              )
            })()}
          </div>
        </div>
        <div className="mt-2 flex justify-between pl-15 text-[11px] tabular-nums text-white/40" aria-hidden>
          {xTicks.map((idx) => <span key={idx}>{labelAt(f, idx, data.length)}</span>)}
        </div>
      </section>

      <section id="markets" className="px-5 pb-12 md:px-8">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-white/50"><tr><th className="py-2">Ticker</th><th className="hidden md:table-cell">Name</th><th>Trend</th><th className="text-right">24h</th></tr></thead>
          <tbody>{assets.map(([t, n, c], i) => <tr key={t} className="border-t border-white/10 hover:bg-white/[.03]"><td className="py-3 font-bold">{t}</td><td className="hidden text-white/70 md:table-cell">{n}</td><td><svg viewBox="0 0 80 32" className="h-6 w-20"><polyline points={spark(i * 13 + 5)} fill="none" stroke={c >= 0 ? '#22C55E' : '#EF4444'} strokeWidth="1.5" /></svg></td><td className={`text-right tabular-nums ${c >= 0 ? 'text-(--up)' : 'text-(--dn)'}`}>{c >= 0 ? '+' : ''}{c.toFixed(2)}%</td></tr>)}</tbody>
        </table>
        <p className="mt-4 text-xs text-white/40">Illustrative data generated for this design demonstration.</p>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-xs text-white/40 md:px-8">Pulse Analytics · Data delayed 0ms · <span className="text-(--am)">●</span> Markets open</footer>
    </div>
  )
}
