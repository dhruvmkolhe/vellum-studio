import { useState } from 'react'
import { tokens } from '../lib/tokens'

const ages = {
  '3–5': ['Shape Safari', 'Colour Garden', 'Counting Clouds'],
  '6–8': ['Word Rockets', 'Number Ninjas', 'Bug Lab'],
  '9–12': ['Code Castle', 'Planet Quest', 'Story Studio'],
}
type Age = keyof typeof ages
const quiz = { q: 'Which planet is the largest in our solar system?', opts: ['Mars', 'Jupiter', 'Venus', 'Earth'], a: 1 }

export default function FlatDesign() {
  const [age, setAge] = useState<Age>('6–8')
  const [pick, setPick] = useState<number | null>(null)
  const colors = ['bg-(--co)', 'bg-(--mi)', 'bg-(--sun)', 'bg-(--sky)']
  return (
    <div style={{ ...tokens({ nv: '#233142', co: '#FF6B6B', mi: '#2EC4B6', sun: '#FFD166', sky: '#4D96FF' }), fontFamily: "'Nunito', sans-serif" }} className="min-h-screen bg-white text-(--nv)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 text-2xl font-black"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-(--mi)"><span className="h-4 w-3 rounded-[50%_0] bg-white" /></span>Sprout</a>
        <div className="hidden gap-8 font-bold md:flex">{['Worlds', 'Quiz', 'Parents'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--sky)">{l}</a>)}</div>
        <a href="#worlds" className="rounded-xl bg-(--co) px-5 py-2.5 font-bold text-white transition hover:scale-105">Start free</a>
      </nav>

      <header id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-black leading-[1.05] md:text-6xl">Learning that <span className="text-(--mi)">grows</span> with them.</h1>
          <p className="mt-5 text-lg text-(--nv)/70">Playful lessons in reading, maths and science — designed with teachers, loved by kids.</p>
          <p className="mt-8 text-sm font-bold uppercase tracking-wider">Pick an age</p>
          <div className="mt-3 flex gap-3">
            {(Object.keys(ages) as Age[]).map((a, i) => <button key={a} onClick={() => setAge(a)} aria-pressed={age === a} className={`rounded-xl px-5 py-3 text-lg font-black transition ${age === a ? `${colors[i]} text-white` : 'bg-[#F1F4F8] hover:bg-[#E5EAF1]'}`}>{a}</button>)}
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[32px] bg-(--sky)" aria-label="Illustration of hills, sun and tree">
          <div className="absolute right-[12%] top-[10%] h-[22%] w-[22%] animate-[bob_4s_ease-in-out_infinite] rounded-full bg-(--sun)" />
          <div className="absolute left-[10%] top-[18%] h-[8%] w-[28%] rounded-full bg-white" />
          <div className="absolute left-[16%] top-[13%] h-[10%] w-[14%] rounded-full bg-white" />
          <div className="absolute -bottom-[30%] -left-[10%] h-[70%] w-[80%] rounded-full bg-(--mi)" />
          <div className="absolute -bottom-[35%] -right-[15%] h-[70%] w-[80%] rounded-full bg-[#25A99C]" />
          <div className="absolute bottom-[28%] left-[30%] h-[22%] w-[4%] bg-[#8B5E3C]" />
          <div className="absolute bottom-[42%] left-[22%] h-[22%] w-[20%] rounded-full bg-[#1F9D57]" />
          <div className="absolute bottom-[10%] right-[18%] h-[14%] w-[14%] rounded-t-full bg-(--co)" />
        </div>
      </header>

      <section id="worlds" className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-3xl font-black">Worlds for ages {age}</h2>
        <div key={age} className="mt-6 grid gap-5 md:grid-cols-3">
          {ages[age].map((w, i) => (
            <a href="#quiz" key={w} className={`group animate-[rise_.5s_ease] rounded-3xl p-6 text-white ${colors[(i + 1) % 4]}`} style={{ animationDelay: `${i * 80}ms` }}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/25 text-2xl transition group-hover:rotate-12">{['★', '▲', '●'][i]}</span>
              <p className="mt-8 text-2xl font-black">{w}</p>
              <p className="mt-1 font-bold opacity-80">12 lessons →</p>
            </a>
          ))}
        </div>
      </section>

      <section id="quiz" className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-[32px] bg-[#F1F4F8] p-8 md:p-12">
          <p className="font-bold text-(--sky)">Try a question</p>
          <h2 className="mt-2 text-3xl font-black">{quiz.q}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {quiz.opts.map((o, i) => {
              const state = pick === null ? '' : i === quiz.a ? 'bg-(--mi) text-white' : pick === i ? 'bg-(--co) text-white' : 'opacity-50'
              return <button key={o} disabled={pick !== null} onClick={() => setPick(i)} className={`rounded-2xl bg-white p-4 text-left text-xl font-bold transition hover:translate-x-1 ${state}`}>{o}</button>
            })}
          </div>
          {pick !== null && <p className="mt-5 text-lg font-bold" role="status">{pick === quiz.a ? '🎉 Correct! Jupiter could fit 1,300 Earths.' : 'Not quite — it’s Jupiter!'} <button onClick={() => setPick(null)} className="ml-2 text-(--sky) underline">Try again</button></p>}
        </div>
      </section>

      <section id="parents" className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-3">
        {[['1', 'Pick a world', 'bg-(--sun)'], ['2', 'Play 10 minutes a day', 'bg-(--co)'], ['3', 'See progress weekly', 'bg-(--mi)']].map(([n, t, c]) => (
          <div key={n} className="flex items-center gap-4"><span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-black text-white ${c}`}>{n}</span><p className="text-xl font-bold">{t}</p></div>
        ))}
      </section>

      <footer className="mt-10 bg-(--nv) px-5 py-10 text-white"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4"><span className="text-xl font-black">Sprout</span><span className="text-white/70">Ad-free · COPPA-minded · Made with teachers</span></div></footer>
    </div>
  )
}
