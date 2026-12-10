import { useState } from 'react'
import { tokens } from '../lib/tokens'

const plans = [
  { name: 'Drop-in', m: 25, y: 20, color: 'bg-(--y)', perks: ['1 day desk', 'Coffee on tap', 'Wi-Fi that works'] },
  { name: 'Resident', m: 290, y: 240, color: 'bg-(--t)', perks: ['Your own desk', '24/7 access', 'Workshop tools'] },
  { name: 'Studio', m: 690, y: 580, color: 'bg-(--v) text-white', perks: ['Private room for 4', 'Storage & mail', 'Event space credits'] },
]
const faqs = [
  ['Can I bring my dog?', 'Yes. Dogs are members too. Cats are under review.'],
  ['Is there a workshop?', 'A full wood & laser shop on the ground floor, inducted in one session.'],
  ['Do you host events?', 'Every Thursday: show & tell, pizza, questionable demos.'],
]

export default function Neobrutalist() {
  const [members, setMembers] = useState(412)
  const [joined, setJoined] = useState(false)
  const [yearly, setYearly] = useState(false)
  const [open, setOpen] = useState<number | null>(0)
  const [menu, setMenu] = useState(false)
  const box = 'border-[3px] border-black shadow-[6px_6px_0_#000]'
  const press = 'transition-all active:translate-x-[6px] active:translate-y-[6px] active:shadow-none hover:-translate-y-0.5'

  return (
    <div style={{ ...tokens({ bg: '#FFF4E0', y: '#FFD23F', t: '#FF5E3A', v: '#7B5CFF' }), fontFamily: "'Space Mono', monospace" }} className="min-h-screen bg-(--bg) text-black">
      <nav className="sticky top-0 z-20 flex items-center justify-between border-b-[3px] border-black bg-(--bg) px-4 py-3 md:px-8">
        <a href="#top" className={`bg-(--y) px-3 py-1 text-xl ${box}`} style={{ fontFamily: "'Archivo Black'" }}>BOLDFACE</a>
        <div className="hidden gap-3 md:flex">
          {['Spaces', 'Plans', 'FAQ'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full border-[3px] border-black px-4 py-1 font-bold hover:bg-black hover:text-(--y)">{l}</a>)}
        </div>
        <a href="#plans" className={`hidden bg-(--t) px-4 py-2 font-bold md:block ${box} ${press}`}>JOIN →</a>
        <button className={`bg-white px-3 py-1 font-bold md:hidden ${box}`} onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? 'CLOSE' : 'MENU'}</button>
      </nav>
      {menu && <div className="grid border-b-[3px] border-black md:hidden">{['Spaces', 'Plans', 'FAQ'].map((l) => <a key={l} onClick={() => setMenu(false)} href={`#${l.toLowerCase()}`} className="border-b-[3px] border-black bg-(--y) px-4 py-4 text-2xl" style={{ fontFamily: "'Archivo Black'" }}>{l}</a>)}</div>}

      <header id="top" className="relative overflow-hidden px-4 pb-16 pt-10 md:px-8 md:pt-16">
        <h1 className="text-[16vw] leading-[0.85] tracking-tight md:text-[10vw]" style={{ fontFamily: "'Archivo Black'" }}>
          MAKE <span className={`inline-block rotate-[-2deg] bg-(--y) px-3 ${box}`}>LOUD</span><br />THINGS <span className={`inline-block rotate-[3deg] bg-(--v) px-3 text-white ${box}`}>HERE.</span>
        </h1>
        <div className="absolute right-6 top-6 hidden h-32 w-32 animate-[spin_14s_linear_infinite] items-center justify-center rounded-full border-[3px] border-black bg-(--t) text-center text-xs font-bold md:flex">OPEN 24/7 ✸ OPEN 24/7 ✸</div>
        <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <p className="max-w-xl text-lg">A coworking club for designers, developers and people who build weird stuff. Desks, a workshop, a kitchen and 400+ noisy neighbours.</p>
          <div className={`bg-white p-5 ${box}`}>
            <p className="text-xs font-bold uppercase">Members right now</p>
            <p className="text-6xl" style={{ fontFamily: "'Archivo Black'" }}>{members}</p>
            <button onClick={() => { if (!joined) { setMembers(members + 1); setJoined(true) } }} className={`mt-4 w-full bg-(--y) px-4 py-3 font-bold ${box} ${press}`}>{joined ? 'YOU’RE ON THE WAITLIST ✓' : '+1 ME, PLEASE'}</button>
          </div>
        </div>
      </header>

      <div className="overflow-hidden border-y-[3px] border-black bg-black py-3 text-(--y)">
        <div className="flex w-max animate-[marquee_18s_linear_infinite] gap-8 text-2xl" style={{ fontFamily: "'Archivo Black'" }}>
          {Array.from({ length: 2 }).flatMap((_, k) => ['DESKS', '✸', 'WORKSHOP', '✸', 'KITCHEN', '✸', 'EVENTS', '✸', 'DOGS WELCOME', '✸'].map((w, i) => <span key={`${k}${i}`}>{w}</span>))}
        </div>
      </div>

      <section id="spaces" className="grid gap-5 px-4 py-16 md:grid-cols-4 md:grid-rows-2 md:px-8">
        <div className={`bg-(--v) p-6 text-white md:col-span-2 md:row-span-2 ${box}`}>
          <p className="text-sm font-bold">01 / THE FLOOR</p>
          <h2 className="mt-4 text-5xl leading-none" style={{ fontFamily: "'Archivo Black'" }}>120 DESKS. ZERO BEIGE.</h2>
          <img src="/img/office.jpg" alt="Members working at shared desks" loading="lazy" className="mt-6 aspect-video w-full border-[3px] border-black object-cover grayscale contrast-125" />
        </div>
        {[['02 / WORKSHOP', 'Laser, CNC, glue guns.', 'bg-(--y)'], ['03 / KITCHEN', 'Big table. Bigger lunches.', 'bg-white'], ['04 / BOOTHS', 'Calls without the shame.', 'bg-(--t)'], ['05 / ROOF', 'Barbecue season is all year.', 'bg-(--y)']].map(([t, d, c], i) => (
          <div key={t} className={`${c} p-5 ${box} transition-transform hover:rotate-[-1.5deg] ${i % 2 ? 'md:translate-y-4' : ''}`}>
            <p className="text-xs font-bold">{t}</p>
            <p className="mt-6 text-2xl leading-tight" style={{ fontFamily: "'Archivo Black'" }}>{d}</p>
          </div>
        ))}
      </section>

      <section id="plans" className="border-t-[3px] border-black px-4 py-16 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-6xl" style={{ fontFamily: "'Archivo Black'" }}>PLANS</h2>
          <button onClick={() => setYearly(!yearly)} aria-pressed={yearly} className={`flex items-center gap-3 bg-white px-4 py-2 font-bold ${box}`}>
            MONTHLY <span className={`relative h-6 w-12 border-[3px] border-black ${yearly ? 'bg-(--y)' : 'bg-white'}`}><span className={`absolute top-0 h-[18px] w-[18px] bg-black transition-all ${yearly ? 'left-6' : 'left-0'}`} /></span> YEARLY −17%
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`${p.color} p-6 ${box}`}>
              <h3 className="text-3xl" style={{ fontFamily: "'Archivo Black'" }}>{p.name}</h3>
              <p className="mt-4 text-5xl" style={{ fontFamily: "'Archivo Black'" }}>€{yearly ? p.y : p.m}<span className="text-base">/{p.name === 'Drop-in' ? 'day' : 'mo'}</span></p>
              <ul className="mt-6 space-y-2">{p.perks.map((k) => <li key={k}>■ {k}</li>)}</ul>
              <a href="#faq" className={`mt-6 block bg-white px-4 py-3 text-center font-bold text-black ${box} ${press}`}>PICK {p.name.toUpperCase()}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="px-4 pb-16 md:px-8">
        <h2 className="mb-6 text-6xl" style={{ fontFamily: "'Archivo Black'" }}>FAQ</h2>
        {faqs.map(([q, a], i) => (
          <div key={q} className={`mb-4 bg-white ${box}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between p-4 text-left text-xl font-bold">
              {q}<span className="text-3xl">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p className="border-t-[3px] border-black p-4">{a}</p>}
          </div>
        ))}
      </section>

      <footer className="border-t-[3px] border-black bg-black px-4 py-12 text-(--bg) md:px-8">
        <p className="text-[14vw] leading-none text-(--y) md:text-[9vw]" style={{ fontFamily: "'Archivo Black'" }}>BOLDFACE</p>
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-sm"><span>Unit 4, Canal Works</span><span>Mon–Sun · always</span><a href="#top" className="underline">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  )
}
