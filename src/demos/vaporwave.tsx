import { useState } from 'react'
import { tokens } from '../lib/tokens'

const floors = {
  'Food Court': ['Pizza Paradiso', 'Orange Julius 2000', 'Sushi Express', 'Pretzel Palace'],
  Electronics: ['CD Warehouse', 'PixelPhone', 'Cyber Video Rental', 'Beeper Hut'],
  Fountain: ['Palm Atrium', 'Wishing Well', 'Escalator to Nowhere', 'Cinema 8'],
}
type F = keyof typeof floors

export default function Vaporwave() {
  const [floor, setFloor] = useState<F>('Fountain')
  const [crt, setCrt] = useState(true)
  const [dialog, setDialog] = useState(true)
  const Mo = { fontFamily: "'Monoton', cursive" }
  return (
    <div style={{ ...tokens({ bg: '#1A0B2E', pp: '#FFE9FF', hp: '#FF71CE', cy: '#01CDFE', mi: '#05FFA1', li: '#B967FF' }), fontFamily: "'VT323', monospace" }} className="relative min-h-screen overflow-hidden bg-(--bg) text-xl text-(--pp)">
      {crt && <div className="pointer-events-none fixed inset-0 z-40" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)', boxShadow: 'inset 0 0 120px rgba(0,0,0,.6)' }} aria-hidden />}
      <nav className="relative z-10 flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="text-2xl text-(--hp)" style={Mo}>P95</a>
        <div className="flex gap-4"><a href="#directory" className="hover:text-(--cy)">directory</a><button onClick={() => setCrt(!crt)} aria-pressed={crt} className="border border-(--cy) px-2 text-(--cy)">CRT {crt ? 'ON' : 'OFF'}</button></div>
      </nav>

      <header id="top" className="relative h-[86vh] min-h-[560px]">
        <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-(--bg) via-[#3a1460] to-(--hp)" />
        <div className="absolute left-1/2 top-[22%] h-64 w-64 -translate-x-1/2 rounded-full md:h-80 md:w-80" style={{ background: 'linear-gradient(#FFE66D, #FF71CE 70%)', maskImage: 'repeating-linear-gradient(0deg, black 0 14px, transparent 14px 20px)' }} aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-[42%] overflow-hidden [perspective:300px]" aria-hidden>
          <div className="absolute inset-x-[-50%] bottom-0 top-0 origin-top [transform:rotateX(60deg)]" style={{ backgroundImage: 'linear-gradient(#FF71CE 2px, transparent 2px), linear-gradient(90deg, #FF71CE 2px, transparent 2px)', backgroundSize: '60px 40px', animation: 'grid-move 1s linear infinite' }} />
        </div>
        <img src="/img/sculpture.jpg" alt="Marble bust" loading="lazy" className="absolute bottom-[18%] left-[6%] hidden h-[48%] object-cover mix-blend-screen md:block" style={{ filter: 'grayscale(1) contrast(1.3) sepia(1) hue-rotate(260deg) saturate(3)', maskImage: 'linear-gradient(black 70%, transparent)' }} />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <p className="tracking-[0.5em] text-(--cy)">{'ＷＥＬＣＯＭＥ\u3000ＴＯ'}</p>
          <h1 className="mt-4 text-6xl text-(--pp) drop-shadow-[4px_4px_0_#01CDFE] md:text-9xl" style={Mo}>PLAZA 95</h1>
          <p className="mt-4 text-3xl text-(--mi)">the mall at the end of the internet</p>
          <p className="mt-2 text-(--pp)/70">プラザ９５ — open 24/7 since 1995</p>
        </div>
        {dialog && (
          <div className="absolute bottom-6 right-4 z-20 w-72 border-2 border-white bg-[#c0c0c0] text-base text-black shadow-[4px_4px_0_#000] md:right-10" role="dialog" aria-label="Welcome message">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#000080] to-(--li) px-2 py-0.5 text-white"><span>welcome.exe</span><button onClick={() => setDialog(false)} aria-label="Close dialog" className="border border-white bg-[#c0c0c0] px-1.5 leading-none text-black">×</button></div>
            <div className="p-3"><p>You have 1 new memory.</p><button onClick={() => { setDialog(false); document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-3 border-2 border-b-black border-l-white border-r-black border-t-white bg-[#c0c0c0] px-4 active:border-b-white active:border-l-black active:border-r-white active:border-t-black">OK</button></div>
          </div>
        )}
      </header>

      <section id="directory" className="relative px-5 py-20 md:px-10">
        <h2 className="text-center text-4xl text-(--cy) md:text-5xl" style={Mo}>DIRECTORY</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{(Object.keys(floors) as F[]).map((f, i) => <button key={f} onClick={() => setFloor(f)} aria-pressed={floor === f} className="border-2 px-5 py-1 text-2xl transition" style={{ borderColor: ['#FF71CE', '#01CDFE', '#05FFA1'][i], background: floor === f ? ['#FF71CE', '#01CDFE', '#05FFA1'][i] : 'transparent', color: floor === f ? '#1A0B2E' : undefined }}>LEVEL {i + 1} · {f}</button>)}</div>
        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {floors[floor].map((s, i) => (
            <li key={s} className="animate-[rise_.5s_ease] border-2 border-(--li) bg-gradient-to-b from-(--li)/20 to-transparent p-4 text-center transition hover:-translate-y-1 hover:shadow-[0_0_24px_#B967FF]" style={{ animationDelay: `${i * 70}ms` }}>
              <span className="block text-4xl">{['✦', '☀', '♫', '☂'][i]}</span>{s}
            </li>
          ))}
        </ul>
      </section>

      <footer className="relative border-t-2 border-(--hp) px-5 py-8 text-center text-(--hp) md:px-10">© 1995 PLAZA 95 — ａｅｓｔｈｅｔｉｃｓ ｏｎｌｙ — parking validated forever</footer>
    </div>
  )
}
