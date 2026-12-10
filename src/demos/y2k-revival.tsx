import { useRef, useState, type PointerEvent } from 'react'
import { tokens } from '../lib/tokens'

const products = [['Star Clip Set', 12, '#FF6FD8'], ['Chrome Heart Ring', 28, '#3BE8FF'], ['Butterfly Shades', 34, '#B9A2FF'], ['Glitter Phone Charm', 9, '#FFD1F0']] as const

export default function Y2KRevival() {
  const [cart, setCart] = useState(0)
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([])
  const [wins, setWins] = useState([{ x: 8, y: 30, open: true }, { x: 55, y: 50, open: true }])
  const drag = useRef<{ i: number; dx: number; dy: number } | null>(null)
  const area = useRef<HTMLDivElement>(null)
  const last = useRef(0)
  const spark = (e: PointerEvent) => {
    const now = Date.now()
    if (now - last.current < 60) return
    last.current = now
    const id = now + Math.random()
    setSparks((s) => [...s.slice(-14), { id, x: e.clientX, y: e.clientY }])
    setTimeout(() => setSparks((s) => s.filter((p) => p.id !== id)), 700)
  }
  const move = (e: PointerEvent) => {
    if (!drag.current || !area.current) return
    const r = area.current.getBoundingClientRect()
    const { i, dx, dy } = drag.current
    setWins((w) => w.map((v, k) => (k === i ? { ...v, x: Math.max(0, Math.min(70, ((e.clientX - r.left - dx) / r.width) * 100)), y: Math.max(0, Math.min(70, ((e.clientY - r.top - dy) / r.height) * 100)) } : v)))
  }
  const S = { fontFamily: "'Syncopate', sans-serif" }
  const chrome = 'bg-[linear-gradient(180deg,#fff_0%,#C0C7D6_45%,#6b7280_52%,#e5e7eb_70%,#fff_100%)]'
  const holo = 'bg-[linear-gradient(120deg,#FF6FD8,#3BE8FF,#B9A2FF,#FFD1F0,#3BE8FF)] bg-[length:300%_300%] animate-[gradient-pan_8s_ease_infinite]'
  return (
    <div onPointerMove={spark} style={{ ...tokens({ bg: '#E9F1FF', uv: '#1B1464', bb: '#FF6FD8', cy: '#3BE8FF' }), fontFamily: "'Comfortaa', sans-serif" }} className="relative min-h-screen overflow-hidden bg-(--bg) text-(--uv)">
      {sparks.map((s) => <span key={s.id} className="pointer-events-none fixed z-50 animate-[twinkle_.7s_ease-out_forwards] text-lg text-(--bb)" style={{ left: s.x - 8, top: s.y - 10 }} aria-hidden>✦</span>)}
      <div className="overflow-hidden bg-(--uv) py-1.5 text-xs text-(--cy)"><div className="flex w-max animate-[marquee_25s_linear_infinite] gap-10">{Array.from({ length: 10 }).map((_, i) => <span key={i}>★ FREE SHIPPING OVER $40 ★ NEW DROP EVERY FRIDAY ★ U R SO SHINY</span>)}</div></div>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className={`rounded-full px-5 py-2 text-sm font-bold shadow-[inset_0_2px_0_#fff,0_4px_10px_rgba(27,20,100,.2)] ${chrome}`} style={S}>GLITTER.FM</a>
        <div className="flex items-center gap-3"><a href="#shop" className="rounded-full border-2 border-(--uv) px-4 py-1.5 text-sm font-bold hover:bg-(--uv) hover:text-white">shop</a><span className={`rounded-full px-4 py-1.5 text-sm font-bold text-white ${holo}`} aria-live="polite">cart ({cart})</span></div>
      </nav>

      <header id="top" ref={area} onPointerMove={move} onPointerUp={() => (drag.current = null)} className="relative mx-auto h-[640px] max-w-6xl px-5">
        <h1 className="relative z-0 pt-10 text-center text-[13vw] font-bold leading-[0.9] md:text-[8.5rem]" style={S}>
          <span className={`bg-clip-text text-transparent ${holo}`}>Extremely</span><br /><span className="text-(--uv)">Online</span>
        </h1>
        <p className="mt-4 text-center text-sm">drag the windows around → they’re real ✦</p>
        {wins.map((w, i) => w.open && (
          <div key={i} className="absolute z-10 w-[min(320px,80vw)] overflow-hidden rounded-xl border-2 border-(--uv) bg-white shadow-[6px_6px_0_#1B1464]" style={{ left: `${w.x}%`, top: `${w.y}%` }}>
            <div onPointerDown={(e) => { const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect(); drag.current = { i, dx: e.clientX - r.left, dy: e.clientY - r.top }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId) }} className={`flex cursor-move touch-none items-center justify-between px-3 py-2 text-xs font-bold text-white ${holo}`}>
              <span>{i ? 'new_drop.exe' : 'my_space.html'}</span>
              <button onClick={() => setWins(wins.map((v, k) => (k === i ? { ...v, open: false } : v)))} aria-label="Close window" className="h-5 w-5 rounded bg-white/40 leading-none">×</button>
            </div>
            <div className="p-4">
              {i ? (<><p className="text-sm">The Chrome Heart Ring is BACK ♡</p><button onClick={() => setCart(cart + 1)} className={`mt-3 w-full rounded-full py-2 text-sm font-bold shadow-[inset_0_2px_0_#fff] ${chrome}`}>add 2 cart →</button></>) : (<><img src="/img/portrait.jpg" alt="Profile photo" loading="lazy" className="h-28 w-full rounded-lg object-cover hue-rotate-[290deg] saturate-150" /><p className="mt-2 text-xs">mood: sparkly ✦ listening to: dial-up</p></>)}
            </div>
          </div>
        ))}
        {wins.some((w) => !w.open) && <button onClick={() => setWins(wins.map((v) => ({ ...v, open: true })))} className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border-2 border-(--uv) bg-white px-4 py-2 text-xs font-bold">reopen windows</button>}
      </header>

      <section id="shop" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold" style={S}>New drop ✦</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map(([n, p, c]) => (
            <div key={n} className="group rounded-[28px] border-2 border-(--uv) bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#1B1464]">
              <div className="relative flex aspect-square items-center justify-center rounded-[20px]" style={{ background: `radial-gradient(circle at 30% 30%, #fff, ${c})` }}>
                <span className="text-6xl drop-shadow-[0_4px_0_rgba(27,20,100,.3)] transition group-hover:rotate-12">{['★', '♡', '❋', '✦'][products.findIndex((x) => x[0] === n)]}</span>
              </div>
              <p className="mt-3 text-sm font-bold">{n}</p>
              <div className="mt-1 flex items-center justify-between"><span>${p}</span><button onClick={() => setCart(cart + 1)} className="rounded-full bg-(--uv) px-3 py-1 text-xs text-white hover:bg-(--bb)">+ add</button></div>
            </div>
          ))}
        </div>
      </section>

      <footer className={`px-5 py-10 text-center text-sm font-bold text-white ${holo}`} style={S}>GLITTER.FM © 2000–2026 ✦ best viewed in any browser</footer>
    </div>
  )
}
