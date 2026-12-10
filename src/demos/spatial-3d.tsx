import { useState } from 'react'
import { tokens } from '../lib/tokens'

const faces = [['Vision', 'Interfaces that live in the room with you.'], ['Depth', 'Layouts with real z-space, not drop shadows.'], ['Presence', 'Objects that respond to where you stand.'], ['Scale', 'From a wristwatch to a stadium.']]

export default function Spatial3D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [face, setFace] = useState(0)
  const [explode, setExplode] = useState(false)
  return (
    <div style={{ ...tokens({ bg: '#0C0F14', fr: '#F2F4F8', vo: '#6EE7FF', or: '#B388FF' }), fontFamily: "'Outfit', sans-serif" }} className="min-h-screen overflow-hidden bg-(--bg) text-(--fr)">
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold"><span className="h-5 w-5 rounded-full border-2 border-(--vo) shadow-[0_0_12px_#6EE7FF]" />orbit</a>
        <div className="flex gap-6 text-sm font-light text-white/70">{['Showcase', 'Layers'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>)}</div>
      </nav>

      <header id="top" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -24, y: ((e.clientX - r.left) / r.width - 0.5) * 30 }) }} onPointerLeave={() => setTilt({ x: 0, y: 0 })} className="relative flex min-h-[85vh] flex-col items-center justify-center px-5 [perspective:1200px]">
        <div className="absolute inset-x-0 bottom-0 h-1/2 origin-bottom [transform:rotateX(70deg)]" style={{ backgroundImage: 'linear-gradient(rgba(110,231,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,255,.35) 1px, transparent 1px)', backgroundSize: '60px 60px', maskImage: 'linear-gradient(to top, black, transparent)', animation: 'grid-move 2s linear infinite' }} aria-hidden />
        <div className="relative transition-transform duration-200 ease-out [transform-style:preserve-3d]" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="rounded-[32px] border border-white/15 bg-gradient-to-br from-white/10 to-white/[.02] px-8 py-14 text-center backdrop-blur md:px-20" style={{ transform: 'translateZ(0)' }}>
            <p className="text-sm uppercase tracking-[0.4em] text-(--vo)" style={{ transform: 'translateZ(60px)' }}>Spatial computing studio</p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[0.95] md:text-8xl" style={{ transform: 'translateZ(100px)', textShadow: '0 20px 40px rgba(0,0,0,.5)' }}>Design with<br /><span className="bg-gradient-to-r from-(--vo) to-(--or) bg-clip-text text-transparent">depth.</span></h1>
            <p className="mx-auto mt-6 max-w-md font-light text-white/70" style={{ transform: 'translateZ(40px)' }}>Move your pointer — every layer sits at its own distance.</p>
          </div>
          <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-(--or)/60 blur-sm" style={{ transform: 'translateZ(160px)' }} />
          <div className="absolute -bottom-8 -left-8 h-16 w-16 rounded-2xl border border-(--vo) bg-(--vo)/20" style={{ transform: 'translateZ(120px) rotate(20deg)' }} />
        </div>
      </header>

      <section id="showcase" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="flex justify-center [perspective:900px]">
          <div className="relative h-56 w-56 transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] md:h-64 md:w-64" style={{ transform: `rotateX(-15deg) rotateY(${-face * 90}deg)` }}>
            {faces.map(([t], i) => (
              <div key={t} className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/20 text-3xl font-extrabold backdrop-blur" style={{ transform: `rotateY(${i * 90}deg) translateZ(var(--z, 112px))`, background: i % 2 ? 'rgba(179,136,255,.15)' : 'rgba(110,231,255,.15)' }}>{t}</div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-extrabold">The showcase</h2>
          <p key={face} className="mt-4 animate-[fade-in_.6s_ease] text-xl font-light text-white/75">{faces[face][1]}</p>
          <div className="mt-8 flex flex-wrap gap-2">{faces.map(([t], i) => <button key={t} onClick={() => setFace(i)} aria-pressed={face === i} className={`rounded-full border px-4 py-2 text-sm transition ${face === i ? 'border-(--vo) bg-(--vo) text-(--bg)' : 'border-white/20 hover:border-white/60'}`}>{t}</button>)}</div>
        </div>
      </section>

      <section id="layers" className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-center justify-between"><h2 className="text-4xl font-extrabold">Anatomy of an interface</h2><button onClick={() => setExplode(!explode)} aria-pressed={explode} className="rounded-full bg-(--fr) px-5 py-2.5 text-sm font-semibold text-(--bg)">{explode ? 'Collapse layers' : 'Explode layers'}</button></div>
        <div className="mt-16 flex justify-center [perspective:1400px]">
          <div className="relative h-64 w-[min(420px,80vw)] [transform-style:preserve-3d]" style={{ transform: 'rotateX(55deg) rotateZ(-30deg)' }}>
            {[['Background', 'rgba(255,255,255,.05)'], ['Content', 'rgba(110,231,255,.18)'], ['Controls', 'rgba(179,136,255,.25)'], ['Focus', 'rgba(255,255,255,.3)']].map(([n, c], i) => (
              <div key={n} className="absolute inset-0 flex items-end rounded-2xl border border-white/25 p-4 text-sm transition-transform duration-700" style={{ background: c, transform: `translateZ(${explode ? i * 60 : i * 4}px)` }}>{n}</div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm font-light text-white/50">orbit · spatial design for visionOS, WebXR and the open web</footer>
    </div>
  )
}
