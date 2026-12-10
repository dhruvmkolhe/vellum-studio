import { useState } from 'react'
import { tokens } from '../lib/tokens'

const zones = [
  { max: 200, name: 'Sunlight zone', life: 'Plankton, tuna, sea turtles', bg: '#E8F0FA', ink: '#0B1D3A' },
  { max: 1000, name: 'Twilight zone', life: 'Lanternfish, swordfish, squid', bg: '#A9C3EA', ink: '#0B1D3A' },
  { max: 4000, name: 'Midnight zone', life: 'Anglerfish, giant squid', bg: '#1E4A8C', ink: '#E8F0FA' },
  { max: 11000, name: 'Hadal zone', life: 'Amphipods, snailfish', bg: '#0B1D3A', ink: '#A9C3EA' },
]
const expeditions = { Arctic: 'Mapping meltwater currents beneath Greenland’s ice shelves.', Pacific: 'Sampling hydrothermal vents along the East Pacific Rise.', Atlantic: 'Tracking carbon uptake across the Gulf Stream.' }
type Ex = keyof typeof expeditions

export default function Monochromatic() {
  const [depth, setDepth] = useState(0)
  const [ex, setEx] = useState<Ex>('Pacific')
  const z = zones.find((x) => depth <= x.max) ?? zones[3]
  return (
    <div style={{ ...tokens({ b50: '#E8F0FA', b200: '#A9C3EA', b400: '#5E8BD1', b700: '#1E4A8C', b950: '#0B1D3A' }), fontFamily: "'Sora', sans-serif" }} className="min-h-screen bg-(--b50) text-(--b950)">
      <nav className="flex items-center justify-between bg-(--b950) px-5 py-4 text-(--b50) md:px-10">
        <a href="#top" className="font-extrabold tracking-tight">TIDE<span className="text-(--b400)">/</span>INSTITUTE</a>
        <div className="flex gap-6 text-sm font-light">{['Depth', 'Expeditions'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--b200)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative overflow-hidden bg-(--b700)">
        <img src="/img/landscape.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-luminosity grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-(--b700)/40 to-(--b950)" />
        <div className="relative px-5 py-28 text-(--b50) md:px-10 md:py-40">
          <p className="text-sm font-light tracking-[0.3em] text-(--b200)">OCEAN RESEARCH SINCE 1971</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-extralight leading-[1.05] md:text-8xl">Ninety-five percent of the ocean is <span className="font-extrabold">unexplored.</span></h1>
        </div>
      </header>

      <section id="depth" className="transition-colors duration-700" style={{ background: z.bg, color: z.ink }}>
        <div className="grid gap-10 px-5 py-20 md:grid-cols-[1fr_2fr] md:px-10">
          <div>
            <label htmlFor="depth" className="text-sm font-light tracking-[0.2em]">DIVE — DRAG TO DESCEND</label>
            <input id="depth" type="range" min={0} max={11000} step={50} value={depth} onChange={(e) => setDepth(+e.target.value)} className="mt-4 w-full accent-(--b400)" />
            <p className="mt-6 text-7xl font-extrabold tabular-nums md:text-8xl">{depth.toLocaleString('en-US')}<span className="text-2xl font-light"> m</span></p>
          </div>
          <div className="grid content-end gap-6 sm:grid-cols-3">
            <div className="sm:col-span-3"><p className="text-3xl font-semibold">{z.name}</p><p className="mt-2 font-light opacity-80">{z.life}</p></div>
            {[['Pressure', `${Math.round(1 + depth / 10)} atm`], ['Light', depth < 200 ? 'Bright' : depth < 1000 ? 'Faint' : 'None'], ['Temp', `${Math.max(1, Math.round(20 - depth / 250))}°C`]].map(([k, v]) => (
              <div key={k} className="border-t pt-3" style={{ borderColor: z.ink }}><p className="text-xs tracking-[0.2em] opacity-70">{k.toUpperCase()}</p><p className="text-2xl font-semibold">{v}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="expeditions" className="bg-(--b200) px-5 py-20 md:px-10">
        <h2 className="text-4xl font-extralight">Current <span className="font-extrabold">expeditions</span></h2>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {(Object.keys(expeditions) as Ex[]).map((e) => <button key={e} role="tab" aria-selected={ex === e} onClick={() => setEx(e)} className={`rounded-full px-5 py-2 text-sm transition ${ex === e ? 'bg-(--b950) text-(--b50)' : 'bg-(--b50)/60 hover:bg-(--b50)'}`}>{e}</button>)}
        </div>
        <p key={ex} className="mt-8 max-w-2xl animate-[fade-in_.5s_ease] text-2xl font-light leading-snug">{expeditions[ex]}</p>
        <div className="mt-12 grid grid-cols-2 gap-px bg-(--b400) md:grid-cols-4">
          {[['3', 'research vessels'], ['48', 'scientists'], ['212', 'sensors deployed'], ['1.4 PB', 'open data']].map(([n, l]) => <div key={l} className="bg-(--b200) p-6"><p className="text-4xl font-extrabold text-(--b700)">{n}</p><p className="text-sm font-light">{l}</p></div>)}
        </div>
      </section>

      <footer className="bg-(--b950) px-5 py-10 text-sm font-light text-(--b200) md:px-10">Tide Institute · One hue, nine values, infinite depth.</footer>
    </div>
  )
}
