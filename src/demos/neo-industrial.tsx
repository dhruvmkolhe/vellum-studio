import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const steps = ['Cut', 'Bend', 'Weld', 'Finish']
const materials = { 'Mild steel': 1, Stainless: 1.8, Aluminium: 1.4, 'Corten': 1.6 }
type Mat = keyof typeof materials

export default function NeoIndustrial() {
  const [active, setActive] = useState(-1)
  const [running, setRunning] = useState(false)
  const [mat, setMat] = useState<Mat>('Mild steel')
  const [qty, setQty] = useState(50)
  const [thick, setThick] = useState(3)
  useEffect(() => {
    if (!running) return
    if (active >= steps.length - 1) { const t = setTimeout(() => setRunning(false), 900); return () => clearTimeout(t) }
    const t = setTimeout(() => setActive(active + 1), 900)
    return () => clearTimeout(t)
  }, [running, active])
  const est = Math.round((40 + thick * 12) * materials[mat] * qty * (qty > 100 ? 0.82 : 1))
  const S = { fontFamily: "'Saira Stencil One', sans-serif" }
  const hazard = { background: 'repeating-linear-gradient(-45deg, #FFC21A 0 18px, #1E1F1C 18px 36px)' }
  const rivets = <>{['left-2 top-2', 'right-2 top-2', 'left-2 bottom-2', 'right-2 bottom-2'].map((p) => <span key={p} className={`absolute ${p} h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#d0d4d6] to-[#5a6266] shadow-inner`} />)}</>
  return (
    <div style={{ ...tokens({ bg: '#1E1F1C', cv: '#E7E3D9', sy: '#FFC21A', ru: '#A6492C', st: '#7A8288' }), fontFamily: "'Saira Condensed', sans-serif" }} className="min-h-screen bg-(--bg) text-(--cv)">
      <div className="h-3" style={hazard} />
      <nav className="flex items-center justify-between px-5 py-4 uppercase md:px-10">
        <a href="#top" className="text-2xl text-(--sy)" style={S}>FORGE &amp; RIVET</a>
        <div className="flex gap-6 text-sm font-semibold tracking-[0.15em]">{['Process', 'Quote'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--sy)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative min-h-[70vh] overflow-hidden">
        <img src="/img/factory.jpg" alt="Industrial factory interior" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'grayscale(.7) contrast(1.15) brightness(.55)' }} />
        <div className="relative px-5 py-20 md:px-10">
          <p className="inline-block bg-(--sy) px-3 py-1 text-sm font-extrabold uppercase tracking-[0.2em] text-(--bg)">ISO 9001 · EN 1090 EXC3</p>
          <h1 className="mt-6 text-6xl uppercase leading-[0.9] md:text-9xl" style={S}>Precision<br />metal<br /><span className="text-(--sy)">fabrication.</span></h1>
          <p className="mt-6 max-w-md text-xl font-light">Laser cutting, CNC bending and certified welding for architects, OEMs and builders. From one-off prototypes to 10,000-part runs.</p>
        </div>
      </header>

      <section id="process" className="px-5 py-16 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-5xl uppercase" style={S}>The line</h2>
          <button onClick={() => { setActive(0); setRunning(true) }} disabled={running} className="bg-(--sy) px-6 py-3 text-lg font-extrabold uppercase tracking-[0.15em] text-(--bg) transition hover:bg-(--cv) disabled:opacity-50">{running ? 'Line running…' : '▶ Run the line'}</button>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s} className={`relative border-2 p-6 pt-8 transition-colors duration-500 ${i <= active ? 'border-(--sy) bg-(--sy)/10' : 'border-(--st)/40 bg-[#262724]'}`}>
              {rivets}
              <p className="text-6xl text-(--st)" style={S}>0{i + 1}</p>
              <p className="mt-4 text-2xl font-extrabold uppercase">{s}</p>
              <div className="mt-4 h-2 bg-black/40"><div className="h-2 bg-(--sy) transition-all duration-700" style={{ width: i < active ? '100%' : i === active ? (running ? '100%' : '100%') : '0%' }} /></div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-(--st)">{i < active || (i === active && !running && active === steps.length - 1) ? 'Complete' : i === active ? 'In progress' : 'Queued'}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="px-5 pb-16 md:px-10">
        <div className="relative grid gap-8 border-2 border-(--st)/50 bg-[#262724] p-6 md:grid-cols-2 md:p-10">
          {rivets}
          <div className="space-y-6">
            <h2 className="text-4xl uppercase" style={S}>Quick estimate</h2>
            <div><p className="text-sm uppercase tracking-[0.2em] text-(--st)">Material</p><div className="mt-2 flex flex-wrap gap-2">{(Object.keys(materials) as Mat[]).map((m) => <button key={m} onClick={() => setMat(m)} aria-pressed={mat === m} className={`border-2 px-3 py-1.5 text-sm font-semibold uppercase ${mat === m ? 'border-(--sy) bg-(--sy) text-(--bg)' : 'border-(--st)/50 hover:border-(--sy)'}`}>{m}</button>)}</div></div>
            <label className="block text-sm uppercase tracking-[0.2em] text-(--st)">Quantity: <span className="text-(--cv)">{qty}</span><input type="range" min={1} max={500} value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-2 block w-full accent-(--sy)" /></label>
            <label className="block text-sm uppercase tracking-[0.2em] text-(--st)">Thickness: <span className="text-(--cv)">{thick} mm</span><input type="range" min={1} max={20} value={thick} onChange={(e) => setThick(+e.target.value)} className="mt-2 block w-full accent-(--sy)" /></label>
          </div>
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-(--sy)/50 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-(--st)">Indicative price</p>
            <p className="mt-2 text-6xl text-(--sy)" style={S}>€{est.toLocaleString('en-US')}</p>
            <p className="mt-2 text-sm">≈ €{Math.round(est / qty)} per part {qty > 100 && '· volume discount applied'}</p>
            <p className="mt-4 text-xs text-(--st)">Illustrative estimate for this design demonstration.</p>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 border-t-2 border-(--st)/30 px-5 py-6 text-sm uppercase tracking-[0.2em] md:px-10"><span className="text-(--sy)" style={S}>F&amp;R</span><span>Unit 7, Riverside Works, Sheffield</span></footer>
      <div className="h-3" style={hazard} />
    </div>
  )
}
