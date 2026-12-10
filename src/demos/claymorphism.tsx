import { useState } from 'react'
import { tokens } from '../lib/tokens'

const moods = [['😊', 'Great'], ['🙂', 'Okay'], ['😕', 'Meh'], ['🤒', 'Unwell']]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const times = ['09:00', '10:30', '13:00', '15:30']

export default function Claymorphism() {
  const [mood, setMood] = useState<number | null>(null)
  const [day, setDay] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const clay = (c: string) => ({ background: c, boxShadow: `inset -8px -8px 16px rgba(0,0,0,.12), inset 8px 8px 16px rgba(255,255,255,.6), 10px 14px 28px rgba(44,42,74,.18)` })
  const press = 'transition-transform duration-200 active:scale-95 hover:-translate-y-1'
  return (
    <div style={{ ...tokens({ bg: '#EAF2FF', ink: '#2C2A4A', pe: '#FFB4A2', li: '#B8A6FF', mi: '#8FE3CF' }), fontFamily: "'Baloo 2', sans-serif" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className={`flex items-center gap-2 rounded-full px-5 py-2 text-xl font-extrabold ${press}`} style={clay('#fff')}><span className="h-6 w-6 rounded-full" style={clay('#FFB4A2')} />Puffin</a>
        <div className="flex gap-3">{['Check-in', 'Book'].map((l, i) => <a key={l} href={`#${['checkin', 'book'][i]}`} className={`rounded-full px-5 py-2 font-semibold ${press}`} style={clay(i ? '#8FE3CF' : '#fff')}>{l}</a>)}</div>
      </nav>

      <header id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.05] md:text-6xl">Friendly healthcare for little humans.</h1>
          <p className="mt-5 text-lg opacity-75">Video visits with paediatricians in under 15 minutes, any time of day. Gentle for kids, reassuring for parents.</p>
          <a href="#book" className={`mt-8 inline-block rounded-[28px] px-8 py-4 text-lg font-extrabold ${press}`} style={clay('#FFB4A2')}>See a doctor today</a>
        </div>
        <div className="relative h-80">
          <div className="absolute left-[8%] top-[6%] h-44 w-44 animate-[bob_5s_ease-in-out_infinite] rounded-[48px]" style={clay('#B8A6FF')}><span className="flex h-full items-center justify-center text-7xl">🩺</span></div>
          <div className="absolute bottom-[4%] right-[8%] h-40 w-56 animate-[bob_6s_ease-in-out_infinite_reverse] rounded-[44px] p-5" style={clay('#fff')}><p className="text-sm opacity-60">Next available</p><p className="text-3xl font-extrabold">4 min</p><p className="text-sm">Dr. Amara · Paediatrics</p></div>
          <div className="absolute right-[30%] top-[2%] h-20 w-20 rounded-full" style={clay('#8FE3CF')} />
        </div>
      </header>

      <section id="checkin" className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-[48px] p-8 md:p-12" style={clay('#fff')}>
          <h2 className="text-3xl font-extrabold">How is your little one feeling?</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {moods.map(([e, l], i) => <button key={l} onClick={() => setMood(i)} aria-pressed={mood === i} className={`rounded-[32px] p-6 text-center ${press} ${mood === i ? 'scale-105' : ''}`} style={clay(mood === i ? ['#8FE3CF', '#B8A6FF', '#FFE3A2', '#FFB4A2'][i] : '#F4F7FF')}><span className="block text-5xl">{e}</span><span className="mt-2 block font-semibold">{l}</span></button>)}
          </div>
          {mood !== null && <p className="mt-6 text-lg" role="status">{mood < 2 ? 'Wonderful! Keep up the good naps.' : 'Sorry to hear that. A doctor can help — book below.'}</p>}
        </div>
      </section>

      <section id="book" className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-8 rounded-[48px] p-8 md:grid-cols-2 md:p-12" style={clay('#B8A6FF')}>
          <div>
            <h2 className="text-3xl font-extrabold">Book a visit</h2>
            <p className="mt-4 font-semibold">Pick a day</p>
            <div className="mt-2 flex flex-wrap gap-3">{days.map((d) => <button key={d} onClick={() => { setDay(d); setTime(null) }} aria-pressed={day === d} className={`h-16 w-16 rounded-[22px] font-extrabold ${press}`} style={clay(day === d ? '#FFB4A2' : '#fff')}>{d}</button>)}</div>
            <p className="mt-6 font-semibold">Pick a time</p>
            <div className="mt-2 flex flex-wrap gap-3">{times.map((t) => <button key={t} disabled={!day} onClick={() => setTime(t)} aria-pressed={time === t} className={`rounded-[20px] px-4 py-3 font-bold disabled:opacity-40 ${press}`} style={clay(time === t ? '#8FE3CF' : '#fff')}>{t}</button>)}</div>
          </div>
          <div className="flex flex-col justify-center rounded-[36px] p-8" style={clay('#fff')}>
            {day && time ? <><p className="text-sm opacity-60">Your visit</p><p className="text-4xl font-extrabold">{day} · {time}</p><p className="mt-3 text-sm opacity-70">This is a design demonstration — no appointment was booked.</p></> : <p className="text-lg opacity-60">Choose a day and time to see your visit here.</p>}
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 text-center font-semibold opacity-70">Puffin Health · Care that feels like a hug</footer>
    </div>
  )
}
