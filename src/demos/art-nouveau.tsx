import { useState } from 'react'
import { tokens } from '../lib/tokens'

const remedies = {
  Sleep: { name: 'Nocturne Tincture', herbs: 'Valerian, passionflower, lavender', c: '#6E3B57' },
  Calm: { name: 'Serenity Elixir', herbs: 'Lemon balm, chamomile, linden', c: '#7E9A7A' },
  Skin: { name: 'Rosewater Balm', herbs: 'Damask rose, calendula, beeswax', c: '#B8913E' },
  Digestion: { name: 'Bitter Garden Drops', herbs: 'Gentian, fennel, peppermint', c: '#4F6B4C' },
}
type K = keyof typeof remedies

function Vine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 60" className={className} aria-hidden>
      <path d="M5 30 C 40 0, 70 60, 105 30 S 170 0, 200 30 S 260 60, 295 30" fill="none" stroke="#B8913E" strokeWidth="1.5" strokeDasharray="1000" style={{ animation: 'draw 4s ease forwards' }} />
      {[55, 150, 245].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 42 : 18})`}><circle r="5" fill="#6E3B57" /><path d="M0 -5 C 8 -14, 14 -4, 6 0 M0 5 C -8 14, -14 4, -6 0" fill="#7E9A7A" /></g>)}
    </svg>
  )
}

function Bloom({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110">
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx="50" cy="28" rx="10" ry="22" fill={c} opacity=".55" transform={`rotate(${i * 45} 50 50)`} />)}
      <circle cx="50" cy="50" r="9" fill="#B8913E" />
    </svg>
  )
}

export default function ArtNouveau() {
  const [k, setK] = useState<K>('Calm')
  const M = { fontFamily: "'Marcellus', serif" }
  const arch = 'rounded-t-[999px]'
  return (
    <div style={{ ...tokens({ bg: '#F1E8D6', um: '#2F2A22', sa: '#7E9A7A', pl: '#6E3B57', gi: '#B8913E' }), fontFamily: "'Cormorant', serif" }} className="min-h-screen bg-(--bg) text-lg text-(--um)">
      <nav className="flex flex-col items-center gap-3 px-5 pt-8">
        <a href="#top" className="text-3xl tracking-[0.2em]" style={M}>VERDURE</a>
        <p className="text-xs uppercase tracking-[0.4em] text-(--gi)">Apothecary · Paris</p>
        <Vine className="w-64" />
        <div className="flex gap-8 text-sm uppercase tracking-[0.25em]" style={M}>{['Remedies', 'Finder', 'Garden'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--pl)">{l}</a>)}</div>
      </nav>

      <header id="top" className="grid items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.1fr_1fr] md:px-10">
        <p className="text-center text-2xl italic leading-relaxed md:text-right">“In every leaf,<br />a quiet cure.”</p>
        <div className={`relative mx-auto w-full max-w-sm overflow-hidden border-2 border-(--gi) p-3 ${arch}`}>
          <div className={`overflow-hidden ${arch}`}><img src="/img/plants.jpg" alt="Botanical leaves" loading="lazy" className="aspect-[3/4] w-full object-cover sepia-[.3] saturate-[.8]" /></div>
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-5xl leading-tight" style={M}>Botanical remedies, since 1897.</h1>
          <p className="mt-4 italic">Prepared by hand from herbs grown in our walled garden at Montreuil.</p>
        </div>
      </header>

      <section id="remedies" className="bg-(--pl) px-5 py-16 text-(--bg) md:px-10">
        <h2 className="text-center text-4xl tracking-[0.15em]" style={M}>The Remedies</h2>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-4">
          {(Object.keys(remedies) as K[]).map((key) => (
            <button key={key} onClick={() => { setK(key); document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' }) }} className={`group border border-(--gi) p-4 text-center ${arch}`}>
              <div className="mx-auto h-24 w-24"><Bloom c={remedies[key].c === '#6E3B57' ? '#F1E8D6' : remedies[key].c} /></div>
              <p className="mt-4 text-xl" style={M}>{remedies[key].name}</p>
              <p className="mt-1 text-sm italic text-(--bg)/70">for {key.toLowerCase()}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="finder" className="px-5 py-20 md:px-10">
        <h2 className="text-center text-4xl" style={M}>Remedy Finder</h2>
        <p className="mt-2 text-center italic">What would you like to ease?</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{(Object.keys(remedies) as K[]).map((key) => <button key={key} onClick={() => setK(key)} aria-pressed={k === key} className={`rounded-full border border-(--gi) px-6 py-2 text-sm uppercase tracking-[0.2em] transition ${k === key ? 'bg-(--gi) text-(--bg)' : 'hover:bg-(--gi)/10'}`} style={M}>{key}</button>)}</div>
        <div key={k} className={`mx-auto mt-12 max-w-md animate-[fade-in_.8s_ease] border-2 p-10 text-center ${arch}`} style={{ borderColor: remedies[k].c }}>
          <div className="group mx-auto h-28 w-28"><Bloom c={remedies[k].c} /></div>
          <p className="mt-6 text-3xl" style={M}>{remedies[k].name}</p>
          <p className="mt-3 italic">{remedies[k].herbs}</p>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-(--gi)">30 ml · €38</p>
        </div>
      </section>

      <footer id="garden" className="flex flex-col items-center gap-3 border-t border-(--gi)/40 px-5 py-12 text-center">
        <Vine className="w-48 rotate-180" />
        <p className="tracking-[0.2em]" style={M}>VERDURE APOTHECARY</p>
        <p className="text-sm italic">12 rue des Jardins, Paris · The walled garden opens each May</p>
      </footer>
    </div>
  )
}
