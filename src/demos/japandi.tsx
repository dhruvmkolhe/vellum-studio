import { useState } from 'react'
import { tokens } from '../lib/tokens'

const glazes = { 'Ash white': '#E7E1D6', 'Iron brown': '#5A3E2E', 'Moss green': '#6F7A5E', 'Kaki red': '#A8674A' }
type G = keyof typeof glazes

export default function Japandi() {
  const [g, setG] = useState<G>('Ash white')
  const M = { fontFamily: "'Shippori Mincho', serif" }
  return (
    <div style={{ ...tokens({ bg: '#EFEAE2', ink: '#2A2723', moss: '#7D8270', tc: '#A8674A' }), fontFamily: "'Zen Kaku Gothic New', sans-serif" }} className="min-h-screen bg-(--bg) font-light text-(--ink)">
      <nav className="flex items-start justify-between px-6 py-8 md:px-16">
        <a href="#top" className="text-lg tracking-[0.3em]" style={M}>MA ATELIER</a>
        <div className="flex flex-col items-end gap-2 text-xs tracking-[0.2em]">{['Works', 'Glazes', 'Visit'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--tc)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative grid min-h-[80vh] items-center px-6 md:grid-cols-[1fr_auto_1fr] md:px-16">
        <div className="relative mx-auto aspect-square w-[70vw] max-w-[420px]">
          <svg viewBox="0 0 200 200" className="absolute inset-0 animate-[breathe_8s_ease-in-out_infinite]" aria-hidden>
            <path d="M100 18 C 150 18, 182 55, 182 100 C 182 150, 145 182, 100 182 C 52 182, 18 148, 18 100 C 18 62, 42 30, 82 21" fill="none" stroke="#2A2723" strokeWidth="9" strokeLinecap="round" strokeDasharray="560" style={{ animation: 'draw 3s ease forwards' }} opacity=".88" />
          </svg>
          <p className="absolute inset-0 flex items-center justify-center text-6xl" style={M}>間</p>
        </div>
        <div className="hidden h-64 text-sm tracking-[0.5em] md:block" style={{ ...M, writingMode: 'vertical-rl' }}>息と息のあいだに</div>
        <div className="mt-10 md:mt-0 md:pl-10">
          <h1 className="text-4xl leading-[1.4] md:text-5xl" style={M}>Ceramics made<br />between breaths.</h1>
          <p className="mt-6 max-w-xs text-sm leading-loose">Each vessel is thrown, trimmed and fired once in a wood kiln in Shigaraki. Imperfection is not corrected; it is kept.</p>
        </div>
      </header>

      <section id="works" className="grid gap-10 px-6 py-20 md:grid-cols-12 md:px-16">
        <img src="/img/ceramics.jpg" alt="Handmade ceramic bowls on wood" loading="lazy" className="aspect-[3/4] w-full object-cover saturate-[.6] md:col-span-5 md:col-start-2" />
        <div className="self-end md:col-span-4 md:col-start-8">
          <p className="text-xs tracking-[0.3em] text-(--moss)">一 — CHAWAN</p>
          <p className="mt-4 text-3xl leading-relaxed" style={M}>A tea bowl should feel heavier than it looks, and warmer than you expect.</p>
        </div>
      </section>

      <section id="glazes" className="px-6 py-20 md:px-16">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="flex justify-center">
            <div className="relative h-48 w-72" aria-label={`Bowl in ${g} glaze`}>
              <div className="absolute inset-x-0 top-0 h-10 rounded-[50%] transition-colors duration-1000" style={{ background: glazes[g], filter: 'brightness(.8)' }} />
              <div className="absolute inset-x-0 top-5 h-40 rounded-b-[50%_80%] transition-colors duration-1000" style={{ background: `linear-gradient(170deg, ${glazes[g]}, ${glazes[g]}cc 60%, #8b7a66 92%)`, borderRadius: '0 0 50% 50% / 0 0 90% 90%' }} />
              <div className="absolute bottom-[-6px] left-1/2 h-4 w-20 -translate-x-1/2 rounded-[50%] bg-[#8b7a66]" />
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.3em] text-(--moss)">二 — GLAZES</p>
            <ul className="mt-6 divide-y divide-(--ink)/15">
              {(Object.keys(glazes) as G[]).map((k) => (
                <li key={k}><button onClick={() => setG(k)} aria-pressed={g === k} className={`flex w-full items-center gap-4 py-4 text-left transition ${g === k ? 'pl-3' : 'opacity-60 hover:opacity-100'}`}><span className="h-4 w-4 rounded-full" style={{ background: glazes[k] }} /><span className="text-xl" style={M}>{k}</span></button></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer id="visit" className="grid gap-6 border-t border-(--ink)/15 px-6 py-12 text-sm md:grid-cols-3 md:px-16">
        <p style={M} className="text-lg">Ma Atelier</p>
        <p>Studio visits by appointment<br />Thursday to Sunday</p>
        <p className="md:text-right">Shigaraki, Shiga<br />滋賀県甲賀市</p>
      </footer>
    </div>
  )
}
