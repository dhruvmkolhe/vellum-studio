import { useEffect, useRef, useState } from 'react'
import { tokens } from '../lib/tokens'

const films = [['Northern Lights', 'Opening night'], ['Velocity', 'Animation'], ['The Quiet Hour', 'Documentary'], ['Shapes of Water', 'Experimental'], ['Last Frame', 'Closing night']]

export default function KineticTypography() {
  const [speed, setSpeed] = useState(1)
  const letters = useRef<(HTMLSpanElement | null)[]>([])
  const [scales, setScales] = useState<number[]>(Array(6).fill(1))
  const [hover, setHover] = useState<number | null>(null)
  const [days] = useState(() => Math.max(0, Math.ceil((new Date(new Date().getFullYear() + 1, 1, 12).getTime() - Date.now()) / 864e5)))
  useEffect(() => {
    let last = window.scrollY, raf = 0
    const on = () => { const v = Math.abs(window.scrollY - last); last = window.scrollY; setSpeed(Math.min(6, 1 + v / 12)); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setTimeout(() => setSpeed(1), 200)) }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const updateScales = (mx: number) => {
    setScales(letters.current.map((el) => { if (!el || mx < 0) return 1; const r = el.getBoundingClientRect(); const d = Math.abs(mx - (r.left + r.width / 2)); return 1 + Math.max(0, 1 - d / 300) * 0.8 }))
  }
  const A = { fontFamily: "'Anton', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#0B0B0B', fg: '#F2F2F2', ac: '#E4FF1A', hp: '#FF2E63' }), fontFamily: "'Barlow', sans-serif" }} className="min-h-screen overflow-hidden bg-(--bg) text-(--fg)">
      <nav className="flex items-center justify-between px-5 py-4 text-sm uppercase md:px-10">
        <a href="#top" className="text-2xl" style={A}>M—F</a>
        <div className="flex gap-6 font-semibold">{['Programme', 'Dates'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--ac)">{l}</a>)}</div>
      </nav>

      <header id="top" onPointerMove={(e) => updateScales(e.clientX)} onPointerLeave={() => updateScales(-1)} className="px-3 pb-6 pt-10 md:px-6">
        <h1 className="flex select-none justify-between text-[26vw] uppercase leading-[0.8] md:text-[22vw]" style={A} aria-label="Motion">
          {'MOTION'.split('').map((c, i) => (
            <span key={i} ref={(el) => { letters.current[i] = el }} aria-hidden className="inline-block origin-bottom transition-transform duration-200 ease-out" style={{ transform: `scaleY(${scales[i]})`, color: scales[i] > 1.5 ? '#E4FF1A' : undefined }}>{c}</span>
          ))}
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 px-2">
          <p className="max-w-md text-lg">International festival of the moving image. Ten days, 140 films, one city that never stops moving.</p>
          <p className="text-sm uppercase tracking-widest text-(--ac)">Move your cursor over the letters ↑</p>
        </div>
      </header>

      <div className="space-y-2 py-6" aria-hidden>
        {[0, 1].map((r) => (
          <div key={r} className={`flex w-max gap-8 whitespace-nowrap text-7xl uppercase md:text-9xl ${r ? 'text-transparent [-webkit-text-stroke:1.5px_#F2F2F2]' : 'text-(--hp)'}`} style={{ ...A, animation: `marquee ${24 / speed}s linear infinite ${r ? 'reverse' : ''}` }}>
            {Array.from({ length: 8 }).map((_, i) => <span key={i}>Frame by frame — </span>)}
          </div>
        ))}
      </div>

      <section id="programme" className="px-5 py-16 md:px-10">
        <p className="mb-6 text-sm uppercase tracking-widest text-(--ac)">Programme 2027</p>
        <ul onMouseLeave={() => setHover(null)}>
          {films.map(([t, k], i) => (
            <li key={t} onMouseEnter={() => setHover(i)} className="border-t border-white/20 last:border-b">
              <a href="#dates" onFocus={() => setHover(i)} className={`flex items-baseline justify-between gap-4 py-3 transition-all duration-300 ${hover === i ? 'bg-(--ac) px-4 text-(--bg)' : hover !== null ? 'opacity-30' : ''}`}>
                <span className="text-5xl uppercase md:text-8xl" style={A}>{t}</span>
                <span className="shrink-0 text-sm font-semibold uppercase">{k}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="dates" className="grid md:grid-cols-2">
        <div className="bg-(--ac) p-10 text-(--bg)"><p className="text-sm font-semibold uppercase">Days to go</p><p className="text-[30vw] leading-none md:text-[15vw]" style={A}>{days}</p></div>
        <div className="flex flex-col justify-between bg-(--hp) p-10"><p className="text-sm font-semibold uppercase">12–21 February</p><p className="text-6xl uppercase leading-none md:text-8xl" style={A}>Ten days.<br />One city.</p></div>
      </section>

      <footer className="overflow-hidden py-6"><div className="flex w-max animate-[marquee_30s_linear_infinite] gap-10 text-3xl uppercase" style={A}>{Array.from({ length: 10 }).map((_, i) => <span key={i}>Motion Festival <span className="text-(--ac)">✦</span></span>)}</div></footer>
    </div>
  )
}
