import { useState } from 'react'
import { tokens } from '../lib/tokens'

const projects = [
  ['L-041', 'Harbour Library', 'Cultural', 2025, 'Completed'],
  ['L-038', 'Ridge House', 'Residential', 2024, 'Completed'],
  ['L-036', 'Civic Hall Ostend', 'Civic', 2026, 'On site'],
  ['L-033', 'Brick Courtyard Flats', 'Residential', 2023, 'Completed'],
  ['L-029', 'Gallery of Light', 'Cultural', 2027, 'Design'],
] as const

export default function Architectural() {
  const [view, setView] = useState<'plan' | 'section'>('plan')
  const [type, setType] = useState('All')
  const [measure, setMeasure] = useState(false)
  const ln = { stroke: '#1C1C1C', fill: 'none' }
  return (
    <div style={{ ...tokens({ bg: '#E9E8E4', gr: '#1C1C1C', bp: '#1F4E8C', ag: '#A3A29C' }), fontFamily: "'Archivo Narrow', sans-serif" }} className="min-h-screen bg-(--bg) text-(--gr)">
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: 'linear-gradient(rgba(31,78,140,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(31,78,140,.07) 1px, transparent 1px)', backgroundSize: '24px 24px' }} aria-hidden />
      <div className="relative m-3 border border-(--gr) md:m-6">
        <nav className="grid grid-cols-2 border-b border-(--gr) text-xs uppercase tracking-[0.15em] md:grid-cols-6">
          <a href="#top" className="col-span-2 border-r border-(--gr) p-3 text-base font-bold normal-case tracking-normal md:col-span-2">Studio Lintel</a>
          {['Drawings', 'Projects', 'Office'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hidden border-r border-(--gr) p-3 hover:bg-(--gr) hover:text-(--bg) md:block">{l}</a>)}
          <span className="hidden p-3 text-(--bp) md:block">Sheet A-001</span>
        </nav>

        <header id="top" className="grid md:grid-cols-12">
          <div className="border-b border-(--gr) p-6 md:col-span-7 md:border-b-0 md:border-r md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-(--bp)">Architecture &amp; urbanism · Antwerp</p>
            <h1 className="mt-6 text-5xl font-bold uppercase leading-[0.9] md:text-8xl">Measured<br />buildings<br />for daily life.</h1>
          </div>
          <div className="relative md:col-span-5" onMouseEnter={() => setMeasure(true)} onMouseLeave={() => setMeasure(false)} onFocus={() => setMeasure(true)} tabIndex={0} aria-label="Photo with dimension overlay, hover to measure">
            <img src="/img/arch.jpg" alt="Concrete building against the sky" loading="lazy" className="h-full min-h-[320px] w-full object-cover grayscale" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${measure ? 'opacity-100' : 'opacity-0'}`} aria-hidden>
              <g stroke="#fff" strokeWidth=".3"><line x1="10" y1="92" x2="90" y2="92" /><line x1="10" y1="89" x2="10" y2="95" /><line x1="90" y1="89" x2="90" y2="95" /><line x1="94" y1="10" x2="94" y2="85" /><line x1="91" y1="10" x2="97" y2="10" /><line x1="91" y1="85" x2="97" y2="85" /></g>
            </svg>
            <span className={`absolute bottom-[3%] left-1/2 -translate-x-1/2 bg-(--bp) px-1.5 text-[10px] text-white transition-opacity ${measure ? 'opacity-100' : 'opacity-0'}`}>24 600</span>
            <span className={`absolute right-[1%] top-1/2 -translate-y-1/2 rotate-90 bg-(--bp) px-1.5 text-[10px] text-white transition-opacity ${measure ? 'opacity-100' : 'opacity-0'}`}>18 200</span>
          </div>
        </header>

        <section id="drawings" className="grid border-t border-(--gr) md:grid-cols-12">
          <div className="border-b border-(--gr) p-6 md:col-span-4 md:border-b-0 md:border-r">
            <p className="text-xs uppercase tracking-[0.2em]">Harbour Library · L-041</p>
            <div className="mt-4 inline-flex border border-(--gr)" role="group">{(['plan', 'section'] as const).map((v) => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`px-4 py-2 text-xs uppercase tracking-[0.2em] ${view === v ? 'bg-(--gr) text-(--bg)' : ''}`}>{v}</button>)}</div>
            <p className="mt-6 text-sm leading-relaxed">A reading room set into the old quay wall. Daylight enters from a continuous north clerestory; the stacks act as the structure.</p>
          </div>
          <div className="p-6 md:col-span-8">
            <svg viewBox="0 0 300 160" className="w-full" role="img" aria-label={`Harbour Library ${view} drawing`}>
              {view === 'plan' ? (
                <g strokeWidth="1.2" {...ln}>
                  <rect x="20" y="20" width="260" height="110" strokeWidth="3" />
                  <line x1="110" y1="20" x2="110" y2="130" /><line x1="200" y1="20" x2="200" y2="80" />
                  {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={122 + i * 12} y="90" width="6" height="34" />)}
                  <path d="M60 130 A20 20 0 0 1 80 110" strokeDasharray="3 2" />
                  <text x="50" y="70" fontSize="7" fill="#1C1C1C" stroke="none">READING</text><text x="215" y="50" fontSize="7" fill="#1C1C1C" stroke="none">ARCHIVE</text>
                  <g stroke="#1F4E8C" strokeWidth=".6"><line x1="20" y1="145" x2="280" y2="145" /><line x1="20" y1="141" x2="20" y2="149" /><line x1="280" y1="141" x2="280" y2="149" /></g>
                  <text x="140" y="156" fontSize="7" fill="#1F4E8C" stroke="none">32 400</text>
                </g>
              ) : (
                <g strokeWidth="1.2" {...ln}>
                  <line x1="0" y1="130" x2="300" y2="130" strokeWidth="2.5" />
                  <path d="M20 130 V50 L140 30 H200 V20 H280 V130" strokeWidth="2.5" />
                  <line x1="20" y1="90" x2="280" y2="90" />
                  <path d="M200 20 L200 40" stroke="#1F4E8C" strokeDasharray="2 2" />
                  {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={60 + i * 40} y1="90" x2={60 + i * 40} y2="130" strokeDasharray="4 3" />)}
                  <path d="M140 30 L170 50" stroke="#1F4E8C" /><text x="172" y="55" fontSize="7" fill="#1F4E8C" stroke="none">daylight</text>
                  <text x="40" y="115" fontSize="7" fill="#1C1C1C" stroke="none">QUAY LEVEL ±0.00</text>
                </g>
              )}
            </svg>
          </div>
        </section>

        <section id="projects" className="border-t border-(--gr)">
          <div className="flex flex-wrap gap-0 border-b border-(--gr)">{['All', 'Residential', 'Cultural', 'Civic'].map((t) => <button key={t} onClick={() => setType(t)} aria-pressed={type === t} className={`border-r border-(--gr) px-4 py-3 text-xs uppercase tracking-[0.2em] ${type === t ? 'bg-(--bp) text-white' : 'hover:bg-(--gr)/5'}`}>{t}</button>)}</div>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.15em] text-(--ag)"><tr><th className="p-3">No.</th><th>Project</th><th className="hidden md:table-cell">Type</th><th>Year</th><th className="hidden pr-3 md:table-cell">Status</th></tr></thead>
            <tbody>{projects.filter((p) => type === 'All' || p[2] === type).map((p) => <tr key={p[0]} className="border-t border-(--gr)/30 transition hover:bg-(--gr) hover:text-(--bg)"><td className="p-3 text-(--bp)">{p[0]}</td><td className="font-bold">{p[1]}</td><td className="hidden md:table-cell">{p[2]}</td><td>{p[3]}</td><td className="hidden pr-3 md:table-cell">{p[4]}</td></tr>)}</tbody>
          </table>
        </section>

        <footer id="office" className="grid border-t border-(--gr) text-xs uppercase tracking-[0.15em] md:grid-cols-4">
          {[['Office', 'Kloosterstraat 9, Antwerp'], ['Partners', 'E. Maes · J. Van Dyck'], ['Scale', '1 : 100 @ A1'], ['Drawn', 'Studio Lintel 2026']].map(([k, v]) => <div key={k} className="border-b border-(--gr) p-3 md:border-b-0 md:border-r md:last:border-r-0"><p className="text-(--ag)">{k}</p><p className="mt-1">{v}</p></div>)}
        </footer>
      </div>
    </div>
  )
}
