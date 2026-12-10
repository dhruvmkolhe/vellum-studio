import { useMemo, useState } from 'react'

const rows = [
  ['0001', 'Untitled (Scroll)', 'm. ortiz', 2019, 'html'],
  ['0002', 'loading.gif forever', 'K. Ade', 2021, 'gif'],
  ['0003', '404 Garden', 'sun-hee', 2018, 'js'],
  ['0004', 'Table for One', 'P. Lunde', 2022, 'html'],
  ['0005', 'Infinite Index', 'anon', 2017, 'php'],
  ['0006', 'The Last Frame', 'R. Osei', 2023, 'canvas'],
  ['0007', 'Hyperlink Choir', 'F. Duval', 2020, 'html'],
] as const
type Key = 0 | 1 | 2 | 3 | 4

export default function DigitalBrutalism() {
  const [sort, setSort] = useState<{ k: Key; asc: boolean }>({ k: 0, asc: true })
  const [q, setQ] = useState('')
  const [hits] = useState(() => {
    try { const n = Number(localStorage.getItem('index-hits') ?? '1336') + 1; localStorage.setItem('index-hits', String(n)); return n } catch { return 1337 }
  })
  const list = useMemo(() => {
    const f = rows.filter((r) => r.join(' ').toLowerCase().includes(q.toLowerCase()))
    return [...f].sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * (sort.asc ? 1 : -1))
  }, [q, sort])
  const head = ['ID', 'TITLE', 'ARTIST', 'YEAR', 'FORMAT']
  return (
    <div className="min-h-screen bg-white p-3 text-black md:p-6" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
      <style>{'.db a{color:#0000EE;text-decoration:underline}.db a:visited{color:#551A8B}.db a:hover{background:#FFFF00}'}</style>
      <div className="db">
        <header id="top">
          <h1 className="text-[18vw] font-bold leading-[0.8] tracking-tighter md:text-[12vw]">INDEX</h1>
          <hr className="my-2 border-black" />
          <p className="text-lg">an open archive of independent web art. <a href="#archive">archive</a> / <a href="#about">about</a> / <a href="#submit">submit</a> / <a href="#top">top</a></p>
          <div className="my-4 overflow-hidden border-y border-black py-1 text-[#FF0000]" style={{ fontFamily: "'Courier Prime', monospace" }}>
            <div className="flex w-max animate-[marquee_18s_linear_infinite] gap-12">{Array.from({ length: 6 }).map((_, i) => <span key={i}>*** NEW: 3 WORKS ADDED THIS WEEK *** THIS SITE HAS NO CSS FRAMEWORK *** VIEW SOURCE ***</span>)}</div>
          </div>
        </header>

        <section id="archive">
          <h2 className="text-3xl font-bold">ARCHIVE ({list.length})</h2>
          <p className="my-2" style={{ fontFamily: "'Courier Prime', monospace" }}>filter: <input value={q} onChange={(e) => setQ(e.target.value)} className="border border-black px-1" aria-label="Filter archive" /> <span className="text-sm">(click a column header to sort)</span></p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black text-left" style={{ fontFamily: "'Courier Prime', monospace" }}>
              <thead>
                <tr>{head.map((h, i) => <th key={h} className="border border-black bg-[#ddd] p-1"><button onClick={() => setSort({ k: i as Key, asc: sort.k === i ? !sort.asc : true })} className="w-full text-left font-bold" aria-label={`Sort by ${h}`}>{h} {sort.k === i ? (sort.asc ? '▲' : '▼') : ''}</button></th>)}</tr>
              </thead>
              <tbody>{list.map((r) => <tr key={r[0]} className="hover:bg-[#FFFF00]">{r.map((c, i) => <td key={i} className="border border-black p-1">{i === 1 ? <a href="#archive">{c}</a> : c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {list.length === 0 && <p className="text-[#FF0000]">NO RESULTS.</p>}
        </section>

        <section id="about" className="mt-10 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">ABOUT</h2>
            <p className="mt-2 max-w-2xl text-xl leading-snug">INDEX collects works made for the browser, by people who still type HTML by hand. No tracking. No cookies. No infinite feed. Just a list, a table, and links that turn purple when you’ve visited them.</p>
          </div>
          <pre className="overflow-x-auto border border-black p-2 text-xs" style={{ fontFamily: "'Courier Prime', monospace" }}>{`<table border="1">
  <tr>
    <td>this is fine</td>
  </tr>
</table>`}</pre>
        </section>

        <section id="submit" className="mt-10">
          <h2 className="text-3xl font-bold">SUBMIT</h2>
          <p>Send a URL by email. We reply to everything, eventually. <a href="#top">[back to top]</a></p>
        </section>

        <footer className="mt-10 border-t border-black pt-2 text-sm" style={{ fontFamily: "'Courier Prime', monospace" }}>
          you are visitor no. <span className="bg-black px-1 text-[#00FF00]">{String(hits).padStart(7, '0')}</span> (in this browser) — last updated: when it felt right
        </footer>
      </div>
    </div>
  )
}
