import { useState } from 'react'
import { tokens } from '../lib/tokens'

const suites = [
  { name: 'The Gatsby', size: '68 m²', view: 'Park view', price: 640 },
  { name: 'The Chrysler', size: '92 m²', view: 'Skyline terrace', price: 980 },
  { name: 'The Aurelian', size: '160 m²', view: 'Penthouse, 360°', price: 2400 },
]

function Fan({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden>
      {Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (i / 12); return <line key={i} x1="100" y1="100" x2={100 - Math.cos(a) * 95} y2={100 - Math.sin(a) * 95} stroke="#C9A24A" strokeWidth="0.8" /> })}
      {[30, 55, 80, 95].map((r) => <path key={r} d={`M${100 - r} 100 A${r} ${r} 0 0 1 ${100 + r} 100`} fill="none" stroke="#C9A24A" strokeWidth="0.8" />)}
    </svg>
  )
}

export default function ArtDeco() {
  const [s, setS] = useState(1)
  const [guests, setGuests] = useState(2)
  const [nights, setNights] = useState(3)
  const D = { fontFamily: "'Poiret One', sans-serif" }
  const frame = 'border border-(--g) outline outline-1 outline-offset-4 outline-(--g)/50'
  return (
    <div style={{ ...tokens({ bg: '#0D0D0D', ch: '#E8DCC0', g: '#C9A24A', em: '#0F4C3A' }), fontFamily: "'Josefin Sans', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ch)">
      <nav className="grid grid-cols-3 items-center border-b border-(--g)/40 px-5 py-4 text-xs uppercase tracking-[0.3em]">
        <div className="hidden gap-6 md:flex"><a href="#suites" className="hover:text-(--g)">Suites</a><a href="#dining" className="hover:text-(--g)">Dining</a></div>
        <a href="#top" className="col-span-2 text-left text-2xl tracking-[0.25em] text-(--g) md:col-span-1 md:text-center" style={D}>Aurelian</a>
        <div className="flex justify-end gap-6"><a href="#reserve" className="border border-(--g) px-4 py-2 text-(--g) transition hover:bg-(--g) hover:text-black">Reserve</a></div>
      </nav>

      <header id="top" className="relative px-5 pb-20 pt-14 text-center">
        <Fan className="mx-auto w-64 md:w-96" />
        <p className="mt-4 text-xs uppercase tracking-[0.5em] text-(--g)">Est. MCMXXVII</p>
        <h1 className="mt-4 text-6xl tracking-[0.15em] md:text-8xl" style={D}>HOTEL AURELIAN</h1>
        <div className="mx-auto my-8 flex max-w-md items-center gap-4"><span className="h-px flex-1 bg-(--g)" /><span className="rotate-45 border border-(--g) p-1.5" /><span className="h-px flex-1 bg-(--g)" /></div>
        <div className={`relative mx-auto max-w-3xl overflow-hidden rounded-t-full p-3 ${frame}`}>
          <img src="/img/hotel.jpg" alt="Marble hotel lobby with gilded details" loading="lazy" className="aspect-[4/3] w-full rounded-t-full object-cover sepia-[.3]" />
        </div>
      </header>

      <section id="suites" className="bg-(--em) px-5 py-20">
        <h2 className="text-center text-4xl tracking-[0.2em] text-(--g) md:text-5xl" style={D}>THE SUITES</h2>
        <div className="mx-auto mt-10 flex max-w-xl justify-center gap-2">
          {suites.map((x, i) => <button key={x.name} onClick={() => setS(i)} aria-pressed={s === i} className={`flex-1 border px-2 py-3 text-xs uppercase tracking-[0.2em] transition ${s === i ? 'border-(--g) bg-(--g) text-black' : 'border-(--g)/50 hover:border-(--g)'}`}>{x.name.replace('The ', '')}</button>)}
        </div>
        <div key={s} className={`mx-auto mt-10 max-w-3xl animate-[fade-in_.6s_ease] p-10 text-center ${frame}`}>
          <p className="text-5xl" style={D}>{suites[s].name}</p>
          <div className="mt-8 grid grid-cols-3 divide-x divide-(--g)/40 text-sm uppercase tracking-[0.2em]">
            <div><p className="text-(--g)">Size</p><p className="mt-2">{suites[s].size}</p></div>
            <div><p className="text-(--g)">Aspect</p><p className="mt-2">{suites[s].view}</p></div>
            <div><p className="text-(--g)">From</p><p className="mt-2">${suites[s].price}</p></div>
          </div>
        </div>
      </section>

      <section id="dining" className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-3">
        {[['I', 'The Gold Room', 'Oysters, champagne & a 1927 Steinway'], ['II', 'Bar Meridian', 'Martinis stirred, never shaken'], ['III', 'Roof Garden', 'Supper under the spire']].map(([n, t, d]) => (
          <div key={t} className="group text-center">
            <p className="text-4xl text-(--g)" style={D}>{n}</p>
            <p className="mt-3 text-2xl tracking-[0.1em] transition group-hover:text-(--g)" style={D}>{t}</p>
            <p className="mt-2 text-sm text-(--ch)/70">{d}</p>
          </div>
        ))}
      </section>

      <section id="reserve" className="px-5 pb-20">
        <div className={`mx-auto max-w-2xl p-8 text-center ${frame}`}>
          <h2 className="text-3xl tracking-[0.2em]" style={D}>RESERVATION</h2>
          <div className="mt-8 grid grid-cols-2 gap-6">
            {[['Guests', guests, setGuests, 1, 6], ['Nights', nights, setNights, 1, 14]].map(([label, v, set, min, max]) => (
              <div key={label as string}>
                <p className="text-xs uppercase tracking-[0.3em] text-(--g)">{label as string}</p>
                <div className="mt-3 flex items-center justify-center gap-4">
                  <button aria-label={`Fewer ${label}`} onClick={() => (set as (n: number) => void)(Math.max(min as number, (v as number) - 1))} className="h-9 w-9 border border-(--g)">−</button>
                  <span className="w-8 text-3xl" style={D}>{v as number}</span>
                  <button aria-label={`More ${label}`} onClick={() => (set as (n: number) => void)(Math.min(max as number, (v as number) + 1))} className="h-9 w-9 border border-(--g)">+</button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm uppercase tracking-[0.2em]">{suites[s].name} · estimated <span className="text-(--g)">${(suites[s].price * nights + (guests > 2 ? (guests - 2) * 120 * nights : 0)).toLocaleString('en-US')}</span></p>
        </div>
      </section>

      <footer className="border-t border-(--g)/40 px-5 py-10 text-center"><Fan className="mx-auto w-24 rotate-180" /><p className="mt-4 text-xs uppercase tracking-[0.4em] text-(--g)">Hotel Aurelian · Fifth Avenue</p></footer>
    </div>
  )
}
