import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Maximize2, Minimize2, Monitor, MousePointerClick, RotateCcw, Smartphone, Tablet } from 'lucide-react'
import type { Device } from '../lib/previewConfig'
import type { StyleConfig } from '../data/types'

interface Props {
  device: Device
  onDevice: (d: Device) => void
  onRestart: () => void
  explore: boolean
  onExplore: () => void
  fullscreen: boolean
  onFullscreen: () => void
  prev: StyleConfig
  next: StyleConfig
  slug: string
}

const devices: { id: Device; label: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
]

export default function StylePreviewToolbar({ device, onDevice, onRestart, explore, onExplore, fullscreen, onFullscreen, prev, next, slug }: Props) {
  const btn = 'inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs transition focus-visible:outline-2 focus-visible:outline-bronze'
  return (
    <div role="toolbar" aria-label="Preview controls" className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 bg-char/95 px-3 py-2.5 backdrop-blur md:px-5">
      <div className="flex items-center gap-1">
        <Link to="/styles" className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label="Back to all styles">
          <ArrowLeft size={15} /> <span className="hidden sm:inline">All styles</span>
        </Link>
        <Link to={prev.route} className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label={`Previous style: ${prev.name}`}>
          <ChevronLeft size={16} />
        </Link>
        <Link to={next.route} className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label={`Next style: ${next.name}`}>
          <ChevronRight size={16} />
        </Link>
      </div>

      <div className="flex items-center rounded-full border border-ivory/15 p-1" role="group" aria-label="Device size">
        {devices.map((d) => (
          <button
            key={d.id}
            onClick={() => onDevice(d.id)}
            aria-pressed={device === d.id}
            className={`${btn} h-8 ${device === d.id ? 'bg-ivory text-ink' : 'text-ivory/70 hover:text-ivory'}`}
          >
            <d.icon size={14} /> <span className="hidden md:inline">{d.label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <button onClick={onRestart} className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label="Restart animations">
          <RotateCcw size={15} /> <span className="hidden lg:inline">Restart</span>
        </button>
        <button onClick={onExplore} aria-pressed={explore} className={`${btn} ${explore ? 'bg-bronze text-ink' : 'text-ivory/70 hover:bg-ivory/10 hover:text-ivory'}`} aria-label="Explore interactions — highlight interactive elements">
          <MousePointerClick size={15} /> <span className="hidden lg:inline">Explore interactions</span>
        </button>
        <button onClick={onFullscreen} className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label={fullscreen ? 'Exit full screen' : 'Full-screen preview'}>
          {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
        <a href={`/frame/${slug}`} target="_blank" rel="noopener" className={`${btn} text-ivory/70 hover:bg-ivory/10 hover:text-ivory`} aria-label="Open demo in a new tab">
          <ExternalLink size={15} />
        </a>
      </div>
    </div>
  )
}
