import { useState } from 'react'

const products = [
  { name: 'Pen No. 1', price: 48, colors: ['#111111', '#B9B4AA', '#3C4A3E'] },
  { name: 'Notebook A5', price: 22, colors: ['#E9E5DC', '#1D1D1D', '#8C6A4F'] },
  { name: 'Desk Tray', price: 64, colors: ['#CFCFCF', '#111111', '#A7988A'] },
]

function Obj({ i, color }: { i: number; color: string }) {
  if (i === 0) return <div className="h-[3px] w-[60%] rotate-[-20deg] rounded-full transition-colors duration-700" style={{ background: color }} />
  if (i === 1) return <div className="aspect-[3/4] w-[38%] rounded-[2px] shadow-[8px_8px_0_rgba(0,0,0,.04)] transition-colors duration-700" style={{ background: color, border: '1px solid #e6e6e6' }} />
  return <div className="h-[14%] w-[60%] rounded-[3px] border-t-4 transition-colors duration-700" style={{ borderColor: color, background: `${color}22` }} />
}

export default function Minimal() {
  const [sel, setSel] = useState([0, 0, 0])
  const [bag, setBag] = useState(0)
  const [added, setAdded] = useState<number | null>(null)
  const add = (i: number) => { setBag(bag + 1); setAdded(i); setTimeout(() => setAdded(null), 1600) }
  return (
    <div style={{ fontFamily: "'Manrope', sans-serif" }} className="min-h-screen bg-white text-[#0F0F0F]">
      <nav className="flex items-center justify-between px-6 py-6 text-sm md:px-16">
        <a href="#top" className="font-medium tracking-tight">Plain</a>
        <div className="flex gap-8 text-[#8A8A8A]">
          <a href="#objects" className="hidden hover:text-black sm:block">Objects</a>
          <a href="#about" className="hidden hover:text-black sm:block">About</a>
          <span className="text-black" aria-live="polite">Bag ({bag})</span>
        </div>
      </nav>

      <header id="top" className="flex min-h-[78vh] flex-col items-center justify-center px-6 text-center">
        <div className="relative flex h-48 w-48 items-center justify-center"><Obj i={0} color="#111" /></div>
        <h1 className="mt-12 text-3xl font-light tracking-tight md:text-5xl">Objects for writing.</h1>
        <p className="mt-4 max-w-sm text-sm text-[#8A8A8A]">Three things, made carefully. Nothing else.</p>
        <a href="#objects" className="mt-10 text-sm underline decoration-[#E6E6E6] underline-offset-8 transition hover:decoration-black">View objects</a>
      </header>

      <section id="objects" className="border-t border-[#E6E6E6]">
        {products.map((p, i) => (
          <div key={p.name} className="grid border-b border-[#E6E6E6] md:grid-cols-2">
            <div className={`flex aspect-square items-center justify-center bg-[#FAFAFA] md:aspect-auto md:min-h-[520px] ${i % 2 ? 'md:order-2' : ''}`}><Obj i={i} color={p.colors[sel[i]]} /></div>
            <div className="flex flex-col justify-center gap-6 p-8 md:p-16">
              <span className="text-xs text-[#8A8A8A]">0{i + 1}</span>
              <h2 className="text-2xl font-light">{p.name}</h2>
              <p className="text-sm text-[#8A8A8A]">€{p.price}</p>
              <div className="flex gap-3" role="radiogroup" aria-label={`${p.name} colour`}>
                {p.colors.map((c, k) => (
                  <button key={c} role="radio" aria-checked={sel[i] === k} aria-label={`Colour ${k + 1}`} onClick={() => setSel(sel.map((v, j) => (j === i ? k : v)))} className={`h-5 w-5 rounded-full ring-offset-4 transition ${sel[i] === k ? 'ring-1 ring-black' : ''}`} style={{ background: c, border: '1px solid #e6e6e6' }} />
                ))}
              </div>
              <button onClick={() => add(i)} className="w-fit border-b border-black pb-1 text-sm transition-opacity hover:opacity-50">{added === i ? 'Added — thank you' : 'Add to bag'}</button>
            </div>
          </div>
        ))}
      </section>

      <section id="about" className="px-6 py-32 text-center md:px-16">
        <p className="mx-auto max-w-xl text-xl font-light leading-relaxed md:text-2xl">We make fewer things so that each one can be better. Every object is designed to last a decade and to be repaired, not replaced.</p>
      </section>

      <footer className="flex justify-between border-t border-[#E6E6E6] px-6 py-8 text-xs text-[#8A8A8A] md:px-16"><span>Plain ©</span><a href="#top" className="hover:text-black">Top</a></footer>
    </div>
  )
}
