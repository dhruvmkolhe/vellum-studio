import { useState } from 'react'
import { tokens } from '../lib/tokens'

const seasons = {
  Spring: { c: '#7FA35B', items: ['Wild garlic', 'Asparagus', 'Radish', 'Rhubarb', 'Pea shoots', 'Nettles'] },
  Summer: { c: '#D69E49', items: ['Tomatoes', 'Courgettes', 'Strawberries', 'Basil', 'Beans', 'Cucumber'] },
  Autumn: { c: '#B5694A', items: ['Squash', 'Apples', 'Beetroot', 'Kale', 'Chestnuts', 'Pears'] },
  Winter: { c: '#5E7A6B', items: ['Leeks', 'Parsnips', 'Celeriac', 'Cabbage', 'Carrots', 'Swede'] },
}
type S = keyof typeof seasons

export default function Organic() {
  const [season, setSeason] = useState<S>('Autumn')
  const [box, setBox] = useState<string[]>([])
  const serif = { fontFamily: "'Fraunces', serif" }
  const accent = seasons[season].c
  const toggle = (i: string) => setBox(box.includes(i) ? box.filter((x) => x !== i) : box.length < 6 ? [...box, i] : box)
  return (
    <div style={{ ...tokens({ bg: '#F3EEDF', fo: '#263A29', fe: '#4F7942', ac: accent }), fontFamily: "'Outfit', sans-serif" }} className="min-h-screen overflow-hidden bg-(--bg) text-(--fo)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="text-2xl italic" style={serif}>Wildroot</a>
        <div className="flex gap-2 text-sm">{['Seasons', 'Box', 'Kitchen'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full px-4 py-2 transition hover:bg-(--fo) hover:text-(--bg)">{l}</a>)}</div>
      </nav>

      <header id="top" className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-6 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-light leading-[1.05] md:text-7xl" style={serif}>Food that <em className="text-(--fe)">grows back.</em></h1>
          <p className="mt-6 max-w-md text-lg font-light">A regenerative farm and kitchen in the Welsh hills. We harvest what the soil offers, and give back more than we take.</p>
          <a href="#box" className="mt-8 inline-block rounded-full bg-(--fo) px-7 py-3.5 text-(--bg) transition hover:bg-(--fe)">Build a veg box</a>
        </div>
        <div className="relative aspect-square">
          <div className="absolute inset-0 animate-[morph_14s_ease-in-out_infinite] overflow-hidden" style={{ borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' }}><img src="/img/plants.jpg" alt="Green leaves in morning light" loading="lazy" className="h-full w-full object-cover" /></div>
          <div className="absolute -bottom-4 -left-4 h-32 w-32 animate-[morph_10s_ease-in-out_infinite_reverse] bg-(--ac) transition-colors duration-700" style={{ borderRadius: '58% 42% 38% 62% / 52% 61% 39% 48%' }} />
        </div>
      </header>

      <svg viewBox="0 0 1440 80" className="block w-full" preserveAspectRatio="none" aria-hidden><path d="M0 40 C 240 0, 480 80, 720 40 S 1200 0, 1440 40 V80 H0Z" fill="#263A29" /></svg>
      <section id="seasons" className="bg-(--fo) px-5 py-16 text-(--bg)">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2" role="tablist">
            {(Object.keys(seasons) as S[]).map((s) => <button key={s} role="tab" aria-selected={season === s} onClick={() => setSeason(s)} className="rounded-full border border-(--bg)/30 px-5 py-2 transition" style={season === s ? { background: seasons[s].c, borderColor: seasons[s].c } : undefined}>{s}</button>)}
          </div>
          <h2 className="mt-8 text-4xl font-light md:text-5xl" style={serif}>In the fields this <em style={{ color: accent }}>{season.toLowerCase()}</em></h2>
          <ul id="box" className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {seasons[season].items.map((i, k) => {
              const on = box.includes(i)
              return (
                <li key={i}>
                  <button onClick={() => toggle(i)} aria-pressed={on} className={`w-full animate-[rise_.5s_ease] rounded-[40px_40px_40px_8px] p-6 text-left transition ${on ? 'bg-(--bg) text-(--fo)' : 'bg-(--bg)/10 hover:bg-(--bg)/20'}`} style={{ animationDelay: `${k * 60}ms` }}>
                    <span className="text-2xl italic" style={serif}>{i}</span>
                    <span className="mt-2 block text-sm opacity-70">{on ? '✓ In your box' : 'Add to box'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-full bg-(--bg)/10 px-6 py-4" aria-live="polite">
            <span>{box.length}/6 chosen {box.length === 6 && '— your box is full'}</span>
            <span className="text-xl" style={serif}>£{(12 + box.length * 2.5).toFixed(2)} / week</span>
          </div>
        </div>
      </section>
      <svg viewBox="0 0 1440 80" className="block w-full rotate-180" preserveAspectRatio="none" aria-hidden><path d="M0 40 C 240 0, 480 80, 720 40 S 1200 0, 1440 40 V80 H0Z" fill="#263A29" /></svg>

      <section id="kitchen" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.2fr]">
        <div className="overflow-hidden" style={{ borderRadius: '50% 50% 46% 54% / 60% 60% 40% 40%' }}><img src="/img/food.jpg" alt="A plated dish from the farm kitchen" loading="lazy" className="aspect-square w-full object-cover" /></div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-(--fe)">The kitchen</p>
          <p className="mt-4 text-3xl font-light leading-snug md:text-4xl" style={serif}>Supper on Fridays, cooked from whatever the morning harvest brought in.</p>
        </div>
      </section>

      <footer className="px-5 pb-10 pt-6 text-center text-sm"><p className="text-3xl italic" style={serif}>Wildroot</p><p className="mt-2 opacity-70">Llanidloes, Powys · Open to visitors on Saturdays</p></footer>
    </div>
  )
}
