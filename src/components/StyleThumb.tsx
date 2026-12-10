import { useEffect, useRef, useState } from 'react'
import type { StyleConfig } from '../data/types'
import { loadFonts } from '../lib/fonts'

/** A live, CSS-built representative composition for a style (no screenshots). */
export default function StyleThumb({ style, className = '' }: { style: StyleConfig; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisible(true)
        loadFonts(style.fonts)
        io.disconnect()
      }
    }, { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [style.fonts])

  const p = style.palette.map((c) => c.hex)
  const [bg, ink, a1] = p
  const a2 = p[3] ?? a1
  const a3 = p[4] ?? a2
  const word = style.brand.split(' — ')[0]
  const df = `'${style.typography.display}', serif`

  return (
    <div ref={ref} aria-hidden="true" className={`relative overflow-hidden ${className}`} style={{ background: bg, color: ink }}>
      {visible && <Motif style={style} bg={bg} ink={ink} a1={a1} a2={a2} a3={a3} df={df} />}
      <span
        className="absolute bottom-3 left-4 z-10 max-w-[80%] truncate text-xl leading-none transition-transform duration-500 group-hover:-translate-y-1 md:text-2xl"
        style={{ fontFamily: df, color: style.motif === 'photo' ? '#fff' : ink, textShadow: style.motif === 'photo' ? '0 2px 20px rgba(0,0,0,.5)' : undefined }}
      >
        {word}
      </span>
    </div>
  )
}

function Motif({ style, bg, ink, a1, a2, a3, df }: { style: StyleConfig; bg: string; ink: string; a1: string; a2: string; a3: string; df: string }) {
  const full = 'absolute inset-0'
  switch (style.motif) {
    case 'blocks':
      return (
        <div className={full}>
          <div className="absolute left-[12%] top-[14%] h-[38%] w-[46%] rotate-[-4deg] transition-transform duration-500 group-hover:rotate-0" style={{ background: a1, border: `3px solid ${ink}`, boxShadow: `6px 6px 0 ${ink}` }} />
          <div className="absolute right-[10%] top-[30%] h-[34%] w-[34%] rounded-full" style={{ background: a2, border: `3px solid ${ink}`, boxShadow: `6px 6px 0 ${ink}` }} />
          <div className="absolute left-[30%] top-[52%] px-3 py-1 text-xs" style={{ background: a3, border: `3px solid ${ink}`, fontFamily: df, color: ink }}>JOIN NOW →</div>
        </div>
      )
    case 'grid':
      return (
        <div className={full} style={{ backgroundImage: `repeating-linear-gradient(90deg, ${ink}22 0 1px, transparent 1px calc(100%/6))` }}>
          <div className="absolute right-[12%] top-[14%] aspect-square w-[34%] rounded-full transition-transform duration-700 group-hover:scale-110" style={{ background: a1 }} />
          <div className="absolute left-4 top-4 text-[44px] leading-[0.85]" style={{ fontFamily: df, fontWeight: 900, color: ink }}>01<br />—</div>
          <div className="absolute bottom-12 left-[50%] h-[2px] w-[40%]" style={{ background: ink }} />
        </div>
      )
    case 'serif':
      return (
        <div className={full}>
          <div className="absolute -right-2 -top-6 text-[150px] italic leading-none opacity-90 transition-transform duration-700 group-hover:translate-x-[-8px]" style={{ fontFamily: df, color: a1 }}>Aa</div>
          <div className="absolute left-4 right-4 top-10 h-px" style={{ background: ink }} />
          <div className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.3em]" style={{ color: ink }}>No. {style.id} — {style.name}</div>
        </div>
      )
    case 'glass':
      return (
        <div className={full}>
          <div className="absolute left-[8%] top-[10%] h-[55%] aspect-square rounded-full blur-2xl animate-[float_8s_ease-in-out_infinite]" style={{ background: a1 }} />
          <div className="absolute right-[6%] top-[30%] h-[50%] aspect-square rounded-full blur-2xl animate-[float_10s_ease-in-out_infinite_reverse]" style={{ background: a2 }} />
          <div className="absolute bottom-[12%] left-[30%] h-[30%] aspect-square rounded-full blur-2xl" style={{ background: a3 }} />
          <div className="absolute inset-x-[18%] top-[22%] bottom-[30%] rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md" />
        </div>
      )
    case 'sun':
      return (
        <div className={full}>
          <div className="absolute left-1/2 top-[60%] aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]" style={{ background: `repeating-conic-gradient(${a1}55 0 6deg, transparent 6deg 18deg)` }} />
          <div className="absolute left-1/2 top-[60%] aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: a1, boxShadow: `0 0 0 10px ${bg}, 0 0 0 14px ${a2}` }} />
          <div className="absolute right-[14%] top-[14%] h-3 w-3 rounded-full" style={{ background: a3 }} />
        </div>
      )
    case 'shapes':
      return (
        <div className={full}>
          <div className="absolute left-[8%] top-[12%] aspect-square w-[34%] rounded-full transition-transform duration-500 group-hover:translate-x-3" style={{ background: a1 }} />
          <div className="absolute right-[10%] top-[10%] aspect-square w-[30%] transition-transform duration-500 group-hover:rotate-45" style={{ background: a2 }} />
          <div className="absolute bottom-[18%] left-[38%] aspect-square w-[34%]" style={{ background: a3, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
          <div className="absolute left-[48%] top-0 h-full w-[6px]" style={{ background: ink }} />
        </div>
      )
    case 'fan':
      return (
        <div className={full}>
          <div className="absolute bottom-[-50%] left-1/2 aspect-square w-[120%] -translate-x-1/2 rounded-full" style={{ background: `repeating-radial-gradient(circle, ${a1} 0 2px, transparent 2px 14px)` }} />
          <div className="absolute bottom-[-50%] left-1/2 aspect-square w-[120%] -translate-x-1/2 rounded-full" style={{ background: `repeating-conic-gradient(from 270deg, ${a1}66 0 2deg, transparent 2deg 15deg)` }} />
          <div className="absolute inset-3 border" style={{ borderColor: `${a1}88` }} />
          <div className="absolute inset-5 border" style={{ borderColor: `${a1}44` }} />
        </div>
      )
    case 'line':
      return (
        <div className={full}>
          <div className="absolute left-[20%] right-[20%] top-1/2 h-px transition-all duration-700 group-hover:left-[10%] group-hover:right-[10%]" style={{ background: ink }} />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: ink }} />
          <div className="absolute right-4 top-4 text-[10px]" style={{ color: a1 }}>€ 48</div>
        </div>
      )
    case 'flat':
      return (
        <div className={full}>
          <div className="absolute left-[10%] top-[16%] h-[40%] w-[40%] rounded-[24px]" style={{ background: a1 }} />
          <div className="absolute right-[12%] top-[10%] aspect-square w-[26%] rounded-full animate-[bob_3s_ease-in-out_infinite]" style={{ background: a2 }} />
          <div className="absolute bottom-[22%] right-[20%] h-[22%] w-[36%] rounded-full" style={{ background: a3 }} />
          <svg className="absolute left-[42%] top-[44%] w-[30%]" viewBox="0 0 100 30"><path d="M0 15 Q 12 0 25 15 T 50 15 T 75 15 T 100 15" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" /></svg>
        </div>
      )
    case 'cards':
      return (
        <div className={full}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="absolute left-[14%] right-[14%] h-[18%] rounded-lg bg-white transition-transform duration-500 group-hover:translate-y-[-4px]" style={{ top: `${14 + i * 22}%`, boxShadow: `0 ${2 + i * 3}px ${6 + i * 6}px rgba(0,0,0,.${12 + i * 4})` }}>
              <div className="absolute left-3 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full" style={{ background: i === 0 ? a1 : '#ddd' }} />
              <div className="absolute left-9 top-1/2 h-1.5 w-1/2 -translate-y-1/2 rounded" style={{ background: '#e3e3e3' }} />
            </div>
          ))}
          <div className="absolute bottom-[10%] right-[10%] flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-lg" style={{ background: a2 }}>+</div>
        </div>
      )
    case 'soft':
      return (
        <div className={full}>
          <div className="absolute left-1/2 top-[42%] aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: bg, boxShadow: `12px 12px 24px ${shade(bg, -0.18)}, -12px -12px 24px ${shade(bg, 0.5)}, inset 0 0 0 0 transparent` }}>
            <div className="absolute inset-[22%] rounded-full" style={{ background: `linear-gradient(145deg, ${a1}, ${a2})`, boxShadow: `inset 4px 4px 10px rgba(0,0,0,.15)` }} />
          </div>
          <div className="absolute bottom-[14%] left-[22%] h-6 w-[56%] rounded-full" style={{ background: bg, boxShadow: `inset 4px 4px 8px ${shade(bg, -0.18)}, inset -4px -4px 8px ${shade(bg, 0.5)}` }} />
        </div>
      )
    case 'mono':
      return (
        <div className={full}>
          {style.palette.slice(1).map((c, i) => (
            <div key={c.hex} className="absolute inset-x-0 transition-all duration-700" style={{ top: `${20 + i * 18}%`, height: '30%', background: c.hex, borderRadius: '50% 50% 0 0 / 30% 30% 0 0', opacity: 0.9 }} />
          ))}
        </div>
      )
    case 'terminal':
      return (
        <div className={`${full} p-4 font-mono text-[10px] leading-5`} style={{ color: ink }}>
          <div className="mb-3 flex gap-1.5">{[a1, a2, a3].map((c, i) => <span key={i} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
          <div><span style={{ color: a1 }}>$</span> deploy --prod</div>
          <div style={{ opacity: 0.6 }}>→ building 128 modules</div>
          <div style={{ opacity: 0.6 }}>→ edge regions: 34</div>
          <div><span style={{ color: a2 }}>✓</span> ready in 1.42s<span className="animate-[blink_1s_steps(1)_infinite]">█</span></div>
        </div>
      )
    case 'blob':
      return (
        <div className={full}>
          <div className="absolute left-[6%] top-[8%] h-[60%] w-[56%] animate-[morph_10s_ease-in-out_infinite]" style={{ background: a1, borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' }} />
          <div className="absolute bottom-[12%] right-[6%] h-[46%] w-[44%] animate-[morph_12s_ease-in-out_infinite_reverse] mix-blend-multiply" style={{ background: a2, borderRadius: '58% 42% 38% 62% / 52% 61% 39% 48%' }} />
          <div className="absolute right-[30%] top-[18%] h-[16%] w-[16%] rounded-full" style={{ background: a3 }} />
        </div>
      )
    case 'photo':
      return (
        <div className={full}>
          <img src={style.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" style={{ filter: style.filter }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${ink}aa, transparent 55%)` }} />
        </div>
      )
    case 'stripes':
      return (
        <div className={full}>
          {[a1, a2, a3, ink].map((c, i) => (
            <div key={i} className="absolute left-0 h-[12%] transition-all duration-700 group-hover:w-full" style={{ top: `${18 + i * 15}%`, width: `${90 - i * 14}%`, background: c, borderRadius: '0 999px 999px 0' }} />
          ))}
          <div className="absolute right-[10%] top-[12%] text-3xl" style={{ color: a1 }}>✦</div>
        </div>
      )
    case 'pixel':
      return (
        <div className={full} style={{ background: `linear-gradient(${a3}33, ${bg})` }}>
          <div className="absolute inset-x-0 bottom-0 h-[24%]" style={{ background: a1, boxShadow: `inset 0 6px 0 ${shade(a1, 0.3)}` }} />
          <div className="absolute bottom-[24%] left-[20%] grid grid-cols-4 gap-0 animate-[bob_1s_steps(2)_infinite]" style={{ width: 32 }}>
            {'0110111111111001'.split('').map((v, i) => <span key={i} className="h-2 w-2" style={{ background: v === '1' ? a3 : 'transparent' }} />)}
          </div>
          {[30, 50, 70].map((l) => <div key={l} className="absolute h-3 w-3 animate-[bob_1.4s_steps(2)_infinite]" style={{ left: `${l + 10}%`, top: '38%', background: a2 === a1 ? '#FFCD2E' : p4(style) }} />)}
        </div>
      )
    case 'neon':
      return (
        <div className={full}>
          <div className="absolute inset-x-0 bottom-0 h-[55%] origin-bottom [transform:perspective(200px)_rotateX(55deg)]" style={{ backgroundImage: `linear-gradient(${a1} 1px, transparent 1px), linear-gradient(90deg, ${a1} 1px, transparent 1px)`, backgroundSize: '22px 22px', filter: `drop-shadow(0 0 4px ${a1})` }} />
          <div className="absolute left-1/2 top-[18%] aspect-square w-[36%] -translate-x-1/2 rounded-full" style={{ background: `linear-gradient(${a3 === a2 ? a2 : a3}, ${a1})`, boxShadow: `0 0 40px ${a1}` }} />
        </div>
      )
    case 'bars':
      return (
        <div className={`${full} flex items-end gap-1.5 px-4 pb-12 pt-6`}>
          {[40, 62, 35, 80, 55, 90, 70, 96, 60, 84].map((h, i) => (
            <div key={i} className="flex-1 rounded-t transition-all duration-700 group-hover:opacity-100" style={{ height: `${h}%`, background: i === 7 ? a1 : `${ink}33` }} />
          ))}
          <svg className="absolute inset-x-4 top-6 h-1/3" viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="0,25 15,18 30,22 45,10 60,14 75,5 100,8" fill="none" stroke={a3} strokeWidth="1.5" /></svg>
        </div>
      )
    case 'arch':
      return (
        <div className={full} style={{ backgroundImage: `linear-gradient(${a1}22 1px, transparent 1px), linear-gradient(90deg, ${a1}22 1px, transparent 1px)`, backgroundSize: '16px 16px' }}>
          <svg className="absolute inset-[12%]" viewBox="0 0 100 70" fill="none" stroke={ink} strokeWidth="0.8">
            <rect x="10" y="20" width="60" height="45" />
            <path d="M10 20 L40 4 L70 20" />
            <rect x="20" y="38" width="14" height="27" />
            <rect x="46" y="30" width="16" height="12" />
            <path d="M10 68 H70 M10 66 V70 M70 66 V70" stroke={a1} />
            <text x="34" y="75" fontSize="4" fill={a1} stroke="none">12 400</text>
          </svg>
        </div>
      )
    case 'collage':
      return (
        <div className={full}>
          <div className="absolute left-[8%] top-[10%] h-[50%] w-[40%] rotate-[-6deg] transition-transform duration-500 group-hover:rotate-[-2deg]" style={{ background: a1 }} />
          <img src="/img/portrait.jpg" alt="" loading="lazy" className="absolute right-[10%] top-[14%] h-[56%] w-[36%] rotate-[5deg] object-cover grayscale contrast-125" />
          <div className="absolute right-[24%] top-[10%] h-4 w-14 rotate-[-8deg] opacity-80" style={{ background: a3 }} />
          <div className="absolute left-[22%] top-[52%] rotate-[3deg] px-2 py-1 text-xs" style={{ background: '#fff', color: ink, fontFamily: df }}>LIVE!</div>
        </div>
      )
    case 'kinetic':
      return (
        <div className={`${full} flex flex-col justify-center gap-1 overflow-hidden`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="whitespace-nowrap text-4xl leading-none" style={{ fontFamily: df, color: i === 1 ? a1 : ink, animation: `marquee ${10 + i * 3}s linear infinite ${i % 2 ? 'reverse' : ''}` }}>
              MOTION MOTION MOTION MOTION MOTION MOTION
            </div>
          ))}
        </div>
      )
    case 'chrome':
      return (
        <div className={full} style={{ background: `linear-gradient(135deg, ${bg}, ${a3})` }}>
          <div className="absolute left-1/2 top-[40%] h-[34%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: `linear-gradient(180deg, #fff 0%, ${a3} 45%, #6b7280 50%, #fff 100%)`, boxShadow: `0 10px 30px ${a1}66` }} />
          {[[15, 20], [80, 15], [70, 70], [20, 72]].map(([l, t], i) => <span key={i} className="absolute animate-[twinkle_2s_ease-in-out_infinite] text-xl" style={{ left: `${l}%`, top: `${t}%`, color: i % 2 ? a1 : a2, animationDelay: `${i * 0.4}s` }}>✦</span>)}
        </div>
      )
    case 'flow':
      return (
        <svg className={full} viewBox="0 0 200 140" preserveAspectRatio="none">
          {Array.from({ length: 22 }).map((_, i) => (
            <path key={i} d={`M0 ${10 + i * 6} C 50 ${i * 6 - 20 + (i % 3) * 20}, 120 ${40 + i * 4}, 200 ${i * 7}`} fill="none" stroke={i % 5 === 0 ? a1 : i % 7 === 0 ? a2 : ink} strokeOpacity={i % 5 === 0 ? 1 : 0.35} strokeWidth="0.7" />
          ))}
        </svg>
      )
    case 'riso':
      return (
        <div className={full}>
          <div className="absolute left-[14%] top-[14%] aspect-square w-[44%] rounded-full mix-blend-multiply transition-transform duration-500 group-hover:translate-x-2" style={{ background: a1 }} />
          <div className="absolute left-[36%] top-[26%] aspect-square w-[44%] rounded-full mix-blend-multiply" style={{ background: a2 }} />
          <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: `radial-gradient(${ink} 0.6px, transparent 0.7px)`, backgroundSize: '5px 5px' }} />
        </div>
      )
    case 'cube':
      return (
        <div className={`${full} flex items-center justify-center [perspective:500px]`}>
          <div className="relative h-20 w-20 animate-[cube_12s_linear_infinite] [transform-style:preserve-3d]">
            {['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'].map((t, i) => (
              <div key={i} className="absolute inset-0 border" style={{ transform: `${t} translateZ(40px)`, borderColor: i % 2 ? a1 : a2, background: `${i % 2 ? a1 : a2}18` }} />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 [transform:perspective(200px)_rotateX(60deg)] origin-bottom" style={{ backgroundImage: `linear-gradient(90deg, ${a1}44 1px, transparent 1px)`, backgroundSize: '20px 100%' }} />
        </div>
      )
  }
}

function p4(s: StyleConfig) {
  return s.palette[4]?.hex ?? '#FFCD2E'
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt))))
  return `rgb(${ch.join(',')})`
}
