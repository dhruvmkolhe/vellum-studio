import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

export default function GradientModern() {
  const [annual, setAnnual] = useState(true)
  const [left, setLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [running])
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  const pct = 1 - left / (25 * 60)
  const grad = 'bg-[linear-gradient(120deg,#FF6EC7,#7873F5,#4ADEDE,#FFB86B,#FF6EC7)] bg-[length:300%_300%] animate-[gradient-pan_12s_ease_infinite]'
  return (
    <div style={{ ...tokens({ bg: '#0B0720', fl: '#FF6EC7', pe: '#7873F5', aq: '#4ADEDE', ap: '#FFB86B' }), fontFamily: "'Urbanist', sans-serif" }} className="relative min-h-screen overflow-hidden bg-(--bg) text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] opacity-60 blur-[100px]" aria-hidden>
        <div className={`absolute left-1/2 top-[-200px] h-[600px] w-[900px] -translate-x-1/2 rounded-full ${grad}`} />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\")" }} aria-hidden />

      <div className="relative">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="#top" className="flex items-center gap-2 text-lg font-extrabold"><span className={`h-6 w-6 rounded-lg ${grad}`} />Flowstate</a>
          <div className="hidden gap-8 text-sm text-white/70 md:flex">{['Product', 'Pricing'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>)}</div>
          <a href="#pricing" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-(--bg)">Get Flowstate</a>
        </nav>

        <header id="top" className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center">
          <span className="inline-block rounded-full p-px"><span className={`block rounded-full p-px ${grad}`}><span className="block rounded-full bg-(--bg) px-4 py-1 text-xs">New · Team focus rooms</span></span></span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">Deep work for <span className={`bg-clip-text text-transparent ${grad}`}>distributed teams.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">Flowstate silences notifications, syncs focus blocks across timezones and shows your team when it’s safe to interrupt.</p>
        </header>

        <section id="product" className="mx-auto max-w-4xl px-5 pb-16">
          <div className={`rounded-3xl p-px ${grad}`}>
            <div className="grid gap-8 rounded-3xl bg-(--bg)/95 p-8 md:grid-cols-[auto_1fr] md:items-center">
              <div className="relative mx-auto h-48 w-48">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="6" /><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gm)" strokeWidth="6" strokeLinecap="round" strokeDasharray={276.5} strokeDashoffset={276.5 * (1 - pct)} className="transition-[stroke-dashoffset] duration-1000" /><defs><linearGradient id="gm"><stop stopColor="#FF6EC7" /><stop offset=".5" stopColor="#7873F5" /><stop offset="1" stopColor="#4ADEDE" /></linearGradient></defs></svg>
                <p className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold tabular-nums" aria-live="off">{mm}:{ss}</p>
              </div>
              <div>
                <p className="text-sm text-white/50">Focus session</p>
                <p className="mt-1 text-2xl font-semibold">Write Q1 product narrative</p>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setRunning(!running)} className="rounded-full bg-white px-6 py-2.5 font-semibold text-(--bg)">{running ? 'Pause' : left < 25 * 60 ? 'Resume' : 'Start focus'}</button>
                  <button onClick={() => { setRunning(false); setLeft(25 * 60) }} className="rounded-full border border-white/20 px-6 py-2.5">Reset</button>
                </div>
                <div className="mt-6 flex -space-x-2">{['#FF6EC7', '#7873F5', '#4ADEDE', '#FFB86B'].map((c, i) => <span key={c} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-(--bg) text-xs font-bold text-(--bg)" style={{ background: c }}>{'AKLM'[i]}</span>)}<span className="pl-4 text-sm text-white/60">4 teammates in focus</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {[['2.1h', 'more deep work / day'], ['-38%', 'context switches'], ['24', 'timezones synced'], ['4.8★', 'average app rating']].map(([n, l]) => <div key={l} className="rounded-2xl border border-white/10 bg-white/[.03] p-6"><p className={`bg-clip-text text-4xl font-extrabold text-transparent ${grad}`}>{n}</p><p className="mt-1 text-sm text-white/60">{l}</p></div>)}
        </section>

        <section id="pricing" className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col items-center">
            <h2 className="text-4xl font-extrabold">Simple pricing</h2>
            <button onClick={() => setAnnual(!annual)} aria-pressed={annual} className="mt-6 flex items-center gap-3 rounded-full border border-white/15 p-1 text-sm">
              <span className={`rounded-full px-4 py-1.5 ${!annual ? 'bg-white text-(--bg)' : ''}`}>Monthly</span>
              <span className={`rounded-full px-4 py-1.5 ${annual ? 'bg-white text-(--bg)' : ''}`}>Annual −20%</span>
            </button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[['Solo', 0, 0], ['Team', 10, 8], ['Company', 18, 14]].map(([n, m, a], i) => (
              <div key={n} className={`rounded-3xl p-px ${i === 1 ? grad : 'bg-white/10'}`}>
                <div className="h-full rounded-3xl bg-(--bg) p-8">
                  <p className="font-semibold">{n}</p>
                  <p className="mt-4 text-5xl font-extrabold">${annual ? a : m}<span className="text-base font-normal text-white/50">/user/mo</span></p>
                  <a href="#top" className={`mt-8 block rounded-full py-3 text-center font-semibold ${i === 1 ? 'bg-white text-(--bg)' : 'border border-white/20'}`}>Choose {n}</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-white/50">Flowstate — protect the hours that matter.</footer>
      </div>
    </div>
  )
}
