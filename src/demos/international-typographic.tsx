import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const lines = [
  { id: 'U1', c: '#1F3FBF', pts: [[20, 60], [120, 60], [220, 60], [320, 60], [420, 60]], st: ['Hafen', 'Markt', 'Zentrum', 'Uni', 'Nordpark'] },
  { id: 'U2', c: '#F5C400', pts: [[220, 10], [220, 60], [220, 110], [220, 160]], st: ['Flughafen', 'Zentrum', 'Messe', 'Südbahnhof'] },
  { id: 'U3', c: '#E5352B', pts: [[60, 160], [140, 110], [220, 110], [320, 110], [400, 160]], st: ['Westend', 'Oper', 'Messe', 'Klinikum', 'Ostkreuz'] },
]

export default function InternationalTypographic() {
  const [sel, setSel] = useState('Zentrum')
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  const serving = lines.filter((l) => l.st.includes(sel))
  const deps = serving.flatMap((l, i) => [3 + i * 2, 9 + i * 3].map((m) => ({ l, m, to: l.st[(l.st.indexOf(sel) + 1) % l.st.length] === sel ? l.st[0] : l.st[l.st.length - 1] })))
  return (
    <div style={{ ...tokens({ bg: '#F4F4F0', ink: '#0E0E0E', um: '#1F3FBF', ye: '#F5C400' }), fontFamily: "'Familjen Grotesk', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <nav className="flex items-stretch bg-(--ink) text-white">
        <a href="#top" className="flex items-center gap-3 bg-(--um) px-5 py-4 text-xl font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm text-(--um)">M</span>Linie</a>
        <div className="ml-auto flex">{['Map', 'Departures', 'Signs'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="flex items-center border-l border-white/20 px-4 text-sm font-medium hover:bg-(--ye) hover:text-(--ink) md:px-6">{l} →</a>)}</div>
      </nav>

      <header id="top" className="grid gap-8 px-5 py-14 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="text-sm font-bold">Metro Nord — Wayfinding system 2026</p>
          <h1 className="mt-6 text-6xl font-bold leading-[0.9] tracking-tight md:text-8xl">Find your way<br />without<br />reading.</h1>
        </div>
        <div className="flex flex-col justify-end gap-4 md:col-span-4 md:col-start-9">
          <div className="flex gap-2">{lines.map((l) => <span key={l.id} className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold" style={{ background: l.c, color: l.c === '#F5C400' ? '#0E0E0E' : '#fff' }}>{l.id}</span>)}</div>
          <p className="text-lg leading-snug">One typeface, three colours, eleven pictograms. A signage system designed to be understood in under one second.</p>
        </div>
      </header>

      <section id="map" className="border-t-8 border-(--ink) px-5 py-12 md:px-10">
        <h2 className="text-sm font-bold">01 — Network map · select a station</h2>
        <svg viewBox="0 0 440 175" className="mt-6 w-full" role="group" aria-label="Line map">
          {lines.map((l) => <polyline key={l.id} points={l.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={l.c} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" opacity={serving.includes(l) ? 1 : 0.35} />)}
          {lines.flatMap((l) => l.pts.map((p, i) => ({ p, name: l.st[i] }))).filter((v, i, a) => a.findIndex((x) => x.name === v.name) === i).map(({ p, name }) => (
            <g key={name} role="button" tabIndex={0} aria-label={name} aria-pressed={sel === name} onClick={() => setSel(name)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(name)} className="cursor-pointer">
              <circle cx={p[0]} cy={p[1]} r={sel === name ? 9 : 6} fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
              <text x={p[0]} y={p[1] - 13} textAnchor="middle" fontSize="9" fontWeight={sel === name ? 700 : 500}>{name}</text>
            </g>
          ))}
        </svg>
      </section>

      <section id="departures" className="bg-(--ink) px-5 py-12 text-white md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-5xl font-bold md:text-7xl">{sel}</h2>
          <p className="text-3xl font-bold tabular-nums text-(--ye)">{now.toLocaleTimeString('de-DE')}</p>
        </div>
        <ul className="mt-8">
          {deps.sort((a, b) => a.m - b.m).map(({ l, m, to }, i) => (
            <li key={i} className="grid grid-cols-[56px_1fr_auto] items-center gap-4 border-t border-white/20 py-4 text-2xl font-bold md:text-3xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full text-base" style={{ background: l.c, color: l.c === '#F5C400' ? '#0E0E0E' : '#fff' }}>{l.id}</span>
              <span>→ {to}</span>
              <span className="tabular-nums text-(--ye)">{m} min</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="signs" className="grid grid-cols-2 gap-px bg-(--ink) md:grid-cols-4">
        {[['↑', 'Ausgang', 'Exit'], ['←', 'Gleis 1', 'Platform 1'], ['→', 'Umstieg U2', 'Change U2'], ['↓', 'Aufzug', 'Lift']].map(([a, de, en], i) => (
          <div key={de} className={`flex aspect-square flex-col justify-between p-6 ${i === 2 ? 'bg-(--ye)' : 'bg-(--bg)'}`}>
            <span className="text-7xl font-bold leading-none">{a}</span>
            <span><span className="block text-2xl font-bold">{de}</span><span className="text-sm">{en}</span></span>
          </div>
        ))}
      </section>

      <footer className="flex justify-between px-5 py-6 text-sm font-medium md:px-10"><span>Metro Nord Verkehrsbetriebe</span><span>Set in Familjen Grotesk</span></footer>
    </div>
  )
}
