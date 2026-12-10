import { useEffect, useState } from 'react'
import { tokens } from '../lib/tokens'

const menu = [
  ['MENU', 'Pixel pancakes, 1-UP lattes and the legendary Boss Burger. All under 8 coins.'],
  ['GAMES', '42 cabinets, 6 consoles and a weekly indie showcase from local developers.'],
  ['EVENTS', 'Speedrun Sundays, chiptune Fridays and a co-op night every Wednesday.'],
  ['VISIT', 'Level 2, 88 Arcade Street. Open 11:00 till GAME OVER (1am).'],
]

export default function PixelArt() {
  const [sel, setSel] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [coins, setCoins] = useState([true, true, true, true, true])
  const [score, setScore] = useState(0)
  const [jump, setJump] = useState(false)
  const doJump = () => { if (jump) return; setJump(true); setTimeout(() => setJump(false), 450) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => (s + 1) % menu.length) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + menu.length) % menu.length) }
      if (e.key === 'Enter') setOpen((o) => (o === null ? sel : null))
      if (e.key === ' ' && (e.target as HTMLElement).tagName !== 'BUTTON') { e.preventDefault(); doJump() }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  const grab = (i: number) => { if (!coins[i]) return; setCoins(coins.map((c, k) => (k === i ? false : c))); setScore(score + 100) }
  const P = { fontFamily: "'Press Start 2P', monospace" }
  const px = 'shadow-[0_-4px_0_0_#F4F4F4,0_4px_0_0_#F4F4F4,-4px_0_0_0_#F4F4F4,4px_0_0_0_#F4F4F4]'
  const hero = '..XX....XXXX...X.XX.X.XXXX...X..X..X..X.'
  return (
    <div style={{ ...tokens({ bg: '#1B1B3A', wh: '#F4F4F4', gr: '#3CB043', sk: '#5FCDE4', co: '#FFCD2E', he: '#E43B44' }), fontFamily: "'Silkscreen', monospace", imageRendering: 'pixelated' }} className="min-h-screen bg-(--bg) text-(--wh)">
      <nav className="flex items-center justify-between border-b-4 border-(--wh) px-5 py-4 text-xs md:px-10" style={P}>
        <a href="#top" className="text-(--co)">QUEST CAFÉ</a>
        <div className="flex items-center gap-4"><span className="text-(--he)" aria-label="3 lives">♥♥♥</span><span aria-live="polite">◎ {String(score).padStart(5, '0')}</span></div>
      </nav>

      <header id="top" className="relative h-[440px] overflow-hidden bg-(--sk)" onClick={doJump}>
        {[[10, 20], [60, 12], [80, 30]].map(([l, t], i) => <div key={i} className="absolute h-8 w-24 bg-(--wh)" style={{ left: `${l}%`, top: `${t}%`, boxShadow: '8px -8px 0 #F4F4F4, -8px 8px 0 #F4F4F4' }} />)}
        <h1 className="absolute left-1/2 top-[18%] w-full -translate-x-1/2 text-center text-2xl leading-relaxed text-(--bg) md:text-4xl" style={P}>PRESS START<br /><span className="text-(--he)">TO EAT</span></h1>
        {coins.map((c, i) => c && (
          <button key={i} onClick={(e) => { e.stopPropagation(); grab(i) }} aria-label={`Collect coin ${i + 1}`} className="absolute h-8 w-6 animate-[bob_1s_steps(2)_infinite] bg-(--co)" style={{ left: `${18 + i * 14}%`, bottom: `${120 + (i % 2) * 50}px`, boxShadow: 'inset -4px 0 0 #c99a00, inset 4px 0 0 #fff2a8' }} />
        ))}
        <div className={`absolute bottom-[96px] left-[8%] grid grid-cols-8 transition-transform duration-200 ${jump ? '-translate-y-24' : ''}`} style={{ width: 64 }} aria-hidden>
          {hero.split('').map((v, i) => <span key={i} className="h-2 w-2" style={{ background: v === 'X' ? (i < 16 ? '#E43B44' : '#1B1B3A') : 'transparent' }} />)}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-(--gr)" style={{ boxShadow: 'inset 0 8px 0 #6be36f', backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,.15) 50%, transparent 50%)', backgroundSize: '32px 100%' }} />
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-xs text-(--bg)" style={P}>{coins.every((c) => !c) ? 'ALL COINS! FREE COFFEE UNLOCKED*' : 'CLICK COINS · SPACE TO JUMP'}</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-lg text-(--co)" style={P}>SELECT</h2>
          <ul className="mt-6 space-y-3" role="listbox" aria-label="Main menu — use arrow keys and Enter">
            {menu.map(([m], i) => (
              <li key={m} role="option" aria-selected={sel === i}>
                <button onClick={() => { setSel(i); setOpen(i) }} onMouseEnter={() => setSel(i)} className={`w-full px-4 py-3 text-left text-sm ${sel === i ? `bg-(--wh) text-(--bg) ${px}` : ''}`} style={P}>{sel === i ? '▶ ' : '  '}{m}</button>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-70">Use ↑ ↓ and ENTER, or click.</p>
        </div>
        <div className={`min-h-[220px] bg-(--bg) p-6 ${px} m-1`} aria-live="polite">
          {open === null ? <p className="text-sm leading-loose">Welcome, traveller! Choose an option from the menu to learn about Quest Café.</p> : (
            <>
              <p className="text-xs text-(--co)" style={P}>{menu[open][0]}</p>
              <p className="mt-4 text-lg leading-relaxed">{menu[open][1]}</p>
              <button onClick={() => setOpen(null)} className="mt-6 animate-[blink_1s_steps(1)_infinite] text-xs" style={P}>▼ CLOSE</button>
            </>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="text-lg text-(--co)" style={P}>HIGH SCORES</h2>
        <table className="mt-6 w-full text-left text-sm">
          <tbody>{[['1ST', 'AYA', 98200], ['2ND', 'KEN', 87450], ['3RD', 'YOU', score]].map(([r, n, s]) => <tr key={r as string} className="border-b-4 border-dashed border-(--wh)/20"><td className="py-3 text-(--co)">{r}</td><td>{n}</td><td className="text-right">{String(s).padStart(6, '0')}</td></tr>)}</tbody>
        </table>
      </section>

      <footer className="border-t-4 border-(--wh) px-5 py-6 text-center text-xs md:px-10" style={P}>© QUEST CAFÉ · INSERT COIN<br /><span className="mt-2 inline-block text-[8px] opacity-60">*not really — this is a design demo</span></footer>
    </div>
  )
}
