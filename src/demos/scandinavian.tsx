import { useState } from 'react'
import { tokens } from '../lib/tokens'

const materials = { Oak: '#C8A97E', Ash: '#E3D5BC', Walnut: '#6B4A35' }
type M = keyof typeof materials
const items = [
  { name: 'Lune Chair', room: 'Dining', price: 420, kind: 'chair' },
  { name: 'Fjord Table', room: 'Dining', price: 1240, kind: 'table' },
  { name: 'Halo Lamp', room: 'Living', price: 260, kind: 'lamp' },
  { name: 'Vik Bench', room: 'Living', price: 540, kind: 'bench' },
  { name: 'Ro Bedside', room: 'Bedroom', price: 380, kind: 'side' },
  { name: 'Mo Stool', room: 'Bedroom', price: 190, kind: 'stool' },
]

function Piece({ kind, wood }: { kind: string; wood: string }) {
  const leg = (l: string) => <span className={`absolute bottom-0 w-[6%] rounded-full ${l}`} style={{ background: wood, height: '42%' }} />
  return (
    <div className="relative mx-auto h-40 w-40">
      {kind === 'chair' && <><span className="absolute left-[22%] top-[10%] h-[44%] w-[8%] rounded-full" style={{ background: wood }} /><span className="absolute left-[22%] top-[50%] h-[8%] w-[56%] rounded-full" style={{ background: wood }} />{leg('left-[24%]')}{leg('left-[70%]')}</>}
      {kind === 'table' && <><span className="absolute left-[5%] top-[45%] h-[7%] w-[90%] rounded-full" style={{ background: wood }} />{leg('left-[14%]')}{leg('left-[80%]')}</>}
      {kind === 'lamp' && <><span className="absolute left-[30%] top-[10%] h-[30%] w-[40%] rounded-t-full bg-[#F1E7D6] shadow-[0_20px_40px_rgba(255,220,150,.6)]" /><span className="absolute left-[48%] top-[40%] h-[52%] w-[4%]" style={{ background: wood }} /><span className="absolute bottom-0 left-[34%] h-[6%] w-[32%] rounded-full" style={{ background: wood }} /></>}
      {kind === 'bench' && <><span className="absolute left-[2%] top-[55%] h-[9%] w-[96%] rounded-full" style={{ background: wood }} /><span className="absolute bottom-0 left-[10%] h-[36%] w-[5%]" style={{ background: wood }} /><span className="absolute bottom-0 right-[10%] h-[36%] w-[5%]" style={{ background: wood }} /></>}
      {kind === 'side' && <span className="absolute bottom-0 left-[25%] h-[55%] w-[50%] rounded-[12px]" style={{ background: wood }}><span className="absolute left-[40%] top-[30%] h-2 w-[20%] rounded-full bg-black/20" /></span>}
      {kind === 'stool' && <><span className="absolute left-[25%] top-[40%] h-[10%] w-[50%] rounded-full" style={{ background: wood }} />{leg('left-[30%] rotate-[8deg]')}{leg('left-[62%] -rotate-[8deg]')}</>}
    </div>
  )
}

export default function Scandinavian() {
  const [mat, setMat] = useState<M>('Oak')
  const [room, setRoom] = useState('All')
  const [wish, setWish] = useState<string[]>([])
  const serif = { fontFamily: "'Young Serif', serif" }
  const list = items.filter((i) => room === 'All' || i.room === room)
  return (
    <div style={{ ...tokens({ bg: '#F5F1EA', ch: '#2B2B28', sage: '#8C9C88', clay: '#C77B5F' }), fontFamily: "'Albert Sans', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ch)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="text-2xl" style={serif}>Hygge &amp; Kin</a>
        <div className="flex items-center gap-6 text-sm"><a href="#shop" className="hidden hover:text-(--clay) sm:block">Shop</a><a href="#story" className="hidden hover:text-(--clay) sm:block">Story</a><span aria-live="polite">♡ {wish.length}</span></div>
      </nav>

      <header id="top" className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 md:grid-cols-[1fr_1.3fr] md:items-end">
        <div className="pb-6">
          <p className="text-sm text-(--sage)">Autumn collection</p>
          <h1 className="mt-3 text-5xl leading-[1.05] md:text-6xl" style={serif}>Furniture for slow living.</h1>
          <p className="mt-5 max-w-sm font-light leading-relaxed">Solid wood, linen and wool, made in small workshops along the Danish coast. Built for decades of quiet evenings.</p>
          <a href="#shop" className="mt-8 inline-block rounded-full bg-(--ch) px-6 py-3 text-sm text-(--bg) transition hover:bg-(--clay)">Explore the collection</a>
        </div>
        <img src="/img/interior.jpg" alt="Bright Scandinavian living room" loading="lazy" className="aspect-[4/3] w-full rounded-[24px] object-cover" />
      </header>

      <section id="shop" className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl" style={serif}>The collection</h2>
          <div className="flex flex-wrap gap-6">
            <div className="flex gap-1 rounded-full bg-white p-1" role="group" aria-label="Room">{['All', 'Living', 'Dining', 'Bedroom'].map((r) => <button key={r} onClick={() => setRoom(r)} aria-pressed={room === r} className={`rounded-full px-4 py-1.5 text-sm ${room === r ? 'bg-(--sage) text-white' : ''}`}>{r}</button>)}</div>
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Wood">
              {(Object.keys(materials) as M[]).map((m) => <button key={m} role="radio" aria-checked={mat === m} onClick={() => setMat(m)} className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm ${mat === m ? 'ring-1 ring-(--ch)' : ''}`}><span className="h-4 w-4 rounded-full" style={{ background: materials[m] }} />{m}</button>)}
            </div>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
          {list.map((i) => {
            const on = wish.includes(i.name)
            return (
              <div key={i.name} className="group animate-[rise_.5s_ease] rounded-[20px] bg-white p-5">
                <div className="relative rounded-[14px] bg-[#EEE8DD] py-8">
                  <Piece kind={i.kind} wood={materials[mat]} />
                  <button onClick={() => setWish(on ? wish.filter((w) => w !== i.name) : [...wish, i.name])} aria-pressed={on} aria-label={`Save ${i.name}`} className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg transition ${on ? 'text-(--clay)' : 'text-(--ch)/40 hover:text-(--clay)'}`}>{on ? '♥' : '♡'}</button>
                </div>
                <div className="mt-4 flex items-baseline justify-between"><p style={serif}>{i.name}</p><p className="text-sm">€{i.price}</p></div>
                <p className="text-xs text-(--sage)">{mat} · {i.room}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section id="story" className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
        {[['FSC wood', 'Every board traceable to its forest.'], ['Repair for life', 'Free refinishing, forever.'], ['Made by hand', 'Seven makers, one coastline.']].map(([t, d], i) => (
          <div key={t} className={`rounded-[20px] p-8 ${['bg-(--sage) text-white', 'bg-white', 'bg-(--clay) text-white'][i]}`}><p className="text-2xl" style={serif}>{t}</p><p className="mt-3 font-light">{d}</p></div>
        ))}
      </section>

      <footer className="mx-auto flex max-w-6xl justify-between border-t border-(--ch)/15 px-5 py-8 text-sm font-light"><span style={serif}>Hygge &amp; Kin</span><span>Aarhus · Copenhagen</span></footer>
    </div>
  )
}
