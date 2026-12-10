import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const modes = {
  ECO: { c: '#05D9E8', power: 40, range: 92, accel: 35, txt: 'Range priority. Silent city cruise.' },
  SPORT: { c: '#F9F002', power: 75, range: 64, accel: 72, txt: 'Torque vectoring active. Suspension -12mm.' },
  OVERDRIVE: { c: '#FF2A6D', power: 100, range: 38, accel: 100, txt: 'All 4 motors unlocked. 0–100 in 1.9s.' },
}
type M = keyof typeof modes
const boot = ['KURO OS v9.2 — INITIALISING', 'NEURAL LINK ............ OK', 'BATTERY CELLS 4096 ...... OK', 'LIDAR ARRAY ............ OK', 'WELCOME, DRIVER.']

export default function Cyberpunk() {
  const [mode, setMode] = useState<M>('SPORT')
  const [lines, setLines] = useState(0)
  useEffect(() => { if (lines >= boot.length) return; const t = setTimeout(() => setLines(lines + 1), 380); return () => clearTimeout(t) }, [lines])
  const booted = lines >= boot.length
  const m = modes[mode]
  const C = { fontFamily: "'Chakra Petch', sans-serif" }
  const clip = '[clip-path:polygon(0_0,calc(100%-18px)_0,100%_18px,100%_100%,18px_100%,0_calc(100%-18px))]'
  return (
    <div style={{ ...tokens({ bg: '#07060D', ic: '#E6F1FF', pk: '#FF2A6D', cy: '#05D9E8', vy: '#F9F002', ac: m.c }), fontFamily: "'Share Tech Mono', monospace" }} className="relative min-h-screen overflow-hidden bg-(--bg) text-(--ic)">
      <style>{'.cp-glitch{position:relative}.cp-glitch:hover::before,.cp-glitch:hover::after{content:attr(data-text);position:absolute;inset:0}.cp-glitch:hover::before{color:#05D9E8;animation:glitch .3s infinite;clip-path:inset(0 0 55% 0)}.cp-glitch:hover::after{color:#FF2A6D;animation:glitch .3s infinite reverse;clip-path:inset(50% 0 0 0)}'}</style>
      <div className="pointer-events-none fixed inset-0 z-40 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.6) 0 1px, transparent 1px 3px)' }} aria-hidden />
      {!booted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--bg) p-6" role="status">
          <div className="w-full max-w-md text-sm text-(--cy)">{boot.slice(0, lines).map((l) => <p key={l}>&gt; {l}</p>)}<span className="animate-[blink_1s_steps(1)_infinite]">█</span><button onClick={() => setLines(boot.length)} className="mt-6 block text-xs text-(--ic)/60 underline">skip boot</button></div>
        </div>
      )}

      <nav className="relative z-10 flex items-center justify-between border-b border-(--cy)/30 px-5 py-3 md:px-10">
        <a href="#top" className="text-2xl font-bold tracking-[0.3em] text-(--pk) drop-shadow-[0_0_8px_#FF2A6D]" style={C}>KURO</a>
        <div className="flex gap-5 text-xs uppercase">{['Modes', 'Specs', 'Reserve'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--cy)">// {l}</a>)}</div>
      </nav>

      <header id="top" className="relative min-h-[88vh] px-5 py-14 md:px-10">
        <img src="/img/neon.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" style={{ filter: 'hue-rotate(-30deg) saturate(1.6) contrast(1.2)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-(--bg) via-(--bg)/50 to-transparent" />
        <p className="absolute right-6 top-10 text-6xl text-(--pk)/20 md:text-9xl" style={{ writingMode: 'vertical-rl' }} aria-hidden>クロモータース</p>
        <div className="relative max-w-3xl pt-16">
          <p className="text-xs text-(--cy)">[ NEO-OSAKA · SECTOR 7 · 2077 ]</p>
          <h1 className="cp-glitch mt-4 text-6xl font-bold uppercase leading-[0.9] md:text-8xl" data-text="Drive the night." style={C}>Drive the night.</h1>
          <p className="mt-6 max-w-md text-(--ic)/80">KURO-01. A 1,400 kW electric hypercar with a neural co-pilot and an attitude problem.</p>
          <a href="#reserve" className={`mt-8 inline-block bg-(--pk) px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-(--bg) shadow-[0_0_24px_#FF2A6D] transition hover:bg-(--vy) ${clip}`} style={C}>Reserve yours →</a>
        </div>
      </header>

      <section id="modes" className="relative px-5 py-16 md:px-10">
        <h2 className="text-3xl font-bold uppercase" style={C}>Drive modes</h2>
        <div className="mt-6 flex flex-wrap gap-3">{(Object.keys(modes) as M[]).map((k) => <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k} className={`border px-6 py-3 text-sm font-bold tracking-[0.2em] transition ${clip}`} style={{ ...C, borderColor: modes[k].c, background: mode === k ? modes[k].c : 'transparent', color: mode === k ? '#07060D' : modes[k].c, boxShadow: mode === k ? `0 0 20px ${modes[k].c}` : 'none' }}>{k}</button>)}</div>
        <div className={`mt-8 grid gap-6 border border-(--ac)/50 bg-(--ac)/[.04] p-6 md:grid-cols-2 ${clip}`}>
          <p className="text-xl" style={{ color: m.c }}>&gt; {m.txt}</p>
          <div className="space-y-4">
            {[['POWER', m.power], ['RANGE', m.range], ['ACCEL', m.accel]].map(([k, v]) => (
              <div key={k as string}><div className="flex justify-between text-xs"><span>{k}</span><span>{v}%</span></div><div className="mt-1 h-2 bg-white/10"><div className="h-2 transition-all duration-700" style={{ width: `${v}%`, background: m.c, boxShadow: `0 0 12px ${m.c}` }} /></div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="specs" className="grid grid-cols-2 gap-px bg-(--cy)/20 md:grid-cols-4">
        {[['TOP SPEED', '412 KM/H'], ['0–100', '1.9 S'], ['RANGE', '720 KM'], ['CHARGE', '8 MIN']].map(([k, v]) => <div key={k} className="bg-(--bg) p-6"><p className="text-xs text-(--cy)">{k}</p><p className="mt-2 text-3xl font-bold" style={C}>{v}</p></div>)}
      </section>

      <footer id="reserve" className="relative px-5 py-16 text-center md:px-10">
        <p className="text-4xl font-bold uppercase text-(--vy) drop-shadow-[0_0_10px_#F9F002]" style={C}>Limited to 77 units.</p>
        <p className="mt-3 text-sm text-(--ic)/60">KURO Motors · Neo-Osaka · ¥ by private allocation</p>
      </footer>
    </div>
  )
}
