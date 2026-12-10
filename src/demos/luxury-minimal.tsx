import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const slides = ['/img/villa.jpg', '/img/hotel.jpg', '/img/interior.jpg']
const residences = [
  { n: 'I', name: 'Villa Solenne', place: 'Cap Ferrat', size: '640 m²', beds: 6, note: 'A 1920s villa set in terraced gardens above a private cove.' },
  { n: 'II', name: 'Maison Clair', place: 'Èze', size: '410 m²', beds: 4, note: 'Limestone, light and long views of the Mediterranean.' },
  { n: 'III', name: 'Le Pavillon', place: 'Antibes', size: '290 m²', beds: 3, note: 'A modern pavilion with a forty-metre infinity pool.' },
]

export default function LuxuryMinimal() {
  const [i, setI] = useState(0)
  const [r, setR] = useState(0)
  const [sent, setSent] = useState(false)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t) }, [])
  const serif = { fontFamily: "'Cormorant Garamond', serif" }
  return (
    <div style={{ ...tokens({ bg: '#F6F1E8', um: '#1E1B16', br: '#9C7A4D', st: '#D8CFC0' }), fontFamily: "'Tenor Sans', sans-serif" }} className="min-h-screen bg-(--bg) text-(--um)">
      <nav className="flex items-center justify-between px-6 py-8 text-[11px] uppercase tracking-[0.35em] md:px-20">
        <a href="#residences" className="hidden hover:text-(--br) md:block">Residences</a>
        <a href="#top" className="text-2xl normal-case tracking-[0.2em]" style={serif}>Aurèle</a>
        <a href="#viewing" className="hover:text-(--br)">Private viewing</a>
      </nav>

      <header id="top" className="px-6 md:px-20">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[21/9]">
          {slides.map((s, k) => <img key={s} src={s} alt="" loading={k === 0 ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ${i === k ? 'opacity-100' : 'opacity-0'}`} style={{ filter: 'saturate(.75) sepia(.12)' }} />)}
        </div>
        <div className="grid gap-10 py-20 md:grid-cols-12">
          <h1 className="text-5xl font-light italic leading-[1.05] md:col-span-6 md:text-7xl" style={serif}>Private homes on the Riviera.</h1>
          <p className="self-end text-sm leading-loose text-(--um)/70 md:col-span-4 md:col-start-9">Aurèle represents a small number of exceptional residences between Nice and Monaco, offered discreetly to a private list of clients.</p>
        </div>
        <div className="flex items-center gap-4" aria-label="Slide indicator">{slides.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={i === k} className={`h-px transition-all duration-700 ${i === k ? 'w-16 bg-(--br)' : 'w-8 bg-(--st)'}`} />)}</div>
      </header>

      <section id="residences" className="grid gap-16 px-6 py-28 md:grid-cols-12 md:px-20">
        <ul className="md:col-span-5">
          {residences.map((x, k) => (
            <li key={x.name} className="border-t border-(--st) last:border-b">
              <button onClick={() => setR(k)} aria-pressed={r === k} className="flex w-full items-baseline gap-6 py-6 text-left">
                <span className="w-8 text-sm text-(--br)" style={serif}>{x.n}</span>
                <span className={`text-3xl font-light transition ${r === k ? 'italic' : 'text-(--um)/40 hover:text-(--um)'}`} style={serif}>{x.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div key={r} className="animate-[fade-in_1.2s_ease] md:col-span-6 md:col-start-7">
          <p className="text-[11px] uppercase tracking-[0.35em] text-(--br)">{residences[r].place}</p>
          <p className="mt-6 text-3xl font-light leading-snug" style={serif}>{residences[r].note}</p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-(--st) pt-6 text-sm">
            <div><dt className="text-[10px] uppercase tracking-[0.3em] text-(--um)/50">Interior</dt><dd className="mt-1">{residences[r].size}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.3em] text-(--um)/50">Bedrooms</dt><dd className="mt-1">{residences[r].beds}</dd></div>
          </dl>
        </div>
      </section>

      <section id="viewing" className="bg-(--um) px-6 py-28 text-(--bg) md:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-(--br)">By appointment</p>
          <h2 className="mt-6 text-4xl font-light italic md:text-5xl" style={serif}>Request a private viewing</h2>
          {sent ? <p className="mt-10 text-lg italic" style={serif} role="status">Thank you. This is a design demonstration — nothing was sent.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="mt-12 grid gap-8 text-left">
              <label className="text-[10px] uppercase tracking-[0.3em]">Name<input required className="mt-2 block w-full border-b border-(--bg)/30 bg-transparent py-2 text-base outline-none focus:border-(--br)" /></label>
              <label className="text-[10px] uppercase tracking-[0.3em]">Email<input required type="email" className="mt-2 block w-full border-b border-(--bg)/30 bg-transparent py-2 text-base outline-none focus:border-(--br)" /></label>
              <button className="mx-auto mt-4 border border-(--br) px-10 py-4 text-[11px] uppercase tracking-[0.35em] transition hover:bg-(--br)">Request — {residences[r].name}</button>
            </form>
          )}
        </div>
      </section>

      <footer className="flex justify-between px-6 py-10 text-[10px] uppercase tracking-[0.35em] text-(--um)/60 md:px-20"><span>Aurèle Residences</span><span>Monaco</span></footer>
    </div>
  )
}
