import { useState } from 'react'
import { tokens } from '../lib/tokens'

const days = {
  'Day 1': [['09:30', 'Opening: Order and Disorder', 'Lena Hofer'], ['11:00', 'Grids That Breathe', 'Tomás Vidal'], ['14:00', 'Type as Interface', 'Mira Okafor'], ['16:30', 'Panel — Systems at Scale', 'Various']],
  'Day 2': [['09:30', 'Tokens Are Not a Strategy', 'Jun Park'], ['11:00', 'The Modular Page', 'Sara Lind'], ['14:00', 'Accessibility by Design', 'Ravi Menon'], ['16:30', 'Workshops', 'Studios']],
  'Day 3': [['10:00', 'Archive Walk: Basel 1957', 'Curators'], ['13:00', 'Closing Keynote', 'Anna Weber'], ['15:00', 'Raster Party', 'Everyone']],
}
type Day = keyof typeof days

export default function SwissInternational() {
  const [day, setDay] = useState<Day>('Day 1')
  const [grid, setGrid] = useState(false)
  return (
    <div style={{ ...tokens({ red: '#E30613', g: '#D9D9D9' }), fontFamily: "'Archivo', sans-serif" }} className="relative min-h-screen bg-white text-[#111]">
      {grid && (
        <div className="pointer-events-none fixed inset-0 z-50 mx-auto grid max-w-[1400px] grid-cols-4 gap-4 px-4 md:grid-cols-12 md:gap-6 md:px-10" aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => <div key={i} className={`bg-(--red)/10 ${i > 3 ? 'hidden md:block' : ''}`} />)}
        </div>
      )}
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <nav className="grid grid-cols-4 gap-4 border-b-2 border-black py-4 text-sm md:grid-cols-12 md:gap-6">
          <a href="#top" className="col-span-2 font-black md:col-span-3">Raster 26</a>
          <span className="hidden md:col-span-3 md:block">Basel, 18–20 May</span>
          <a href="#programme" className="hidden hover:text-(--red) md:col-span-2 md:block">Programme</a>
          <a href="#tickets" className="hidden hover:text-(--red) md:col-span-2 md:block">Tickets</a>
          <button onClick={() => setGrid(!grid)} aria-pressed={grid} className="col-span-2 text-right font-bold text-(--red) md:col-span-2">{grid ? 'Hide grid' : 'Show grid'}</button>
        </nav>

        <header id="top" className="grid grid-cols-4 gap-4 pb-20 pt-10 md:grid-cols-12 md:gap-6 md:pt-16">
          <h1 className="col-span-4 text-[24vw] font-black leading-[0.8] tracking-[-0.05em] md:col-span-9 md:text-[13vw] xl:text-[190px]">Raster</h1>
          <div className="col-span-4 flex items-end md:col-span-3">
            <span className="text-[30vw] font-black leading-[0.75] text-(--red) md:text-[12vw] xl:text-[170px]">26</span>
          </div>
          <p className="col-span-4 mt-8 text-2xl font-medium leading-tight md:col-span-5 md:col-start-1">An international conference on systems design, typography and the grid.</p>
          <div className="col-span-2 mt-8 text-sm md:col-span-2 md:col-start-8"><p className="font-bold">Where</p><p>Messe Basel<br />Halle 3</p></div>
          <div className="col-span-2 mt-8 text-sm md:col-span-2"><p className="font-bold">When</p><p>18–20 May<br />09:00–18:00</p></div>
        </header>

        <section id="programme" className="grid grid-cols-4 gap-4 border-t-2 border-black py-10 md:grid-cols-12 md:gap-6">
          <h2 className="col-span-4 text-sm font-bold md:col-span-3">01 Programme</h2>
          <div className="col-span-4 md:col-span-9">
            <div className="flex gap-6 border-b border-black pb-3" role="tablist">
              {(Object.keys(days) as Day[]).map((d) => (
                <button key={d} role="tab" aria-selected={day === d} onClick={() => setDay(d)} className={`text-3xl font-black md:text-5xl ${day === d ? 'text-(--red)' : 'text-black/25 hover:text-black'}`}>{d}</button>
              ))}
            </div>
            <ul>
              {days[day].map(([t, title, who]) => (
                <li key={title} className="group grid grid-cols-4 gap-4 border-b border-(--g) py-5 md:grid-cols-9 md:gap-6">
                  <span className="col-span-1 font-bold tabular-nums md:col-span-1">{t}</span>
                  <span className="col-span-3 text-xl font-bold transition group-hover:text-(--red) md:col-span-5 md:text-2xl">{title}</span>
                  <span className="col-span-3 col-start-2 text-sm md:col-span-3 md:col-start-auto">{who}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-4 border-t-2 border-black py-10 md:grid-cols-12 md:gap-6">
          <h2 className="col-span-4 text-sm font-bold md:col-span-3">02 Numbers</h2>
          {[['3', 'days'], ['28', 'speakers'], ['12', 'workshops'], ['900', 'seats']].map(([n, l]) => (
            <div key={l} className="col-span-2 md:col-span-2">
              <p className="text-7xl font-black tracking-tighter md:text-8xl">{n}</p>
              <p className="mt-2 border-t border-black pt-2 text-sm">{l}</p>
            </div>
          ))}
          <div className="col-span-4 hidden aspect-square rounded-full bg-(--red) md:col-span-1 md:block" />
        </section>

        <section id="tickets" className="grid grid-cols-4 gap-4 border-t-2 border-black py-10 md:grid-cols-12 md:gap-6">
          <h2 className="col-span-4 text-sm font-bold md:col-span-3">03 Tickets</h2>
          {[['Student', 'CHF 180'], ['Individual', 'CHF 640'], ['Team of 5', 'CHF 2 800']].map(([n, p], i) => (
            <a key={n} href="#top" className={`group col-span-4 flex min-h-[200px] flex-col justify-between p-5 md:col-span-3 ${i === 1 ? 'bg-(--red) text-white' : 'bg-[#f2f2f2]'}`}>
              <span className="text-sm font-bold">{n}</span>
              <span className="text-4xl font-black">{p}</span>
              <span className="text-sm underline-offset-4 group-hover:underline">Register →</span>
            </a>
          ))}
        </section>

        <footer className="grid grid-cols-4 gap-4 border-t-2 border-black py-8 text-sm md:grid-cols-12 md:gap-6">
          <span className="col-span-2 font-black md:col-span-3">Raster 26</span>
          <span className="col-span-2 md:col-span-3">Verein Raster<br />Basel, Switzerland</span>
          <span className="col-span-4 md:col-span-3 md:col-start-10">Set in Archivo.<br />Built on a 12-column grid.</span>
        </footer>
      </div>
    </div>
  )
}
