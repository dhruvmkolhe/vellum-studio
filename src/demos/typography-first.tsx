import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const words = ['brands', 'products', 'ideas', 'companies', 'places']
const services = [
  ['Naming', 'n. The art of finding a word that can carry a company for fifty years.'],
  ['Verbal identity', 'n. How a brand sounds when nobody is looking at the logo.'],
  ['Copywriting', 'n. Sentences that earn the next sentence.'],
  ['Editorial', 'n. Long-form thinking, edited until it reads short.'],
]

export default function TypographyFirst() {
  const [w, setW] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const [sample, setSample] = useState('Words build worlds.')
  const [size, setSize] = useState(96)
  const [italic, setItalic] = useState(true)
  useEffect(() => { const t = setInterval(() => setW((x) => (x + 1) % words.length), 2200); return () => clearInterval(t) }, [])
  const S = { fontFamily: "'Instrument Serif', serif" }
  return (
    <div style={{ ...tokens({ bg: '#EDEAE4', ink: '#121212', ve: '#E2421B' }), fontFamily: "'Instrument Sans', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <nav className="flex items-baseline justify-between px-5 py-5 text-sm md:px-10">
        <a href="#top" className="text-2xl" style={S}>Wordhouse<span className="text-(--ve)">.</span></a>
        <div className="flex gap-6">{['Services', 'Specimen', 'Contact'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="underline-offset-4 hover:underline">{l}</a>)}</div>
      </nav>

      <header id="top" className="px-5 pb-20 pt-10 md:px-10">
        <h1 className="text-[17vw] leading-[0.85] tracking-[-0.03em] md:text-[12.5vw]" style={S}>
          We name<br />
          <button onClick={() => setW((w + 1) % words.length)} className="relative inline-block text-left italic text-(--ve)" aria-label={`Next word, currently ${words[w]}`}>
            <span key={w} className="inline-block animate-[rise_.6s_cubic-bezier(.2,.8,.2,1)]">{words[w]}</span><span className="text-(--ink)">.</span>
          </button>
        </h1>
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <p className="text-xl leading-snug md:col-span-4 md:col-start-7">A naming and copywriting studio. We believe the right word, set well, does more than any image can.</p>
          <p className="text-sm md:col-span-2 md:col-start-11">— Est. 2014<br />Amsterdam &amp; Lisbon</p>
        </div>
      </header>

      <section id="services" className="border-t border-(--ink) px-5 md:px-10">
        <ul onMouseLeave={() => setHover(null)}>
          {services.map(([s, d], i) => (
            <li key={s} onMouseEnter={() => setHover(i)} className="grid border-b border-(--ink) py-6 md:grid-cols-12">
              <span className="text-sm md:col-span-1">({String(i + 1).padStart(2, '0')})</span>
              <button onClick={() => setHover(hover === i ? null : i)} aria-expanded={hover === i} className={`text-left text-6xl leading-none transition-all md:col-span-6 md:text-8xl ${hover === i ? 'translate-x-4 italic text-(--ve)' : ''}`} style={S}>{s}</button>
              <p className={`self-end text-lg italic transition-opacity duration-500 md:col-span-4 md:col-start-9 ${hover === i ? 'opacity-100' : 'opacity-0 md:opacity-0'}`} style={S}>{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="specimen" className="px-5 py-20 md:px-10">
        <div className="flex flex-wrap items-end gap-6">
          <label className="flex-1 text-sm">Type something<input value={sample} onChange={(e) => setSample(e.target.value)} className="mt-2 block w-full border-b border-(--ink) bg-transparent py-2 text-lg outline-none focus:border-(--ve)" /></label>
          <label className="text-sm">Size {size}px<input type="range" min={32} max={200} value={size} onChange={(e) => setSize(+e.target.value)} className="mt-2 block accent-(--ve)" /></label>
          <button onClick={() => setItalic(!italic)} aria-pressed={italic} className={`rounded-full border border-(--ink) px-4 py-2 text-sm ${italic ? 'bg-(--ink) text-(--bg)' : ''}`}>Italic</button>
        </div>
        <p className="mt-10 break-words leading-[0.95]" style={{ ...S, fontSize: size, fontStyle: italic ? 'italic' : 'normal' }}>{sample || '…'}</p>
      </section>

      <footer id="contact" className="bg-(--ink) px-5 py-16 text-(--bg) md:px-10">
        <p className="text-6xl leading-none md:text-9xl" style={S}>Say <em className="text-(--ve)">hello</em>.</p>
        <p className="mt-8 text-sm">“The difference between the almost right word and the right word is the difference between the lightning bug and the lightning.” — Mark Twain</p>
      </footer>
    </div>
  )
}
