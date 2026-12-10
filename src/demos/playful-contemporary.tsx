import { useState } from 'react'
import { tokens } from '../lib/tokens'

const flavours = [['Miso Caramel', '#E3A857'], ['Lilac Dream', '#C3A6FF'], ['Pickle Lime', '#C5F04A'], ['Strawberry Basil', '#FF8C8C'], ['Blue Sky Mint', '#8FD3FF'], ['Burnt Toast', '#8A5A3B']] as const

export default function PlayfulContemporary() {
  const [stack, setStack] = useState<number[]>([0, 1])
  const [spin, setSpin] = useState(0)
  const [fotd, setFotd] = useState<number | null>(null)
  const add = (i: number) => stack.length < 5 && setStack([...stack, i])
  const spinIt = () => { const pick = Math.floor(Math.random() * flavours.length); setSpin(spin + 1440 + (360 - pick * 60)); setFotd(null); setTimeout(() => setFotd(pick), 2000) }
  const F = { fontFamily: "'Fredoka', sans-serif" }
  return (
    <div style={{ ...tokens({ bg: '#FFF5E9', co: '#2B1B17', to: '#FF5B2E', li: '#C3A6FF', lm: '#C5F04A', sk: '#8FD3FF' }), ...F }} className="min-h-screen overflow-hidden bg-(--bg) text-(--co)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="text-3xl font-bold text-(--to)">oddball<span className="inline-block animate-[bob_2s_ease-in-out_infinite]">●</span></a>
        <div className="flex gap-2">{['Build', 'Spin'].map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className={`rounded-full px-5 py-2 font-semibold transition hover:scale-110 hover:-rotate-3 ${i ? 'bg-(--lm)' : 'bg-(--li)'}`}>{l}</a>)}</div>
      </nav>

      <header id="top" className="relative mx-auto max-w-6xl px-5 py-14 text-center">
        {[['top-4 left-[6%] -rotate-12 bg-(--lm)', 'new!'], ['top-10 right-[8%] rotate-12 bg-(--sk)', '100% weird'], ['bottom-0 left-[16%] rotate-6 bg-(--li)', 'vegan options']].map(([c, t]) => <span key={t} className={`absolute ${c} hidden rounded-full px-4 py-2 font-bold shadow-[0_4px_0_#2B1B17] md:block animate-[wiggle_3s_ease-in-out_infinite]`}>{t}</span>)}
        <h1 className="text-6xl font-bold leading-[0.95] md:text-8xl">Weird ice cream,<br /><span className="relative inline-block text-(--to)">big feelings.<svg viewBox="0 0 300 20" className="absolute -bottom-3 left-0 w-full" aria-hidden><path d="M5 12 Q 40 2 75 12 T 145 12 T 215 12 T 295 12" fill="none" stroke="#C5F04A" strokeWidth="6" strokeLinecap="round" /></svg></span></h1>
        <p className="mx-auto mt-8 max-w-md text-lg">Small-batch scoops in flavours your grandma would question. Made fresh every morning in Lisbon.</p>
      </header>

      <div className="overflow-hidden bg-(--co) py-4 text-(--bg)"><div className="flex w-max animate-[marquee_25s_linear_infinite] gap-8 text-2xl font-semibold">{Array.from({ length: 3 }).flatMap((_, k) => flavours.map(([n, c]) => <span key={`${k}${n}`} className="flex items-center gap-3"><span className="h-4 w-4 rounded-full" style={{ background: c }} />{n}</span>))}</div></div>

      <section id="build" className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-20 md:grid-cols-2">
        <div className="flex flex-col items-center" aria-label={`Cone with ${stack.length} scoops`}>
          <div className="flex flex-col-reverse items-center">
            {stack.map((f, k) => (
              <button key={k} onClick={() => setStack(stack.filter((_, j) => j !== k))} aria-label={`Remove ${flavours[f][0]}`} className="-mb-6 h-28 w-32 animate-[rise_.4s_cubic-bezier(.3,1.6,.5,1)] rounded-[50%_50%_45%_45%] shadow-[inset_-8px_-10px_0_rgba(0,0,0,.08)] transition hover:scale-105" style={{ background: flavours[f][1], zIndex: k + 1 }} />
            ))}
          </div>
          <div className="relative z-0 h-0 w-0 border-l-[56px] border-r-[56px] border-t-[140px] border-l-transparent border-r-transparent border-t-[#E3A857]" />
          <p className="mt-4 text-sm">{stack.length}/5 scoops · tap a scoop to remove it</p>
        </div>
        <div>
          <h2 className="text-5xl font-bold">Stack your cone</h2>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {flavours.map(([n, c], i) => <button key={n} onClick={() => add(i)} disabled={stack.length >= 5} className="flex items-center gap-3 rounded-2xl border-2 border-(--co) bg-white p-3 text-left font-semibold shadow-[0_4px_0_#2B1B17] transition hover:-translate-y-1 hover:rotate-[-1deg] active:translate-y-1 active:shadow-none disabled:opacity-40"><span className="h-8 w-8 shrink-0 rounded-full" style={{ background: c }} />{n}</button>)}
          </div>
          <p className="mt-6 text-2xl font-bold">€{(2.5 + stack.length * 1.5).toFixed(2)}</p>
        </div>
      </section>

      <section id="spin" className="bg-(--li) px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div className="relative mx-auto h-72 w-72">
            <div className="absolute left-1/2 top-[-14px] z-10 h-0 w-0 -translate-x-1/2 border-l-[14px] border-r-[14px] border-t-[24px] border-l-transparent border-r-transparent border-t-(--co)" />
            <div className="h-full w-full rounded-full border-4 border-(--co) transition-transform duration-[2000ms] ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `rotate(${spin}deg)`, background: `conic-gradient(${flavours.map(([, c], i) => `${c} ${i * 60}deg ${(i + 1) * 60}deg`).join(',')})` }} />
          </div>
          <div>
            <h2 className="text-5xl font-bold">Flavour of the day</h2>
            <button onClick={spinIt} className="mt-6 rounded-full bg-(--to) px-8 py-4 text-xl font-bold text-white shadow-[0_6px_0_#2B1B17] transition hover:-translate-y-1 active:translate-y-1 active:shadow-none">Spin it!</button>
            <p className="mt-6 min-h-[2.5rem] text-3xl font-bold" aria-live="polite">{fotd !== null ? `→ ${flavours[fotd][0]}!` : ''}</p>
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 text-center"><p className="text-4xl font-bold text-(--to)">oddball</p><p className="mt-1">Rua da Rosa 12, Lisboa · open noon till late</p></footer>
    </div>
  )
}
