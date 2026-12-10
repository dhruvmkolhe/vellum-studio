import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { StyleConfig } from '../data/types'
import { industryName } from '../data/industries'
import { pad } from '../data/styles'
import StyleThumb from './StyleThumb'

export function StyleCard({ style, aspect, variant = 0 }: { style: StyleConfig; aspect: string; variant?: number }) {
  const shown = style.industries.slice(0, 3)
  return (
    <article className="group relative">
      <Link to={style.route} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze" aria-label={`Explore ${style.name}`}>
        <div className="relative overflow-hidden rounded-[2px] ring-1 ring-ivory/10 transition duration-500 group-hover:ring-bronze/60">
          <StyleThumb style={style} className={`${aspect} w-full`} />
          <span className="absolute right-3 top-3 z-10 rounded-full bg-ink/80 px-2.5 py-1 font-tag text-[9px] tracking-widest text-ivory backdrop-blur">No.{pad(style.id)}</span>
          <span className="absolute bottom-3 right-3 z-10 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-ivory text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
      <div className={`mt-4 ${variant % 2 ? 'md:pl-8' : ''}`}>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl leading-tight md:text-[28px]">
            <Link to={style.route} className="hover:text-bronze">{style.name}</Link>
          </h3>
          <span className="shrink-0 font-tag text-[9px] uppercase tracking-[0.2em] text-mute">{style.category}</span>
        </div>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/60">{style.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {shown.map((i) => (
            <span key={i} className="rounded-full border border-ivory/15 px-2.5 py-0.5 text-[11px] text-ivory/60">{industryName(i)}</span>
          ))}
          {style.industries.length > 3 && <span className="text-[11px] text-mute">+{style.industries.length - 3}</span>}
          <Link to={style.route} className="ml-auto inline-flex items-center gap-1 text-xs text-bronze hover:underline">
            Explore <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function StyleRow({ style }: { style: StyleConfig }) {
  return (
    <li className="group border-b border-ivory/10">
      <Link to={style.route} className="grid grid-cols-[56px_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-ivory/[0.03] md:grid-cols-[60px_120px_1.2fr_1fr_1fr_40px] md:gap-6">
        <span className="font-tag text-xs text-mute">{pad(style.id)}</span>
        <StyleThumb style={style} className="hidden h-16 w-full rounded-sm md:block [&>span]:hidden" />
        <div>
          <h3 className="font-display text-2xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-bronze md:text-3xl">{style.name}</h3>
          <p className="mt-1 line-clamp-1 text-xs text-ivory/50 md:hidden">{style.category}</p>
        </div>
        <p className="hidden text-sm text-ivory/60 md:block">{style.category}</p>
        <p className="hidden text-xs text-ivory/50 md:block">{style.industries.slice(0, 3).map(industryName).join(' · ')}</p>
        <ArrowUpRight size={18} className="text-ivory/40 transition group-hover:rotate-45 group-hover:text-bronze" />
      </Link>
    </li>
  )
}
