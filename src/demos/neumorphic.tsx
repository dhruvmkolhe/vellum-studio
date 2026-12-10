import { useRef, useState, type PointerEvent } from 'react'
import { tokens } from '../lib/tokens'

const rooms = ['Living', 'Bedroom', 'Kitchen'] as const
type Room = (typeof rooms)[number]

export default function Neumorphic() {
  const [room, setRoom] = useState<Room>('Living')
  const [temps, setTemps] = useState<Record<Room, number>>({ Living: 21, Bedroom: 18, Kitchen: 20 })
  const [sw, setSw] = useState({ Lights: true, Fan: false, Lock: true, Music: false })
  const dial = useRef<HTMLDivElement>(null)
  const t = temps[room]
  const out = 'shadow-[9px_9px_18px_#c2c8d0,-9px_-9px_18px_#ffffff]'
  const inset = 'shadow-[inset_6px_6px_12px_#c2c8d0,inset_-6px_-6px_12px_#ffffff]'
  const setFromPointer = (e: PointerEvent) => {
    const r = dial.current!.getBoundingClientRect()
    let a = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI + 90
    if (a < 0) a += 360
    const clamped = Math.min(300, Math.max(60, a < 30 ? 360 : a))
    const v = Math.round(10 + ((clamped - 60) / 240) * 20)
    setTemps({ ...temps, [room]: v })
  }
  const angle = 60 + ((t - 10) / 20) * 240
  return (
    <div style={{ ...tokens({ bg: '#E4E9F0', sl: '#3A4556', ac: '#5B7CFA', em: '#FF8A5B' }), fontFamily: "'Quicksand', sans-serif" }} className="min-h-screen bg-(--bg) text-(--sl)">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6">
        <a href="#top" className={`rounded-full px-5 py-2 font-bold ${out}`}>◉ Hearth</a>
        <div className="hidden gap-3 md:flex">{['Control', 'Devices', 'Plans'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className={`rounded-full px-5 py-2 text-sm font-semibold transition active:${inset} ${out} hover:text-(--ac)`}>{l}</a>)}</div>
      </nav>

      <header id="top" className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-10 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold leading-tight">Calm controls for the connected home.</h1>
          <p className="mt-5 text-lg opacity-70">One soft, tactile interface for heating, light and security. No clutter, no glare.</p>
        </div>
        <div id="control" className={`mx-auto rounded-[48px] p-8 ${out}`}>
          <div className={`mx-auto mb-8 flex w-fit rounded-full p-1.5 ${inset}`} role="tablist">
            {rooms.map((r) => <button key={r} role="tab" aria-selected={room === r} onClick={() => setRoom(r)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${room === r ? `${out} text-(--ac)` : 'opacity-60'}`}>{r}</button>)}
          </div>
          <div
            ref={dial}
            role="slider"
            tabIndex={0}
            aria-label={`${room} temperature`}
            aria-valuemin={10}
            aria-valuemax={30}
            aria-valuenow={t}
            onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') setTemps({ ...temps, [room]: Math.min(30, t + 1) }); if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') setTemps({ ...temps, [room]: Math.max(10, t - 1) }) }}
            onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); setFromPointer(e) }}
            onPointerMove={(e) => e.buttons && setFromPointer(e)}
            className={`relative mx-auto h-56 w-56 cursor-grab touch-none rounded-full ${out}`}
          >
            <div className={`absolute inset-6 rounded-full ${inset} flex flex-col items-center justify-center`}>
              <span className="text-5xl font-bold">{t}°</span>
              <span className="text-xs opacity-60">{t > 22 ? 'Warming' : t < 17 ? 'Eco' : 'Comfort'}</span>
            </div>
            <div className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
              <span className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-(--em) shadow-[0_0_10px_#FF8A5B]" />
            </div>
          </div>
          <p className="mt-4 text-center text-xs opacity-60">Drag the dial or use arrow keys</p>
        </div>
      </header>

      <section id="devices" className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-5 py-14 md:grid-cols-4">
        {(Object.keys(sw) as (keyof typeof sw)[]).map((k) => (
          <button key={k} onClick={() => setSw({ ...sw, [k]: !sw[k] })} aria-pressed={sw[k]} className={`flex aspect-square flex-col justify-between rounded-[32px] p-6 text-left transition-all duration-300 ${sw[k] ? inset : out}`}>
            <span className={`h-3 w-3 rounded-full transition ${sw[k] ? 'bg-(--ac) shadow-[0_0_10px_#5B7CFA]' : 'bg-[#c2c8d0]'}`} />
            <span><span className="block text-lg font-bold">{k}</span><span className="text-sm opacity-60">{sw[k] ? 'On' : 'Off'}</span></span>
          </button>
        ))}
      </section>

      <section id="plans" className="mx-auto max-w-5xl px-5 pb-16">
        <div className={`grid gap-6 rounded-[40px] p-8 md:grid-cols-3 ${out}`}>
          {[['Hub', '€149', 'One-time'], ['Sensors', '€29', 'per room'], ['Care', '€3', 'per month']].map(([a, b, c]) => <div key={a} className={`rounded-3xl p-6 ${inset}`}><p className="font-bold">{a}</p><p className="mt-3 text-3xl font-bold text-(--ac)">{b}</p><p className="text-sm opacity-60">{c}</p></div>)}
        </div>
      </section>

      <footer className="px-5 pb-10 text-center text-sm opacity-60">Hearth · Designed to disappear into your home</footer>
    </div>
  )
}
