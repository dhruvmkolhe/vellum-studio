import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { tokens } from '../lib/tokens'

function Ripple({ children, className = '', onClick, label, dark }: { children: ReactNode; className?: string; onClick?: () => void; label?: string; dark?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [rs, setRs] = useState<{ id: number; x: number; y: number; s: number }[]>([])
  const down = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    const s = Math.max(r.width, r.height) * 2
    const id = Date.now()
    setRs((v) => [...v, { id, x: e.clientX - r.left - s / 2, y: e.clientY - r.top - s / 2, s }])
    setTimeout(() => setRs((v) => v.filter((x) => x.id !== id)), 600)
  }
  const pos = /\b(absolute|fixed|sticky|relative)\b/.test(className) ? '' : 'relative '
  return (
    <button ref={ref} aria-label={label} onPointerDown={down} onClick={onClick} className={`${pos}overflow-hidden ${className}`}>
      {children}
      {rs.map((r) => <span key={r.id} className="pointer-events-none absolute rounded-full" style={{ left: r.x, top: r.y, width: r.s, height: r.s, background: dark ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.35)', animation: 'md-ripple .6s ease-out forwards' }} />)}
    </button>
  )
}

const seed = [{ t: 'Review design tokens', d: false, tag: 'Today' }, { t: 'Ship onboarding flow', d: false, tag: 'Today' }, { t: 'Write release notes', d: true, tag: 'Later' }]

export default function MaterialDesign() {
  const [tasks, setTasks] = useState(seed)
  const [filter, setFilter] = useState<'All' | 'Today' | 'Done'>('All')
  const [snack, setSnack] = useState<{ msg: string; undo?: () => void } | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [n, setN] = useState(1)
  const show = (msg: string, undo?: () => void) => { setSnack({ msg, undo }); setTimeout(() => setSnack(null), 3500) }
  const add = () => { const prev = tasks; setTasks([{ t: `New task ${n}`, d: false, tag: 'Today' }, ...tasks]); setN(n + 1); show('Task added', () => setTasks(prev)) }
  const list = tasks.filter((t) => filter === 'All' || (filter === 'Done' ? t.d : t.tag === filter && !t.d))
  const card = 'rounded-xl bg-white shadow-[0_1px_3px_rgba(0,0,0,.12),0_1px_2px_rgba(0,0,0,.24)]'
  return (
    <div style={{ ...tokens({ pr: '#3F51B5', ac: '#FF4081' }), fontFamily: "'Roboto', sans-serif" }} className="min-h-screen bg-[#FAFAFA] text-[#1F1F1F]">
      <style>{'@keyframes md-ripple{from{transform:scale(0);opacity:1}to{transform:scale(1);opacity:0}}'}</style>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-4 bg-(--pr) px-4 text-white shadow-[0_2px_4px_rgba(0,0,0,.25)]">
        <Ripple label="Open navigation" onClick={() => setDrawer(true)} className="flex h-10 w-10 items-center justify-center rounded-full"><span className="block w-5 space-y-1"><span className="block h-0.5 bg-white" /><span className="block h-0.5 bg-white" /><span className="block h-0.5 bg-white" /></span></Ripple>
        <span className="text-xl font-medium">Tasker</span>
        <a href="#try" className="ml-auto rounded px-4 py-2 text-sm font-medium uppercase tracking-wider hover:bg-white/10">Try it</a>
      </header>
      {drawer && (
        <div className="fixed inset-0 z-30" role="dialog" aria-label="Navigation">
          <button className="absolute inset-0 bg-black/40" aria-label="Close navigation" onClick={() => setDrawer(false)} />
          <nav className="absolute left-0 top-0 h-full w-72 animate-[slide-in_.25s_ease_reverse] bg-white p-3 shadow-2xl" style={{ animationName: 'none' }}>
            <p className="px-4 py-5 text-xl font-medium">Tasker</p>
            {['Product', 'Try it', 'Features', 'Pricing'].map((l, i) => <a key={l} href={`#${['top', 'try', 'features', 'pricing'][i]}`} onClick={() => setDrawer(false)} className={`block rounded-full px-4 py-3 text-sm font-medium ${i === 0 ? 'bg-(--pr)/10 text-(--pr)' : 'hover:bg-black/5'}`}>{l}</a>)}
          </nav>
        </div>
      )}

      <section id="top" className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-(--pr)">Productivity</p>
          <h1 className="mt-3 text-5xl font-light leading-tight">A planner that respects your time.</h1>
          <p className="mt-4 text-lg text-black/60">Tasker turns scattered to-dos into a calm, prioritised day. Works offline on every device.</p>
          <div className="mt-8 flex gap-3">
            <Ripple className="rounded bg-(--pr) px-6 py-2.5 text-sm font-medium uppercase tracking-wider text-white shadow-[0_3px_6px_rgba(0,0,0,.2)]" onClick={() => document.getElementById('try')?.scrollIntoView({ behavior: 'smooth' })}>Get started</Ripple>
            <Ripple dark className="rounded px-6 py-2.5 text-sm font-medium uppercase tracking-wider text-(--pr)" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>Learn more</Ripple>
          </div>
        </div>
        <div id="try" className={`${card} relative scroll-mt-20 p-4 pb-20`}>
          <div className="flex gap-2 pb-3" role="group" aria-label="Filter tasks">
            {(['All', 'Today', 'Done'] as const).map((f) => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-lg border px-3 py-1.5 text-sm ${filter === f ? 'border-transparent bg-(--pr)/12 text-(--pr)' : 'border-black/15'}`} style={filter === f ? { background: 'rgba(63,81,181,.12)' } : undefined}>{filter === f && '✓ '}{f}</button>)}
          </div>
          <ul className="divide-y divide-black/10">
            {list.map((t) => (
              <li key={t.t} className="flex items-center gap-4 py-3">
                <input type="checkbox" checked={t.d} onChange={() => { setTasks(tasks.map((x) => (x === t ? { ...x, d: !x.d } : x))); if (!t.d) show('Task completed') }} className="h-5 w-5 accent-(--pr)" aria-label={t.t} />
                <span className={`flex-1 ${t.d ? 'text-black/40 line-through' : ''}`}>{t.t}</span>
                <span className="rounded-full bg-black/5 px-2 py-0.5 text-xs">{t.tag}</span>
              </li>
            ))}
            {list.length === 0 && <li className="py-6 text-center text-sm text-black/50">Nothing here.</li>}
          </ul>
          <Ripple label="Add task" onClick={add} className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--ac) text-3xl text-white shadow-[0_6px_10px_rgba(0,0,0,.25)]">+</Ripple>
        </div>
      </section>

      <section id="features" className="mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-3">
        {[['Smart lists', 'Auto-sorts by due date and effort.', 2], ['Focus mode', 'One task at a time, full screen.', 8], ['Sync', 'Instant across phone, tablet and web.', 4]].map(([t, d, e]) => (
          <div key={t as string} className="rounded-xl bg-white p-6 transition-shadow hover:shadow-[0_8px_16px_rgba(0,0,0,.18)]" style={{ boxShadow: `0 ${e}px ${(e as number) * 2}px rgba(0,0,0,.14)` }}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-(--pr) text-white">✓</span>
            <h3 className="mt-4 text-xl font-medium">{t}</h3>
            <p className="mt-2 text-sm text-black/60">{d}</p>
            <p className="mt-4 text-xs text-black/40">elevation {e}dp</p>
          </div>
        ))}
      </section>

      <section id="pricing" className="mx-auto max-w-5xl px-4 py-10">
        <div className={`${card} flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center`}>
          <div><h2 className="text-2xl font-normal">Free for personal use</h2><p className="text-sm text-black/60">Teams from €4 per member / month.</p></div>
          <Ripple className="rounded bg-(--ac) px-6 py-2.5 text-sm font-medium uppercase tracking-wider text-white" onClick={() => show('Design demonstration — no account created')}>Create account</Ripple>
        </div>
      </section>

      <footer className="mt-10 bg-[#1F1F1F] px-4 py-8 text-sm text-white/70"><div className="mx-auto flex max-w-5xl justify-between"><span>Tasker</span><span>Built on Material principles</span></div></footer>

      {snack && (
        <div role="status" className="fixed bottom-6 left-1/2 z-40 flex min-w-[300px] -translate-x-1/2 items-center justify-between gap-6 rounded bg-[#323232] px-4 py-3 text-sm text-white shadow-lg">
          {snack.msg}
          {snack.undo && <button onClick={() => { snack.undo?.(); setSnack(null) }} className="font-medium uppercase text-(--ac)">Undo</button>}
        </div>
      )}
    </div>
  )
}
