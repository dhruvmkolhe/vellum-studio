import { useEffect, useRef, useState } from 'react'
import { tokens } from '../lib/tokens'

const steps = ['Cloning repository acme/web@main', 'Installing dependencies (pnpm, cached)', 'Building 214 routes', 'Optimising 1,204 assets', 'Uploading to 34 edge regions', 'Running smoke checks']

export default function DarkMode() {
  const [spot, setSpot] = useState({ x: 50, y: 20 })
  const [log, setLog] = useState<string[]>([])
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle')
  const timers = useRef<number[]>([])
  const deploy = () => {
    if (state === 'running') return
    timers.current.forEach(clearTimeout)
    setLog([]); setState('running')
    steps.forEach((s, i) => timers.current.push(window.setTimeout(() => setLog((l) => [...l, s]), 450 * (i + 1))))
    timers.current.push(window.setTimeout(() => setState('done'), 450 * (steps.length + 1)))
  }
  useEffect(() => {
    const activeTimers = timers.current
    const k = (e: KeyboardEvent) => { if (e.key.toLowerCase() === 'd' && !(e.target as HTMLElement).closest('input')) deploy() }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); activeTimers.forEach(clearTimeout) }
  })
  const mono = { fontFamily: "'Geist Mono', monospace" }
  return (
    <div onPointerMove={(e) => setSpot({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 })} style={{ ...tokens({ bg: '#0A0A0B', fg: '#EDEDED', el: '#4F8CFF', ok: '#3DDC97', sf: '#151518' }), fontFamily: "'Geist', sans-serif" }} className="relative min-h-screen bg-(--bg) text-(--fg)">
      <div className="pointer-events-none fixed inset-0 transition-[background] duration-300" style={{ background: `radial-gradient(600px circle at ${spot.x}% ${spot.y}%, rgba(79,140,255,.10), transparent 60%)` }} aria-hidden />
      <nav className="sticky top-0 z-20 border-b border-white/[.08] bg-(--bg)/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2 text-sm font-medium"><span className="h-4 w-4 rounded-full bg-gradient-to-br from-(--el) to-(--ok)" />Nightshift</a>
          <div className="hidden gap-6 text-sm text-white/60 md:flex">{['Product', 'Changelog', 'Pricing'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>)}</div>
          <span className="rounded-md border border-white/10 px-2 py-1 text-xs text-white/50" style={mono}>press D to deploy</span>
        </div>
      </nav>

      <header id="top" className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs text-white/70"><span className="h-1.5 w-1.5 rounded-full bg-(--ok)" />v4.2 — Instant rollbacks</span>
        <h1 className="mx-auto mt-6 max-w-3xl bg-gradient-to-b from-white to-white/50 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl">Deploy previews at the speed of thought.</h1>
        <p className="mx-auto mt-5 max-w-xl text-white/60">Every pull request gets a production-grade URL in seconds. Comment, approve and ship without leaving the browser.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={deploy} className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90">{state === 'running' ? 'Deploying…' : 'Run a deploy'}</button>
          <a href="#pricing" className="rounded-lg border border-white/15 px-5 py-2.5 text-sm hover:bg-white/5">Pricing</a>
        </div>

        <div id="product" className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-(--sf) text-left shadow-[0_0_80px_-20px_rgba(79,140,255,.4)]">
          <div className="flex items-center gap-2 border-b border-white/[.08] px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="ml-3 text-xs text-white/40" style={mono}>acme/web — feat/checkout</span></div>
          <div className="min-h-[230px] p-5 text-[13px] leading-7" style={mono} aria-live="polite">
            {state === 'idle' && <p className="text-white/40">$ nightshift deploy --preview<span className="animate-[blink_1s_steps(1)_infinite]">▌</span></p>}
            {log.map((l, i) => <p key={i} className="animate-[fade-in_.3s_ease]"><span className="text-(--el)">›</span> {l} <span className="text-white/30">{(0.3 + i * 0.21).toFixed(2)}s</span></p>)}
            {state === 'done' && <p className="mt-2 text-(--ok)">✓ Ready — preview-7f3a.nightshift.app (1.42s)</p>}
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3">
        {[['Edge-first', 'Served from 34 regions with zero config.', 'md:col-span-2'], ['Rollbacks', 'One click. Zero downtime.', ''], ['Comments', 'Pin feedback to any pixel.', ''], ['Analytics', 'Core Web Vitals per deploy, per route.', 'md:col-span-2']].map(([t, d, c]) => (
          <div key={t} className={`group rounded-xl border border-white/[.08] bg-(--sf) p-6 transition hover:border-white/20 ${c}`}>
            <p className="font-medium">{t}</p><p className="mt-2 text-sm text-white/55">{d}</p>
            <div className="mt-6 h-1 w-10 rounded-full bg-(--el) transition-all group-hover:w-24" />
          </div>
        ))}
      </section>

      <section id="changelog" className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="text-2xl font-bold">Changelog</h2>
        <ul className="mt-6 border-l border-white/10">
          {[['Nov 2026', 'Instant rollbacks across all regions'], ['Oct 2026', 'Branch protection for previews'], ['Sep 2026', 'Geist Mono in the log viewer']].map(([d, t]) => <li key={t} className="relative pb-8 pl-6"><span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-(--el) bg-(--bg)" /><p className="text-xs text-white/40" style={mono}>{d}</p><p className="mt-1">{t}</p></li>)}
        </ul>
      </section>

      <section id="pricing" className="mx-auto grid max-w-6xl gap-4 px-5 pb-20 md:grid-cols-3">
        {[['Hobby', '$0'], ['Pro', '$20'], ['Team', '$80']].map(([n, p], i) => <div key={n} className={`rounded-xl border p-6 ${i === 1 ? 'border-(--el) bg-(--el)/[.06]' : 'border-white/[.08] bg-(--sf)'}`}><p className="text-sm text-white/60">{n}</p><p className="mt-2 text-4xl font-bold">{p}<span className="text-sm font-normal text-white/40">/mo</span></p></div>)}
      </section>

      <footer className="border-t border-white/[.08] px-5 py-8 text-center text-xs text-white/40" style={mono}>© Nightshift Inc. · status: all systems normal</footer>
    </div>
  )
}
