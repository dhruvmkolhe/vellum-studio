import { useEffect, useRef, useState } from 'react'
import { DEVICE_WIDTH, type Device } from '../lib/previewConfig'

interface Props {
  slug: string
  title: string
  device: Device
  reloadKey?: number
  explore?: boolean
  className?: string
  /** render the iframe only once the container is near the viewport */
  lazy?: boolean
}

/**
 * Renders the real demonstration inside an isolated iframe at true device widths,
 * then scales it to fit. Media queries inside the demo respond to the device width.
 */
export default function ResponsivePreview({ slug, title, device, reloadKey = 0, explore = false, className = '', lazy = false }: Props) {
  const outer = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [inView, setInView] = useState(!lazy)
  const currentKey = `${slug}-${reloadKey}`
  const [loadedKey, setLoadedKey] = useState<string | null>(null)
  const loaded = loadedKey === currentKey

  useEffect(() => {
    const el = outer.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    let io: IntersectionObserver | undefined
    if (lazy) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io?.disconnect() } }, { rootMargin: '300px' })
      io.observe(el)
    }
    return () => { ro.disconnect(); io?.disconnect() }
  }, [lazy])

  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: 'dp:explore', on: explore }, window.location.origin)
  }, [explore, loaded])

  const bezel = device === 'desktop' ? 0 : device === 'tablet' ? 14 : 10
  const pad = device === 'desktop' ? 0 : 24
  const baseW = device === 'desktop' ? Math.max(1280, box.w) : DEVICE_WIDTH[device]
  const availW = Math.max(0, box.w - pad * 2 - bezel * 2)
  const availH = Math.max(0, box.h - pad * 2 - bezel * 2)
  const scale = baseW ? Math.min(1, availW / baseW) : 1
  const frameH = scale ? availH / scale : availH
  const visW = baseW * scale

  return (
    <div ref={outer} className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {box.w > 0 && (
        <div
          className="relative transition-[width,height] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
          style={{
            width: visW + bezel * 2,
            height: availH + bezel * 2,
            padding: bezel,
            borderRadius: device === 'desktop' ? 0 : device === 'tablet' ? 28 : 40,
            background: device === 'desktop' ? 'transparent' : '#0b0a09',
            boxShadow: device === 'desktop' ? 'none' : '0 0 0 1px rgba(241,235,223,.12), 0 40px 80px -20px rgba(0,0,0,.6)',
          }}
        >
          <div className="relative h-full w-full overflow-hidden bg-white" style={{ borderRadius: device === 'desktop' ? 0 : device === 'tablet' ? 16 : 30 }}>
            {inView && (
              <iframe
                key={currentKey}
                ref={frame}
                src={`/frame/${slug}`}
                title={title}
                loading="lazy"
                onLoad={() => setLoadedKey(currentKey)}
                className="absolute left-0 top-0 origin-top-left border-0"
                style={{ width: baseW, height: frameH, transform: `scale(${scale})` }}
              />
            )}
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-char">
                <span className="font-tag text-[10px] uppercase tracking-[0.3em] text-mute animate-pulse">Loading live demo…</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
