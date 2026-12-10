import { useRef, useState } from 'react'
import { tokens } from '../lib/tokens'

const stages = [
  ['Discovery', 'Engineering living cells to sense and respond to inflammation.', 100],
  ['Preclinical', 'Validating safety and response in tissue models.', 100],
  ['Phase I', 'First-in-human safety study across 4 sites.', 62],
  ['Phase II', 'Efficacy in chronic inflammatory disease.', 0],
] as const
type Cell = { id: number; x: number; y: number; s: number; c: string }
const COLS = ['#FF8FA3', '#49D3C1', '#CDEDE4']

export default function Biomorphic() {
  const [cells, setCells] = useState<Cell[]>([{ id: 1, x: 40, y: 40, s: 120, c: COLS[0] }, { id: 2, x: 62, y: 58, s: 90, c: COLS[1] }])
  const [stage, setStage] = useState(2)
  const nextId = useRef(3)
  const divide = (cell: Cell) => {
    if (cells.length >= 12) return
    const id = nextId.current++
    const a = (id * 2.39996) % (Math.PI * 2)
    const child = { id, x: Math.max(8, Math.min(88, cell.x + Math.cos(a) * 14)), y: Math.max(8, Math.min(88, cell.y + Math.sin(a) * 14)), s: Math.max(40, cell.s * 0.75), c: COLS[cells.length % 3] }
    setCells(cells.map((c) => (c.id === cell.id ? { ...c, s: Math.max(40, c.s * 0.8) } : c)).concat(child))
  }
  const blob = (i: number) => ['42% 58% 63% 37% / 41% 44% 56% 59%', '58% 42% 38% 62% / 52% 61% 39% 48%', '36% 64% 52% 48% / 38% 62% 38% 62%'][i % 3]
  return (
    <div style={{ ...tokens({ bg: '#F2F7F5', kp: '#10302B', pk: '#FF8FA3', aq: '#49D3C1', pl: '#CDEDE4' }), fontFamily: "'Bricolage Grotesque', sans-serif" }} className="min-h-screen overflow-hidden bg-(--bg) text-(--kp)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold"><span className="h-7 w-7 animate-[morph_6s_ease-in-out_infinite] bg-(--pk)" />cellula</a>
        <div className="flex gap-6 text-sm">{['Science', 'Pipeline'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--aq)">{l}</a>)}</div>
      </nav>

      <header id="top" className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-extrabold leading-[0.95] md:text-7xl">Medicine that is <span className="font-light italic text-(--aq)">alive.</span></h1>
          <p className="mt-6 max-w-md text-lg font-light">We engineer living therapeutics — cells that sense disease in the body and respond in real time.</p>
          <p className="mt-6 text-sm text-(--kp)/60">Tap a cell to watch it divide ({cells.length}/12)</p>
        </div>
        <div className="relative aspect-square" aria-label="Interactive cell culture">
          <div className="absolute inset-[6%] rounded-full border border-(--aq)/40 bg-white/40" />
          {cells.map((c, i) => (
            <button key={c.id} onClick={() => divide(c)} aria-label="Divide cell" className="absolute -translate-x-1/2 -translate-y-1/2 animate-[morph_9s_ease-in-out_infinite] opacity-80 mix-blend-multiply transition-all duration-700 hover:opacity-100" style={{ left: `${c.x}%`, top: `${c.y}%`, width: c.s, height: c.s, background: `radial-gradient(circle at 35% 35%, #fff8, ${c.c})`, borderRadius: blob(i), animationDelay: `${i * -1.3}s` }}>
              <span className="absolute left-[38%] top-[38%] h-[24%] w-[24%] rounded-full bg-(--kp)/20" />
            </button>
          ))}
        </div>
      </header>

      <section id="science" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-square overflow-hidden" style={{ borderRadius: '58% 42% 38% 62% / 52% 61% 39% 48%' }}><img src="/img/cells.jpg" alt="Cell under a microscope" loading="lazy" className="h-full w-full object-cover" /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[['Sense', 'Synthetic receptors detect inflammatory markers.'], ['Respond', 'Cells release precise doses only where needed.'], ['Remember', 'Circuits adapt to each patient over time.'], ['Retire', 'A built-in kill switch ends therapy safely.']].map(([t, d], i) => (
            <div key={t} className="p-6 transition hover:-translate-y-1" style={{ background: i % 2 ? '#CDEDE4' : '#fff', borderRadius: blob(i) }}>
              <p className="text-2xl font-extrabold">{t}</p><p className="mt-2 text-sm font-light">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pipeline" className="bg-(--kp) px-5 py-16 text-(--bg)">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-extrabold">Pipeline</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-4" role="tablist">
            {stages.map(([n, , p], i) => (
              <button key={n} role="tab" aria-selected={stage === i} onClick={() => setStage(i)} className={`rounded-[40px] p-5 text-left transition ${stage === i ? 'bg-(--aq) text-(--kp)' : 'bg-white/5 hover:bg-white/10'}`}>
                <p className="font-extrabold">{n}</p>
                <div className="mt-3 h-1.5 rounded-full bg-black/20"><div className="h-1.5 rounded-full bg-(--pk)" style={{ width: `${p}%` }} /></div>
              </button>
            ))}
          </div>
          <p key={stage} className="mt-8 max-w-2xl animate-[fade-in_.5s_ease] text-2xl font-light">{stages[stage][1]}</p>
        </div>
      </section>

      <footer className="px-5 py-10 text-center text-sm font-light">Cellula Therapeutics · Basel &amp; Boston · Investigational therapies, not approved for use</footer>
    </div>
  )
}
