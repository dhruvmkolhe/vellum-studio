import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const issues = {
  14: { title: 'The Bread Issue', deck: 'On sourdough, patience and the quiet politics of the village oven.' },
  13: { title: 'The Salt Issue', deck: 'From tidal pans to tableside: the oldest seasoning, reconsidered.' },
  12: { title: 'The Fire Issue', deck: 'Cooks who still let flame decide when dinner is ready.' },
}
type Issue = keyof typeof issues
const stories = [
  ['Field Notes', 'A Morning at the Mill', 'The miller arrives at four. By six, the flour is still warm, and the bakers are already queuing in the lane outside.'],
  ['Essay', 'Against the Tasting Menu', 'Twelve courses can be a kind of performance. But what happens to appetite when every plate is a statement?'],
  ['Recipe', 'Rye, Butter, Salt', 'Three ingredients, one long weekend, and a loaf that will keep for a week if you can resist it.'],
]

export default function Editorial() {
  const [issue, setIssue] = useState<Issue>(14)
  const [open, setOpen] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const [sub, setSub] = useState(false)
  useEffect(() => {
    const on = () => setProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight))
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const serif = { fontFamily: "'Playfair Display', serif" }
  return (
    <div style={{ ...tokens({ bg: '#F6F1E7', ink: '#1B1A17', ox: '#7A1F1F', och: '#C99A3B' }), fontFamily: "'Source Serif 4', serif" }} className="min-h-screen bg-(--bg) text-(--ink)">
      <div className="fixed left-0 top-0 z-30 h-[3px] bg-(--ox)" style={{ width: `${progress * 100}%` }} />
      <header className="mx-auto max-w-6xl px-5 pt-8">
        <div className="flex items-center justify-between border-b border-(--ink) pb-3 text-xs uppercase tracking-[0.2em]">
          <span>No. {issue} — Winter</span>
          <div className="flex gap-2">
            {([14, 13, 12] as Issue[]).map((n) => <button key={n} onClick={() => setIssue(n)} aria-pressed={issue === n} className={`px-2 ${issue === n ? 'bg-(--ink) text-(--bg)' : 'hover:text-(--ox)'}`}>{n}</button>)}
          </div>
        </div>
        <h1 className="py-6 text-center text-6xl font-black tracking-tight md:text-8xl" style={serif}>The Long Table</h1>
        <nav className="flex justify-center gap-6 border-y border-(--ink) py-2 text-sm italic md:gap-10">
          {['Features', 'Essays', 'Recipes', 'Subscribe'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-(--ox)">{l}</a>)}
        </nav>
      </header>

      <section id="features" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-16">
          <p className="text-xs uppercase tracking-[0.25em] text-(--ox)">Cover story</p>
          <h2 key={issue} className="mt-4 animate-[rise_.7s_ease] text-5xl leading-[1.02] md:text-7xl" style={serif}>{issues[issue].title}</h2>
          <p className="mt-5 text-xl italic leading-snug">{issues[issue].deck}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.2em]">Words by Clara Mendes · Photographs by Ivo Brandt</p>
        </div>
        <figure className="md:col-span-6 md:col-start-7">
          <img src="/img/food.jpg" alt="A plated dish on a restaurant table" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="mt-2 border-t border-(--ink)/30 pt-2 text-xs italic">Fig. 1 — Supper service at a village kitchen, late January.</figcaption>
        </figure>
      </section>

      <article id="essays" className="mx-auto max-w-6xl border-t border-(--ink) px-5 py-14">
        <div className="gap-10 text-lg leading-relaxed md:columns-2">
          <p><span className="float-left mr-3 mt-1 text-[5.5rem] leading-[0.75] text-(--ox)" style={serif}>T</span>here is a particular silence in a bakery just before dawn. The ovens tick as they heat; flour hangs in the air like weather. It is the hour when the day’s bread is still a promise, and the baker, more than anyone, knows how easily promises can fail.</p>
          <p className="mt-5">For centuries, the village oven was a shared machine. Families brought their dough, marked with a thumbprint or a slash, and collected it an hour later. The oven was a civic space as much as a kitchen.</p>
          <blockquote className="my-8 break-inside-avoid border-y-2 border-(--ox) py-6 text-3xl italic leading-tight text-(--ox)" style={serif}>“Bread is the slowest fast food we have.”</blockquote>
          <p>Today the revival of communal baking is less nostalgia than necessity: energy is expensive, time is scarce, and a good loaf is one of the few luxuries that still rewards patience over money.</p>
        </div>
      </article>

      <section id="recipes" className="mx-auto max-w-6xl px-5 pb-14">
        <h3 className="border-b border-(--ink) pb-3 text-xs uppercase tracking-[0.25em]">In this issue</h3>
        <ul>
          {stories.map(([k, t, d], i) => (
            <li key={t} className="border-b border-(--ink)/30">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="grid w-full grid-cols-[60px_1fr_auto] items-baseline gap-4 py-5 text-left md:grid-cols-[120px_1fr_auto]">
                <span className="text-xs uppercase tracking-[0.2em] text-(--ox)">{k}</span>
                <span className="text-2xl md:text-4xl" style={serif}>{t}</span>
                <span className="text-2xl">{open === i ? '–' : '+'}</span>
              </button>
              {open === i && <p className="max-w-2xl pb-6 pl-[76px] text-lg italic md:pl-[136px]">{d}</p>}
            </li>
          ))}
        </ul>
      </section>

      <footer id="subscribe" className="bg-(--ink) px-5 py-16 text-(--bg)">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <p className="text-4xl leading-tight md:text-5xl" style={serif}>Four issues a year, <em className="text-(--och)">printed on paper.</em></p>
          <form onSubmit={(e) => { e.preventDefault(); setSub(true) }} className="self-end">
            <label className="text-xs uppercase tracking-[0.2em]" htmlFor="ed-mail">Email</label>
            <div className="mt-2 flex border-b border-(--bg)">
              <input id="ed-mail" type="email" required className="flex-1 bg-transparent py-2 outline-none" placeholder="you@example.com" />
              <button className="italic hover:text-(--och)">Subscribe →</button>
            </div>
            {sub && <p className="mt-3 text-sm italic text-(--och)" role="status">Design demonstration — no data was sent.</p>}
          </form>
        </div>
        <p className="mx-auto mt-14 max-w-6xl border-t border-(--bg)/20 pt-6 text-xs uppercase tracking-[0.2em]">The Long Table · Quarterly · Est. 2019</p>
      </footer>
    </div>
  )
}
