import { useState } from 'react'
import { tokens } from '../lib/tokens'

const orders = {
  Doric: <rect x="10" y="0" width="80" height="14" fill="#1D1D1D" />,
  Ionic: <g fill="none" stroke="#1D1D1D" strokeWidth="5"><circle cx="18" cy="10" r="8" /><circle cx="82" cy="10" r="8" /><line x1="18" y1="2" x2="82" y2="2" /></g>,
  Corinthian: <g fill="#9ED8C6" stroke="#1D1D1D" strokeWidth="2">{[15, 35, 50, 65, 85].map((x, i) => <path key={x} d={`M${x} 18 Q ${x - 8} 4 ${x} -${i % 2 ? 4 : 0} Q ${x + 8} 4 ${x} 18`} />)}</g>,
}
type O = keyof typeof orders
const objects = [['The Column Lamp', 480, '#F29E8E'], ['Pediment Shelf', 720, '#9ED8C6'], ['Capital Stool', 260, '#2843D9']] as const
const quips = ['Excellent taste. Questionable restraint.', 'Two columns. Zero load-bearing purpose.', 'Your living room is now a museum.', 'Less is a bore.']

export default function Postmodern() {
  const [order, setOrder] = useState<O>('Ionic')
  const [cart, setCart] = useState(0)
  const A = { fontFamily: "'Abril Fatface', serif" }
  const marble = { backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,.05) 25%, transparent 25%, transparent 50%, rgba(0,0,0,.05) 50%, rgba(0,0,0,.05) 75%, transparent 75%)', backgroundSize: '24px 24px' }
  return (
    <div style={{ ...tokens({ bg: '#F7E1D7', ink: '#1D1D1D', sa: '#F29E8E', mi: '#9ED8C6', co: '#2843D9' }), fontFamily: "'Azeret Mono', monospace" }} className="min-h-screen overflow-x-hidden bg-(--bg) text-(--ink)">
      <nav className="flex items-center justify-between border-b-2 border-(--ink) px-5 py-4 text-xs uppercase md:px-10">
        <a href="#top" className="text-2xl normal-case" style={A}>Ironic Objects</a>
        <div className="flex items-center gap-6"><a href="#objects" className="hover:text-(--co)">Objects</a><span className="rounded-full bg-(--co) px-3 py-1 text-white" aria-live="polite">Cart {cart}</span></div>
      </nav>

      <header id="top" className="relative px-5 pt-12 md:px-10">
        <svg viewBox="0 0 400 70" className="mx-auto w-full max-w-3xl" aria-hidden><polygon points="0,70 200,0 400,70" fill="#F29E8E" stroke="#1D1D1D" strokeWidth="3" /><circle cx="200" cy="45" r="14" fill="#2843D9" /></svg>
        <div className="mx-auto grid max-w-3xl grid-cols-[60px_1fr_60px] items-stretch gap-4 md:grid-cols-[90px_1fr_90px]">
          {[0, 1].map((side) => (
            <div key={side} className={`flex flex-col ${side ? 'order-3' : ''}`}>
              <svg viewBox="-5 -6 110 26" className="w-full">{orders[order]}</svg>
              <div className="flex-1 border-x-2 border-(--ink)" style={{ background: side ? '#9ED8C6' : '#F29E8E', backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 10px, rgba(0,0,0,.12) 10px 12px)' }} />
              <div className="h-4 border-2 border-(--ink) bg-(--co)" />
            </div>
          ))}
          <div className="order-2 min-w-0 py-10 text-center">
            <p className="text-xs uppercase">Est. MCMLXXXIV (ironically)</p>
            <h1 className="mt-4 text-3xl leading-[0.95] break-words sm:text-5xl md:text-7xl" style={A}>Serious furniture, unserious attitude.</h1>
            <div className="mt-6 flex justify-center gap-2" role="radiogroup" aria-label="Column order">{(Object.keys(orders) as O[]).map((o) => <button key={o} role="radio" aria-checked={order === o} onClick={() => setOrder(o)} className={`border-2 border-(--ink) px-3 py-1 text-xs uppercase ${order === o ? 'bg-(--ink) text-(--bg)' : 'bg-white hover:bg-(--mi)'}`}>{o}</button>)}</div>
          </div>
        </div>
        <div className="mx-auto h-6 max-w-3xl border-2 border-(--ink) bg-white" style={marble} />
      </header>

      <section className="grid items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="relative mx-auto w-72">
          <div className="absolute -left-6 -top-6 h-full w-full bg-(--co)" />
          <img src="/img/sculpture.jpg" alt="Classical marble busts" loading="lazy" className="relative aspect-[3/4] w-full border-2 border-(--ink) object-cover" style={{ filter: 'saturate(.4) sepia(.2) hue-rotate(-20deg)' }} />
          <span className="absolute -bottom-4 -right-6 rotate-6 bg-(--mi) px-3 py-1 text-xs">(not for sale. sadly.)</span>
        </div>
        <p className="text-3xl leading-snug md:text-4xl" style={A}>We quote history the way a DJ samples a record — <span className="text-(--co)">loudly, lovingly and slightly out of context.</span></p>
      </section>

      <section id="objects" className="grid gap-8 border-t-2 border-(--ink) px-5 py-16 md:grid-cols-3 md:px-10">
        {objects.map(([n, p, c], i) => (
          <div key={n} className="group text-center">
            <div className="mx-auto flex h-48 w-40 items-end justify-center">
              <div className="h-28 w-24 border-2 border-(--ink) transition-transform duration-700 group-hover:[transform:rotateY(180deg)]" style={{ background: c, borderRadius: ['50% 50% 0 0', '0', '50%'][i] }} />
            </div>
            <div className="mx-auto h-24 w-44 border-2 border-(--ink) bg-white" style={marble} />
            <p className="mt-4 text-2xl" style={A}>{n}</p>
            <p className="text-sm">€{p}</p>
            <button onClick={() => setCart(cart + 1)} className="mt-3 border-2 border-(--ink) bg-(--sa) px-4 py-2 text-xs uppercase transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#1D1D1D]">Add to cart</button>
          </div>
        ))}
      </section>
      {cart > 0 && <p className="px-5 pb-10 text-center text-lg italic md:px-10" role="status" style={A}>{quips[(cart - 1) % quips.length]}</p>}

      <footer className="grid border-t-2 border-(--ink) md:grid-cols-3"><div className="bg-(--sa) p-6" style={A}>Ironic Objects</div><div className="bg-(--mi) p-6 text-xs uppercase">Milan · Las Vegas · Rome (spiritually)</div><div className="bg-(--co) p-6 text-xs uppercase text-white">Form follows fun.</div></footer>
    </div>
  )
}
